import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { CrownLogo } from './CrownLogo';
import { HERO_BAKERY_VIDEO } from '../data/catalog';

export const WelcomeHero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#22140E]"
    >
      {/* Full-screen provided luxury bakery background video (softly blurred) */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          src={HERO_BAKERY_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Maison Royale cake decorating showcase video"
          className="w-full h-full object-cover object-[68%_50%] blur-[2px] scale-[1.03]"
        />
        {/* Light chocolate overlay so the video stays clearly visible while text remains crisp */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#1A0E09]/52 via-[#1A0E09]/28 to-[#1A0E09]/60"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(24,14,9,0.42)_0%,rgba(24,14,9,0.10)_56%,rgba(20,11,7,0.45)_100%)]"
          aria-hidden="true"
        />
      </div>

      {/* Central Welcome Showcase */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 pt-24 pb-16 text-center flex flex-col items-center">
        {/* Golden Crown Logo at top centre */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-5 flex flex-col items-center"
        >
          <div className="p-3.5 rounded-full bg-[#2A1912]/45 border border-[#E8CF92]/45 backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.32)]">
            <CrownLogo size="lg" />
          </div>
          <div className="mt-4 flex items-center gap-3 text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#E8CF92]">
            <span className="h-px w-8 bg-[#E8CF92]/60" aria-hidden="true" />
            <span>Haute Pâtisserie Française</span>
            <span className="h-px w-8 bg-[#E8CF92]/60" aria-hidden="true" />
          </div>
        </motion.div>

        {/* MAISON ROYALE in large golden typography */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold tracking-[0.12em] bg-gradient-to-b from-[#FAF0D4] via-[#E8CF92] to-[#C8A252] bg-clip-text text-transparent leading-[1.06] text-balance drop-shadow-[0_6px_26px_rgba(0,0,0,0.5)]"
        >
          MAISON ROYALE
        </motion.h1>

        {/* Tagline directly underneath */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 font-display italic text-2xl sm:text-3xl md:text-[2.15rem] text-[#FAF7F0] font-normal tracking-wide drop-shadow-sm"
        >
          “Where Every Bite Feels Royal.”
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-xl text-sm sm:text-base text-[#F2E8DA]/90 leading-relaxed font-light"
        >
          Bespoke celebration cakes, flaky French pastries, and handcrafted cookies prepared with
          pure cultured butter and fine Belgian chocolate.
        </motion.p>

        {/* Golden EXPLORE OUR COLLECTION button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9"
        >
          <a
            href="#cakes"
            className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#EFE0B4] via-[#D4B062] to-[#B68D3B] text-[#2A1912] font-semibold text-xs sm:text-sm tracking-[0.14em] uppercase shadow-[0_12px_34px_rgba(200,162,82,0.38)] hover:shadow-[0_16px_42px_rgba(232,207,146,0.5)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8CF92]"
          >
            <span>EXPLORE OUR COLLECTION</span>
            <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </div>

      {/* Bottom Provenance Strip */}
      <div className="relative z-10 w-full border-t border-[#E8CF92]/20 bg-[#1B0F0A]/65 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#F2E8DA]/90 tracking-wide">
          <span>Pure French Butter</span>
          <span aria-hidden="true" className="text-[#C8A252]">·</span>
          <span>Belgian Couverture Chocolate</span>
          <span aria-hidden="true" className="text-[#C8A252]">·</span>
          <span>Bespoke Celebration &amp; Wedding Cakes</span>
          <span aria-hidden="true" className="text-[#C8A252]">·</span>
          <span>WhatsApp Direct Concierge</span>
        </div>
      </div>
    </section>
  );
};
