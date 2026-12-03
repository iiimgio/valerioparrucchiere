import { motion } from 'framer-motion';
import { Accessibility, CalendarCheck, CreditCard, Smile } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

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

export default function About() {
  return (
    <section id="il-salone" className="border-b border-[#E4E7EC] bg-[#F5F6F8] py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative */}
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
          </div>

          {/* Right 4 Clean White Cards on #F5F6F8 */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-xl border border-[#E4E7EC] bg-white p-6 transition-colors hover:border-[#9A6B3B]/60"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F6F8] text-[#9A6B3B]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-[#111315]">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5A606B]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
