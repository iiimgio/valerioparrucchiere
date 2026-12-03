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
    <footer className="bg-[#111315] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:grid-cols-3">
          {/* Brand with VP Monogram & Address */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <BrandMonogram variant="dark" className="h-10 w-10" />
              <div className="flex flex-col leading-none">
                <span className="font-heading text-lg font-bold tracking-[0.06em] text-white">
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
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#9A6B3B]" aria-hidden="true" />
                <span>{SALON_INFO.address}</span>
              </a>
              <div>
                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#9A6B3B]" aria-hidden="true" />
                  <span>{SALON_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
              Link Rapidi
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#9CA3AF]">
              <li>
                <a href="#il-salone" className="transition-colors hover:text-white">
                  Il Salone
                </a>
              </li>
              <li>
                <a href="#il-metodo" className="transition-colors hover:text-white">
                  Il Metodo
                </a>
              </li>
              <li>
                <a href="#servizi" className="transition-colors hover:text-white">
                  Servizi
                </a>
              </li>
              <li>
                <a href="#galleria" className="transition-colors hover:text-white">
                  Galleria
                </a>
              </li>
              <li>
                <a href="#recensioni" className="transition-colors hover:text-white">
                  Recensioni
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contatti" className="transition-colors hover:text-white">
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
            className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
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
        className="m-auto w-[min(92vw,38rem)] max-h-[85vh] overflow-y-auto rounded-2xl border border-[#E4E7EC] bg-white p-6 text-[#111315] shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E7EC] pb-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9A6B3B] uppercase">
              Informativa GDPR (Reg. UE 2016/679)
            </p>
            <h2
              id="privacy-modal-title"
              className="mt-1 font-heading text-2xl font-bold text-[#111315]"
            >
              Privacy Policy
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setPrivacyOpen(false)}
            aria-label="Chiudi informativa privacy"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#E4E7EC] text-[#111315] transition-colors hover:border-[#111315]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#5A606B]">
          <p>
            <strong className="text-[#111315]">Titolare del trattamento:</strong>{' '}
            {SALON_INFO.fullName}, con sede in {SALON_INFO.address} — Telefono:{' '}
            {SALON_INFO.phoneDisplay}.
          </p>
          <p>
            <strong className="text-[#111315]">Natura del sito:</strong> questo sito web è
            una vetrina informativa statica. Non raccoglie dati personali tramite moduli
            online, non memorizza database utenti e non utilizza cookie di profilazione o
            tracciamento di terze parti.
          </p>
          <p>
            <strong className="text-[#111315]">Prenotazioni telefoniche:</strong> i dati
            eventualmente comunicati telefonicamente per fissare un appuntamento sono
            utilizzati esclusivamente per la gestione del servizio richiesto in salone.
          </p>
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E4E7EC] pt-4">
          <button
            type="button"
            onClick={() => setPrivacyOpen(false)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#111315] px-5 text-sm font-medium text-white transition-colors hover:bg-[#9A6B3B]"
          >
            Chiudi
          </button>
        </div>
      </dialog>
    </footer>
  );
}
