import React, { useState } from 'react';
import {
  BakeryProduct,
  CAKE_FILTERS,
  CAKES_CATALOG,
  CakeCategory,
  COOKIE_FILTERS,
  COOKIES_CATALOG,
  CookieCategory,
  PASTRIES_CATALOG,
  PASTRY_FILTERS,
  PastryCategory,
} from '../data/catalog';
import { CrownLogo } from './CrownLogo';
import { ProductCard } from './ProductCard';

interface CatalogSectionsProps {
  onAddToTray: (product: BakeryProduct) => void;
  onInspect: (product: BakeryProduct) => void;
}

export const CatalogSections: React.FC<CatalogSectionsProps> = ({
  onAddToTray,
  onInspect,
}) => {
  const [activeCakeFilter, setActiveCakeFilter] = useState<CakeCategory>('all');
  const [activePastryFilter, setActivePastryFilter] = useState<PastryCategory>('all');
  const [activeCookieFilter, setActiveCookieFilter] = useState<CookieCategory>('all');

  const filteredCakes =
    activeCakeFilter === 'all'
      ? CAKES_CATALOG
      : CAKES_CATALOG.filter((cake) => cake.categories.includes(activeCakeFilter));

  const filteredPastries =
    activePastryFilter === 'all'
      ? PASTRIES_CATALOG
      : PASTRIES_CATALOG.filter((item) => item.categories.includes(activePastryFilter));

  const filteredCookies =
    activeCookieFilter === 'all'
      ? COOKIES_CATALOG
      : COOKIES_CATALOG.filter((item) => item.categories.includes(activeCookieFilter));

  return (
    <>
      {/* SECTION: OUR CAKES (#cakes) */}
      <section id="cakes" className="py-20 sm:py-24 px-5 sm:px-8 bg-[#FAF7F0]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center gap-3 text-xs tracking-[0.22em] uppercase text-[#8F6B24] font-medium">
              <span className="h-px w-8 bg-[#C8A252]/50" aria-hidden="true" />
              <CrownLogo size="sm" />
              <span className="h-px w-8 bg-[#C8A252]/50" aria-hidden="true" />
            </div>

            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-[#2A1912] tracking-tight text-balance">
              Our Cakes
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#5B4337] leading-relaxed">
              Chocolate, Strawberry, Red Velvet, Birthday, Wedding, and Premium Designer Cakes
              crafted to order · Rs. 5,000 – Rs. 10,000.
            </p>
          </div>

          {/* Cake Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter cakes by category"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {CAKE_FILTERS.map((filter) => {
              const isActive = activeCakeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCakeFilter(filter.id)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A252] ${
                    isActive
                      ? 'bg-[#2A1912] text-[#E8CF92] shadow-sm'
                      : 'bg-[#F2E8DA] text-[#4F372C] hover:bg-[#E7D8C3] hover:text-[#2A1912] border border-[#C8A252]/25'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Cakes Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
            {filteredCakes.map((cake) => (
              <ProductCard
                key={cake.id}
                product={cake}
                onAddToTray={onAddToTray}
                onInspect={onInspect}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: PASTRIES (#pastries) */}
      <section
        id="pastries"
        className="py-20 sm:py-24 px-5 sm:px-8 bg-[#F6E4E1]/55 border-y border-[#C8A252]/20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center gap-3 text-xs tracking-[0.22em] uppercase text-[#8F6B24] font-medium">
              <span className="h-px w-8 bg-[#C8A252]/50" aria-hidden="true" />
              <span>French Viennoiserie &amp; Slices</span>
              <span className="h-px w-8 bg-[#C8A252]/50" aria-hidden="true" />
            </div>

            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-[#2A1912] tracking-tight text-balance">
              Pastries
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#5B4337] leading-relaxed">
              Flaky croissants, chocolate pastries, Chantilly cream slices, fresh fruit, and
              special designer pastries · Rs. 500 – Rs. 2,000.
            </p>
          </div>

          {/* Pastry Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter pastries by category"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {PASTRY_FILTERS.map((filter) => {
              const isActive = activePastryFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePastryFilter(filter.id)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A252] ${
                    isActive
                      ? 'bg-[#2A1912] text-[#E8CF92] shadow-sm'
                      : 'bg-[#FFFDF9] text-[#4F372C] hover:bg-[#F2E8DA] hover:text-[#2A1912] border border-[#C8A252]/25'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Pastries Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {filteredPastries.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onAddToTray={onAddToTray}
                onInspect={onInspect}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: COOKIES (#cookies) */}
      <section id="cookies" className="py-20 sm:py-24 px-5 sm:px-8 bg-[#F2E8DA]/60">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center gap-3 text-xs tracking-[0.22em] uppercase text-[#8F6B24] font-medium">
              <span className="h-px w-8 bg-[#C8A252]/50" aria-hidden="true" />
              <span>Biscuiterie Royale</span>
              <span className="h-px w-8 bg-[#C8A252]/50" aria-hidden="true" />
            </div>

            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-[#2A1912] tracking-tight text-balance">
              Cookies
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#5B4337] leading-relaxed">
              Chocolate chip, cultured French butter, double chocolate, premium assorted gift
              boxes, and spiced heritage cookies · Rs. 500 – Rs. 1,200.
            </p>
          </div>

          {/* Cookie Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter cookies by category"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {COOKIE_FILTERS.map((filter) => {
              const isActive = activeCookieFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCookieFilter(filter.id)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A252] ${
                    isActive
                      ? 'bg-[#2A1912] text-[#E8CF92] shadow-sm'
                      : 'bg-[#FFFDF9] text-[#4F372C] hover:bg-[#FAF7F0] hover:text-[#2A1912] border border-[#C8A252]/25'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Cookies Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {filteredCookies.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onAddToTray={onAddToTray}
                onInspect={onInspect}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
