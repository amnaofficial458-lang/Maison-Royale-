import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/catalog';

export const FloatingWhatsApp: React.FC = () => {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Assalam-o-Alaikum Maison Royale! I would like to inquire about placing an order.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or Chat with Maison Royale on WhatsApp"
      className="animate-whatsapp-float fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#25D366] text-white border border-[#E6CFA0]/75 ring-2 ring-[#C6A464]/35 shadow-[0_12px_30px_rgba(16,33,54,0.22),0_4px_16px_rgba(37,211,102,0.38)] hover:bg-[#1EBE5D] hover:ring-[#E6CFA0]/70 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <MessageCircle className="w-6 h-6 fill-white/15 shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        Order on WhatsApp
      </span>
    </a>
  );
};
