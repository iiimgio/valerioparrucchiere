import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_FILTERS, GALLERY_ITEMS } from '../data/salonData';
import { assetUrl } from '../utils/assetUrl';

const EASE = [0.16, 1, 0.3, 1];

const figLabel = (id) => {
  const index = GALLERY_ITEMS.findIndex((item) => item.id === id);
  return `FIG. ${String(index + 1).padStart(2, '0')}`;
};

export default function Lookbook() {
  const [activeFilter, setActiveFilter] = useState('Tutti');
  const [selectedId, setSelectedId] = useState(null);

  const filteredItems =
    activeFilter === 'Tutti'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const selectedIndex =
    selectedId !== null ? filteredItems.findIndex((item) => item.id === selectedId) : -1;
  const selectedItem = selectedIndex >= 0 ? filteredItems[selectedIndex] : null;

  useEffect(() => {
    if (!selectedItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedId(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedId(filteredItems[(selectedIndex + 1) % filteredItems.length].id);
      } else if (event.key === 'ArrowLeft') {
        setSelectedId(
          filteredItems[(selectedIndex - 1 + filteredItems.length) % filteredItems.length].id
        );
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
      className="border-y border-[#E2DDD5] bg-[#F2EFE9] py-24 lg:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.14em] text-[#9E7240] uppercase">
              04 / Galleria
            </p>
            <h2 className="mt-5 font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.03em] text-[#121211] sm:text-4xl lg:text-5xl">
              Lavori e ambiente del salone.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtra la galleria fotografica"
            className="flex flex-wrap gap-x-8 gap-y-1 border-b border-[#E2DDD5]"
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
                  className={`relative min-h-[48px] py-3 text-sm font-medium transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7240] ${
                    isActive ? 'text-[#121211]' : 'text-[#57534E] hover:text-[#121211]'
                  }`}
                >
                  {filter}
                  {isActive && (
                    <motion.span
                      layoutId="lookbookFilter"
                      transition={{ duration: 0.5, ease: EASE }}
                      className="absolute right-0 -bottom-px left-0 h-[2px] bg-[#9E7240]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Monograph grid: alternating proportions, captions outside the image */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-2 items-start gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: EASE }}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-label={`Ingrandisci: ${item.title}`}
                className="group flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7240]"
              >
                <div
                  className={`w-full overflow-hidden rounded-sm border border-[#E2DDD5] bg-[#FAF9F6] ${
                    index % 3 === 1 ? 'aspect-square' : 'aspect-[4/5]'
                  }`}
                >
                  <img
                    src={assetUrl(item.local)}
                    onError={handleImageError(item.fallback)}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-[#57534E] uppercase">
                  <span className="text-[#9E7240]">{figLabel(item.id)}</span> — {item.title}
                </p>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#121211]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              key={selectedItem.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.6, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-sm border border-[#E2DDD5] bg-[#FAF9F6] text-[#121211]"
            >
              <div className="relative bg-[#121211]">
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
                  className="absolute top-3 right-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm bg-[#121211]/80 text-[#FAF9F6] transition-colors hover:bg-[#9E7240]"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </button>

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedId(
                          filteredItems[
                            (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                          ].id
                        )
                      }
                      aria-label="Foto precedente"
                      className="absolute top-1/2 left-3 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-sm bg-[#121211]/80 text-[#FAF9F6] transition-colors hover:bg-[#9E7240]"
                    >
                      <ChevronLeft className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedId(filteredItems[(selectedIndex + 1) % filteredItems.length].id)
                      }
                      aria-label="Foto successiva"
                      className="absolute top-1/2 right-3 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-sm bg-[#121211]/80 text-[#FAF9F6] transition-colors hover:bg-[#9E7240]"
                    >
                      <ChevronRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#9E7240] uppercase">
                    {figLabel(selectedItem.id)} — {selectedItem.category}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-semibold tracking-[-0.03em]">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#57534E] sm:text-sm">
                    {selectedItem.caption}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs tracking-[0.14em] text-[#57534E]">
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
