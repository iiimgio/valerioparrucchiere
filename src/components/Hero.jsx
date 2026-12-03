import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, CalendarCheck, CreditCard, MapPin, Phone, Star } from 'lucide-react';
import { SALON_IMAGES, SALON_INFO } from '../data/salonData';
import { getLiveOpeningStatus } from '../utils/openingHours';
import { assetUrl } from '../utils/assetUrl';

const EASE = [0.22, 1, 0.36, 1];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

export default function Hero() {
  const heroRef = useRef(null);
  const [liveStatus, setLiveStatus] = useState(() => getLiveOpeningStatus());
  const [isCtaHovered, setIsCtaHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-14, 24]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStatus(getLiveOpeningStatus());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  const handleImageError = (event) => {
    const img = event.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = 'true';
    img.src = SALON_IMAGES.hero.fallback;
  };

  const dotColor = liveStatus.isOpen
    ? 'bg-emerald-500'
    : liveStatus.isLunchBreak
      ? 'bg-amber-500'
      : 'bg-[#5A606B]';

  const pingColor = liveStatus.isOpen
    ? 'bg-emerald-400'
    : liveStatus.isLunchBreak
      ? 'bg-amber-400'
      : '';

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative overflow-hidden bg-white py-12 sm:py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column (7 cols) with Staggered Entrance */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Dynamic Live Status + Google Rating Pill */}
            <motion.div variants={itemVariants}>
              <div
                aria-live="polite"
                className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1.5 rounded-full border border-[#E4E7EC] bg-[#F5F6F8] px-3.5 py-1.5 text-xs font-medium text-[#111315] sm:text-sm"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    {pingColor && (
                      <span
                        className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${pingColor}`}
                      />
                    )}
                    <span
                      className={`relative inline-flex h-2.5 w-2.5 rounded-full ${dotColor}`}
                    />
                  </span>
                  <span className="font-semibold text-[#111315]">
                    {liveStatus.heroLabel}
                  </span>
                </span>

                <span className="text-[#E4E7EC]" aria-hidden="true">
                  •
                </span>

                <span className="inline-flex items-center gap-1 text-[#9A6B3B]">
                  <Star
                    className="h-3.5 w-3.5 fill-[#9A6B3B] text-[#9A6B3B]"
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-[#111315]">
                    {SALON_INFO.googleRatingCompact} su Google
                  </span>
                </span>
              </div>
            </motion.div>

            {/* H1 Headline */}
            <motion.h1
              variants={itemVariants}
              className="mt-6 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-[#111315] sm:text-5xl lg:text-[3.4rem]"
            >
              Taglio sartoriale e cura della barba nel cuore di Ferrara.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#5A606B] sm:text-lg"
            >
              Precisione artigianale, attenzione ai dettagli e consulenza su misura per lo
              stile di ogni uomo.
            </motion.p>

            {/* Linear Action Buttons with Sheen & Phone Micro-Vibration */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.a
                href={SALON_INFO.phoneHref}
                onHoverStart={() => setIsCtaHovered(true)}
                onHoverEnd={() => setIsCtaHovered(false)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="group relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#111315] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#9A6B3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B]"
              >
                {/* Subtle light sheen sweep on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[360%]"
                />
                <motion.span
                  animate={
                    isCtaHovered
                      ? { rotate: [0, -14, 14, -10, 10, 0] }
                      : { rotate: 0 }
                  }
                  transition={{ duration: 0.45 }}
                  className="relative z-10 inline-flex"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </motion.span>
                <span className="relative z-10">
                  Prenota al {SALON_INFO.phoneShort}
                </span>
              </motion.a>

              <motion.a
                href="#servizi"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#E4E7EC] bg-white px-6 py-3 text-sm font-medium text-[#111315] transition-colors hover:border-[#111315] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B]"
              >
                Esplora i Servizi
                <ArrowDownRight
                  className="h-4 w-4 text-[#9A6B3B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>
            </motion.div>

            {/* Compact Info Strip */}
            <motion.div
              variants={itemVariants}
              className="mt-9 grid grid-cols-1 gap-3 border-t border-[#E4E7EC] pt-6 text-sm text-[#5A606B] sm:grid-cols-3"
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#9A6B3B]" aria-hidden="true" />
                <span>{SALON_INFO.streetShort}</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarCheck
                  className="h-4 w-4 shrink-0 text-[#9A6B3B]"
                  aria-hidden="true"
                />
                <span>Su appuntamento</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard
                  className="h-4 w-4 shrink-0 text-[#9A6B3B]"
                  aria-hidden="true"
                />
                <span>Carte e Pagamenti NFC</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column (5 cols) — Parallax Vertical Portrait with Rotating Editorial Seal */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="relative rounded-2xl border border-[#E4E7EC] bg-[#F5F6F8] p-2 shadow-[0_12px_32px_rgba(17,19,21,0.06)]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F5F6F8]">
                <motion.img
                  style={{ y: imageY }}
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1.05 }}
                  transition={{ duration: 0.75, ease: EASE }}
                  src={assetUrl(SALON_IMAGES.hero.local)}
                  onError={handleImageError}
                  alt={SALON_IMAGES.hero.alt}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-center will-change-transform"
                />
              </div>

              {/* Rotating Circular Editorial Seal (96x96) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -left-3 z-10 flex h-24 w-24 items-center justify-center rounded-full border border-[#E4E7EC] bg-white shadow-[0_8px_24px_rgba(17,19,21,0.08)] sm:-bottom-5 sm:-left-5"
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
                    fill="#9A6B3B"
                    fontSize="7.4"
                    fontWeight="600"
                    letterSpacing="1.35"
                    fontFamily="Inter, system-ui, sans-serif"
                  >
                    <textPath href="#valerioSealPath" startOffset="0%">
                      VALERIO PARRUCCHIERE • CORSO DELLA GIOVECCA • FERRARA •
                    </textPath>
                  </text>
                </motion.svg>
                <span className="absolute font-heading text-sm font-bold tracking-[0.08em] text-[#111315]">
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
