import React, { useState } from 'react';
import { MessageCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { BakeryProduct, WHATSAPP_NUMBER, formatPkr } from '../data/catalog';

export interface TrayItem {
  product: BakeryProduct;
  quantity: number;
}

interface HowToOrderSectionProps {
  trayItems: TrayItem[];
  onOpenTray: () => void;
}

const ORDER_STEPS = [
  {
    step: 'Step 1',
    title: 'Explore our delicious collection.',
    detail: 'Browse our handcrafted Chocolate, Strawberry, Red Velvet, Birthday, Wedding cakes, flaky pastries, and artisan cookies.',
  },
  {
    step: 'Step 2',
    title: 'Select your favourite cake, pastry or cookies.',
    detail: 'Click Order on WhatsApp directly on any product card or add multiple treats to your Royal Order Tray.',
  },
  {
    step: 'Step 3',
    title: 'Contact us through WhatsApp.',
    detail: 'Connect instantly with our patisserie concierge using our direct WhatsApp buttons.',
  },
  {
    step: 'Step 4',
    title: 'Share your product preferences and order details.',
    detail: 'Let us know your preferred flavour, weight, custom message inscription, and delivery date.',
  },
  {
    step: 'Step 5',
    title: 'Confirm your order and enjoy your delicious treats.',
    detail: 'Once confirmed, our pastry chefs bake your order fresh with Maison Royale signature presentation.',
  },
];

export const HowToOrderSection: React.FC<HowToOrderSectionProps> = ({
  trayItems,
  onOpenTray,
}) => {
  const [guestName, setGuestName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const traySummary =
    trayItems.length > 0
      ? trayItems
          .map(
            (item) =>
              `${item.quantity}x ${item.product.name} (${formatPkr(
                item.product.pricePkr * item.quantity
              )})`
          )
          .join(', ')
      : 'Custom Bakery Order Inquiry';

  const trayTotalPkr = trayItems.reduce(
    (sum, item) => sum + item.product.pricePkr * item.quantity,
    0
  );

  const buildWhatsAppUrl = () => {
    const lines = [
      'Assalam-o-Alaikum Maison Royale,',
      guestName.trim() ? `Name: ${guestName.trim()}` : null,
      eventDate ? `Preferred Date: ${eventDate}` : null,
      `Selection: ${traySummary}`,
      trayTotalPkr > 0 ? `Estimated Total: ${formatPkr(trayTotalPkr)}` : null,
      notes.trim() ? `Preferences & Notes: ${notes.trim()}` : null,
    ].filter(Boolean);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedNotice(true);
    const url = buildWhatsAppUrl();
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  return (
    <section
      id="how-to-order"
      className="py-20 sm:py-24 px-5 sm:px-8 bg-[#F6E4E1]/50 border-t border-[#C8A252]/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-3 text-xs tracking-[0.22em] uppercase text-[#8F6B24] font-medium">
            <span className="h-px w-8 bg-[#C8A252]/50" aria-hidden="true" />
            <span>Simple 5-Step Guide</span>
            <span className="h-px w-8 bg-[#C8A252]/50" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-[#2A1912] tracking-tight text-balance">
            How to Order
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#5B4337] leading-relaxed">
            Follow five simple steps to reserve your bespoke cake, freshly baked pastries, or
            artisan cookie box.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: 5 Ordering Steps */}
          <div className="lg:col-span-6 space-y-4">
            {ORDER_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-5 sm:p-6 rounded-2xl bg-[#FFFDF9] border border-[#C8A252]/25 shadow-[0_6px_20px_rgba(42,25,18,0.04)] flex gap-4 sm:gap-5 items-start"
              >
                <span className="font-display text-lg sm:text-xl font-bold text-[#8F6B24] whitespace-nowrap shrink-0 pt-0.5">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#2A1912]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5B4337] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}

            <div className="pt-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Assalam-o-Alaikum Maison Royale! I would like to place an order.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#EFE0B4] via-[#D4B062] to-[#B68D3B] text-[#2A1912] font-semibold text-xs sm:text-sm tracking-[0.12em] uppercase shadow-[0_10px_28px_rgba(200,162,82,0.35)] hover:shadow-[0_14px_34px_rgba(200,162,82,0.45)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>ORDER NOW ON WHATSAPP</span>
              </a>
            </div>
          </div>

          {/* Right: Interactive WhatsApp Order Form */}
          <div className="lg:col-span-6 p-7 sm:p-9 rounded-2xl bg-[#FFFDF9] border border-[#C8A252]/30 shadow-[0_14px_36px_rgba(42,25,18,0.06)]">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#C8A252]/18">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#8F6B24] font-medium">
                  WhatsApp Concierge
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-[#2A1912]">
                  Send Your Order Details
                </h3>
              </div>
              <Sparkles className="w-5 h-5 text-[#C8A252] shrink-0" />
            </div>

            <div className="mt-5 p-4 rounded-xl bg-[#FAF7F0] border border-[#C8A252]/20 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#6E5346]">Selected Tray Items</p>
                <p className="mt-0.5 text-sm font-medium text-[#2A1912] truncate">
                  {trayItems.length > 0
                    ? `${trayItems.reduce((acc, i) => acc + i.quantity, 0)} item(s) · ${formatPkr(
                        trayTotalPkr
                      )}`
                    : 'No items in tray yet — general inquiry'}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenTray}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#F2E8DA] text-[#2A1912] hover:bg-[#E8CF92] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {trayItems.length > 0 ? 'Edit Tray' : 'View Tray'}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="guest-name"
                    className="block text-xs font-medium text-[#4F372C] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Ayesha Khan"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#C8A252]/25 text-sm text-[#2A1912] placeholder:text-[#8E7466] focus:outline-none focus:border-[#C8A252]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="event-date"
                    className="block text-xs font-medium text-[#4F372C] mb-1.5"
                  >
                    Preferred Delivery Date
                  </label>
                  <input
                    id="event-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#C8A252]/25 text-sm text-[#2A1912] focus:outline-none focus:border-[#C8A252]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="order-notes"
                  className="block text-xs font-medium text-[#4F372C] mb-1.5"
                >
                  Product Preferences, Cake Message &amp; Address
                </label>
                <textarea
                  id="order-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share preferred flavour, weight in lbs, custom cake inscription, and delivery area..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#C8A252]/25 text-sm text-[#2A1912] placeholder:text-[#8E7466] focus:outline-none focus:border-[#C8A252]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#EFE0B4] via-[#D4B062] to-[#B68D3B] text-[#2A1912] font-semibold text-xs sm:text-sm tracking-[0.1em] uppercase hover:brightness-105 transition-all duration-200 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A252]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>ORDER NOW ON WHATSAPP</span>
              </button>

              {submittedNotice && (
                <div className="p-3.5 rounded-xl bg-[#F2E8DA] border border-[#C8A252]/30 flex items-start gap-2.5 text-xs text-[#2A1912]">
                  <CheckCircle2 className="w-4 h-4 text-[#8F6B24] shrink-0 mt-0.5" />
                  <p>
                    WhatsApp order message prepared. If WhatsApp did not open automatically,{' '}
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold text-[#8F6B24]"
                    >
                      click here to open WhatsApp
                    </a>
                    .
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
