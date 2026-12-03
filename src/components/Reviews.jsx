import { Quote, Star } from 'lucide-react';
import { REVIEWS, SALON_INFO } from '../data/salonData';

export default function Reviews() {
  return (
    <section
      id="recensioni"
      className="border-t border-[#E5DFD5] bg-[#FAF8F5] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#B8925A] uppercase">
              Recensioni Clienti
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.12] font-medium text-[#1C1B1A] sm:text-4xl lg:text-5xl">
              Le parole di chi sceglie il nostro{' '}
              <em className="italic text-[#B8925A]">studio</em>.
            </h2>
          </div>

          {/* Google Rating Summary Pill */}
          <div className="inline-flex w-fit items-center gap-3 rounded-full border border-[#E5DFD5] bg-[#F2EDE4] px-5 py-2.5">
            <span className="inline-flex items-center gap-0.5 text-[#B8925A]" aria-hidden="true">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} className="h-4 w-4 fill-[#B8925A] text-[#B8925A]" />
              ))}
            </span>
            <span className="text-sm font-semibold text-[#1C1B1A]">
              {SALON_INFO.googleRating}
            </span>
            <span className="text-xs text-[#6E6A63]">
              ({SALON_INFO.googleReviewsCount} recensioni su Google)
            </span>
          </div>
        </div>

        {/* 3 Sand Review Cards (1 col mobile, 2 cols tablet, 3 cols desktop) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E5DFD5] bg-[#F2EDE4] p-7 sm:p-8 transition-colors hover:border-[#B8925A]/60"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="inline-flex items-center gap-1"
                    aria-label={`Valutazione ${review.rating} su 5 stelle`}
                  >
                    {[...Array(review.rating)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#B8925A] text-[#B8925A]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-[#B8925A]/45" aria-hidden="true" />
                </div>

                <p className="mt-5 text-[15px] leading-relaxed text-[#1C1B1A]/90">
                  “{review.text}”
                </p>
              </div>

              <div className="mt-7 border-t border-[#E5DFD5] pt-4">
                <p className="font-serif text-xl font-semibold text-[#1C1B1A]">
                  {review.author}
                </p>
                <div className="mt-0.5 flex items-center justify-between gap-2 text-xs text-[#6E6A63]">
                  <span className="font-medium text-[#9E7A45]">{review.service}</span>
                  <span>{review.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Editorial Dark Contrast Banner CTA */}
        <div className="mt-16 overflow-hidden rounded-2xl bg-[#141413] px-6 py-10 text-[#FAF8F5] sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:px-14">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#B8925A] uppercase">
              Prima Visita in Atelier
            </p>
            <h3 className="mt-2 font-serif text-3xl leading-tight font-medium sm:text-4xl">
              Desideri una consulenza <em className="italic text-[#B8925A]">personalizzata</em>?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF8F5]/70">
              Scrivici su WhatsApp per verificare la disponibilità: ti risponderemo
              rapidamente con le fasce orarie più comode per te.
            </p>
          </div>
          <div className="mt-6 lg:mt-0 lg:shrink-0">
            <a
              href="#prenota"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#B8925A] px-8 py-3 text-sm font-medium tracking-wide text-[#FAF8F5] transition-colors hover:bg-[#9E7A45]"
            >
              Richiedi Appuntamento
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
