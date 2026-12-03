import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { REVIEWS, SALON_INFO } from '../data/salonData';

const EASE = [0.22, 1, 0.36, 1];

export default function Reviews() {
  return (
    <section id="recensioni" className="bg-white py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        {/* Header + Official Google Score */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#9A6B3B] uppercase">
              Recensioni Google
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
              Cosa dicono i nostri clienti.
            </h2>
          </div>

          <div className="inline-flex w-fit items-center gap-3 rounded-xl border border-[#E4E7EC] bg-[#F5F6F8] px-4 py-2.5">
            <span className="inline-flex items-center gap-0.5" aria-hidden="true">
              {[...Array(5)].map((_, idx) => (
                <Star
                  key={idx}
                  className="h-4 w-4 fill-[#9A6B3B] text-[#9A6B3B]"
                />
              ))}
            </span>
            <span className="font-heading text-base font-bold text-[#111315]">
              {SALON_INFO.googleRating}
            </span>
            <span className="text-xs text-[#5A606B]">
              su {SALON_INFO.googleReviewsCount} recensioni Google
            </span>
          </div>
        </div>

        {/* 3 Pearl Grey Review Cards on White (#FFFFFF) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-[#E4E7EC] bg-[#F5F6F8] p-6"
            >
              <div>
                <div
                  className="inline-flex items-center gap-0.5"
                  aria-label={`Valutazione ${review.rating} su 5 stelle`}
                >
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#9A6B3B] text-[#9A6B3B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#111315]">
                  “{review.text}”
                </p>
              </div>

              <div className="mt-6 border-t border-[#E4E7EC] pt-4">
                <p className="font-heading text-base font-semibold text-[#111315]">
                  {review.author}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#5A606B]">
                  {review.service}
                </p>
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
