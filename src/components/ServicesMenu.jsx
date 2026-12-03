import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Check, Clock } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/salonData';

const EASE = [0.22, 1, 0.36, 1];

export default function ServicesMenu({ selectedService, onSelectService }) {
  const [activeCategory, setActiveCategory] = useState('Tutti');

  const filteredServices =
    activeCategory === 'Tutti'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const handleCardToggle = (service) => {
    if (!onSelectService) return;
    if (selectedService?.id === service.id) {
      onSelectService(null);
    } else {
      onSelectService(service);
    }
  };

  return (
    <section id="servizi" className="bg-white py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#9A6B3B] uppercase">
              Listino Servizi
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
              Servizi dedicati all’uomo e al bambino.
            </h2>
            <p className="mt-2.5 text-sm text-[#5A606B]">
              Tocca un servizio per aggiungerlo al riepilogo prima di chiamare in salone.
            </p>
          </div>
          <p className="text-xs text-[#5A606B] sm:text-sm">
            Prezzi indicativi personalizzabili in salone.
          </p>
        </div>

        {/* Animated Category Tabs with Framer Motion layoutId */}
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

        {/* Light Service Cards (#FFFFFF default, #FAF8F5 + bronze border when selected) */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredServices.map((service) => {
            const isSelected = selectedService?.id === service.id;
            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => handleCardToggle(service)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.18 }}
                aria-pressed={isSelected}
                className={`group flex w-full flex-col justify-between rounded-xl border p-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B] ${
                  isSelected
                    ? 'border-[#9A6B3B] bg-[#FAF8F5] ring-1 ring-[#9A6B3B]/35'
                    : 'border-[#E4E7EC] bg-white hover:border-[#9A6B3B]'
                }`}
              >
                <div className="flex w-full items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-heading text-lg font-semibold text-[#111315]">
                        {service.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F6F8] px-2.5 py-0.5 text-xs font-medium text-[#9A6B3B]">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {service.duration}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A606B]">
                      {service.description}
                    </p>
                  </div>

                  <span className="shrink-0 font-heading text-xl font-bold text-[#9A6B3B] whitespace-nowrap">
                    {service.price}
                  </span>
                </div>

                {/* Selection Status Row */}
                <div className="mt-4 flex w-full items-center justify-between border-t border-[#E4E7EC] pt-3.5 text-xs">
                  {isSelected ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#9A6B3B]">
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#9A6B3B] text-white">
                        <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                      </span>
                      Selezionato
                    </span>
                  ) : (
                    <span className="text-[#5A606B] transition-colors group-hover:text-[#111315]">
                      Tocca per selezionare
                    </span>
                  )}

                  {isSelected && (
                    <a
                      href="#contatti"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-semibold text-[#111315] underline decoration-[#9A6B3B] underline-offset-4 hover:text-[#9A6B3B]"
                    >
                      Vai a Contatti
                      <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
