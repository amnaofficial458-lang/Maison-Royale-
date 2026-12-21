import React, { useState } from 'react';
import { motion } from 'motion/react';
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
    step: '01',
    label: 'Step 1',
    title: 'Explore our delicious collection.',
    detail: 'Browse our handcrafted Chocolate, Strawberry, Red Velvet, Birthday, Wedding cakes, flaky pastries, and artisan cookies.',
  },
  {
    step: '02',
    label: 'Step 2',
    title: 'Select your favourite cake, pastry or cookies.',
    detail: 'Click Order on WhatsApp directly on any product card or add multiple treats to your Royal Order Tray.',
  },
  {
    step: '03',
    label: 'Step 3',
    title: 'Contact us through WhatsApp.',
    detail: 'Connect instantly with our patisserie concierge using our direct WhatsApp buttons.',
  },
  {
    step: '04',
    label: 'Step 4',
    title: 'Share your product preferences and order details.',
    detail: 'Let us know your preferred flavour, weight, custom message inscription, and delivery date.',
  },
  {
    step: '05',
    label: 'Step 5',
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
      className="py-20 sm:py-24 px-5 sm:px-8 bg-ivory-salon border-t border-[#C6A464]/28"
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
            <span className="royal-diamond" aria-hidden="true" />
            <span>Simple 5-Step Guide</span>
            <span className="royal-diamond" aria-hidden="true" />
            <span className="royal-ornament-line" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-[#102136] tracking-tight text-balance">
            How to Order
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#3D526B] leading-relaxed">
            Follow five simple steps to reserve your bespoke cake, freshly baked pastries, or
            artisan cookie box.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: 5-Step Royal Concierge Cards */}
          <div className="lg:col-span-6 space-y-4">
            {ORDER_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="royal-card p-5 sm:p-6 rounded-[1.25rem] flex gap-4 sm:gap-5 items-start"
              >
                <span className="w-12 h-12 rounded-full bg-[#102136] border border-[#C6A464]/55 text-[#E6CFA0] font-display text-lg font-bold flex items-center justify-center shrink-0 tabular-nums shadow-sm">
                  {item.step}
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#947233] font-medium">
                    {item.label}
                  </p>
                  <h3 className="mt-0.5 font-display text-xl sm:text-2xl font-semibold text-[#102136]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#3D526B] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}

            <div className="pt-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Assalam-o-Alaikum Maison Royale! I would like to place an order.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-gold w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-semibold text-xs sm:text-sm tracking-[0.12em] uppercase"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>ORDER NOW ON WHATSAPP</span>
              </a>
            </div>
          </div>

          {/* Right: Navy-Headered WhatsApp Concierge Form */}
          <div className="lg:col-span-6 rounded-[1.75rem] bg-[#FCFDFE] border border-[#C6A464]/45 shadow-[0_18px_46px_rgba(16,33,54,0.08)] overflow-hidden">
            <div className="px-7 sm:px-9 py-6 bg-gradient-to-r from-[#102136] via-[#1A324E] to-[#102136] border-b border-[#C6A464]/45 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E6CFA0] font-medium">
                  WhatsApp Concierge
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-[#FCFDFE]">
                  Send Your Order Details
                </h3>
              </div>
              <span className="p-2.5 rounded-full border border-[#E6CFA0]/40 bg-[#FCFDFE]/10">
                <Sparkles className="w-5 h-5 text-[#E6CFA0] shrink-0" />
              </span>
            </div>

            <div className="p-7 sm:p-9">
              <div className="p-4 rounded-xl bg-[#F2F6F9] border border-[#C6A464]/30 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#5C6F84]">Selected Tray Items</p>
                  <p className="mt-0.5 text-sm font-medium text-[#102136] truncate">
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
                  className="btn-royal-pearl px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {trayItems.length > 0 ? 'Edit Tray' : 'View Tray'}
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-xs font-medium text-[#102136] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Ayesha Khan"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#B5C9D9] text-sm text-[#102136] placeholder:text-[#788A9E] focus:outline-none focus:border-[#C6A464] focus:bg-[#FCFDFE]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="event-date"
                      className="block text-xs font-medium text-[#102136] mb-1.5"
                    >
                      Preferred Delivery Date
                    </label>
                    <input
                      id="event-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#B5C9D9] text-sm text-[#102136] focus:outline-none focus:border-[#C6A464] focus:bg-[#FCFDFE]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-xs font-medium text-[#102136] mb-1.5"
                  >
                    Product Preferences, Cake Message &amp; Address
                  </label>
                  <textarea
                    id="order-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share preferred flavour, weight in lbs, custom cake inscription, and delivery area..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#B5C9D9] text-sm text-[#102136] placeholder:text-[#788A9E] focus:outline-none focus:border-[#C6A464] focus:bg-[#FCFDFE]"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-royal-gold w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full font-semibold text-xs sm:text-sm tracking-[0.12em] uppercase cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A464]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>ORDER NOW ON WHATSAPP</span>
                </button>

                {submittedNotice && (
                  <div className="p-3.5 rounded-xl bg-[#E9F1F6] border border-[#C6A464]/35 flex items-start gap-2.5 text-xs text-[#102136]">
                    <CheckCircle2 className="w-4 h-4 text-[#947233] shrink-0 mt-0.5" />
                    <p>
                      WhatsApp order message prepared. If WhatsApp did not open automatically,{' '}
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-semibold text-[#102136]"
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
      </div>
    </section>
  );
};
