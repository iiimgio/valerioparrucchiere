import { useEffect, useRef, useState } from 'react';
import { Instagram, MapPin, Phone, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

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
    <footer className="bg-[#141413] text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-2xl font-semibold tracking-[0.18em] text-[#FAF8F5]">
                {SALON_INFO.name}
              </span>
              <span className="mt-1.5 text-[10px] font-medium tracking-[0.34em] text-[#B8925A]">
                {SALON_INFO.subtitle}
              </span>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#FAF8F5]/65">
              Salone di parrucchiere ed hair styling contemporaneo a {SALON_INFO.city}.
              Taglio sartoriale, colore senza ammoniaca e rituali di cura dedicati alla
              salute e alla luminosità naturale dei capelli.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-[#FAF8F5]/80">
              <a
                href={SALON_INFO.phoneHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#B8925A]"
              >
                <Phone className="h-4 w-4 text-[#B8925A]" aria-hidden="true" />
                {SALON_INFO.phoneDisplay}
              </a>
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#B8925A]"
              >
                <Instagram className="h-4 w-4 text-[#B8925A]" aria-hidden="true" />
                {SALON_INFO.instagramHandle}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.22em] text-[#B8925A] uppercase">
              Navigazione
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F5]/75">
              <li>
                <a href="#chi-siamo" className="transition-colors hover:text-[#B8925A]">
                  Chi Siamo
                </a>
              </li>
              <li>
                <a href="#servizi" className="transition-colors hover:text-[#B8925A]">
                  Servizi & Listino
                </a>
              </li>
              <li>
                <a href="#lookbook" className="transition-colors hover:text-[#B8925A]">
                  Lookbook
                </a>
              </li>
              <li>
                <a href="#recensioni" className="transition-colors hover:text-[#B8925A]">
                  Recensioni
                </a>
              </li>
              <li>
                <a href="#prenota" className="transition-colors hover:text-[#B8925A]">
                  Prenota Appuntamento
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Address Summary */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.22em] text-[#B8925A] uppercase">
              Orari & Sede
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F5]/75">
              <li className="flex justify-between gap-4">
                <span>Mar – Sab</span>
                <span className="text-[#FAF8F5]">09:00 – 19:00</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Dom – Lun</span>
                <span className="text-[#FAF8F5]/50">Chiuso</span>
              </li>
            </ul>
            <a
              href={SALON_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-start gap-2 text-sm text-[#FAF8F5]/75 transition-colors hover:text-[#B8925A]"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8925A]" aria-hidden="true" />
              <span>{SALON_INFO.address}</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#FAF8F5]/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SALON_INFO.name} {SALON_INFO.subtitle} • P.IVA{' '}
            {SALON_INFO.vatNumber}
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#B8925A] hover:decoration-[#B8925A]"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>

      {/* Native Privacy Policy Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setPrivacyOpen(false)}
        onClick={handleBackdropClick}
        aria-labelledby="privacy-modal-title"
        className="m-auto w-[min(92vw,40rem)] max-h-[85vh] overflow-y-auto rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-6 text-[#1C1B1A] shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DFD5] pb-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#B8925A] uppercase">
              Informativa ai sensi del GDPR (Reg. UE 2016/679)
            </p>
            <h2
              id="privacy-modal-title"
              className="mt-1 font-serif text-3xl font-medium text-[#1C1B1A]"
            >
              Privacy Policy
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setPrivacyOpen(false)}
            aria-label="Chiudi informativa privacy"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#E5DFD5] text-[#1C1B1A] transition-colors hover:border-[#B8925A] hover:text-[#9E7A45]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#6E6A63]">
          <p>
            <strong className="text-[#1C1B1A]">Titolare del trattamento:</strong>{' '}
            {SALON_INFO.name} {SALON_INFO.subtitle}, con sede in {SALON_INFO.address} — P.IVA{' '}
            {SALON_INFO.vatNumber}. Email di contatto: {SALON_INFO.email}.
          </p>
          <p>
            <strong className="text-[#1C1B1A]">Tipologia di dati trattati:</strong> questo
            sito web è una vetrina statica e non memorizza dati personali su database propri
            né utilizza cookie di profilazione di terze parti. I dati inseriti nel modulo di
            prenotazione (nome, servizio e fascia oraria) vengono impiegati esclusivamente
            per precompilare il messaggio inviato volontariamente dall’utente tramite
            WhatsApp.
          </p>
          <p>
            <strong className="text-[#1C1B1A]">Finalità e conservazione:</strong> le
            informazioni condivise su WhatsApp o telefonicamente sono utilizzate unicamente
            per gestire la prenotazione richiesta e vengono conservate per il tempo
            strettamente necessario all’erogazione del servizio.
          </p>
          <p>
            <strong className="text-[#1C1B1A]">Diritti dell’interessato:</strong> in
            qualsiasi momento è possibile richiedere l’accesso, la rettifica o la
            cancellazione dei propri dati scrivendo a {SALON_INFO.email}.
          </p>
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E5DFD5] pt-4">
          <button
            type="button"
            onClick={() => setPrivacyOpen(false)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#141413] px-6 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#B8925A]"
          >
            Ho capito
          </button>
        </div>
      </dialog>
    </footer>
  );
}
