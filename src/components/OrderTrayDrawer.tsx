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
        className="fixed inset-0 bg-[#1B0F0A]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF7F0] h-full flex flex-col border-l border-[#C8A252]/30 shadow-2xl">
        <div className="px-6 py-5 border-b border-[#C8A252]/20 flex items-center justify-between gap-4 bg-[#FFFDF9]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#8F6B24]" />
            <h2 className="font-display text-2xl font-semibold text-[#2A1912]">
              Your Royal Order Tray
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order tray"
            className="p-2 rounded-full text-[#4F372C] hover:bg-[#F2E8DA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl text-[#2A1912]">
                Your tray is currently empty
              </p>
              <p className="mt-2 text-sm text-[#6E5346] max-w-xs mx-auto">
                Explore our signature cakes, flaky pastries, and artisan cookies to curate your
                selection.
              </p>
              <a
                href="#cakes"
                onClick={onClose}
                className="mt-6 inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#2A1912] text-[#E8CF92] text-sm font-medium hover:bg-[#3E261C] transition-colors"
              >
                Explore Our Collection
              </a>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="p-3.5 rounded-xl bg-[#FFFDF9] border border-[#C8A252]/25 flex gap-3.5 items-center"
              >
                <div className="w-20 h-20 rounded-lg bg-[#F5EDE1] p-1.5 shrink-0 flex items-center justify-center">
                  {product.image && !product.isPlaceholderPhoto ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain rounded"
                    />
                  ) : (
                    <span className="text-[10px] text-center text-[#6E5346] font-medium">
                      Photo Placeholder
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-display text-lg font-semibold text-[#2A1912] truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-[#6E5346]">{product.servingInfo}</p>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1 rounded-full bg-[#F2E8DA] border border-[#C8A252]/25 px-1.5 py-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="p-1 text-[#2A1912] hover:text-[#8F6B24] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-semibold tabular-nums text-[#2A1912]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="p-1 text-[#2A1912] hover:text-[#8F6B24] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-semibold tabular-nums text-[#2A1912]">
                        {formatPkr(product.pricePkr * quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="p-1 text-[#8E7466] hover:text-[#9E2A2B] transition-colors cursor-pointer"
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

        {items.length > 0 && (
          <div className="p-6 border-t border-[#C8A252]/20 bg-[#FFFDF9] space-y-3">
            <div className="flex items-center justify-between text-base">
              <span className="text-[#5B4337] font-medium">Estimated Subtotal</span>
              <span className="font-semibold text-xl tabular-nums text-[#2A1912]">
                {formatPkr(subtotalPkr)}
              </span>
            </div>

            <a
              href={buildWhatsAppOrderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1EBE5D] transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>ORDER NOW ON WHATSAPP</span>
            </a>

            <a
              href="#how-to-order"
              onClick={onClose}
              className="w-full inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-[#C8A252]/40 text-[#2A1912] text-xs font-medium hover:bg-[#F2E8DA] transition-colors"
            >
              Add Custom Message &amp; Delivery Date
            </a>
          </div>
        )}
      </aside>
    </div>
  );
};
