import { useState } from 'react';
import { Clock, ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/salonData';

export default function ServicesMenu({ onSelectService }) {
  const [activeCategory, setActiveCategory] = useState('Tutti');

  const filteredServices =
    activeCategory === 'Tutti'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const handleBookClick = (serviceName) => {
    if (onSelectService) {
      onSelectService(serviceName);
    }
    const bookingEl = document.getElementById('prenota');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="servizi"
      className="border-y border-[#E5DFD5] bg-[#F2EDE4]/55 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#B8925A] uppercase">
              Servizi & Listino Prezzi
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.12] font-medium text-[#1C1B1A] sm:text-4xl lg:text-5xl">
              Trasparenza e cura in ogni <em className="italic text-[#B8925A]">rituale</em>.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6E6A63]">
            Ogni servizio include consulenza dedicata e prodotti professionali bio. I prezzi
            indicati con “da” variano in base a lunghezza e densità del capello.
          </p>
        </div>

        {/* Category Filter Tabs (min-h 44px for mobile thumbs) */}
        <div
          role="tablist"
          aria-label="Filtra servizi per categoria"
          className="mt-10 flex flex-wrap gap-2.5"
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
                className={`inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8925A] ${
                  isActive
                    ? 'bg-[#141413] text-[#FAF8F5] shadow-sm'
                    : 'border border-[#E5DFD5] bg-[#FAF8F5] text-[#1C1B1A] hover:border-[#B8925A] hover:text-[#9E7A45]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between border-b border-[#E5DFD5] py-6 transition-colors hover:border-[#B8925A]/70"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-serif text-2xl font-medium text-[#1C1B1A] transition-colors group-hover:text-[#9E7A45]">
                      {service.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-xs font-medium text-[#6E6A63] border border-[#E5DFD5]">
                      <Clock className="h-3 w-3 text-[#B8925A]" aria-hidden="true" />
                      {service.duration}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#6E6A63]">
                    {service.description}
                  </p>
                </div>

                {/* Right Price & Quick Book */}
                <div className="flex shrink-0 flex-col items-end gap-2 text-right">
                  <span className="font-sans text-lg font-semibold tracking-tight text-[#1C1B1A] whitespace-nowrap">
                    {service.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleBookClick(service.name)}
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium tracking-wide text-[#9E7A45] transition-colors hover:text-[#1C1B1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8925A]"
                  >
                    Prenota
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
