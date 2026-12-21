import React from 'react';
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag } from 'lucide-react';
import { TrayItem } from './HowToOrderSection';
import { WHATSAPP_NUMBER, formatPkr } from '../data/catalog';

interface OrderTrayDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: TrayItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
}

export const OrderTrayDrawer: React.FC<OrderTrayDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
}) => {
  if (!isOpen) return null;

  const subtotalPkr = items.reduce(
    (sum, item) => sum + item.product.pricePkr * item.quantity,
    0
  );

  const buildWhatsAppOrderUrl = () => {
    const lines = [
      'Assalam-o-Alaikum Maison Royale! I would like to order:',
      ...items.map(
        (item) =>
          `• ${item.quantity}x ${item.product.name} (${formatPkr(
            item.product.pricePkr * item.quantity
          )})`
      ),
      `Estimated Subtotal: ${formatPkr(subtotalPkr)}`,
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Order Tray"
    >
      <div
        className="fixed inset-0 bg-[#0D1B2C]/55 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FCFDFE] h-full flex flex-col border-l border-[#C6A464]/45 shadow-[0_24px_60px_rgba(13,27,44,0.32)]">
        {/* Champagne-gold top hairline */}
        <div
          className="h-[3px] w-full shrink-0"
          style={{
            background:
              'linear-gradient(90deg, #947233 0%, #E6CFA0 50%, #947233 100%)',
          }}
          aria-hidden="true"
        />

        {/* Header in Deep Navy & Gold */}
        <div className="px-6 py-5 border-b border-[#C6A464]/35 flex items-center justify-between gap-4 bg-[#102136] text-[#FCFDFE]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1A324E] border border-[#C6A464]/55 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-4 h-4 text-[#E6CFA0]" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#FCFDFE] leading-tight">
                Your Royal Order Tray
              </h2>
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#E6CFA0]/85 mt-0.5">
                Maison Royale Concierge
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order tray"
            className="p-2 rounded-full text-[#DCE7EF] hover:text-[#FCFDFE] hover:bg-[#1A324E] border border-[#C6A464]/25 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items list on soft powder-mist background */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4 bg-gradient-to-b from-[#F2F6F9] via-[#FCFDFE] to-[#F8F5EF]">
          {items.length === 0 ? (
            <div className="py-16 px-4 text-center rounded-2xl bg-[#FCFDFE] border border-[#C6A464]/30 shadow-sm">
              <div className="royal-ornament-bar mb-4" aria-hidden="true">
                <span className="royal-ornament-line" />
                <span className="royal-diamond" />
                <span className="royal-ornament-line" />
              </div>
              <p className="font-display text-2xl font-semibold text-[#102136]">
                Your tray is currently empty
              </p>
              <p className="mt-2.5 text-sm text-[#5C6F84] max-w-xs mx-auto leading-relaxed">
                Explore our signature cakes, flaky pastries, and artisan cookies to curate your
                selection.
              </p>
              <a
                href="#cakes"
                onClick={onClose}
                className="btn-royal-navy mt-6 inline-flex items-center justify-center px-7 py-3 rounded-full text-xs uppercase tracking-[0.14em] font-semibold"
              >
                <span>Explore Our Collection</span>
              </a>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="p-3.5 rounded-2xl bg-[#FCFDFE] border border-[#C6A464]/35 shadow-[0_6px_18px_rgba(16,33,54,0.05)] flex gap-3.5 items-center hover:border-[#C6A464]/65 transition-colors"
              >
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#F2F6F9] to-[#F8F5EF] border border-[#DCE7EF] p-1.5 shrink-0 flex items-center justify-center">
                  {product.image && !product.isPlaceholderPhoto ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain rounded-lg"
                    />
                  ) : (
                    <span className="text-[10px] text-center text-[#5C6F84] font-medium leading-tight">
                      Photo Placeholder
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-display text-lg font-semibold text-[#102136] truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-[#5C6F84]">{product.servingInfo}</p>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1 rounded-full bg-[#E9F1F6] border border-[#C6A464]/35 px-1.5 py-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="p-1 text-[#102136] hover:text-[#947233] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-semibold tabular-nums text-[#102136]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="p-1 text-[#102136] hover:text-[#947233] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-semibold tabular-nums text-[#102136]">
                        {formatPkr(product.pricePkr * quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="p-1 text-[#5C6F84] hover:text-[#9E2A2B] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer summary */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#C6A464]/35 bg-[#FCFDFE] shadow-[0_-8px_24px_rgba(16,33,54,0.06)] space-y-3">
            <div className="flex items-center justify-between text-base pb-1">
              <span className="text-[#3D526B] font-medium">Estimated Subtotal</span>
              <span className="font-semibold text-xl tabular-nums text-[#102136]">
                {formatPkr(subtotalPkr)}
              </span>
            </div>

            <a
              href={buildWhatsAppOrderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-xs uppercase tracking-[0.12em] border border-[#E6CFA0]/50 shadow-[0_8px_22px_rgba(37,211,102,0.3)] hover:bg-[#1EBE5D] transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>ORDER NOW ON WHATSAPP</span>
            </a>

            <a
              href="#how-to-order"
              onClick={onClose}
              className="btn-royal-pearl w-full inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-medium"
            >
              <span>Add Custom Message &amp; Delivery Date</span>
            </a>
          </div>
        )}
      </aside>
    </div>
  );
};
