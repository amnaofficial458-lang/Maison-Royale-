import React from 'react';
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
      className="py-20 sm:py-24 px-5 sm:px-8 bg-[#FAF7F0] border-t border-[#C8A252]/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-3 text-xs tracking-[0.22em] uppercase text-[#8F6B24] font-medium">
            <span className="h-px w-8 bg-[#C8A252]/50" aria-hidden="true" />
            <CrownLogo size="sm" />
            <span className="h-px w-8 bg-[#C8A252]/50" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-[#2A1912] tracking-tight text-balance">
            Contact Maison Royale
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#5B4337] leading-relaxed">
            Whether you are planning an intimate celebration or a grand wedding reception, our
            patisserie concierge is delighted to assist you.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-[#FFFDF9] border border-[#C8A252]/25 shadow-[0_6px_20px_rgba(42,25,18,0.04)] flex flex-col justify-between gap-4">
            <div>
              <Phone className="w-5 h-5 text-[#8F6B24]" />
              <h3 className="mt-4 font-display text-xl font-semibold text-[#2A1912]">
                WhatsApp &amp; Phone
              </h3>
              <p className="mt-1.5 text-sm text-[#5B4337]">{WHATSAPP_DISPLAY}</p>
            </div>
            <a
              href={whatsappContactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE5D] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-[#FFFDF9] border border-[#C8A252]/25 shadow-[0_6px_20px_rgba(42,25,18,0.04)] flex flex-col justify-between gap-4">
            <div>
              <Instagram className="w-5 h-5 text-[#8F6B24]" />
              <h3 className="mt-4 font-display text-xl font-semibold text-[#2A1912]">
                Instagram
              </h3>
              <p className="mt-1.5 text-sm text-[#5B4337]">{INSTAGRAM_HANDLE}</p>
              <p className="mt-1 text-xs text-[#6E5346]">Instagram link placeholder</p>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#F2E8DA] text-[#2A1912] text-xs font-medium hover:bg-[#E8CF92] transition-colors border border-[#C8A252]/25"
            >
              <span>Follow Maison Royale</span>
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-[#FFFDF9] border border-[#C8A252]/25 shadow-[0_6px_20px_rgba(42,25,18,0.04)] flex flex-col justify-between gap-4">
            <div>
              <MapPin className="w-5 h-5 text-[#8F6B24]" />
              <h3 className="mt-4 font-display text-xl font-semibold text-[#2A1912]">
                Patisserie Location
              </h3>
              <p className="mt-1.5 text-sm text-[#5B4337] leading-relaxed">
                {BUSINESS_LOCATION}
              </p>
            </div>
            <p className="text-xs text-[#8F6B24] font-medium">
              Available for Pickup &amp; Chilled Delivery
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FFFDF9] border border-[#C8A252]/25 shadow-[0_6px_20px_rgba(42,25,18,0.04)] flex flex-col justify-between gap-4">
            <div>
              <Clock className="w-5 h-5 text-[#8F6B24]" />
              <h3 className="mt-4 font-display text-xl font-semibold text-[#2A1912]">
                Atelier Hours
              </h3>
              <p className="mt-1.5 text-sm text-[#5B4337]">Monday – Sunday</p>
              <p className="mt-0.5 text-sm text-[#5B4337]">10:00 AM – 10:00 PM</p>
            </div>
            <p className="text-xs text-[#6E5346]">
              24–48 hours advance notice for custom designer cakes
            </p>
          </div>
        </div>

        {/* Closing Luxury Message Banner */}
        <div className="mt-12 p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-[#2A1912] via-[#362118] to-[#2A1912] text-center border border-[#C8A252]/35 shadow-lg">
          <p className="font-display italic text-2xl sm:text-3xl text-[#E8CF92]">
            “Every celebration deserves a touch of royalty.”
          </p>
          <p className="mt-3 max-w-2xl mx-auto text-sm text-[#F2E8DA]/85 leading-relaxed">
            Thank you for choosing MAISON ROYALE. We look forward to crafting unforgettable cakes,
            pastries, and cookies for your table.
          </p>
          <div className="mt-6">
            <a
              href={whatsappContactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#EFE0B4] via-[#D4B062] to-[#B68D3B] text-[#2A1912] font-semibold text-xs sm:text-sm tracking-[0.12em] uppercase hover:brightness-105 transition-all"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Message Us on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
