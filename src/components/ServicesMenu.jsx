import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Clock, Droplets, Flame, Plus, Scissors, Smile } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/salonData';
import BarberHeritageBar from './BarberHeritageBar';

const EASE = [0.22, 1, 0.36, 1];

const CRAFT_TAGS = {
  'Taglio & Styling': {
    label: 'Forbice & Pettine',
    icon: Scissors,
    isScissors: true,
  },
  'Barba & Rasatura': {
    label: 'Rasoio & Panno Caldo',
    icon: Flame,
    isScissors: false,
  },
  Trattamenti: {
    label: 'Cura Cute',
    icon: Droplets,
    isScissors: false,
  },
  Bambino: {
    label: 'Taglio Bimbo',
    icon: Smile,
    isScissors: false,
  },
};

export default function ServicesMenu({ selectedServices, onToggleService }) {
  const [activeCategory, setActiveCategory] = useState('Tutti');
  const [hoveredId, setHoveredId] = useState(null);

  const filteredServices =
    activeCategory === 'Tutti'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const selectedIds = new Set(selectedServices.map((s) => s.id));

  return (
    <section id="servizi" className="bg-white py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10"
      >
        {/* Header with Barber Heritage Bar */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#9A6B3B] uppercase">
                Listino Servizi
              </p>
              <BarberHeritageBar className="w-16" />
            </div>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
              Componi il tuo trattamento su misura.
            </h2>
            <p className="mt-2.5 text-sm text-[#5A606B]">
              Seleziona uno o più servizi per calcolare subito durata stimata e totale
              indicativo prima di chiamare.
            </p>
          </div>
          <p className="text-xs text-[#5A606B] sm:text-sm">
            Prezzi indicativi personalizzabili in salone.
          </p>
        </div>

        {/* Animated Category Tabs with layoutId */}
        <div
          role="tablist"
          aria-label="Filtra servizi per categoria"
          className="mt-8 flex flex-wrap gap-2"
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
                className={`relative inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B] ${
                  isActive
                    ? 'text-white'
                    : 'border border-[#E4E7EC] bg-[#F5F6F8] text-[#111315] hover:border-[#111315]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeServiceTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#111315]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Multi-Select Service Cards with Technical Craft Tags */}
        <motion.div layout className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const isSelected = selectedIds.has(service.id);
              const isHovered = hoveredId === service.id;
              const craft = CRAFT_TAGS[service.category] ?? CRAFT_TAGS['Taglio & Styling'];
              const CraftIcon = craft.icon;

              return (
                <motion.button
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  onHoverStart={() => setHoveredId(service.id)}
                  onHoverEnd={() => setHoveredId(null)}
                  transition={{ duration: 0.2, ease: EASE }}
                  type="button"
                  onClick={() => onToggleService(service)}
                  aria-pressed={isSelected}
                  className={`group flex w-full flex-col justify-between rounded-xl border p-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B] ${
                    isSelected
                      ? 'border-[#9A6B3B] bg-[#FAF8F5] ring-1 ring-[#9A6B3B]/35'
                      : 'border-[#E4E7EC] bg-white hover:border-[#9A6B3B]'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E7EC] bg-[#F5F6F8] px-2 py-0.5 text-[11px] font-medium text-[#5A606B]">
                          <motion.span
                            animate={
                              isHovered && craft.isScissors
                                ? { rotate: [0, -20, 8, -12, 0] }
                                : isHovered
                                  ? { scale: 1.15 }
                                  : { rotate: 0, scale: 1 }
                            }
                            transition={{ duration: 0.35 }}
                            className="inline-flex text-[#9A6B3B]"
                          >
                            <CraftIcon className="h-3 w-3" aria-hidden="true" />
                          </motion.span>
                          {craft.label}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F6F8] px-2.5 py-0.5 text-xs font-medium text-[#9A6B3B]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {service.duration}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-heading text-lg font-semibold text-[#111315]">
                        {service.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5A606B]">
                        {service.description}
                      </p>
                    </div>

                    <span className="shrink-0 font-heading text-xl font-bold text-[#9A6B3B] whitespace-nowrap">
                      {service.price}
                    </span>
                  </div>

                  {/* Selection Footer Row */}
                  <div className="mt-4 flex w-full items-center justify-between border-t border-[#E4E7EC] pt-3.5 text-xs">
                    {isSelected ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#9A6B3B] px-3 py-1 font-semibold text-white">
                        <Check className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />
                        Aggiunto
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#5A606B] transition-colors group-hover:text-[#111315]">
                        <Plus className="h-3.5 w-3.5 text-[#9A6B3B]" aria-hidden="true" />
                        Aggiungi al riepilogo
                      </span>
                    )}

                    <span className="text-[11px] font-medium text-[#5A606B]">
                      {isSelected ? 'Tocca per rimuovere' : service.category}
                    </span>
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
