import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { REVIEWS, SALON_INFO } from '../data/salonData';

const EASE = [0.16, 1, 0.3, 1];

function ReviewBody({ review }) {
  return (
    <figure className="flex h-full flex-col">
      <span
        aria-hidden="true"
        className="font-heading text-7xl leading-none font-semibold text-[#9E7240]"
      >
        “
      </span>
      <blockquote className="-mt-3 text-base leading-relaxed text-[#121211]">
        {review.text}
      </blockquote>
      <figcaption className="mt-6 border-t border-[#E2DDD5] pt-4">
        <p className="font-heading text-base font-semibold tracking-[-0.03em] text-[#121211]">
          {review.author}
        </p>
        <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#57534E] uppercase">
          {review.service}
        </p>
      </figcaption>
    </figure>
  );
}

export default function Reviews() {
  const [activeSlide, setActiveSlide] = useState(0);

  const handleDragEnd = (_event, info) => {
    if (info.offset.x < -45) {
      setActiveSlide((prev) => (prev + 1) % REVIEWS.length);
    } else if (info.offset.x > 45) {
      setActiveSlide((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
    }
  };

  return (
    <section
      id="recensioni"
      className="border-y border-[#E2DDD5] bg-[#F2EFE9] py-24 lg:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.14em] text-[#9E7240] uppercase">
              06 / Recensioni Google
            </p>
            <h2 className="mt-5 font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.03em] text-[#121211] sm:text-4xl lg:text-5xl">
              Cosa dicono i nostri clienti.
            </h2>
          </div>

          <p className="font-mono text-xs tracking-[0.14em] text-[#57534E] uppercase">
            <span className="text-lg font-medium text-[#121211]">
              {SALON_INFO.googleRating}
            </span>
            <span className="mx-2 text-[#E2DDD5]">|</span>
            {SALON_INFO.googleReviewsCount} recensioni
          </p>
        </div>

        {/* Desktop / tablet: open columns separated by hairlines */}
        <div className="mt-14 hidden grid-cols-3 divide-x divide-[#E2DDD5] border-t border-[#E2DDD5] md:grid">
          {REVIEWS.map((review) => (
            <motion.div
              key={review.id}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="px-8 pt-8 first:pl-0 last:pr-0"
            >
              <ReviewBody review={review} />
            </motion.div>
          ))}
        </div>

        {/* Mobile: touch-swipe carousel with dots */}
        <div className="mt-10 border-t border-[#E2DDD5] pt-6 md:hidden">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={REVIEWS[activeSlide].id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="min-h-[260px] cursor-grab active:cursor-grabbing"
              >
                <ReviewBody review={REVIEWS[activeSlide]} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            role="tablist"
            aria-label="Seleziona recensione"
            className="mt-4 flex items-center justify-center gap-2"
          >
            {REVIEWS.map((review, index) => {
              const isCurrent = index === activeSlide;
              return (
                <button
                  key={review.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Recensione ${index + 1} di ${REVIEWS.length}`}
                  onClick={() => setActiveSlide(index)}
                  className="inline-flex h-9 w-9 items-center justify-center"
                >
                  <span
                    className={`h-px transition-all duration-500 ${
                      isCurrent ? 'w-8 bg-[#9E7240]' : 'w-4 bg-[#57534E]/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 flex justify-center md:justify-start">
          <motion.a
            href={SALON_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#121211] px-6 py-3 text-[13px] font-medium tracking-[0.1em] text-[#121211] uppercase transition-colors duration-500 hover:bg-[#121211] hover:text-[#FAF9F6]"
          >
            Leggi tutte le {SALON_INFO.googleReviewsCount} recensioni su Google
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
