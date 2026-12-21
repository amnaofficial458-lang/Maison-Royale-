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
    <footer className="relative bg-[#0D1B2C] text-[#E7F0F6]">
      {/* Refined Champagne Gold Top Filigree Rule */}
      <div
        className="h-[3px] w-full bg-gradient-to-r from-[#0D1B2C] via-[#C6A464] to-[#0D1B2C]"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-[#E6CFA0]/18">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex p-2 rounded-full bg-[#162B45] border border-[#C6A464]/45">
                <CrownLogo size="md" />
              </span>
              <span className="font-display text-2xl font-bold tracking-[0.14em] bg-gradient-to-r from-[#FCF5E3] via-[#E6CFA0] to-[#C6A464] bg-clip-text text-transparent">
                MAISON ROYALE
              </span>
            </div>
            <p className="mt-4 font-display italic text-lg text-[#EFE0BC]">
              “Where Every Bite Feels Royal.”
            </p>
            <p className="mt-3 text-sm text-[#B9CAD8] leading-relaxed max-w-xs font-light">
              Luxury French patisserie crafting bespoke celebration cakes, flaky pastries, and
              handcrafted cookies. All prices in Pakistani Rupees (PKR).
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#E6CFA0] font-medium">
              Quick Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#C7D6E2]">
              <li>
                <a href="#home" className="hover:text-[#EFE0BC] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#EFE0BC] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#cakes" className="hover:text-[#EFE0BC] transition-colors">
                  Cakes
                </a>
              </li>
              <li>
                <a href="#pastries" className="hover:text-[#EFE0BC] transition-colors">
                  Pastries
                </a>
              </li>
              <li>
                <a href="#cookies" className="hover:text-[#EFE0BC] transition-colors">
                  Cookies
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#EFE0BC] transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#how-to-order" className="hover:text-[#EFE0BC] transition-colors">
                  How to Order
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#EFE0BC] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social Details */}
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#E6CFA0] font-medium">
              Contact &amp; Social
            </p>
            <div className="mt-4 space-y-2.5 text-sm text-[#C7D6E2]">
              <p>{WHATSAPP_DISPLAY}</p>
              <p className="text-xs text-[#9DB1C2] leading-relaxed">{BUSINESS_LOCATION}</p>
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
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E6CFA0]/40 text-[#EFE0BC] text-xs font-medium hover:bg-[#E6CFA0]/12 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>{INSTAGRAM_HANDLE}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9DB1C2]">
          <p>© {new Date().getFullYear()} MAISON ROYALE. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rotate-45 bg-[#C6A464]" aria-hidden="true" />
            <span>MAISON ROYALE — French Patisserie · PKR Menu</span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[#C6A464]" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
};
