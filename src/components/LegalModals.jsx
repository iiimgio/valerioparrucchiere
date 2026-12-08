import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { openCookiePreferences } from '../utils/cookieConsent';

export default function LegalModals({ activeDoc, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeDoc) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeDoc]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  const titles = {
    privacy: {
      eyebrow: 'Informativa Art. 13 Reg. UE 2016/679 (GDPR)',
      heading: 'Privacy Policy',
    },
    cookie: {
      eyebrow: 'Informativa Estesa — Provv. Garante 10/06/2021',
      heading: 'Cookie Policy',
    },
    legal: {
      eyebrow: 'D.Lgs. 70/2003 & Art. 35 DPR 633/1972',
      heading: 'Note Legali',
    },
  };

  const current = activeDoc ? titles[activeDoc] : null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="legal-modal-title"
      className="m-auto w-[min(94vw,44rem)] max-h-[86vh] overflow-y-auto rounded-sm border border-[#E2DDD5] bg-[#FAF9F6] p-6 text-[#121211] shadow-2xl sm:p-8"
    >
      {current && (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-[#E2DDD5] pb-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#9E7240] uppercase">
                {current.eyebrow}
              </p>
              <h2
                id="legal-modal-title"
                className="mt-1 font-heading text-2xl font-semibold tracking-[-0.03em] text-[#121211]"
              >
                {current.heading}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Chiudi documento legale"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#E2DDD5] text-[#121211] transition-colors hover:border-[#121211]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#57534E]">
            {activeDoc === 'privacy' && (
              <>
                <p>
                  <strong className="text-[#121211]">1. Titolare del trattamento:</strong>{' '}
                  {SALON_INFO.fullName}, con sede in {SALON_INFO.address}
                  {SALON_INFO.vatNumber ? ` — P.IVA ${SALON_INFO.vatNumber}` : ''}. Telefono:{' '}
                  {SALON_INFO.phoneDisplay} — Email: {SALON_INFO.email}.
                </p>
                <p>
                  <strong className="text-[#121211]">2. Tipologia di dati trattati:</strong>{' '}
                  questo sito web ha finalità esclusivamente informative e non dispone di
                  moduli di contatto, aree riservate o database utenti. Durante la
                  navigazione i sistemi informatici possono raccogliere dati tecnici
                  necessari alla trasmissione della pagina (es. indirizzo IP nei log del
                  server di hosting). I dati eventualmente comunicati telefonicamente per
                  fissare un appuntamento vengono utilizzati esclusivamente per gestire la
                  prenotazione.
                </p>
                <p>
                  <strong className="text-[#121211]">
                    3. Finalità e base giuridica del trattamento:
                  </strong>{' '}
                  erogazione tecnica del sito (legittimo interesse, Art. 6 par. 1 lett. f
                  GDPR), gestione delle prenotazioni richieste dall’interessato (esecuzione
                  di misure precontrattuali/contrattuali, Art. 6 par. 1 lett. b GDPR) e
                  visualizzazione della mappa interattiva Google Maps solo previo consenso
                  esplicito (Art. 6 par. 1 lett. a GDPR).
                </p>
                <p>
                  <strong className="text-[#121211]">
                    4. Servizi di terze parti e trasferimento dati:
                  </strong>{' '}
                  il sito utilizza Google Fonts per la visualizzazione dei caratteri e, solo
                  su consenso dell’utente, l’incorporamento di Google Maps (Google Ireland
                  Limited / Google LLC). L’eventuale trasferimento di dati verso gli Stati
                  Uniti avviene sulla base dell’EU-US Data Privacy Framework.
                </p>
                <p>
                  <strong className="text-[#121211]">5. Conservazione dei dati:</strong> i
                  dati comunicati telefonicamente per gli appuntamenti sono conservati per
                  il tempo strettamente necessario all’erogazione del servizio e agli
                  eventuali obblighi di legge.
                </p>
                <p>
                  <strong className="text-[#121211]">6. Diritti dell’interessato:</strong>{' '}
                  ai sensi degli artt. 15–22 del GDPR puoi richiedere in qualsiasi momento
                  l’accesso, la rettifica, la cancellazione, la limitazione o l’opposizione
                  al trattamento scrivendo a {SALON_INFO.email} o contattando il numero{' '}
                  {SALON_INFO.phoneDisplay}. Hai inoltre il diritto di proporre reclamo al{' '}
                  <strong className="text-[#121211]">
                    Garante per la protezione dei dati personali
                  </strong>{' '}
                  (www.garanteprivacy.it).
                </p>
              </>
            )}

            {activeDoc === 'cookie' && (
              <>
                <p>
                  <strong className="text-[#121211]">Cosa sono i cookie:</strong> i cookie e
                  gli strumenti di archiviazione locale (come <code>localStorage</code>)
                  sono piccoli file memorizzati dal browser per consentire il corretto
                  funzionamento del sito o integrare servizi esterni.
                </p>
                <p>
                  <strong className="text-[#121211]">
                    1. Strumenti tecnici (sempre attivi):
                  </strong>{' '}
                  utilizziamo una chiave tecnica in <code>localStorage</code> (
                  <code>valerio_cookie_consent_v1</code>) al solo scopo di ricordare la tua
                  scelta sul consenso ed evitare di riproporre il banner ad ogni visita. Non
                  richiede consenso ai sensi delle Linee Guida del Garante Privacy.
                </p>
                <p>
                  <strong className="text-[#121211]">
                    2. Cookie e servizi di terze parti (solo previo consenso):
                  </strong>{' '}
                  questo sito <strong className="text-[#121211]">non utilizza</strong>{' '}
                  cookie di profilazione pubblicitaria né sistemi di tracciamento marketing
                  (es. Meta Pixel o Google Ads). L’unico contenuto esterno opzionale è la
                  mappa interattiva di <strong className="text-[#121211]">Google Maps</strong>,
                  bloccata preventivamente finché non esprimi il consenso dal banner o dal
                  pulsante dedicato sulla mappa.
                </p>
                <p>
                  <strong className="text-[#121211]">
                    3. Modifica o revoca del consenso:
                  </strong>{' '}
                  puoi cambiare idea in qualsiasi momento cliccando su “Preferenze Cookie”
                  nel footer del sito, oppure eliminando i cookie dalle impostazioni del tuo
                  browser (Chrome, Safari, Firefox, Edge).
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      openCookiePreferences();
                    }}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#121211] px-4 text-xs font-medium tracking-[0.1em] text-[#121211] uppercase hover:bg-[#121211] hover:text-[#FAF9F6]"
                  >
                    Apri Preferenze Cookie
                  </button>
                </div>
              </>
            )}

            {activeDoc === 'legal' && (
              <>
                <p>
                  <strong className="text-[#121211]">Dati identificativi:</strong>{' '}
                  {SALON_INFO.fullName} — Sede operativa: {SALON_INFO.address}
                  {SALON_INFO.vatNumber ? ` — P.IVA: ${SALON_INFO.vatNumber}` : ''} — Tel.:{' '}
                  {SALON_INFO.phoneDisplay} — Email: {SALON_INFO.email}.
                </p>
                <p>
                  <strong className="text-[#121211]">
                    Natura delle informazioni e listino prezzi:
                  </strong>{' '}
                  il presente sito è una vetrina informativa e non effettua commercio
                  elettronico. I prezzi e le durate indicati nel listino hanno carattere
                  indicativo e possono essere confermati o adattati in salone in base alle
                  esigenze specifiche del servizio.
                </p>
                <p>
                  <strong className="text-[#121211]">Proprietà intellettuale:</strong> testi,
                  struttura grafica e marchio {SALON_INFO.fullName} sono protetti dalle
                  vigenti norme sul diritto d’autore e non possono essere riprodotti senza
                  autorizzazione.
                </p>
                <p>
                  <strong className="text-[#121211]">Collegamenti esterni:</strong> il sito
                  contiene link verso servizi esterni (es. Google Maps) gestiti da soggetti
                  terzi rispetto ai quali il titolare non ha controllo né responsabilità.
                </p>
              </>
            )}

            <p className="border-t border-[#E2DDD5] pt-3 font-mono text-[11px] tracking-[0.1em] text-[#57534E] uppercase">
              Ultimo aggiornamento: {SALON_INFO.legalUpdatedAt}
            </p>
          </div>

          <div className="mt-6 flex justify-end border-t border-[#E2DDD5] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#121211] px-6 text-xs font-medium tracking-[0.1em] text-[#FAF9F6] uppercase transition-colors hover:bg-[#9E7240]"
            >
              Chiudi
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
