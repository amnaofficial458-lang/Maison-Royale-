import React, { useState } from 'react';
import { motion } from 'motion/react';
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
      {/* SECTION: OUR CAKES (#cakes) — Pearl White & Warm Ivory Canvas */}
      <section id="cakes" className="py-20 sm:py-24 px-5 sm:px-8 bg-[#FCFDFE]">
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
              <CrownLogo size="sm" />
              <span className="royal-ornament-line" aria-hidden="true" />
            </div>

            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-[#102136] tracking-tight text-balance">
              Our Cakes
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#3D526B] leading-relaxed">
              Chocolate, Strawberry, Red Velvet, Birthday, Wedding, and Premium Designer Cakes
              crafted to order · Rs. 5,000 – Rs. 10,000.
            </p>
          </motion.div>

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
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A464] ${
                    isActive
                      ? 'bg-[#102136] text-[#F2E2BA] border border-[#C6A464]/60 shadow-[0_8px_20px_rgba(16,33,54,0.18)]'
                      : 'bg-[#F2F6F9] text-[#3D526B] hover:bg-[#E2EDF4] hover:text-[#102136] border border-[#C6A464]/28'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Cakes Grid */}
          <motion.div
            key={activeCakeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8"
          >
            {filteredCakes.map((cake) => (
              <ProductCard
                key={cake.id}
                product={cake}
                onAddToTray={onAddToTray}
                onInspect={onInspect}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION: PASTRIES (#pastries) — Soft Powder Blue Salon */}
      <section
        id="pastries"
        className="py-20 sm:py-24 px-5 sm:px-8 bg-powder-salon border-y border-[#C6A464]/28"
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
              <span>French Viennoiserie &amp; Slices</span>
              <span className="royal-diamond" aria-hidden="true" />
              <span className="royal-ornament-line" aria-hidden="true" />
            </div>

            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-[#102136] tracking-tight text-balance">
              Pastries
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#3D526B] leading-relaxed">
              Flaky croissants, chocolate pastries, Chantilly cream slices, fresh fruit, and
              special designer pastries · Rs. 500 – Rs. 2,000.
            </p>
          </motion.div>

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
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A464] ${
                    isActive
                      ? 'bg-[#102136] text-[#F2E2BA] border border-[#C6A464]/60 shadow-[0_8px_20px_rgba(16,33,54,0.18)]'
                      : 'bg-[#FCFDFE] text-[#3D526B] hover:bg-[#F8F5EF] hover:text-[#102136] border border-[#C6A464]/30'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Pastries Grid */}
          <motion.div
            key={activePastryFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7"
          >
            {filteredPastries.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onAddToTray={onAddToTray}
                onInspect={onInspect}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION: COOKIES (#cookies) — Warm Ivory & Cream Salon */}
      <section id="cookies" className="py-20 sm:py-24 px-5 sm:px-8 bg-ivory-salon">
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
              <span>Biscuiterie Royale</span>
              <span className="royal-diamond" aria-hidden="true" />
              <span className="royal-ornament-line" aria-hidden="true" />
            </div>

            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-[#102136] tracking-tight text-balance">
              Cookies
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#3D526B] leading-relaxed">
              Chocolate chip, cultured French butter, double chocolate, premium assorted gift
              boxes, and spiced heritage cookies · Rs. 500 – Rs. 1,200.
            </p>
          </motion.div>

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
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A464] ${
                    isActive
                      ? 'bg-[#102136] text-[#F2E2BA] border border-[#C6A464]/60 shadow-[0_8px_20px_rgba(16,33,54,0.18)]'
                      : 'bg-[#FCFDFE] text-[#3D526B] hover:bg-[#E9F1F6] hover:text-[#102136] border border-[#C6A464]/30'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Cookies Grid */}
          <motion.div
            key={activeCookieFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7"
          >
            {filteredCookies.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onAddToTray={onAddToTray}
                onInspect={onInspect}
              />
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};
