import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone, MapPin, Instagram, Clock } from 'lucide-react';
import {
  BUSINESS_LOCATION,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { CrownLogo } from './CrownLogo';

export const ContactSection: React.FC = () => {
  const whatsappContactUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Assalam-o-Alaikum Maison Royale! I would like to connect with your bakery team.'
  )}`;

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 px-5 sm:px-8 bg-[#FCFDFE] border-t border-[#C6A464]/28"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="royal-ornament-bar text-xs tracking-[0.22em] uppercase text-[#947233] font-medium">
            <span className="royal-ornament-line" aria-hidden="true" />
            <CrownLogo size="sm" />
            <span className="royal-ornament-line" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-[#102136] tracking-tight text-balance">
            Contact Maison Royale
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#3D526B] leading-relaxed">
            Whether you are planning an intimate celebration or a grand wedding reception, our
            patisserie concierge is delighted to assist you.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="royal-card p-6 rounded-[1.5rem] flex flex-col justify-between gap-4 bg-[#F8FAFC]">
            <div>
              <span className="inline-flex p-2.5 rounded-full bg-[#E9F1F6] border border-[#C6A464]/30">
                <Phone className="w-5 h-5 text-[#947233]" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#102136]">
                WhatsApp &amp; Phone
              </h3>
              <p className="mt-1.5 text-sm text-[#3D526B]">{WHATSAPP_DISPLAY}</p>
            </div>
            <a
              href={whatsappContactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE5D] transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="royal-card p-6 rounded-[1.5rem] flex flex-col justify-between gap-4 bg-[#F8FAFC]">
            <div>
              <span className="inline-flex p-2.5 rounded-full bg-[#E9F1F6] border border-[#C6A464]/30">
                <Instagram className="w-5 h-5 text-[#947233]" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#102136]">
                Instagram
              </h3>
              <p className="mt-1.5 text-sm text-[#3D526B]">{INSTAGRAM_HANDLE}</p>
              <p className="mt-1 text-xs text-[#5C6F84]">Instagram link placeholder</p>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal-pearl inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium"
            >
              <span>Follow Maison Royale</span>
            </a>
          </div>

          <div className="royal-card p-6 rounded-[1.5rem] flex flex-col justify-between gap-4 bg-[#F8FAFC]">
            <div>
              <span className="inline-flex p-2.5 rounded-full bg-[#E9F1F6] border border-[#C6A464]/30">
                <MapPin className="w-5 h-5 text-[#947233]" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#102136]">
                Patisserie Location
              </h3>
              <p className="mt-1.5 text-sm text-[#3D526B] leading-relaxed">
                {BUSINESS_LOCATION}
              </p>
            </div>
            <p className="text-xs text-[#947233] font-medium">
              Available for Pickup &amp; Chilled Delivery
            </p>
          </div>

          <div className="royal-card p-6 rounded-[1.5rem] flex flex-col justify-between gap-4 bg-[#F8FAFC]">
            <div>
              <span className="inline-flex p-2.5 rounded-full bg-[#E9F1F6] border border-[#C6A464]/30">
                <Clock className="w-5 h-5 text-[#947233]" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#102136]">
                Atelier Hours
              </h3>
              <p className="mt-1.5 text-sm text-[#3D526B]">Monday – Sunday</p>
              <p className="mt-0.5 text-sm text-[#3D526B]">10:00 AM – 10:00 PM</p>
            </div>
            <p className="text-xs text-[#5C6F84]">
              24–48 hours advance notice for custom designer cakes
            </p>
          </div>
        </div>

        {/* Grand Deep Navy & Champagne Gold Closing Invitation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-14 p-8 sm:p-12 rounded-[2rem] bg-gradient-to-br from-[#102136] via-[#18314E] to-[#0E1C2E] text-center border border-[#C6A464]/50 shadow-[0_20px_50px_rgba(16,33,54,0.2)] overflow-hidden"
        >
          <div
            className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-[#E6CFA0]/25"
            aria-hidden="true"
          />

          <div className="relative">
            <div className="royal-ornament-bar mb-4">
              <span className="royal-ornament-line" aria-hidden="true" />
              <span className="royal-diamond" aria-hidden="true" />
              <span className="royal-ornament-line" aria-hidden="true" />
            </div>

            <p className="font-display italic text-2xl sm:text-4xl text-[#EFE0BC] text-balance">
              “Every celebration deserves a touch of royalty.”
            </p>
            <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#DCE7EF] leading-relaxed font-light">
              Thank you for choosing MAISON ROYALE. We look forward to crafting unforgettable cakes,
              pastries, and cookies for your table.
            </p>
            <div className="mt-7">
              <a
                href={whatsappContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-gold inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full font-semibold text-xs sm:text-sm tracking-[0.12em] uppercase"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Message Us on WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
