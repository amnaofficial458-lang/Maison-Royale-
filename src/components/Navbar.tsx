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

  const solidHeader = scrolled || mobileMenuOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        solidHeader
          ? 'bg-[#FCFDFE]/95 backdrop-blur-md border-b border-[#C6A464]/35 text-[#102136] shadow-[0_8px_30px_rgba(16,33,54,0.08)]'
          : 'bg-gradient-to-b from-[#102136]/75 via-[#102136]/35 to-transparent text-[#FCFDFE]'
      }`}
    >
      {/* Subtle champagne gold hairline rule when scrolled */}
      {solidHeader && (
        <div
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C6A464] to-transparent opacity-70"
          aria-hidden="true"
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Royal Crest & Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A464]"
        >
          <span
            className={`inline-flex items-center justify-center rounded-full p-1.5 border transition-colors ${
              solidHeader
                ? 'bg-[#102136] border-[#C6A464]/50'
                : 'bg-[#102136]/40 border-[#E6CFA0]/45 backdrop-blur-xs'
            }`}
          >
            <CrownLogo size="sm" />
          </span>
          <span
            className={`font-display text-base sm:text-xl font-bold tracking-[0.16em] uppercase ${
              solidHeader
                ? 'text-[#102136]'
                : 'bg-gradient-to-r from-[#FCF5E3] via-[#E6CFA0] to-[#C6A464] bg-clip-text text-transparent'
            }`}
          >
            MAISON ROYALE
          </span>
        </a>

        {/* Zone 2: 7 Smooth-Scroll Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-medium"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A464] ${
                solidHeader
                  ? 'text-[#3D526B] hover:text-[#102136]'
                  : 'text-[#FCFDFE]/92 hover:text-[#E6CFA0]'
              }`}
            >
              {link.label}
              <span
                aria-hidden="true"
                className={`absolute left-0 bottom-0 h-[1.5px] w-full origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                  solidHeader ? 'bg-[#C6A464]' : 'bg-[#E6CFA0]'
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Order Tray Button + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenTray}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A464] ${
              solidHeader ? 'btn-royal-navy' : 'btn-royal-gold'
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
            className={`lg:hidden p-2 rounded-full border transition-colors cursor-pointer ${
              solidHeader
                ? 'text-[#102136] border-[#C6A464]/35 hover:bg-[#E9F1F6]'
                : 'text-[#FCFDFE] border-[#E6CFA0]/40 hover:bg-[#102136]/40'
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
          className="lg:hidden bg-[#FCFDFE] border-t border-[#C6A464]/25 px-6 py-4 flex flex-col gap-1 shadow-xl"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 text-sm font-medium text-[#102136] border-b border-[#DCE7EF] last:border-none hover:text-[#947233] transition-colors flex items-center justify-between"
            >
              <span>{link.label}</span>
              <span className="w-1.5 h-1.5 rotate-45 bg-[#C6A464]/70" aria-hidden="true" />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
