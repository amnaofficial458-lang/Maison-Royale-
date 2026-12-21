import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../data/catalog';

export const ReviewsSection: React.FC = () => {
  const featuredReviews = SAMPLE_REVIEWS.slice(0, 2);
  const gridReviews = SAMPLE_REVIEWS.slice(2, 10);

  return (
    <section
      id="reviews"
      className="py-20 sm:py-24 px-5 sm:px-8 bg-powder-salon border-t border-[#C6A464]/28"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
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
            <span>Guest Reviews</span>
            <span className="royal-diamond" aria-hidden="true" />
            <span className="royal-ornament-line" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-[#102136] tracking-tight text-balance">
            Customer Reviews
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#3D526B] leading-relaxed">
            Ten sample patron review cards showcasing how your genuine client testimonials will be
            presented once added.
          </p>
          <p className="mt-2 text-xs text-[#947233] font-medium">
            Sample Preview Reviews · Ready to replace with verified customer feedback
          </p>
        </motion.div>

        {/* Top 2 Spotlight Review Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
          {featuredReviews.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="royal-card flex flex-col justify-between p-7 sm:p-9 rounded-[1.5rem]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#DCE7EF]">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C6A464] text-[#C6A464]" />
                    ))}
                  </div>
                  <span className="text-xs text-[#5C6F84]">Sample Review</span>
                </div>

                <blockquote className="mt-5 font-display text-2xl text-[#102136] leading-snug italic">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-[#C6A464]/22 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-[#102136]">{review.name}</span>
                <span className="text-xs text-[#947233] font-medium">{review.occasion}</span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Remaining 8 Review Cards (10 Total) */}
        <div className="mt-6 sm:mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {gridReviews.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (idx % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="royal-card flex flex-col justify-between p-6 rounded-[1.25rem]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C6A464] text-[#C6A464]" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#5C6F84]">Sample</span>
                </div>

                <blockquote className="mt-4 text-sm text-[#3D526B] leading-relaxed">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#C6A464]/20">
                <p className="text-sm font-semibold text-[#102136]">{review.name}</p>
                <p className="mt-0.5 text-xs text-[#947233]">{review.occasion}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
