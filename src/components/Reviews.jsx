import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { REVIEWS, SALON_INFO } from '../data/salonData';

const EASE = [0.22, 1, 0.36, 1];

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
    <section id="recensioni" className="bg-white py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10"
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

        {/* Desktop 3-Column Grid with Spotlight Hover */}
        <div className="mt-10 hidden grid-cols-3 gap-5 md:grid">
          {REVIEWS.map((review) => (
            <motion.article
              key={review.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="flex flex-col justify-between rounded-xl border border-[#E4E7EC] bg-[#F5F6F8] p-6 transition-all hover:border-[#9A6B3B] hover:bg-white hover:shadow-[0_12px_30px_rgba(17,19,21,0.06)]"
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
            </motion.article>
          ))}
        </div>

        {/* Mobile Touch-Swipe Carousel with Clickable Dot Indicators */}
        <div className="mt-8 md:hidden">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.article
                key={REVIEWS[activeSlide].id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="flex min-h-[220px] cursor-grab flex-col justify-between rounded-xl border border-[#E4E7EC] bg-[#F5F6F8] p-6 active:cursor-grabbing"
              >
                <div>
                  <div
                    className="inline-flex items-center gap-0.5"
                    aria-label={`Valutazione ${REVIEWS[activeSlide].rating} su 5 stelle`}
                  >
                    {[...Array(REVIEWS[activeSlide].rating)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#9A6B3B] text-[#9A6B3B]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#111315]">
                    “{REVIEWS[activeSlide].text}”
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E4E7EC] pt-4">
                  <p className="font-heading text-base font-semibold text-[#111315]">
                    {REVIEWS[activeSlide].author}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#5A606B]">
                    {REVIEWS[activeSlide].service}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Clickable Dots */}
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
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isCurrent ? 'w-6 bg-[#9A6B3B]' : 'w-2 bg-[#E4E7EC]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Secondary CTA to Google Maps Reviews */}
        <div className="mt-8 flex justify-center md:justify-start">
          <motion.a
            href={SALON_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E4E7EC] bg-white px-5 py-2.5 text-sm font-medium text-[#111315] transition-colors hover:border-[#9A6B3B] hover:text-[#9A6B3B]"
          >
            Leggi tutte le {SALON_INFO.googleReviewsCount} recensioni su Google
            <ExternalLink className="h-4 w-4 text-[#9A6B3B]" aria-hidden="true" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
