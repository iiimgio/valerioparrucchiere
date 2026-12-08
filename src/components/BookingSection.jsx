import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Navigation, Phone, X } from 'lucide-react';
import { OPENING_HOURS, SALON_INFO } from '../data/salonData';
import { getLiveOpeningStatus } from '../utils/openingHours';
import { useCookieConsent } from '../utils/cookieConsent';

const EASE = [0.16, 1, 0.3, 1];

const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Valerio%20Parrucchiere%20Maschile%2C%20Corso%20della%20Giovecca%20185%2FB%2C%2044121%20Ferrara%20FE&t=&z=16&ie=UTF8&iwloc=&output=embed';

const AMENITIES = [
  'Su appuntamento',
  'Pagamenti Carte e NFC',
  'Accessibile in sedia a rotelle',
  'Taglio bambini',
];

export default function BookingSection({
  selectedServices,
  onToggleService,
  onClearServices,
}) {
  const [liveStatus, setLiveStatus] = useState(() => getLiveOpeningStatus());
  const { mapsAllowed, acceptAll } = useCookieConsent();

  useEffect(() => {
    const interval = setInterval(() => setLiveStatus(getLiveOpeningStatus()), 60_000);
    return () => clearInterval(interval);
  }, []);

  const totalMinutes = selectedServices.reduce((sum, s) => sum + (s.durationMinutes || 0), 0);
  const totalPrice = selectedServices.reduce((sum, s) => sum + (s.priceValue || 0), 0);

  return (
    <section
      id="contatti"
      className="border-t border-[#E2DDD5] bg-[#F2EFE9] py-16 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.03em] text-[#121211] sm:text-4xl lg:text-5xl">
            Dove siamo, orari e contatti.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Chiamaci per fissare un orario: siamo in Corso della Giovecca 185/B, Ferrara.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contacts & booking summary */}
          <div className="lg:col-span-6">
            <h3 className="font-heading text-xl font-semibold tracking-[-0.03em] text-[#121211]">
              Contatti e Prenotazione
            </h3>
            <p className="mt-2 text-sm text-[#57534E]">
              Prenotazione telefonica consigliata per evitare attese.
            </p>

            {selectedServices.length > 0 && (
              <div className="mt-6 border-l-2 border-[#9E7240] bg-[#FAF9F6]/70 p-5">
                <div className="flex items-center justify-between gap-2 border-b border-[#E2DDD5] pb-3">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#9E7240] uppercase">
                    Il tuo riepilogo ({selectedServices.length})
                  </span>
                  <button
                    type="button"
                    onClick={onClearServices}
                    className="text-xs font-medium text-[#57534E] underline underline-offset-2 hover:text-[#121211]"
                  >
                    Azzera
                  </button>
                </div>

                <ul className="mt-3 space-y-2">
                  {selectedServices.map((service) => (
                    <li
                      key={service.id}
                      className="flex items-center justify-between gap-2 text-sm"
                    >
                      <span className="font-medium text-[#121211]">{service.name}</span>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-mono text-xs text-[#9E7240]">{service.price}</span>
                        <button
                          type="button"
                          onClick={() => onToggleService(service)}
                          aria-label={`Rimuovi ${service.name}`}
                          className="inline-flex h-6 w-6 items-center justify-center text-[#57534E] hover:text-[#121211]"
                        >
                          <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-between border-t border-[#E2DDD5] pt-3 font-mono text-xs tracking-[0.14em] text-[#57534E] uppercase">
                  <span>~{totalMinutes} min</span>
                  <span>
                    Totale <span className="text-sm text-[#121211]">€ {totalPrice}</span>
                  </span>
                </div>
              </div>
            )}

            <motion.a
              href={SALON_INFO.phoneHref}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="group mt-8 inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#121211] px-5 py-3 text-[13px] font-medium tracking-[0.1em] text-[#FAF9F6] uppercase transition-colors duration-500 hover:bg-[#9E7240] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7240]"
            >
              <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Chiama Ora: {SALON_INFO.phoneDisplay}
            </motion.a>

            <div className="mt-8 border-t border-[#E2DDD5] pt-5">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#57534E] uppercase">
                Indirizzo
              </p>
              <p className="mt-2 text-sm font-medium text-[#121211]">{SALON_INFO.address}</p>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-2 border-t border-[#E2DDD5] pt-5 font-mono text-[11px] tracking-[0.14em] text-[#57534E] uppercase sm:grid-cols-2">
              {AMENITIES.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-px w-3 bg-[#9E7240]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Weekly hours */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#121211] pb-4">
              <h3 className="font-heading text-xl font-semibold tracking-[-0.03em] text-[#121211]">
                Orari di Apertura
              </h3>

              <span
                aria-live="polite"
                className={`inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase ${
                  liveStatus.isOpen
                    ? 'text-emerald-800'
                    : liveStatus.isLunchBreak
                      ? 'text-amber-800'
                      : 'text-[#57534E]'
                }`}
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {liveStatus.isOpen && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  )}
                  <span
                    className={`relative inline-flex h-2 w-2 rounded-full ${
                      liveStatus.isOpen
                        ? 'bg-emerald-600'
                        : liveStatus.isLunchBreak
                          ? 'bg-amber-500'
                          : 'bg-[#57534E]'
                    }`}
                  />
                </span>
                {liveStatus.badgeLabel}
              </span>
            </div>

            <dl className="divide-y divide-[#E2DDD5]">
              {OPENING_HOURS.map((day) => {
                const isToday = day.dayIndex === liveStatus.currentDayIndex;
                const isClosed = day.ranges.length === 0;
                return (
                  <div
                    key={day.label}
                    className={`flex flex-wrap items-center justify-between gap-2 border-l-2 py-4 pl-4 ${
                      isToday
                        ? 'border-l-[#9E7240] bg-[#FAF9F6]/70'
                        : 'border-l-transparent'
                    }`}
                  >
                    <dt
                      className={`flex items-center gap-3 text-sm ${
                        isToday ? 'font-semibold text-[#121211]' : 'text-[#57534E]'
                      }`}
                    >
                      {day.label}
                      {isToday && (
                        <span className="font-mono text-[10px] tracking-[0.14em] text-[#9E7240] uppercase">
                          Oggi
                        </span>
                      )}
                    </dt>
                    <dd
                      className={`font-mono text-sm tabular-nums ${
                        isClosed ? 'text-[#57534E]/70' : 'text-[#121211]'
                      }`}
                    >
                      {day.display}
                    </dd>
                  </div>
                );
              })}
            </dl>
            <div className="border-t border-[#E2DDD5]" />
          </div>
        </div>

        {/* Framed map with GDPR preventive block until consented */}
        <div className="mt-16">
          <div className="h-[360px] w-full overflow-hidden rounded-sm border border-[#E2DDD5] bg-[#FAF9F6] md:h-[420px]">
            {mapsAllowed ? (
              <iframe
                src={MAPS_EMBED_URL}
                title="Mappa Valerio Parrucchiere Maschile Ferrara"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[35%] contrast-[1.03] transition-all duration-700 hover:grayscale-0"
                allowFullScreen
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                <MapPin
                  className="h-7 w-7 text-[#9E7240]"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <p className="mt-4 font-heading text-xl font-semibold tracking-[-0.03em] text-[#121211]">
                  Mappa interattiva Google Maps
                </p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#57534E]">
                  Per tutelare la tua privacy, la mappa di Google Maps viene caricata solo
                  dopo il tuo consenso. Puoi attivarla qui oppure aprire direttamente le
                  indicazioni.
                </p>
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={acceptAll}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#121211] px-6 py-2.5 text-xs font-medium tracking-[0.1em] text-[#FAF9F6] uppercase transition-colors hover:bg-[#9E7240]"
                  >
                    Carica Mappa Google
                  </button>
                  <a
                    href={SALON_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#121211] px-5 py-2.5 text-xs font-medium tracking-[0.1em] text-[#121211] uppercase transition-colors hover:bg-[#121211] hover:text-[#FAF9F6]"
                  >
                    Apri su Google Maps
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-col items-start justify-between gap-4 border-y border-[#E2DDD5] py-5 sm:flex-row sm:items-center">
            <p className="font-mono text-xs tracking-[0.14em] text-[#121211] uppercase">
              {SALON_INFO.address}
            </p>

            <motion.a
              href={SALON_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#121211] px-6 py-2.5 text-[13px] font-medium tracking-[0.1em] text-[#FAF9F6] uppercase transition-colors duration-500 hover:bg-[#9E7240] sm:w-auto"
            >
              <Navigation className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              Apri Indicazioni su Google Maps
              <ExternalLink className="h-3 w-3 opacity-80" strokeWidth={1.5} aria-hidden="true" />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
