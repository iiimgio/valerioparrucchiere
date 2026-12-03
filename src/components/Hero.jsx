import { ArrowDownRight, Sparkles, Star } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#141413] pt-20 text-[#FAF8F5]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 lg:min-h-[calc(100svh-5rem)]">
        {/* Left Editorial Column */}
        <div className="relative z-10 flex flex-col justify-center px-5 py-14 sm:px-8 sm:py-20 lg:col-span-7 lg:py-24 lg:pr-14 lg:pl-10">
          {/* Google Rating Badge */}
          <div className="mb-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#B8925A]/35 bg-white/[0.04] px-4 py-2 text-xs sm:text-sm tracking-wide text-[#FAF8F5]/90">
            <span className="inline-flex items-center gap-0.5 text-[#B8925A]" aria-hidden="true">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} className="h-3.5 w-3.5 fill-[#B8925A] text-[#B8925A]" />
              ))}
            </span>
            <span className="font-medium">
              {SALON_INFO.googleRating} su Google
            </span>
            <span className="text-[#FAF8F5]/40">•</span>
            <span className="text-[#FAF8F5]/80">{SALON_INFO.city}</span>
          </div>

          {/* H1 Headline */}
          <h1 className="font-serif text-4xl leading-[1.06] font-medium tracking-tight text-[#FAF8F5] sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            L’arte del <em className="italic font-medium text-[#B8925A]">taglio</em> e del{' '}
            <em className="italic font-medium text-[#B8925A]">colore</em> su misura per te.
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF8F5]/75 sm:text-lg">
            Un atelier contemporaneo dedicato alla bellezza autentica del capello. Ogni
            servizio nasce da una consulenza morfologica dedicata, pigmenti luminosi
            senza ammoniaca e tecniche sartoriali studiate per durare nel tempo.
          </p>

          {/* Dual CTA */}
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#prenota"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#B8925A] px-8 py-3.5 text-sm font-medium tracking-wide text-[#FAF8F5] transition-colors hover:bg-[#9E7A45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8925A]"
            >
              Prenota Appuntamento
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#servizi"
              className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#FAF8F5]/25 px-8 py-3.5 text-sm font-medium tracking-wide text-[#FAF8F5] transition-colors hover:border-[#B8925A] hover:text-[#B8925A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8925A]"
            >
              Esplora il Listino
            </a>
          </div>

          {/* Subtle Editorial Footnote */}
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-7 text-xs tracking-widest text-[#FAF8F5]/60 uppercase">
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-[#B8925A]" aria-hidden="true" />
              Consulenza Sartoriale
            </span>
            <span>Colore Senza Ammoniaca</span>
            <span>Su Appuntamento</span>
          </div>
        </div>

        {/* Right High-Res Vertical Portrait */}
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-auto lg:h-full">
            <img
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85"
              alt="Hair styling editoriale luminoso realizzato da Atelier Aurea Hair Studio"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
            {/* Subtle gradient edge for editorial continuity */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/70 via-transparent to-[#141413]/20 lg:bg-gradient-to-r lg:from-[#141413] lg:via-[#141413]/15 lg:to-transparent"
            />

            {/* Floating Editorial Caption */}
            <div className="absolute right-5 bottom-5 left-5 sm:right-8 sm:bottom-8 sm:left-8 flex items-end justify-between border-t border-white/20 pt-4">
              <div>
                <p className="text-[11px] font-medium tracking-[0.22em] text-[#B8925A] uppercase">
                  Collezione Luce & Forma
                </p>
                <p className="mt-0.5 font-serif text-xl italic text-[#FAF8F5]">
                  Taglio su misura & Gloss naturale
                </p>
              </div>
              <span className="hidden sm:inline-block rounded-full border border-white/25 bg-[#141413]/50 px-3 py-1 text-[11px] tracking-widest text-[#FAF8F5]/85 backdrop-blur-sm uppercase">
                {SALON_INFO.city}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
