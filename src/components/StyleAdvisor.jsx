import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Check, Clock, Plus, Scissors, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/salonData';

const EASE = [0.22, 1, 0.36, 1];

const ADVISOR_OPTIONS = [
  {
    id: 'sfumatura-ordinato',
    label: 'Sfumatura & Look Ordinato',
    serviceId: 'taglio-sartoriale-uomo',
    advice:
      'Ideale per mantenere contorni puliti e volumi bilanciati grazie al lavoro combinato di macchinetta e forbice, con una ricrescita sempre ordinata.',
    frequency: 'Ogni 3–4 settimane',
  },
  {
    id: 'taglio-forbice',
    label: 'Taglio Classico a Forbice',
    serviceId: 'taglio-sartoriale-uomo',
    advice:
      'Pensato per chi preferisce lunghezze naturali e movimento morbido: taglio interamente scolpito a forbice sulla caduta naturale del capello.',
    frequency: 'Ogni 4–5 settimane',
  },
  {
    id: 'barba-relax',
    label: 'Barba Scolpita & Relax',
    serviceId: 'modellatura-barba',
    advice:
      'Perfetto per ridefinire le linee di guance e collo a rasoio, ammorbidire il pelo con il panno caldo e nutrire la pelle con oli specifici.',
    frequency: 'Ogni 2–3 settimane',
  },
  {
    id: 'taglio-completo',
    label: 'Taglio Completo (Capelli + Barba)',
    serviceId: 'taglio-uomo-barba',
    advice:
      'Il percorso completo di Valerio: armonia tra taglio sartoriale e rifinitura della barba con panno caldo in un unico appuntamento dedicato.',
    frequency: 'Ogni 3–4 settimane',
  },
];

export default function StyleAdvisor({ selectedServices, onToggleService }) {
  const [activeId, setActiveId] = useState(ADVISOR_OPTIONS[0].id);

  const activeOption =
    ADVISOR_OPTIONS.find((opt) => opt.id === activeId) ?? ADVISOR_OPTIONS[0];
  const matchedService =
    SERVICES.find((s) => s.id === activeOption.serviceId) ?? SERVICES[0];

  const isAdded = selectedServices.some((s) => s.id === matchedService.id);

  return (
    <section
      aria-labelledby="style-advisor-title"
      className="border-b border-[#E4E7EC] bg-[#F5F6F8] py-16 md:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10"
      >
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#9A6B3B] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Consulenza Rapida di Stile
          </p>
          <h2
            id="style-advisor-title"
            className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#111315] sm:text-3xl"
          >
            Non sai quale servizio scegliere? Trova il trattamento adatto a te.
          </h2>
        </div>

        {/* 4 Interactive Quick-Choice Tabs with layoutId */}
        <div
          role="tablist"
          aria-label="Scegli l'obiettivo del tuo stile"
          className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ADVISOR_OPTIONS.map((option) => {
            const isActive = option.id === activeId;
            return (
              <button
                key={option.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(option.id)}
                className={`relative min-h-[48px] rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B] ${
                  isActive
                    ? 'text-white'
                    : 'border border-[#E4E7EC] bg-white text-[#111315] hover:border-[#9A6B3B]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="styleAdvisorTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#111315]"
                  />
                )}
                <span className="relative z-10 block">{option.label}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Result Card */}
        <div className="mt-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeOption.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE }}
              className="rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                {/* Left Advice */}
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F6F8] px-3 py-1 text-xs font-semibold text-[#9A6B3B]">
                    <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
                    Consiglio di Valerio
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-bold text-[#111315] sm:text-2xl">
                    {matchedService.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A606B] sm:text-base">
                    {activeOption.advice}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#5A606B] sm:text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-[#9A6B3B]" aria-hidden="true" />
                      Frequenza consigliata:{' '}
                      <strong className="font-semibold text-[#111315]">
                        {activeOption.frequency}
                      </strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-[#9A6B3B]" aria-hidden="true" />
                      Durata: <strong className="text-[#111315]">{matchedService.duration}</strong>
                    </span>
                  </div>
                </div>

                {/* Right Price & Add-to-Summary CTA */}
                <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E4E7EC] bg-[#F5F6F8] p-5 lg:col-span-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold tracking-wider text-[#5A606B] uppercase">
                      Indicativo
                    </span>
                    <span className="font-heading text-2xl font-bold text-[#9A6B3B]">
                      {matchedService.price}
                    </span>
                  </div>

                  <motion.button
                    type="button"
                    onClick={() => onToggleService(matchedService)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B] ${
                      isAdded
                        ? 'bg-[#9A6B3B] text-white hover:bg-[#111315]'
                        : 'bg-[#111315] text-white hover:bg-[#9A6B3B]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-4 w-4 stroke-[2.75]" aria-hidden="true" />
                        Aggiunto al riepilogo
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Aggiungi al riepilogo
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
