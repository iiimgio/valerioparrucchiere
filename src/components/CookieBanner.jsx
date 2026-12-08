import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useCookieConsent } from '../utils/cookieConsent';

const EASE = [0.16, 1, 0.3, 1];

export default function CookieBanner({ onOpenPolicy }) {
  const { hasDecided, mapsAllowed, acceptAll, rejectOptional, setMapsAllowed } =
    useCookieConsent();
  const [showPrefs, setShowPrefs] = useState(false);
  const [mapsDraft, setMapsDraft] = useState(mapsAllowed);

  useEffect(() => {
    setMapsDraft(mapsAllowed);
  }, [mapsAllowed]);

  useEffect(() => {
    const onOpenPrefs = () => {
      setMapsDraft(mapsAllowed);
      setShowPrefs(true);
    };
    window.addEventListener('valerio-open-cookie-prefs', onOpenPrefs);
    return () => window.removeEventListener('valerio-open-cookie-prefs', onOpenPrefs);
  }, [mapsAllowed]);

  useEffect(() => {
    if (!showPrefs) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowPrefs(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showPrefs]);

  const handleSavePrefs = () => {
    setMapsAllowed(mapsDraft);
    setShowPrefs(false);
  };

  return (
    <>
      {/* First-visit GDPR Banner (Garante Privacy 2021 compliant: X closes with technical only, equal Accept/Reject) */}
      <AnimatePresence>
        {!hasDecided && !showPrefs && (
          <motion.aside
            role="dialog"
            aria-label="Informativa sui cookie"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-2xl rounded-sm border border-[#E2DDD5] bg-[#FAF9F6] p-5 text-[#121211] shadow-[0_16px_44px_rgba(18,18,17,0.16)] sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#9E7240] uppercase">
                  Informativa Cookie
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  Questo sito utilizza esclusivamente cookie tecnici necessari al
                  funzionamento e, solo con il tuo consenso, l’integrazione di{' '}
                  <strong className="font-medium text-[#121211]">Google Maps</strong> per
                  mostrare la mappa del salone. Chiudendo questo avviso o cliccando su
                  “Rifiuta” resteranno attivi solo gli elementi tecnici.{' '}
                  {onOpenPolicy && (
                    <button
                      type="button"
                      onClick={() => onOpenPolicy('cookie')}
                      className="font-medium text-[#121211] underline underline-offset-4 hover:text-[#9E7240]"
                    >
                      Leggi la Cookie Policy
                    </button>
                  )}
                  .
                </p>
              </div>

              <button
                type="button"
                onClick={rejectOptional}
                aria-label="Chiudi e mantieni solo i cookie tecnici"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#E2DDD5] text-[#57534E] transition-colors hover:border-[#121211] hover:text-[#121211]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setShowPrefs(true)}
                className="min-h-[42px] text-left text-xs font-medium tracking-[0.08em] text-[#57534E] uppercase underline underline-offset-4 hover:text-[#121211]"
              >
                Personalizza scelte
              </button>

              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={rejectOptional}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#121211] bg-transparent px-5 py-2 text-xs font-medium tracking-[0.1em] text-[#121211] uppercase transition-colors hover:bg-[#121211] hover:text-[#FAF9F6]"
                >
                  Rifiuta non necessari
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#121211] px-5 py-2 text-xs font-medium tracking-[0.1em] text-[#FAF9F6] uppercase transition-colors hover:bg-[#9E7240]"
                >
                  Accetta tutti
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Preferences Modal (accessible anytime from Footer) */}
      <AnimatePresence>
        {showPrefs && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-prefs-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setShowPrefs(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#121211]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-sm border border-[#E2DDD5] bg-[#FAF9F6] p-6 text-[#121211] shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E2DDD5] pb-4">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#9E7240] uppercase">
                    Gestione Consenso
                  </p>
                  <h2
                    id="cookie-prefs-title"
                    className="mt-1 font-heading text-2xl font-semibold tracking-[-0.03em]"
                  >
                    Preferenze Cookie
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPrefs(false)}
                  aria-label="Chiudi preferenze cookie"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E2DDD5] text-[#121211] hover:border-[#121211]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 divide-y divide-[#E2DDD5]">
                <div className="flex items-start justify-between gap-4 pb-4">
                  <div>
                    <p className="text-sm font-semibold text-[#121211]">
                      Cookie tecnici necessari
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                      Indispensabili per il funzionamento del sito e per memorizzare la tua
                      scelta sui cookie. Sempre attivi.
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] tracking-[0.12em] text-[#9E7240] uppercase">
                    Sempre attivi
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 pt-4">
                  <div>
                    <label
                      htmlFor="toggle-google-maps"
                      className="cursor-pointer text-sm font-semibold text-[#121211]"
                    >
                      Mappa interattiva (Google Maps)
                    </label>
                    <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                      Consente il caricamento della mappa di Google in fondo alla pagina.
                      Google potrebbe impostare cookie tecnici/funzionali propri.
                    </p>
                  </div>

                  <input
                    id="toggle-google-maps"
                    type="checkbox"
                    checked={mapsDraft}
                    onChange={(e) => setMapsDraft(e.target.checked)}
                    className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#9E7240]"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2 border-t border-[#E2DDD5] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    rejectOptional();
                    setShowPrefs(false);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#121211] px-4 text-xs font-medium tracking-[0.1em] text-[#121211] uppercase hover:bg-[#121211] hover:text-[#FAF9F6]"
                >
                  Solo tecnici
                </button>
                <button
                  type="button"
                  onClick={handleSavePrefs}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#121211] px-5 text-xs font-medium tracking-[0.1em] text-[#FAF9F6] uppercase hover:bg-[#9E7240]"
                >
                  Salva preferenze
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
