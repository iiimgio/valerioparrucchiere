import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/salonData';

const EASE = [0.22, 1, 0.36, 1];

export default function Lookbook() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const dialogRef = useRef(null);

  const selectedItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const handleImageError = (fallbackUrl) => (event) => {
    const img = event.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = 'true';
    img.src = fallbackUrl;
  };

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      setSelectedIndex(null);
    }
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
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        {/* Header */}
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#9A6B3B] uppercase">
            Galleria
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
            Lavori e ambiente del salone.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A606B] sm:text-base">
            Clicca su una fotografia per ingrandirla.
          </p>
        </div>

        {/* Clean 2-col mobile / 3-col desktop square grid with cinematic hover zoom */}
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Ingrandisci: ${item.title}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E4E7EC] bg-white text-left transition-colors hover:border-[#9A6B3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B]"
            >
              <div className="aspect-square w-full overflow-hidden bg-[#F5F6F8]">
                <img
                  src={item.local}
                  onError={handleImageError(item.fallback)}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="px-3.5 py-3 sm:px-4">
                <p className="text-xs font-medium text-[#9A6B3B]">{item.category}</p>
                <p className="mt-0.5 font-heading text-sm font-semibold text-[#111315] sm:text-base">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Native Accessible Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedIndex(null)}
        onClick={handleBackdropClick}
        aria-label={selectedItem ? selectedItem.title : 'Anteprima Galleria'}
        className="m-auto w-[min(94vw,48rem)] overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white p-0 text-[#111315] shadow-2xl"
      >
        {selectedItem && (
          <div>
            <div className="relative bg-[#111315]">
              <img
                src={selectedItem.local}
                onError={handleImageError(selectedItem.fallback)}
                alt={selectedItem.alt}
                className="max-h-[70vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Chiudi anteprima"
                className="absolute top-3 right-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#111315]/80 text-white transition-colors hover:bg-[#9A6B3B]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                aria-label="Foto precedente"
                className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#111315]/80 text-white transition-colors hover:bg-[#9A6B3B]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                }
                aria-label="Foto successiva"
                className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#111315]/80 text-white transition-colors hover:bg-[#9A6B3B]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="text-xs font-medium text-[#9A6B3B]">
                  {selectedItem.category}
                </p>
                <h3 className="font-heading text-lg font-semibold text-[#111315]">
                  {selectedItem.title}
                </h3>
              </div>
              <span className="text-xs font-medium text-[#5A606B]">
                {selectedIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
