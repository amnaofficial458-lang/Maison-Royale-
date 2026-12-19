import React from 'react';
import { Star } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../data/catalog';

export const ReviewsSection: React.FC = () => {
  const featuredReviews = SAMPLE_REVIEWS.slice(0, 2);
  const gridReviews = SAMPLE_REVIEWS.slice(2, 10);

  return (
    <section
      id="reviews"
      className="py-20 sm:py-24 px-5 sm:px-8 bg-[#FAF7F0] border-t border-[#C8A252]/20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-3 text-xs tracking-[0.22em] uppercase text-[#8F6B24] font-medium">
            <span className="h-px w-8 bg-[#C8A252]/50" aria-hidden="true" />
            <span>Guest Reviews</span>
            <span className="h-px w-8 bg-[#C8A252]/50" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-[#2A1912] tracking-tight text-balance">
            Customer Reviews
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#5B4337] leading-relaxed">
            Ten sample patron review cards showcasing how your genuine client testimonials will be
            presented once added.
          </p>
          <p className="mt-2 text-xs text-[#8F6B24] font-medium">
            Sample Preview Reviews · Ready to replace with verified customer feedback
          </p>
        </div>

        {/* Top 2 Highlight Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
          {featuredReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between p-7 sm:p-8 rounded-2xl bg-[#FFFDF9] border border-[#C8A252]/25 shadow-[0_8px_28px_rgba(42,25,18,0.05)]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#C8A252] text-[#C8A252]" />
                    ))}
                  </div>
                  <span className="text-xs text-[#6E5346]">Sample Review</span>
                </div>

                <blockquote className="mt-5 font-display text-2xl text-[#2A1912] leading-snug italic">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-[#C8A252]/15 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-[#2A1912]">{review.name}</span>
                <span className="text-xs text-[#8F6B24] font-medium">{review.occasion}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Remaining 8 Cards (10 Review Cards Total) */}
        <div className="mt-6 sm:mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {gridReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between p-6 rounded-2xl bg-[#FFFDF9] border border-[#C8A252]/20 shadow-[0_6px_20px_rgba(42,25,18,0.04)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-[#C8A252] text-[#C8A252]" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#6E5346]">Sample</span>
                </div>

                <blockquote className="mt-4 text-sm text-[#4F372C] leading-relaxed">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#C8A252]/15">
                <p className="text-sm font-semibold text-[#2A1912]">{review.name}</p>
                <p className="mt-0.5 text-xs text-[#8F6B24]">{review.occasion}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
