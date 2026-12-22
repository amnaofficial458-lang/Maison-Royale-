import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ShoppingBag } from 'lucide-react';
import { CrownLogo } from './CrownLogo';
import { HERO_BAKERY_VIDEO } from '../data/catalog';
import heroBakeryVideoUrl from '../media/hero-bakery.mp4';
import heroBakeryPosterUrl from '../media/hero-bakery-poster.jpg';

const VIDEO_SOURCES = [heroBakeryVideoUrl, HERO_BAKERY_VIDEO];

function isValidMp4Buffer(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 12) return false;
  const bytes = new Uint8Array(buffer, 4, 4);
  return (
    bytes[0] === 0x66 && // 'f'
    bytes[1] === 0x74 && // 't'
    bytes[2] === 0x79 && // 'y'
    bytes[3] === 0x70 // 'p'
  );
}

export const WelcomeHero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const blobAttemptedRef = useRef(false);

  const [sourceIndex, setSourceIndex] = useState(0);
  const [blobSrc, setBlobSrc] = useState<string | null>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

  const activeSrc = blobSrc ?? VIDEO_SOURCES[sourceIndex];

  // Ensure proper muted/inline attributes and reliable autoplay across desktop & mobile browsers.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const attemptPlay = () => {
      if (!video) return;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay deferred by browser power-saver policy; retried on user interaction below.
        });
      }
    };

    const handleReady = () => {
      setIsVideoReady(true);
      attemptPlay();
    };

    if (video.readyState >= 2) {
      handleReady();
    } else {
      video.load();
      attemptPlay();
    }

    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && video.paused) {
        attemptPlay();
      }
    };

    const handleFirstInteraction = () => {
      if (video.paused) {
        attemptPlay();
      }
    };

    video.addEventListener('loadeddata', handleReady);
    video.addEventListener('canplay', attemptPlay);
    video.addEventListener('playing', handleReady);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true, once: true });
    window.addEventListener('touchstart', handleFirstInteraction, { passive: true, once: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true });

    return () => {
      video.removeEventListener('loadeddata', handleReady);
      video.removeEventListener('canplay', attemptPlay);
      video.removeEventListener('playing', handleReady);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [activeSrc]);

  // Clean up any Blob URL created by the fallback loader.
  useEffect(() => {
    return () => {
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, []);

  const tryBlobFallback = async () => {
    if (blobAttemptedRef.current) return;
    blobAttemptedRef.current = true;

    for (const candidateUrl of VIDEO_SOURCES) {
      try {
        const res = await fetch(candidateUrl, { credentials: 'same-origin' });
        if (!res.ok) continue;

        const buffer = await res.arrayBuffer();
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('video/') && !isValidMp4Buffer(buffer)) {
          // Skip HTML error or auth redirect responses.
          continue;
        }

        const nextBlobUrl = URL.createObjectURL(new Blob([buffer], { type: 'video/mp4' }));
        if (blobUrlRef.current) {
          URL.revokeObjectURL(blobUrlRef.current);
        }
        blobUrlRef.current = nextBlobUrl;
        setBlobSrc(nextBlobUrl);
        return;
      } catch {
        // Try the next candidate URL.
      }
    }
  };

  const handleVideoError = () => {
    if (blobSrc) return;
    if (sourceIndex < VIDEO_SOURCES.length - 1) {
      setSourceIndex((prev) => prev + 1);
      return;
    }
    void tryBlobFallback();
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col items-center justify-between overflow-hidden bg-[#102136]"
    >
      {/* Original Canva MP4 background video — preserved & softly blurred behind pearlescent navy veil */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Crisp poster fallback from the exact same original video so visitors never see a blank frame */}
        <img
          src={heroBakeryPosterUrl}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-[68%_50%] blur-[2px] scale-[1.03] transform-gpu"
        />

        <video
          ref={videoRef}
          src={activeSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={heroBakeryPosterUrl}
          disablePictureInPicture
          disableRemotePlayback
          onError={handleVideoError}
          aria-label="Maison Royale cake decorating showcase video"
          className={`relative w-full h-full object-cover object-[68%_50%] blur-[2px] scale-[1.03] transform-gpu transition-opacity duration-500 ${
            isVideoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Luminous Powder-Blue & Deep Navy translucent veil so the video remains clearly visible */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#102136]/62 via-[#18314D]/36 to-[#102136]/76"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,33,54,0.46)_0%,rgba(220,231,239,0.08)_55%,rgba(16,33,54,0.55)_100%)]"
          aria-hidden="true"
        />
      </div>

      {/* Top spacer for fixed navbar */}
      <div className="h-16 sm:h-[74px] shrink-0" aria-hidden="true" />

      {/* Central Royal Welcome Frame */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        <div className="relative px-5 py-10 sm:px-12 sm:py-14 rounded-[2rem] border border-[#E6CFA0]/35 bg-[#102136]/26 backdrop-blur-[3px] shadow-[0_24px_70px_rgba(10,22,38,0.34)] text-center flex flex-col items-center">
          {/* Delicate inner gold hairline frame */}
          <div
            className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-[1.5rem] border border-[#E6CFA0]/25"
            aria-hidden="true"
          />

          {/* Golden Crown Crest */}
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-5 flex flex-col items-center"
          >
            <div className="p-3.5 sm:p-4 rounded-full bg-gradient-to-b from-[#162B45]/85 to-[#102136]/90 border border-[#E6CFA0]/65 shadow-[0_12px_34px_rgba(16,33,54,0.45)]">
              <CrownLogo size="lg" />
            </div>

            <div className="mt-4 royal-ornament-bar text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#EFE0BC]">
              <span className="royal-ornament-line" aria-hidden="true" />
              <span className="royal-diamond" aria-hidden="true" />
              <span>French Patisserie</span>
              <span className="royal-diamond" aria-hidden="true" />
              <span className="royal-ornament-line" aria-hidden="true" />
            </div>
          </motion.div>

          {/* Animated Welcome Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative font-display text-4xl sm:text-6xl md:text-[4.25rem] lg:text-[4.75rem] font-bold tracking-[0.04em] text-gold-shimmer leading-[1.08] text-balance drop-shadow-[0_6px_26px_rgba(10,22,38,0.65)]"
          >
            Welcome to Maison Royale
          </motion.h1>

          {/* Sub-headline directly underneath */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-5 font-display italic text-xl sm:text-2xl md:text-[2rem] text-[#FCFDFE] font-normal tracking-wide text-balance drop-shadow-[0_2px_12px_rgba(10,22,38,0.6)]"
          >
            Where Every Sweet Moment Becomes Extraordinary.
          </motion.p>

          {/* Warm Welcoming Message */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-4 max-w-xl text-sm sm:text-base text-[#E7F0F6] leading-relaxed font-light"
          >
            Step into a serene atelier of pearl-soft elegance, pure French butter, velvety Belgian
            chocolate, and bespoke celebrations crafted fresh to order.
          </motion.p>

          {/* Custom Dual Luxury Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto"
          >
            <a
              href="#cakes"
              className="btn-royal-gold group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full font-semibold text-xs sm:text-sm tracking-[0.14em] uppercase whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6CFA0]"
            >
              <ShoppingBag className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
              <span>Shop Now</span>
            </a>

            <a
              href="#about"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#FCFDFE]/14 border border-[#E6CFA0]/70 text-[#FCFDFE] backdrop-blur-sm font-medium text-xs sm:text-sm tracking-[0.14em] uppercase hover:bg-[#FCFDFE]/24 hover:border-[#FCF5E3] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6CFA0]"
            >
              <span>Explore Our Collection</span>
              <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.85 }}
          className="mt-6 hidden sm:flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll to About Maison Royale"
            className="inline-flex flex-col items-center gap-1.5 text-[10px] tracking-[0.28em] uppercase text-[#E6CFA0]/85 hover:text-[#FCFDFE] transition-colors"
          >
            <span>Discover</span>
            <span className="animate-scroll-cue w-px h-7 bg-gradient-to-b from-[#E6CFA0] to-transparent" />
          </a>
        </motion.div>
      </div>

      {/* Bottom Pearl & Gold Provenance Ribbon */}
      <div className="relative z-10 w-full border-t border-[#E6CFA0]/30 bg-[#102136]/78 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#E7F0F6] tracking-wide">
          <span>Pure French Butter</span>
          <span aria-hidden="true" className="w-1.5 h-1.5 rotate-45 bg-[#C6A464]" />
          <span>Belgian Couverture Chocolate</span>
          <span aria-hidden="true" className="w-1.5 h-1.5 rotate-45 bg-[#C6A464]" />
          <span>Bespoke Celebration &amp; Wedding Cakes</span>
          <span aria-hidden="true" className="w-1.5 h-1.5 rotate-45 bg-[#C6A464]" />
          <span>WhatsApp Direct Concierge</span>
        </div>
      </div>
    </section>
  );
};
