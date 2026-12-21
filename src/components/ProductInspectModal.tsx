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
        className="fixed inset-0 bg-[#0D1B2C]/60 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-3xl bg-[#FCFDFE] rounded-2xl border border-[#C6A464]/50 shadow-[0_28px_70px_rgba(13,27,44,0.35)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Top champagne-gold accent hairline */}
        <div
          className="absolute top-0 inset-x-0 h-[3px] z-20"
          style={{
            background:
              'linear-gradient(90deg, #947233 0%, #E6CFA0 50%, #947233 100%)',
          }}
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#FCFDFE]/95 text-[#102136] hover:bg-[#E9F1F6] border border-[#C6A464]/45 shadow-sm transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Full uncropped original photo framed in soft powder blue & ivory mat */}
        <div className="md:col-span-6 bg-gradient-to-br from-[#EAF2F7] via-[#F2F6F9] to-[#F8F5EF] p-5 flex items-center justify-center min-h-[280px] sm:min-h-[360px] border-b md:border-b-0 md:border-r border-[#C6A464]/25">
          {!showPlaceholder && product.image ? (
            <div className="w-full h-full flex items-center justify-center rounded-xl bg-[#FCFDFE] p-2.5 border border-[#C6A464]/30 shadow-[0_8px_24px_rgba(16,33,54,0.06)]">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="max-h-[360px] w-full object-contain rounded-lg"
              />
            </div>
          ) : (
            <div className="w-full h-full min-h-[260px] rounded-xl bg-gradient-to-br from-[#E9F1F6] via-[#FCFDFE] to-[#F8F5EF] border border-dashed border-[#C6A464]/60 flex flex-col items-center justify-center p-6 text-center">
              <CrownLogo size="md" />
              <ImagePlus className="w-6 h-6 text-[#947233] mt-3" />
              <p className="mt-2 font-display text-lg font-semibold text-[#102136]">
                {product.name}
              </p>
              <p className="mt-1 text-xs text-[#5C6F84]">
                {product.placeholderLabel || 'Temporary Placeholder — Replace With Your Photo'}
              </p>
            </div>
          )}
        </div>

        {/* Tasting & Order Details */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#FCFDFE]">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="royal-diamond" aria-hidden="true" />
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#947233] font-semibold">
                {product.categoryLabel}
              </p>
            </div>
            <h3 className="mt-2.5 font-display text-3xl font-semibold text-[#102136] leading-tight">
              {product.name}
            </h3>
            <p className="mt-2 text-xs text-[#5C6F84]">
              {product.servingInfo} · {product.subtitle}
            </p>
            <div
              className="mt-4 h-px w-16 bg-gradient-to-r from-[#C6A464] to-transparent"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm text-[#3D526B] leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="pt-5 border-t border-[#C6A464]/30 space-y-3.5">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#5C6F84] font-medium">
                Price (PKR)
              </span>
              <span className="text-2xl font-semibold text-[#102136] tabular-nums">
                {formatPkr(product.pricePkr)}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={buildProductWhatsAppUrl(product.name, product.pricePkr)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-navy flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-semibold"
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
                className="btn-royal-pearl inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#947233]" />
                <span>Add to Tray</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
