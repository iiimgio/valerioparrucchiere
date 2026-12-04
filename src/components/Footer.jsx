import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import BrandMonogram from './BrandMonogram';

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (privacyOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [privacyOpen]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      setPrivacyOpen(false);
    }
  };

  return (
    <footer className="bg-[#121211] text-[#FAF9F6]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:grid-cols-3">
          {/* Brand with VP Monogram & Address */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <BrandMonogram variant="dark" className="h-10 w-10" />
              <div className="flex flex-col leading-none">
                <span className="font-heading text-lg font-bold tracking-[0.06em] text-[#FAF9F6]">
                  {SALON_INFO.brandTitle}
                </span>
                <span className="mt-1 text-[10px] font-medium tracking-[0.14em] text-[#9CA3AF] uppercase">
                  {SALON_INFO.brandSubtitle}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-2 text-sm text-[#9CA3AF]">
              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#FAF9F6]"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#9E7240]" aria-hidden="true" />
                <span>{SALON_INFO.address}</span>
              </a>
              <div>
                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#FAF9F6]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#9E7240]" aria-hidden="true" />
                  <span>{SALON_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold tracking-wider text-[#FAF9F6] uppercase">
              Link Rapidi
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#9CA3AF]">
              <li>
                <a href="#il-salone" className="transition-colors hover:text-[#FAF9F6]">
                  Il Salone
                </a>
              </li>
              <li>
                <a href="#il-metodo" className="transition-colors hover:text-[#FAF9F6]">
                  Il Metodo
                </a>
              </li>
              <li>
                <a href="#servizi" className="transition-colors hover:text-[#FAF9F6]">
                  Servizi
                </a>
              </li>
              <li>
                <a href="#galleria" className="transition-colors hover:text-[#FAF9F6]">
                  Galleria
                </a>
              </li>
              <li>
                <a href="#recensioni" className="transition-colors hover:text-[#FAF9F6]">
                  Recensioni
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-[#FAF9F6]">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contatti" className="transition-colors hover:text-[#FAF9F6]">
                  Dove Siamo
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SALON_INFO.fullName} — {SALON_INFO.city}. Tutti i
            diritti riservati.
          </p>
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#FAF9F6]"
          >
            Privacy Policy
          </button>
        </div>
      </div>

      {/* Native Privacy Policy Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setPrivacyOpen(false)}
        onClick={handleBackdropClick}
        aria-labelledby="privacy-modal-title"
        className="m-auto w-[min(92vw,38rem)] max-h-[85vh] overflow-y-auto rounded-sm border border-[#E2DDD5] bg-[#FAF9F6] p-6 text-[#121211] shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2DDD5] pb-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9E7240] uppercase">
              Informativa GDPR (Reg. UE 2016/679)
            </p>
            <h2
              id="privacy-modal-title"
              className="mt-1 font-heading text-2xl font-bold text-[#121211]"
            >
              Privacy Policy
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setPrivacyOpen(false)}
            aria-label="Chiudi informativa privacy"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#E2DDD5] text-[#121211] transition-colors hover:border-[#121211]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#57534E]">
          <p>
            <strong className="text-[#121211]">Titolare del trattamento:</strong>{' '}
            {SALON_INFO.fullName}, con sede in {SALON_INFO.address} — Telefono:{' '}
            {SALON_INFO.phoneDisplay}.
          </p>
          <p>
            <strong className="text-[#121211]">Natura del sito:</strong> questo sito web è
            una vetrina informativa statica. Non raccoglie dati personali tramite moduli
            online, non memorizza database utenti e non utilizza cookie di profilazione o
            tracciamento di terze parti.
          </p>
          <p>
            <strong className="text-[#121211]">Prenotazioni telefoniche:</strong> i dati
            eventualmente comunicati telefonicamente per fissare un appuntamento sono
            utilizzati esclusivamente per la gestione del servizio richiesto in salone.
          </p>
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E2DDD5] pt-4">
          <button
            type="button"
            onClick={() => setPrivacyOpen(false)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#121211] px-5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#9E7240]"
          >
            Chiudi
          </button>
        </div>
      </dialog>
    </footer>
  );
}
