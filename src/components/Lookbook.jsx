import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { LOOKBOOK_ITEMS } from '../data/salonData';

export default function Lookbook() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const dialogRef = useRef(null);

  const selectedItem =
    selectedIndex !== null ? LOOKBOOK_ITEMS[selectedIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % LOOKBOOK_ITEMS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + LOOKBOOK_ITEMS.length) % LOOKBOOK_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      setSelectedIndex(null);
    }
  };

  return (
    <section id="lookbook" className="bg-[#FAF8F5] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#B8925A] uppercase">
              Lookbook
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.12] font-medium text-[#1C1B1A] sm:text-4xl lg:text-5xl">
              Sfumature naturali e linee <em className="italic text-[#B8925A]">senza tempo</em>.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#6E6A63]">
            Esplora una selezione dei nostri lavori recenti. Clicca su qualsiasi immagine
            per ingrandirla e scoprire la tecnica eseguita.
          </p>
        </div>

        {/* Responsive Grid: 2 cols mobile/tablet, 3 cols desktop */}
        <div className="mt-12 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {LOOKBOOK_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Apri ${item.title} in formato ingrandito`}
              className="group relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#F2EDE4] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8925A]"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Editorial Hover & Mobile Bottom Gradient */}
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#141413]/85 via-[#141413]/20 to-transparent p-4 sm:p-5 opacity-100 sm:opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <div className="flex justify-end">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#141413]/65 text-[#FAF8F5] backdrop-blur-sm">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-medium tracking-[0.22em] text-[#B8925A] uppercase">
                    {item.category}
                  </span>
                  <p className="mt-1 font-serif text-lg sm:text-2xl italic leading-tight text-[#FAF8F5]">
                    {item.title}
                  </p>
                  <p className="mt-1 hidden text-xs text-[#FAF8F5]/75 sm:block">
                    {item.technique}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Native Accessible Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedIndex(null)}
        onClick={handleBackdropClick}
        aria-label={selectedItem ? selectedItem.title : 'Galleria Lookbook'}
        className="m-auto w-[min(94vw,58rem)] max-h-[92vh] overflow-hidden rounded-2xl border border-white/15 bg-[#141413] p-0 text-[#FAF8F5] shadow-2xl"
      >
        {selectedItem && (
          <div className="relative flex flex-col md:flex-row">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Chiudi anteprima"
              className="absolute top-3.5 right-3.5 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#141413]/80 text-[#FAF8F5] backdrop-blur-sm transition-colors hover:bg-[#B8925A]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Image Container */}
            <div className="relative flex-1 bg-black">
              <img
                src={selectedItem.image}
                alt={selectedItem.alt}
                className="max-h-[65vh] w-full object-cover md:max-h-[82vh]"
              />

              {/* Prev / Next Navigation */}
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + LOOKBOOK_ITEMS.length) % LOOKBOOK_ITEMS.length
                  )
                }
                aria-label="Immagine precedente"
                className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#141413]/75 text-[#FAF8F5] backdrop-blur-sm transition-colors hover:bg-[#B8925A]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % LOOKBOOK_ITEMS.length)
                }
                aria-label="Immagine successiva"
                className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#141413]/75 text-[#FAF8F5] backdrop-blur-sm transition-colors hover:bg-[#B8925A]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Technical Caption Sidebar */}
            <div className="flex flex-col justify-between p-6 md:w-72 lg:w-80">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.24em] text-[#B8925A] uppercase">
                  {selectedItem.category}
                </p>
                <h3 className="mt-2 font-serif text-3xl italic text-[#FAF8F5]">
                  {selectedItem.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#FAF8F5]/75">
                  {selectedItem.technique}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 text-xs text-[#FAF8F5]/55">
                  {selectedIndex + 1} / {LOOKBOOK_ITEMS.length}
                </p>
                <a
                  href="#prenota"
                  onClick={() => setSelectedIndex(null)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#B8925A] px-5 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#9E7A45]"
                >
                  Richiedi questo stile
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
