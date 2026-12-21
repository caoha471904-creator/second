import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/products';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12 pb-6 border-b border-[#E7E5E0]">
        <div>
          <p className="text-[12px] font-medium tracking-[0.16em] text-[#8B5A2B] mb-2">
            Client Notes
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] tracking-[-0.015em]">
            Carried every day
          </h2>
        </div>

        <div className="flex items-center gap-2.5 text-sm text-[#57534E]">
          <div className="flex items-center gap-0.5" aria-label="4.9 out of 5 stars">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-4 h-4 fill-[#8B5A2B] text-[#8B5A2B]" />
            ))}
          </div>
          <span className="tabular-nums font-medium text-[#1C1917]">4.9 / 5</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">979 reviews</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        {CUSTOMER_REVIEWS.map((review) => (
          <article
            key={review.id}
            className="flex flex-col h-full pt-2 pb-6 border-b md:border-b-0 md:border-r last:border-0 border-[#E7E5E0] md:pr-8 last:pr-0"
          >
            <div className="flex items-center gap-0.5 mb-4" aria-label={`${review.rating} stars`}>
              {Array.from({ length: review.rating }).map((_, idx) => (
                <Star key={idx} className="w-3.5 h-3.5 fill-[#8B5A2B] text-[#8B5A2B]" />
              ))}
            </div>

            <p className="text-[14.5px] leading-[1.75] text-[#292524] mb-6 flex-1">
              “{review.comment}”
            </p>

            <div className="mt-auto">
              <p className="text-[14px] font-semibold text-[#1C1917]">{review.author}</p>
              <p className="text-[12px] text-[#78716C] mt-0.5">
                {review.city} <span aria-hidden="true">·</span> {review.productName}
              </p>
              <p className="text-[11.5px] text-[#A8A29E] mt-0.5">{review.date}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
