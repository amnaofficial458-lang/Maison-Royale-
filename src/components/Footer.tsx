import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';
import { CrownLogo } from './CrownLogo';
import {
  BUSINESS_LOCATION,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/catalog';

export const Footer: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Assalam-o-Alaikum Maison Royale! I would like to inquire about placing an order.'
  )}`;

  return (
    <footer className="bg-[#24150E] text-[#F2E8DA] border-t border-[#C8A252]/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-[#E8CF92]/15">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <CrownLogo size="md" />
              <span className="font-display text-2xl font-bold tracking-[0.14em] bg-gradient-to-r from-[#FAF0D4] via-[#E8CF92] to-[#C8A252] bg-clip-text text-transparent">
                MAISON ROYALE
              </span>
            </div>
            <p className="mt-3 font-display italic text-lg text-[#E8CF92]">
              “Where Every Bite Feels Royal.”
            </p>
            <p className="mt-3 text-sm text-[#D6C5B3] leading-relaxed max-w-xs">
              Luxury French patisserie crafting bespoke celebration cakes, flaky pastries, and
              handcrafted cookies. All prices in Pakistani Rupees (PKR).
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#E8CF92] font-medium">
              Quick Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#D6C5B3]">
              <li>
                <a href="#home" className="hover:text-[#E8CF92] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#cakes" className="hover:text-[#E8CF92] transition-colors">
                  Cakes
                </a>
              </li>
              <li>
                <a href="#pastries" className="hover:text-[#E8CF92] transition-colors">
                  Pastries
                </a>
              </li>
              <li>
                <a href="#cookies" className="hover:text-[#E8CF92] transition-colors">
                  Cookies
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#E8CF92] transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#how-to-order" className="hover:text-[#E8CF92] transition-colors">
                  How to Order
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#E8CF92] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social Details */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#E8CF92] font-medium">
              Contact &amp; Social
            </p>
            <div className="mt-4 space-y-2.5 text-sm text-[#D6C5B3]">
              <p>{WHATSAPP_DISPLAY}</p>
              <p className="text-xs text-[#BDA995]">{BUSINESS_LOCATION}</p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE5D] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E8CF92]/35 text-[#E8CF92] text-xs font-medium hover:bg-[#E8CF92]/10 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>{INSTAGRAM_HANDLE}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B5A08E]">
          <p>© {new Date().getFullYear()} MAISON ROYALE. All rights reserved.</p>
          <p>MAISON ROYALE — Luxury French Patisserie · PKR Menu</p>
        </div>
      </div>
    </footer>
  );
};
