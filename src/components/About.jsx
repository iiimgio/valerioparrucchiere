import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { SALON_IMAGES, SALON_INFO } from '../data/salonData';
import { assetUrl } from '../utils/assetUrl';

const EASE = [0.16, 1, 0.3, 1];

const HIGHLIGHTS = [
  {
    title: 'Su appuntamento',
    description:
      'Prenotando prima rispetti i tuoi tempi ed eviti la fila in salone.',
  },
  {
    title: 'Pagamenti Carte & NFC',
    description:
      'Accettiamo contanti, bancomat, carte di credito e pagamenti con smartphone.',
  },
  {
    title: 'Ingresso accessibile',
    description:
      'Il salone è a piano strada con accesso comodo anche in sedia a rotelle.',
  },
  {
    title: 'Taglio bimbi e ragazzi',
    description:
      'Tagli ordinati e fatti con pazienza anche per i più piccoli.',
  },
];

function AnimatedCounter({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(
    decimals > 0 ? (0).toFixed(decimals).replace('.', ',') : '0'
  );

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (latest) => {
        setDisplayValue(
          decimals > 0
            ? latest.toFixed(decimals).replace('.', ',')
            : String(Math.round(latest))
        );
      },
    });
    return () => controls.stop();
  }, [isInView, to, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

const STATS = [
  { to: 4.7, decimals: 1, suffix: '/5', label: 'Valutazione Google' },
  { to: 45, decimals: 0, suffix: '+', label: 'Recensioni a Ferrara' },
  { to: 100, decimals: 0, suffix: '%', label: 'Su appuntamento' },
];

export default function About() {
  const handleImageError = (event) => {
    const img = event.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = 'true';
    img.src = SALON_IMAGES.interior.fallback;
  };

  return (
    <section
      id="il-salone"
      className="border-b border-[#E2DDD5] bg-[#F2EFE9] py-16 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 className="font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.03em] text-[#121211] sm:text-4xl lg:text-5xl">
              Un salone da uomo ordinato, puntuale e diretto.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#57534E]">
              Da <strong className="font-medium text-[#121211]">{SALON_INFO.fullName}</strong>{' '}
              si parte sempre ascoltando come porti i capelli di solito, senza fretta e
              senza tagli fatti in serie.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#57534E]">
              Siamo in {SALON_INFO.streetShort} a Ferrara: lavoriamo a forbice e macchinetta
              con attenzione all’igiene, alla pulizia delle sfumature e agli orari fissati.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#E2DDD5] bg-[#FAF9F6]">
              <img
                src={assetUrl(SALON_IMAGES.interior.local)}
                onError={handleImageError}
                alt={SALON_IMAGES.interior.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-[#57534E] uppercase">
              Corso della Giovecca 185/B — Ferrara
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 divide-y divide-[#E2DDD5] border-y border-[#E2DDD5] md:grid-cols-3 md:divide-x md:divide-y-0">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-0 py-8 md:px-10 md:py-10 md:first:pl-0">
              <p className="font-heading text-5xl font-semibold tracking-[-0.03em] text-[#121211] lg:text-6xl">
                <AnimatedCounter to={stat.to} decimals={stat.decimals} suffix={stat.suffix} />
              </p>
              <p className="mt-3 font-mono text-xs tracking-[0.14em] text-[#57534E] uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#E2DDD5] border-b border-[#E2DDD5] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {HIGHLIGHTS.map(({ title, description }) => (
            <article
              key={title}
              className="px-0 py-8 sm:px-6 sm:py-10 lg:first:pl-0 lg:last:pr-0"
            >
              <h3 className="font-heading text-lg font-semibold tracking-[-0.03em] text-[#121211]">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
