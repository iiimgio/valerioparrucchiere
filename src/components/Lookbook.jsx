import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_FILTERS, GALLERY_ITEMS } from '../data/salonData';
import { assetUrl } from '../utils/assetUrl';

const EASE = [0.22, 1, 0.36, 1];

const GALLERY_BADGES = {
  'gallery-1': 'Sfumatura Bassa',
  'gallery-2': 'Taglio Forbice',
  'gallery-3': 'Rituale Barba',
  'gallery-4': 'Finish Opaco',
  'gallery-5': 'Ambiente Salone',
  'gallery-6': 'Cura Dettagli',
};

export default function Lookbook() {
  const [activeFilter, setActiveFilter] = useState('Tutti');
  const [selectedId, setSelectedId] = useState(null);

  const filteredItems =
    activeFilter === 'Tutti'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const selectedIndex =
    selectedId !== null
      ? filteredItems.findIndex((item) => item.id === selectedId)
      : -1;
  const selectedItem = selectedIndex >= 0 ? filteredItems[selectedIndex] : null;

  useEffect(() => {
    if (!selectedItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedId(null);
      } else if (event.key === 'ArrowRight') {
        const nextIndex = (selectedIndex + 1) % filteredItems.length;
        setSelectedId(filteredItems[nextIndex].id);
      } else if (event.key === 'ArrowLeft') {
        const prevIndex =
          (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
        setSelectedId(filteredItems[prevIndex].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedItem, selectedIndex, filteredItems]);

  const handleImageError = (fallbackUrl) => (event) => {
    const img = event.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = 'true';
    img.src = fallbackUrl;
  };

  return (
    <section
      id="galleria"
      className="border-y border-[#E4E7EC] bg-[#F5F6F8] py-16 md:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10"
      >
        {/* Header + Animated Filters */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#9A6B3B] uppercase">
              Galleria
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
              Lavori e ambiente del salone.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5A606B] sm:text-base">
              Filtra per categoria o clicca su una fotografia per aprirla in formato
              ingrandito.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtra la galleria fotografica"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(filter);
                    setSelectedId(null);
                  }}
                  className={`relative inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B] ${
                    isActive
                      ? 'text-white'
                      : 'border border-[#E4E7EC] bg-white text-[#111315] hover:border-[#111315]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="lookbookFilter"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#111315]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fluid Animated Grid with AnimatePresence mode="popLayout" */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28, ease: EASE }}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-label={`Ingrandisci: ${item.title}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E4E7EC] bg-white text-left transition-colors hover:border-[#9A6B3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#F5F6F8]">
                  <img
                    src={assetUrl(item.local)}
                    onError={handleImageError(item.fallback)}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* 4 Sartorial Bronze Corner Viewfinders (reveal on hover) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 scale-95 opacity-0 transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100"
                  >
                    <span className="absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-[#9A6B3B]" />
                    <span className="absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 border-[#9A6B3B]" />
                    <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 border-[#9A6B3B]" />
                    <span className="absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2 border-[#9A6B3B]" />
                  </div>

                  {/* Discrete Technical Editorial Badge */}
                  {GALLERY_BADGES[item.id] && (
                    <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-md border border-[#E4E7EC]/80 bg-white/92 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#111315] backdrop-blur-sm uppercase">
                      {GALLERY_BADGES[item.id]}
                    </span>
                  )}
                </div>
                <div className="px-3.5 py-3 sm:px-4">
                  <p className="text-xs font-medium text-[#9A6B3B]">{item.category}</p>
                  <p className="mt-0.5 font-heading text-sm font-semibold text-[#111315] sm:text-base">
                    {item.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Animated Interactive Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              key={selectedItem.id}
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white text-[#111315] shadow-2xl"
            >
              <div className="relative bg-[#111315]">
                <img
                  src={assetUrl(selectedItem.local)}
                  onError={handleImageError(selectedItem.fallback)}
                  alt={selectedItem.alt}
                  className="max-h-[68vh] w-full object-contain"
                />

                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Chiudi anteprima"
                  className="absolute top-3 right-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#111315]/80 text-white transition-colors hover:bg-[#9A6B3B]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const prevIndex =
                          (selectedIndex - 1 + filteredItems.length) %
                          filteredItems.length;
                        setSelectedId(filteredItems[prevIndex].id);
                      }}
                      aria-label="Foto precedente"
                      className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#111315]/80 text-white transition-colors hover:bg-[#9A6B3B]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const nextIndex =
                          (selectedIndex + 1) % filteredItems.length;
                        setSelectedId(filteredItems[nextIndex].id);
                      }}
                      aria-label="Foto successiva"
                      className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#111315]/80 text-white transition-colors hover:bg-[#9A6B3B]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold text-[#9A6B3B]">
                    {selectedItem.category}
                  </p>
                  <h3 className="font-heading text-lg font-bold text-[#111315]">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5A606B] sm:text-sm">
                    {selectedItem.caption}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#F5F6F8] px-3 py-1 text-xs font-semibold text-[#5A606B]">
                  {selectedIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
