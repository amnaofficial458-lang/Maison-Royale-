import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CrownLogo } from './CrownLogo';
import { CAKES_CATALOG, PASTRIES_CATALOG, COOKIES_CATALOG } from '../data/catalog';

const COLLECTION_GATEWAYS = [
  {
    id: 'cakes',
    href: '#cakes',
    index: 'I',
    eyebrow: `${CAKES_CATALOG.length} Signature Designs`,
    title: 'Our Cakes',
    range: 'Rs. 5,000 – Rs. 10,000',
    description:
      'Velvety chocolate ganache, delicate floral wedding tiers, birthday centrepieces, and fresh cream gateaux handcrafted to order.',
    cta: 'Explore Cakes',
    surface: 'bg-[#FCFDFE]',
  },
  {
    id: 'pastries',
    href: '#pastries',
    index: 'II',
    eyebrow: `${PASTRIES_CATALOG.length} Artisan Creations`,
    title: 'Pastries',
    range: 'Rs. 500 – Rs. 2,000',
    description:
      'Flaky butter croissants, rich cocoa slices, Chantilly cream layers, and designer fruit patisserie baked fresh every morning.',
    cta: 'Explore Pastries',
    surface: 'bg-[#F0F6FA]',
  },
  {
    id: 'cookies',
    href: '#cookies',
    index: 'III',
    eyebrow: `${COOKIES_CATALOG.length} Gourmet Selections`,
    title: 'Cookies',
    range: 'Rs. 500 – Rs. 1,200',
    description:
      'Golden brown-butter chocolate chip, double dark couverture, ribbon-tied butter sablés, and luxury gift boxes.',
    cta: 'Explore Cookies',
    surface: 'bg-[#F8F5EF]',
  },
];

const ATELIER_PILLARS = [
  {
    num: '01',
    title: 'Crafted Fresh to Order',
    text: 'Every sponge, ganache, and batch of cookies is prepared specifically for your celebration—never rushed, never mass-produced.',
  },
  {
    num: '02',
    title: 'Timeless French Elegance',
    text: 'Inspired by classic Parisian patisseries, finished with champagne-gold details, hand-piped florals, and refined balance.',
  },
  {
    num: '03',
    title: 'Personal WhatsApp Service',
    text: 'From flavour advice to custom inscriptions and delivery timing, our patisserie team welcomes every order personally.',
  },
];

export const BrandStorySection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 px-5 sm:px-8 bg-powder-salon border-b border-[#C6A464]/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* About Maison Royale Editorial Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-4xl mx-auto p-8 sm:p-12 rounded-[2rem] bg-[#FCFDFE] border border-[#C6A464]/40 shadow-[0_18px_50px_rgba(16,33,54,0.06)] text-center"
        >
          {/* Delicate inner hairline frame */}
          <div
            className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-[1.5rem] border border-[#DCE7EF]"
            aria-hidden="true"
          />

          <div className="relative">
            <div className="royal-ornament-bar text-xs tracking-[0.22em] uppercase text-[#947233] font-medium">
              <span className="royal-ornament-line" aria-hidden="true" />
              <CrownLogo size="sm" />
              <span className="royal-ornament-line" aria-hidden="true" />
            </div>

            <p className="mt-3 text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#947233] font-medium">
              About Maison Royale
            </p>

            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#102136] tracking-tight text-balance">
              The Art of Royal Pâtisserie
            </h2>

            <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base text-[#3D526B] leading-relaxed">
              At <strong className="font-semibold text-[#102136]">Maison Royale</strong>, we believe
              the finest desserts do more than delight the palate—they hold the warmth of laughter
              around a birthday table, the quiet grace of a wedding toast, and the joy of sharing a
              gift wrapped in champagne-gold ribbon.
            </p>

            <p className="mt-4 font-display italic text-lg sm:text-xl text-[#947233]">
              “Where Every Bite Feels Royal.”
            </p>
          </div>
        </motion.div>

        {/* Three Interactive Royal Collection Gateways */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {COLLECTION_GATEWAYS.map((item, idx) => (
            <motion.a
              key={item.id}
              href={item.href}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`royal-card group rounded-[1.5rem] p-7 sm:p-8 flex flex-col justify-between ${item.surface} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A464]`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#C6A464]/25">
                  <span className="font-display italic text-2xl font-semibold text-[#C6A464]">
                    {item.index}.
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#947233] font-medium">
                    {item.eyebrow}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl font-semibold text-[#102136]">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs font-medium text-[#5C6F84] tabular-nums">
                  {item.range}
                </p>

                <p className="mt-4 text-sm text-[#3D526B] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-[#DCE7EF] flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-[#102136] group-hover:text-[#947233] transition-colors">
                <span className="tracking-wide uppercase">{item.cta}</span>
                <span className="w-8 h-8 rounded-full border border-[#C6A464]/45 flex items-center justify-center group-hover:bg-[#102136] group-hover:text-[#E6CFA0] group-hover:border-[#102136] transition-colors">
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Three Numbered Craft Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 pt-12 border-t border-[#C6A464]/30 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {ATELIER_PILLARS.map((pillar) => (
            <div key={pillar.title} className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] text-[#947233] font-semibold">
                <span className="royal-diamond" aria-hidden="true" />
                <span className="font-display text-base">{pillar.num}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#102136]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm text-[#3D526B] leading-relaxed">
                {pillar.text}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
