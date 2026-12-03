import { useState } from 'react';
import { Clock } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/salonData';

export default function ServicesMenu() {
  const [activeCategory, setActiveCategory] = useState('Tutti');

  const filteredServices =
    activeCategory === 'Tutti'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="servizi" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#9A6B3B] uppercase">
              Listino Servizi
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
              Servizi dedicati all’uomo e al bambino.
            </h2>
          </div>
          <p className="text-xs text-[#5A606B] sm:text-sm">
            Prezzi indicativi personalizzabili in salone.
          </p>
        </div>

        {/* Clean Pill Category Filters */}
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
                className={`inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B] ${
                  isActive
                    ? 'bg-[#111315] text-white'
                    : 'border border-[#E4E7EC] bg-[#F5F6F8] text-[#111315] hover:border-[#111315]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Clean 2-Column Service Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-[#E4E7EC] bg-white p-6 transition-colors hover:border-[#9A6B3B]/60"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-heading text-lg font-semibold text-[#111315]">
                      {service.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F6F8] px-2.5 py-0.5 text-xs font-medium text-[#5A606B]">
                      <Clock className="h-3 w-3 text-[#9A6B3B]" aria-hidden="true" />
                      {service.duration}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A606B]">
                    {service.description}
                  </p>
                </div>

                <span className="shrink-0 font-heading text-xl font-bold text-[#111315] whitespace-nowrap">
                  {service.price}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
