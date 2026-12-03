import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { Accessibility, CalendarCheck, CreditCard, Smile } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { ScissorsWatermark } from './GroomingWatermarks';

const EASE = [0.22, 1, 0.36, 1];

const HIGHLIGHTS = [
  {
    icon: CalendarCheck,
    title: 'Prenotazione Consigliata',
    description:
      'Lavoriamo principalmente su appuntamento per garantirti puntualità, zero attese e tutta la calma necessaria.',
  },
  {
    icon: CreditCard,
    title: 'Pagamenti Carte & NFC',
    description:
      'Accettiamo carte di credito, carte di debito e pagamenti contactless tramite smartphone e smartwatch.',
  },
  {
    icon: Accessibility,
    title: 'Ingresso Accessibile',
    description:
      'Salone a piano strada con ingresso comodamente accessibile anche in sedia a rotelle.',
  },
  {
    icon: Smile,
    title: 'Taglio Bimbi & Ragazzi',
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
      duration: 1.15,
      ease: EASE,
      onUpdate: (latest) => {
        if (decimals > 0) {
          setDisplayValue(latest.toFixed(decimals).replace('.', ','));
        } else {
          setDisplayValue(String(Math.round(latest)));
        }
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
  {
    to: 4.7,
    decimals: 1,
    suffix: ' / 5',
    label: 'Valutazione media Google',
  },
  {
    to: 45,
    decimals: 0,
    suffix: '+',
    label: 'Recensioni verificate',
  },
  {
    to: 100,
    decimals: 0,
    suffix: '%',
    label: 'Consulenza su misura',
  },
];

export default function About() {
  return (
    <section
      id="il-salone"
      className="relative overflow-hidden border-b border-[#E4E7EC] bg-[#F5F6F8] py-16 md:py-24"
    >
      <ScissorsWatermark className="absolute -right-10 -bottom-10 h-72 w-72 sm:h-80 sm:w-80" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10"
      >
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative + 3 Animated Count-Up Metrics */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#9A6B3B] uppercase">
              Il Salone
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
              Cura del dettaglio, puntualità e ascolto.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5A606B]">
              In <strong className="font-semibold text-[#111315]">{SALON_INFO.fullName}</strong>{' '}
              ogni servizio nasce dall’ascolto delle tue esigenze e dal rispetto della
              fisionomia del viso e della struttura naturale del capello.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#5A606B]">
              Offriamo un ambiente pulito, ordinato e accogliente in{' '}
              {SALON_INFO.streetShort} a Ferrara, dove igiene rigorosa, tecnica artigianale
              e rispetto degli orari sono al centro di ogni appuntamento.
            </p>

            {/* 3 Animated Numeric Indicators */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#E4E7EC] pt-6">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[#E4E7EC] bg-white p-3.5 text-center sm:p-4"
                >
                  <p className="font-heading text-xl font-bold text-[#111315] sm:text-2xl">
                    <AnimatedCounter
                      to={stat.to}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="mt-1 text-[11px] leading-snug font-medium text-[#5A606B] sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 4 Reactive White Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
              <motion.article
                key={title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="group rounded-xl border border-[#E4E7EC] bg-white p-6 transition-colors hover:border-[#9A6B3B] hover:shadow-[0_10px_28px_rgba(17,19,21,0.06)]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#F5F6F8] text-[#9A6B3B] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-6">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-[#111315]">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5A606B]">
                  {description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
