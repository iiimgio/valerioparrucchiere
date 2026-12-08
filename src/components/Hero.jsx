import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, MapPin, Phone, Star } from 'lucide-react';
import { SALON_IMAGES, SALON_INFO } from '../data/salonData';
import { getLiveOpeningStatus } from '../utils/openingHours';
import { assetUrl } from '../utils/assetUrl';

const EASE = [0.16, 1, 0.3, 1];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

export default function Hero() {
  const heroRef = useRef(null);
  const [liveStatus, setLiveStatus] = useState(() => getLiveOpeningStatus());

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-10, 18]);

  useEffect(() => {
    const interval = setInterval(() => setLiveStatus(getLiveOpeningStatus()), 60_000);
    return () => clearInterval(interval);
  }, []);

  const handleImageError = (event) => {
    const img = event.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = 'true';
    img.src = SALON_IMAGES.hero.fallback;
  };

  const dotColor = liveStatus.isOpen
    ? 'bg-emerald-600'
    : liveStatus.isLunchBreak
      ? 'bg-amber-500'
      : 'bg-[#57534E]';

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative overflow-hidden border-b border-[#E2DDD5] bg-[#FAF9F6] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Complete, Structured Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Status + Google Rating Bar */}
            <motion.div
              variants={itemVariants}
              aria-live="polite"
              className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 border border-[#E2DDD5] bg-[#F2EFE9]/70 px-3.5 py-2 font-mono text-[11px] tracking-[0.12em] text-[#57534E] uppercase"
            >
              <span className="inline-flex items-center gap-2">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {(liveStatus.isOpen || liveStatus.isLunchBreak) && (
                    <span
                      className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${
                        liveStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-400'
                      }`}
                    />
                  )}
                  <span className={`relative inline-flex h-2 w-2 rounded-full ${dotColor}`} />
                </span>
                <span className="font-medium text-[#121211]">{liveStatus.heroLabel}</span>
              </span>

              <span className="text-[#E2DDD5]" aria-hidden="true">
                |
              </span>

              <span className="inline-flex items-center gap-1.5 text-[#121211]">
                <Star
                  className="h-3.5 w-3.5 fill-[#9E7240] text-[#9E7240]"
                  aria-hidden="true"
                />
                <span>{SALON_INFO.googleRatingCompact}</span>
                <span className="text-[#57534E]">
                  ({SALON_INFO.googleReviewsCount} recensioni)
                </span>
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="mt-7 font-heading text-4xl leading-[1.06] font-semibold tracking-[-0.03em] text-[#121211] sm:text-5xl lg:text-[58px]"
            >
              Taglio maschile e rasatura in Corso della Giovecca.
            </motion.h1>

            {/* Concrete Subtitle */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#57534E] sm:text-[17px]"
            >
              Da Valerio a Ferrara lavoriamo su appuntamento: taglio uomo a forbice e
              macchinetta, regolazione barba con panno caldo e rasatura tradizionale, con
              puntualità e senza attese.
            </motion.p>

            {/* Primary + Secondary CTAs + Quick Maps Link */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <motion.a
                href={SALON_INFO.phoneHref}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#121211] px-7 py-3 text-[13px] font-medium tracking-[0.1em] text-[#FAF9F6] uppercase transition-colors duration-500 hover:bg-[#9E7240] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7240]"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                Prenota al {SALON_INFO.phoneShort}
              </motion.a>

              <motion.a
                href="#servizi"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm border border-[#121211] bg-transparent px-7 py-3 text-[13px] font-medium tracking-[0.1em] text-[#121211] uppercase transition-colors duration-500 hover:bg-[#121211] hover:text-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7240]"
              >
                Servizi e Prezzi
                <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </motion.a>

              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-2 text-xs font-medium tracking-[0.1em] text-[#57534E] uppercase transition-colors hover:text-[#9E7240] sm:ml-1"
              >
                <MapPin className="h-3.5 w-3.5 text-[#9E7240]" strokeWidth={1.5} aria-hidden="true" />
                Indicazioni
              </a>
            </motion.div>

            {/* Structured 3-Column Salon Summary Strip */}
            <motion.div
              variants={itemVariants}
              className="mt-10 grid grid-cols-1 divide-y divide-[#E2DDD5] border-y border-[#E2DDD5] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              <div className="py-4 sm:py-5 sm:pr-5">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#9E7240] uppercase">
                  Dove siamo
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#121211]">
                  {SALON_INFO.streetShort}
                </p>
                <p className="mt-0.5 text-xs text-[#57534E]">44121 Ferrara (FE)</p>
              </div>

              <div className="py-4 sm:px-5 sm:py-5">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#9E7240] uppercase">
                  Orari
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#121211]">
                  Mar–Ven · Sabato
                </p>
                <p className="mt-0.5 text-xs text-[#57534E]">
                  08:30–19:00 · Sab 08:30–16:30
                </p>
              </div>

              <div className="py-4 sm:py-5 sm:pl-5">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#9E7240] uppercase">
                  Listino indicativo
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#121211]">
                  Taglio € 25 · Barba € 16
                </p>
                <p className="mt-0.5 text-xs text-[#57534E]">
                  Taglio + Barba € 38
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Clean Frameless Portrait + Grounded Caption Strip */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#F2EFE9]">
                <motion.img
                  style={{ y: imageY }}
                  initial={{ scale: 1.06 }}
                  animate={{ scale: 1.04 }}
                  transition={{ duration: 1.1, ease: EASE }}
                  src={assetUrl(SALON_IMAGES.hero.local)}
                  onError={handleImageError}
                  alt={SALON_IMAGES.hero.alt}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-center will-change-transform"
                />
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2DDD5] pt-3 font-mono text-[11px] tracking-[0.12em] text-[#57534E] uppercase">
                <span>Valerio Parrucchiere • Ferrara</span>
                <span className="text-[#121211]">Carte, Bancomat & NFC</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
