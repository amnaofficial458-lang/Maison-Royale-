import React, { useState } from 'react';
import { Plus, Check, Eye, MessageCircle, ImagePlus } from 'lucide-react';
import { BakeryProduct, buildProductWhatsAppUrl, formatPkr } from '../data/catalog';
import { CrownLogo } from './CrownLogo';

interface ProductCardProps {
  product: BakeryProduct;
  onAddToTray: (product: BakeryProduct) => void;
  onInspect: (product: BakeryProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToTray,
  onInspect,
}) => {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToTray(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const showPlaceholder = product.isPlaceholderPhoto || !product.image || imgError;

  return (
    <article className="royal-card group flex flex-col rounded-[1.5rem] overflow-hidden">
      {/* Uncropped Pearl & Soft Ivory Mat Frame — preserves original photo quality & proportions */}
      <div
        onClick={() => onInspect(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onInspect(product);
          }
        }}
        aria-label={`Inspect ${product.name}`}
        className="relative aspect-[4/4] w-full bg-gradient-to-b from-[#F2F6F9] to-[#F8F5EF] p-3.5 flex items-center justify-center overflow-hidden cursor-pointer border-b border-[#C6A464]/20 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C6A464]"
      >
        <div className="w-full h-full rounded-[1rem] p-1.5 bg-[#FCFDFE] border border-[#C6A464]/25 flex items-center justify-center overflow-hidden shadow-[inset_0_1px_4px_rgba(16,33,54,0.04)]">
          {!showPlaceholder && product.image ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain rounded-[0.75rem] transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full rounded-[0.75rem] bg-gradient-to-br from-[#E9F1F6] via-[#FCFDFE] to-[#F8F5EF] border border-dashed border-[#C6A464]/55 flex flex-col items-center justify-center p-5 text-center">
              <CrownLogo size="md" />
              <ImagePlus className="w-5 h-5 text-[#947233] mt-3" />
              <p className="mt-2 font-display text-base font-semibold text-[#102136]">
                {product.name}
              </p>
              <p className="mt-1 text-xs text-[#5C6F84] leading-relaxed max-w-[220px]">
                {product.placeholderLabel || 'Temporary Placeholder — Awaiting Your Product Photo'}
              </p>
            </div>
          )}
        </div>

        {!showPlaceholder && (
          <span className="pointer-events-none absolute bottom-5 right-5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#102136]/88 text-[#F2E2BA] text-xs font-medium border border-[#C6A464]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-md">
            <Eye className="w-3.5 h-3.5 text-[#E6CFA0]" />
            <span>View</span>
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4 bg-[#FCFDFE]">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium">
            <span className="text-[#947233] uppercase tracking-[0.12em]">
              {product.categoryLabel}
            </span>
            <span className="text-[#5C6F84]">{product.servingInfo}</span>
          </div>

          <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#102136] leading-snug">
            {product.name}
          </h3>

          <p className="mt-2 text-sm text-[#3D526B] leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* PKR Price + Custom Royal Buttons */}
        <div className="pt-4 border-t border-[#C6A464]/22 space-y-3.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#5C6F84] font-medium">
              Price
            </span>
            <span className="font-display text-2xl font-bold text-[#102136] tabular-nums">
              {formatPkr(product.pricePkr)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={buildProductWhatsAppUrl(product.name, product.pricePkr)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal-navy flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A464]"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0 text-[#E6CFA0]" />
              <span>Order on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleAdd}
              title="Add to Order Tray"
              aria-label={`Add ${product.name} to Order Tray`}
              className={`inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A464] ${
                justAdded ? 'btn-royal-gold' : 'btn-royal-pearl'
              }`}
            >
              {justAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5 text-[#947233]" />}
              <span>{justAdded ? 'Added' : 'Tray'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
