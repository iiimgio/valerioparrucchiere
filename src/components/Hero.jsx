import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Phone } from 'lucide-react';
import { SALON_IMAGES, SALON_INFO } from '../data/salonData';
import { getLiveOpeningStatus } from '../utils/openingHours';
import { assetUrl } from '../utils/assetUrl';

const EASE = [0.16, 1, 0.3, 1];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

export default function Hero() {
  const heroRef = useRef(null);
  const [liveStatus, setLiveStatus] = useState(() => getLiveOpeningStatus());

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-14, 24]);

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
      className="relative overflow-hidden bg-[#FAF9F6] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Mono eyebrow with live status dot */}
            <motion.p
              variants={itemVariants}
              aria-live="polite"
              className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.14em] text-[#57534E] uppercase sm:text-xs"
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
                <span className="text-[#121211]">{liveStatus.heroLabel}</span>
              </span>
              <span aria-hidden="true">•</span>
              <span>
                {SALON_INFO.googleRatingCompact} Google ({SALON_INFO.googleReviewsCount})
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="hidden sm:inline">Corso della Giovecca 185/B, Ferrara</span>
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="mt-8 font-heading text-4xl leading-[1.05] font-semibold tracking-[-0.03em] text-[#121211] sm:text-6xl lg:text-[64px]"
            >
              Taglio sartoriale e cura della barba nel cuore di Ferrara.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-7 max-w-xl text-base leading-relaxed text-[#57534E] sm:text-lg"
            >
              Precisione artigianale, attenzione ai dettagli e consulenza su misura per lo
              stile di ogni uomo.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.a
                href={SALON_INFO.phoneHref}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#121211] px-7 py-3 text-[13px] font-medium tracking-[0.1em] text-[#FAF9F6] uppercase transition-colors duration-500 hover:bg-[#9E7240] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7240]"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                Prenota al {SALON_INFO.phoneShort}
              </motion.a>

              <motion.a
                href="#servizi"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm border border-[#121211] bg-transparent px-7 py-3 text-[13px] font-medium tracking-[0.1em] text-[#121211] uppercase transition-colors duration-500 hover:bg-[#121211] hover:text-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7240]"
              >
                Esplora i Servizi
                <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </motion.a>
            </motion.div>

            <motion.dl
              variants={itemVariants}
              className="mt-12 grid grid-cols-1 gap-4 border-t border-[#E2DDD5] pt-6 font-mono text-[11px] tracking-[0.14em] text-[#57534E] uppercase sm:grid-cols-3"
            >
              <div>{SALON_INFO.streetShort}</div>
              <div>Su appuntamento</div>
              <div>Carte e Pagamenti NFC</div>
            </motion.dl>
          </motion.div>

          {/* Gallery-framed portrait with fine VP seal */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="relative"
            >
              <div className="rounded-sm border border-[#E2DDD5] bg-[#F2EFE9] p-2">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#F2EFE9]">
                  <motion.img
                    style={{ y: imageY }}
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1.05 }}
                    transition={{ duration: 1.2, ease: EASE }}
                    src={assetUrl(SALON_IMAGES.hero.local)}
                    onError={handleImageError}
                    alt={SALON_IMAGES.hero.alt}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-center will-change-transform"
                  />
                </div>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -left-4 z-10 flex h-24 w-24 items-center justify-center rounded-full border border-[#E2DDD5] bg-[#FAF9F6] sm:-bottom-7 sm:-left-7"
              >
                <motion.svg
                  viewBox="0 0 100 100"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                  className="h-[88px] w-[88px]"
                >
                  <defs>
                    <path
                      id="valerioSealPath"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text
                    fill="#9E7240"
                    fontSize="6.6"
                    fontWeight="500"
                    letterSpacing="1.5"
                    fontFamily="JetBrains Mono, ui-monospace, monospace"
                  >
                    <textPath href="#valerioSealPath" startOffset="0%">
                      VALERIO PARRUCCHIERE • CORSO DELLA GIOVECCA • FERRARA •
                    </textPath>
                  </text>
                </motion.svg>
                <span className="absolute font-heading text-sm font-bold tracking-[0.08em] text-[#121211]">
                  VP
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
