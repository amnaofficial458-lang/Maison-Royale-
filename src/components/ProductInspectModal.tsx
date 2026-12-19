import React from 'react';
import { X, Plus, MessageCircle, ImagePlus } from 'lucide-react';
import { BakeryProduct, buildProductWhatsAppUrl, formatPkr } from '../data/catalog';
import { CrownLogo } from './CrownLogo';

interface ProductInspectModalProps {
  product: BakeryProduct | null;
  onClose: () => void;
  onAddToTray: (product: BakeryProduct) => void;
}

export const ProductInspectModal: React.FC<ProductInspectModalProps> = ({
  product,
  onClose,
  onAddToTray,
}) => {
  if (!product) return null;

  const showPlaceholder = product.isPlaceholderPhoto || !product.image;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="fixed inset-0 bg-[#1B0F0A]/65 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-3xl bg-[#FAF7F0] rounded-2xl border border-[#C8A252]/35 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-[#FAF7F0]/95 text-[#2A1912] hover:bg-[#F2E8DA] border border-[#C8A252]/25 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Full uncropped original photo */}
        <div className="md:col-span-6 bg-[#F5EDE1] p-5 flex items-center justify-center min-h-[280px] sm:min-h-[360px]">
          {!showPlaceholder && product.image ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="max-h-[380px] w-full object-contain rounded-xl"
            />
          ) : (
            <div className="w-full h-full min-h-[260px] rounded-xl bg-gradient-to-br from-[#F6E4E1] via-[#FAF7F0] to-[#F2E8DA] border border-dashed border-[#C8A252]/50 flex flex-col items-center justify-center p-6 text-center">
              <CrownLogo size="md" />
              <ImagePlus className="w-6 h-6 text-[#8F6B24] mt-3" />
              <p className="mt-2 font-display text-lg font-semibold text-[#2A1912]">
                {product.name}
              </p>
              <p className="mt-1 text-xs text-[#6E5346]">
                {product.placeholderLabel || 'Temporary Placeholder — Replace With Your Photo'}
              </p>
            </div>
          )}
        </div>

        {/* Tasting & Order Details */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#FFFDF9]">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#8F6B24] font-medium">
              {product.categoryLabel}
            </p>
            <h3 className="mt-2 font-display text-3xl font-semibold text-[#2A1912] leading-tight">
              {product.name}
            </h3>
            <p className="mt-2 text-xs text-[#6E5346]">
              {product.servingInfo} · {product.subtitle}
            </p>
            <p className="mt-4 text-sm text-[#5B4337] leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="pt-5 border-t border-[#C8A252]/20 space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-wider text-[#6E5346]">
                Price (PKR)
              </span>
              <span className="text-2xl font-semibold text-[#2A1912] tabular-nums">
                {formatPkr(product.pricePkr)}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={buildProductWhatsAppUrl(product.name, product.pricePkr)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#2A1912] text-[#E8CF92] text-xs font-semibold hover:bg-[#3E261C] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onAddToTray(product);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#C8A252]/40 bg-[#F2E8DA] text-[#2A1912] text-xs font-medium hover:bg-[#E8CF92] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add to Tray</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
