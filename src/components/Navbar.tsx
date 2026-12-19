import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { CrownLogo } from './CrownLogo';

interface NavbarProps {
  orderCount: number;
  onOpenTray: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#cakes', label: 'Cakes' },
  { href: '#pastries', label: 'Pastries' },
  { href: '#cookies', label: 'Cookies' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#how-to-order', label: 'How to Order' },
  { href: '#contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ orderCount, onOpenTray }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#C8A252]/25 text-[#2A1912] shadow-[0_4px_24px_rgba(42,25,18,0.08)]'
          : 'bg-gradient-to-b from-[#1E110B]/80 to-transparent text-[#FAF7F0]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A252]"
        >
          <CrownLogo size="sm" />
          <span
            className={`font-display text-base sm:text-xl font-bold tracking-[0.14em] uppercase ${
              scrolled || mobileMenuOpen
                ? 'text-[#8F6B24]'
                : 'bg-gradient-to-r from-[#F2DFB0] via-[#E8CF92] to-[#C8A252] bg-clip-text text-transparent'
            }`}
          >
            MAISON ROYALE
          </span>
        </a>

        {/* Zone 2: 7 Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-medium"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A252] ${
                scrolled
                  ? 'text-[#4F372C] hover:text-[#2A1912] hover:border-[#C8A252]'
                  : 'text-[#FAF7F0]/90 hover:text-[#E8CF92] hover:border-[#E8CF92]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenTray}
            className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A252] ${
              scrolled || mobileMenuOpen
                ? 'bg-[#2A1912] text-[#E8CF92] hover:bg-[#3E261C]'
                : 'bg-gradient-to-r from-[#E8CF92] to-[#C8A252] text-[#2A1912] hover:brightness-105'
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>{orderCount > 0 ? `Tray (${orderCount})` : 'Order Tray'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden p-2 rounded-lg transition-colors cursor-pointer ${
              scrolled || mobileMenuOpen
                ? 'text-[#2A1912] hover:bg-[#F2E8DA]'
                : 'text-[#FAF7F0] hover:bg-white/10'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#FAF7F0] border-t border-[#C8A252]/20 px-6 py-4 flex flex-col gap-1 shadow-lg"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-sm font-medium text-[#2A1912] border-b border-[#C8A252]/15 last:border-none hover:text-[#8F6B24] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
