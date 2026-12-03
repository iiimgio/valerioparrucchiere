import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Accessibility,
  CalendarCheck,
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Scissors,
  Smile,
  X,
} from 'lucide-react';
import { OPENING_HOURS, SALON_INFO } from '../data/salonData';
import { getLiveOpeningStatus } from '../utils/openingHours';
import BarberHeritageBar from './BarberHeritageBar';

const EASE = [0.22, 1, 0.36, 1];

const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Valerio%20Parrucchiere%20Maschile%2C%20Corso%20della%20Giovecca%20185%2FB%2C%2044121%20Ferrara%20FE&t=&z=16&ie=UTF8&iwloc=&output=embed';

export default function BookingSection({
  selectedServices,
  onToggleService,
  onClearServices,
}) {
  const [liveStatus, setLiveStatus] = useState(() => getLiveOpeningStatus());

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStatus(getLiveOpeningStatus());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  const totalMinutes = selectedServices.reduce(
    (sum, s) => sum + (s.durationMinutes || 0),
    0
  );
  const totalPrice = selectedServices.reduce(
    (sum, s) => sum + (s.priceValue || 0),
    0
  );

  return (
    <section id="contatti" className="bg-white py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10"
      >
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#9A6B3B] uppercase">
            Dove Siamo, Orari & Contatti
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
            Prenota il tuo appuntamento a Ferrara.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A606B] sm:text-base">
            Chiamaci direttamente per verificare la prima disponibilità e raggiungici
            comodamente in Corso della Giovecca 185/B.
          </p>
        </div>

        {/* Top 2 Balanced Columns */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Contacts & Multi-Service Booking Summary */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-[#F5F6F8] p-6 sm:p-8 lg:col-span-6">
            <div>
              <BarberHeritageBar className="mb-4 w-20" />
              <h3 className="font-heading text-xl font-bold text-[#111315]">
                Contatti e Prenotazione
              </h3>
              <p className="mt-1.5 text-sm text-[#5A606B]">
                Prenotazione telefonica consigliata per evitare attese.
              </p>

              {/* Synchronized Multi-Service Summary Box */}
              {selectedServices.length > 0 && (
                <div className="mt-5 rounded-xl border border-[#9A6B3B]/45 bg-white p-4">
                  <div className="flex items-center justify-between gap-2 border-b border-[#E4E7EC] pb-2.5">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wider text-[#9A6B3B] uppercase">
                      <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
                      Il tuo riepilogo ({selectedServices.length})
                    </span>
                    <button
                      type="button"
                      onClick={onClearServices}
                      className="text-xs font-medium text-[#5A606B] underline underline-offset-2 hover:text-[#111315]"
                    >
                      Azzera
                    </button>
                  </div>

                  <ul className="mt-2.5 space-y-2">
                    {selectedServices.map((service) => (
                      <li
                        key={service.id}
                        className="flex items-center justify-between gap-2 text-sm"
                      >
                        <span className="font-medium text-[#111315]">
                          {service.name}
                        </span>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="text-xs font-semibold text-[#9A6B3B]">
                            {service.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleService(service)}
                            aria-label={`Rimuovi ${service.name}`}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[#5A606B] hover:bg-[#F5F6F8] hover:text-[#111315]"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex items-center justify-between border-t border-[#E4E7EC] pt-2.5 text-xs text-[#5A606B]">
                    <span>Durata stimata: ~{totalMinutes} min</span>
                    <span className="font-heading text-sm font-bold text-[#111315]">
                      Totale indicativo:{' '}
                      <span className="text-[#9A6B3B]">€ {totalPrice}</span>
                    </span>
                  </div>
                </div>
              )}

              {/* Primary Graphite Call Button */}
              <motion.a
                href={SALON_INFO.phoneHref}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="group mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#111315] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9A6B3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B] sm:text-base"
              >
                <Phone
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-rotate-12"
                  aria-hidden="true"
                />
                Chiama Ora: {SALON_INFO.phoneDisplay}
              </motion.a>

              {/* Address Card */}
              <div className="mt-6 rounded-xl border border-[#E4E7EC] bg-white p-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6B3B]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#5A606B] uppercase">
                      Indirizzo
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#111315]">
                      {SALON_INFO.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Info Summary */}
            <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#E4E7EC] pt-5 text-xs text-[#5A606B] sm:grid-cols-2">
              <li className="flex items-center gap-2">
                <CalendarCheck
                  className="h-4 w-4 shrink-0 text-[#9A6B3B]"
                  aria-hidden="true"
                />
                <span>Su appuntamento</span>
              </li>
              <li className="flex items-center gap-2">
                <CreditCard
                  className="h-4 w-4 shrink-0 text-[#9A6B3B]"
                  aria-hidden="true"
                />
                <span>Pagamenti Carte e NFC</span>
              </li>
              <li className="flex items-center gap-2">
                <Accessibility
                  className="h-4 w-4 shrink-0 text-[#9A6B3B]"
                  aria-hidden="true"
                />
                <span>Accessibile in sedia a rotelle</span>
              </li>
              <li className="flex items-center gap-2">
                <Smile className="h-4 w-4 shrink-0 text-[#9A6B3B]" aria-hidden="true" />
                <span>Taglio bambini</span>
              </li>
            </ul>
          </div>

          {/* Right Column: Weekly Opening Hours + Live Status */}
          <div className="rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E7EC] pb-5">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-[#9A6B3B]" aria-hidden="true" />
                <h3 className="font-heading text-xl font-bold text-[#111315]">
                  Orari di Apertura
                </h3>
              </div>

              <span
                aria-live="polite"
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                  liveStatus.isOpen
                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                    : liveStatus.isLunchBreak
                      ? 'border border-amber-200 bg-amber-50 text-amber-800'
                      : 'border border-[#E4E7EC] bg-[#F5F6F8] text-[#5A606B]'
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
                          : 'bg-[#5A606B]'
                    }`}
                  />
                </span>
                {liveStatus.badgeLabel}
              </span>
            </div>

            <dl className="mt-4 space-y-1 text-sm">
              {OPENING_HOURS.map((day) => {
                const isToday = day.dayIndex === liveStatus.currentDayIndex;
                const isClosed = day.ranges.length === 0;
                return (
                  <div
                    key={day.label}
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-lg px-3 py-3 transition-colors ${
                      isToday
                        ? 'bg-[#F5F6F8] font-semibold text-[#111315]'
                        : 'border-b border-[#E4E7EC]/70 text-[#5A606B] last:border-b-0'
                    }`}
                  >
                    <dt className="flex items-center gap-2">
                      <span>{day.label}</span>
                      {isToday && (
                        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#9A6B3B] ring-1 ring-[#E4E7EC] uppercase">
                          Oggi
                        </span>
                      )}
                    </dt>
                    <dd
                      className={
                        isClosed
                          ? 'text-[#5A606B]/75'
                          : isToday
                            ? 'text-[#111315]'
                            : 'font-medium text-[#111315]'
                      }
                    >
                      {day.display}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>

        {/* Bottom Full-Width Interactive Google Map */}
        <div className="mt-8">
          <div className="h-[360px] w-full overflow-hidden rounded-2xl border border-[#E4E7EC] bg-[#F5F6F8] md:h-[420px]">
            <iframe
              src={MAPS_EMBED_URL}
              title="Mappa Valerio Parrucchiere Maschile Ferrara"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>

          {/* Compact Directions Bar Below Map */}
          <div className="mt-3 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#E4E7EC] bg-[#F5F6F8] px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5 text-sm font-medium text-[#111315]">
              <MapPin className="h-4 w-4 shrink-0 text-[#9A6B3B]" aria-hidden="true" />
              <span>{SALON_INFO.address}</span>
            </div>

            <motion.a
              href={SALON_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#111315] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9A6B3B] sm:w-auto"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Apri Indicazioni su Google Maps
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
