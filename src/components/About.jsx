import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { Accessibility, CalendarCheck, CreditCard, Smile } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { ScissorsWatermark } from './GroomingWatermarks';

const EASE = [0.16, 1, 0.3, 1];

const HIGHLIGHTS = [
  {
    icon: CalendarCheck,
    title: 'Su Appuntamento',
    description:
      'Lavoriamo principalmente su prenotazione per garantirti puntualità, zero attese e tutta la calma necessaria.',
  },
  {
    icon: CreditCard,
    title: 'Pagamenti Carte & NFC',
    description:
      'Contanti, carte di credito, bancomat e pagamenti contactless con smartphone e smartwatch.',
  },
  {
    icon: Accessibility,
    title: 'Ingresso Accessibile',
    description:
      'Ingresso a piano strada, comodamente accessibile anche in sedia a rotelle.',
  },
  {
    icon: Smile,
    title: 'Taglio Bimbi',
    description:
      'Ambiente sereno e attenzione dedicata anche ai più piccoli, con tagli curati e confortevoli.',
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
  { to: 45, decimals: 0, suffix: '+', label: 'Recensioni verificate' },
  { to: 100, decimals: 0, suffix: '%', label: 'Consulenza su misura' },
];

export default function About() {
  return (
    <section
      id="il-salone"
      className="relative overflow-hidden border-y border-[#E2DDD5] bg-[#F2EFE9] py-24 lg:py-32"
    >
      <ScissorsWatermark className="absolute -right-10 -bottom-10 h-72 w-72 sm:h-80 sm:w-80" />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs tracking-[0.14em] text-[#9E7240] uppercase">
              01 / Il Salone
            </p>
            <h2 className="mt-5 font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.03em] text-[#121211] sm:text-4xl lg:text-5xl">
              Cura del dettaglio, puntualità e ascolto.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pt-9">
            <p className="text-base leading-relaxed text-[#57534E]">
              In <strong className="font-medium text-[#121211]">{SALON_INFO.fullName}</strong>{' '}
              ogni servizio nasce dall’ascolto delle tue esigenze e dal rispetto della
              fisionomia del viso e della struttura naturale del capello.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#57534E]">
              Offriamo un ambiente pulito, ordinato e accogliente in {SALON_INFO.streetShort}{' '}
              a Ferrara, dove igiene rigorosa, tecnica artigianale e rispetto degli orari
              sono al centro di ogni appuntamento.
            </p>
          </div>
        </div>

        {/* Numbers separated by hairlines */}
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

        {/* Strengths separated by hairlines */}
        <div className="grid grid-cols-1 divide-y divide-[#E2DDD5] border-b border-[#E2DDD5] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
            <motion.article
              key={title}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="group px-0 py-8 sm:px-6 sm:py-10 lg:first:pl-0 lg:last:pr-0"
            >
              <Icon
                className="h-6 w-6 text-[#9E7240] transition-transform duration-700 group-hover:scale-110"
                strokeWidth={1.25}
                aria-hidden="true"
              />
              <h3 className="mt-5 font-heading text-lg font-semibold tracking-[-0.03em] text-[#121211]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{description}</p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
