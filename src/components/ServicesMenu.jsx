import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/salonData';
import BarberHeritageBar from './BarberHeritageBar';

const EASE = [0.16, 1, 0.3, 1];

export default function ServicesMenu({ selectedServices, onToggleService }) {
  const [activeCategory, setActiveCategory] = useState('Tutti');

  const filteredServices =
    activeCategory === 'Tutti'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const selectedIds = new Set(selectedServices.map((s) => s.id));

  return (
    <section id="servizi" className="bg-[#FAF9F6] py-24 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <p className="font-mono text-xs tracking-[0.14em] text-[#9E7240] uppercase">
                03 / Listino Servizi
              </p>
              <BarberHeritageBar className="w-14" />
            </div>
            <h2 className="mt-5 font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.03em] text-[#121211] sm:text-4xl lg:text-5xl">
              Componi il tuo trattamento su misura.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Seleziona uno o più servizi per calcolare durata stimata e totale indicativo
              prima di chiamare.
            </p>
          </div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#57534E] uppercase">
            Prezzi indicativi personalizzabili in salone
          </p>
        </div>

        {/* Underlined boutique category tabs */}
        <div
          role="tablist"
          aria-label="Filtra servizi per categoria"
          className="mt-12 flex flex-wrap gap-x-8 gap-y-1 border-b border-[#E2DDD5]"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative min-h-[48px] py-3 text-sm font-medium transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7240] ${
                  isActive ? 'text-[#121211]' : 'text-[#57534E] hover:text-[#121211]'
                }`}
              >
                {category}
                {isActive && (
                  <motion.span
                    layoutId="activeServiceTab"
                    transition={{ duration: 0.5, ease: EASE }}
                    className="absolute right-0 -bottom-px left-0 h-[2px] bg-[#9E7240]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Atelier price list: ruled rows */}
        <motion.div layout className="mt-4 grid grid-cols-1 gap-x-16 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const isSelected = selectedIds.has(service.id);
              return (
                <motion.button
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  type="button"
                  onClick={() => onToggleService(service)}
                  aria-pressed={isSelected}
                  className={`group flex w-full items-start justify-between gap-6 border-b border-l-2 border-b-[#E2DDD5] py-6 pl-4 text-left transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9E7240] ${
                    isSelected
                      ? 'border-l-[#9E7240] bg-[#F2EFE9]/70'
                      : 'border-l-transparent hover:bg-[#F2EFE9]/40'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="flex items-center gap-2 font-heading text-lg font-semibold tracking-[-0.03em] text-[#121211]">
                      {service.name}
                      {isSelected && (
                        <Check
                          className="h-4 w-4 text-[#9E7240]"
                          strokeWidth={2}
                          aria-label="Selezionato"
                        />
                      )}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                      {service.description}
                    </p>
                  </div>

                  <div className="shrink-0 pr-2 text-right">
                    <p className="font-mono text-xs tracking-[0.14em] text-[#57534E] uppercase">
                      {service.duration}
                    </p>
                    <p className="mt-2 font-mono text-lg font-medium text-[#121211]">
                      {service.price}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}
