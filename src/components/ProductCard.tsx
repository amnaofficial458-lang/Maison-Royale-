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
    <article className="group flex flex-col bg-[#FFFDF9] border border-[#C8A252]/25 rounded-2xl overflow-hidden shadow-[0_6px_22px_rgba(42,25,18,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(42,25,18,0.09)]">
      {/* Uncropped Warm Beige Gallery Frame */}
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
        className="relative aspect-[4/4] w-full bg-[#F5EDE1] p-3 flex items-center justify-center overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C8A252]"
      >
        {!showPlaceholder && product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full rounded-xl bg-gradient-to-br from-[#F6E4E1] via-[#FAF7F0] to-[#F2E8DA] border border-dashed border-[#C8A252]/50 flex flex-col items-center justify-center p-6 text-center">
            <CrownLogo size="md" />
            <ImagePlus className="w-5 h-5 text-[#8F6B24] mt-3" />
            <p className="mt-2 font-display text-base font-semibold text-[#2A1912]">
              {product.name}
            </p>
            <p className="mt-1 text-xs text-[#6E5346] leading-relaxed max-w-[220px]">
              {product.placeholderLabel || 'Temporary Placeholder — Awaiting Your Product Photo'}
            </p>
          </div>
        )}

        {!showPlaceholder && (
          <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF7F0]/92 text-[#2A1912] text-xs font-medium border border-[#C8A252]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm">
            <Eye className="w-3.5 h-3.5 text-[#8F6B24]" />
            <span>View</span>
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#8F6B24] font-medium tracking-wide uppercase">
            <span>{product.categoryLabel}</span>
            <span className="text-[#6E5346] normal-case tracking-normal font-normal">
              {product.servingInfo}
            </span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-semibold text-[#2A1912] leading-snug">
            {product.name}
          </h3>

          <p className="mt-2 text-sm text-[#5B4337] leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Price in PKR + Order on WhatsApp + Add to Tray */}
        <div className="pt-4 border-t border-[#C8A252]/18 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs uppercase tracking-wider text-[#6E5346]">
              Price
            </span>
            <span className="text-lg font-semibold text-[#2A1912] tabular-nums">
              {formatPkr(product.pricePkr)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={buildProductWhatsAppUrl(product.name, product.pricePkr)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#2A1912] text-[#E8CF92] hover:bg-[#3E261C] text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A252]"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Order on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleAdd}
              title="Add to Order Tray"
              aria-label={`Add ${product.name} to Order Tray`}
              className={`inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A252] ${
                justAdded
                  ? 'bg-[#C8A252] text-[#2A1912]'
                  : 'bg-[#F2E8DA] text-[#2A1912] hover:bg-[#E8CF92] border border-[#C8A252]/25'
              }`}
            >
              {justAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{justAdded ? 'Added' : 'Tray'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
