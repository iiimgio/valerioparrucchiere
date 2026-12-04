import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import { SERVICES } from '../data/salonData';

const EASE = [0.16, 1, 0.3, 1];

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
      className="border-y border-[#E2DDD5] bg-[#F2EFE9] py-16 lg:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <p className="font-mono text-xs tracking-[0.14em] text-[#9E7240] uppercase">
          Consulenza Rapida di Stile
        </p>
        <h2
          id="style-advisor-title"
          className="mt-4 max-w-3xl font-heading text-2xl leading-[1.12] font-semibold tracking-[-0.03em] text-[#121211] sm:text-3xl"
        >
          Non sai quale servizio scegliere? Trova il trattamento adatto a te.
        </h2>

        {/* Boutique underlined tabs */}
        <div
          role="tablist"
          aria-label="Scegli l'obiettivo del tuo stile"
          className="mt-8 flex flex-wrap gap-x-8 gap-y-1 border-b border-[#E2DDD5]"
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
                className={`relative min-h-[48px] py-3 text-sm font-medium transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7240] ${
                  isActive ? 'text-[#121211]' : 'text-[#57534E] hover:text-[#121211]'
                }`}
              >
                {option.label}
                {isActive && (
                  <motion.span
                    layoutId="styleAdvisorTab"
                    transition={{ duration: 0.5, ease: EASE }}
                    className="absolute right-0 -bottom-px left-0 h-[2px] bg-[#9E7240]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeOption.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
            >
              <div className="lg:col-span-8">
                <p className="font-mono text-xs tracking-[0.14em] text-[#57534E] uppercase">
                  Consiglio di Valerio
                </p>
                <h3 className="mt-3 font-heading text-xl font-semibold tracking-[-0.03em] text-[#121211] sm:text-2xl">
                  {matchedService.name}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
                  {activeOption.advice}
                </p>
                <p className="mt-5 font-mono text-xs tracking-[0.14em] text-[#57534E] uppercase">
                  Frequenza:{' '}
                  <span className="text-[#121211]">{activeOption.frequency}</span>
                  <span className="mx-3 text-[#E2DDD5]">|</span>
                  <span className="text-[#121211]">{matchedService.duration}</span>
                  <span className="mx-3 text-[#E2DDD5]">|</span>
                  <span className="text-[#9E7240]">{matchedService.price}</span>
                </p>
              </div>

              <div className="lg:col-span-4 lg:text-right">
                <motion.button
                  type="button"
                  onClick={() => onToggleService(matchedService)}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                  className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm px-6 py-3 text-[13px] font-medium tracking-[0.1em] uppercase transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7240] sm:w-auto ${
                    isAdded
                      ? 'bg-[#9E7240] text-[#FAF9F6] hover:bg-[#121211]'
                      : 'bg-[#121211] text-[#FAF9F6] hover:bg-[#9E7240]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      Aggiunto al riepilogo
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      Aggiungi al riepilogo
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
