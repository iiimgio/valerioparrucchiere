import { useEffect, useState } from 'react';
import {
  Accessibility,
  CalendarCheck,
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  Phone,
  Smile,
} from 'lucide-react';
import { OPENING_HOURS, SALON_INFO } from '../data/salonData';

function getLiveOpeningStatus() {
  const now = new Date();
  const romeParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Rome',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const weekdayStr = romeParts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(romeParts.find((p) => p.type === 'hour')?.value ?? 0);
  const minute = Number(romeParts.find((p) => p.type === 'minute')?.value ?? 0);

  const currentDayIndex = weekdayMap[weekdayStr] ?? now.getDay();
  const currentMinutes = hour * 60 + minute;

  const todayEntry = OPENING_HOURS.find((d) => d.dayIndex === currentDayIndex);
  const isOpen = Boolean(
    todayEntry?.ranges.some(
      (range) => currentMinutes >= range.open && currentMinutes < range.close
    )
  );

  return {
    isOpen,
    currentDayIndex,
    label: isOpen ? 'Aperto ora' : 'Chiuso ora',
  };
}

export default function BookingSection() {
  const [liveStatus, setLiveStatus] = useState(() => getLiveOpeningStatus());

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStatus(getLiveOpeningStatus());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="contatti"
      className="border-t border-[#E4E7EC] bg-[#F5F6F8] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#9A6B3B] uppercase">
            Orari & Contatti
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
            Prenota il tuo appuntamento.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A606B] sm:text-base">
            Chiamaci direttamente per verificare la prima disponibilità e riservare il tuo
            orario in salone.
          </p>
        </div>

        {/* Clean 2-Column Layout */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Card: Contacts, Call Button & Google Maps */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-8 lg:col-span-6">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#111315]">
                Contatti e Indirizzo
              </h3>
              <p className="mt-1.5 text-sm text-[#5A606B]">
                Prenotazione telefonica consigliata per evitare attese.
              </p>

              {/* Primary Direct Call Button */}
              <a
                href={SALON_INFO.phoneHref}
                className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#111315] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9A6B3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B] sm:text-base"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                Chiama per Prenotare: {SALON_INFO.phoneDisplay}
              </a>

              {/* Address Box + Maps Link */}
              <div className="mt-6 rounded-xl border border-[#E4E7EC] bg-[#F5F6F8] p-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6B3B]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#5A606B] uppercase">
                      Dove Siamo
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#111315]">
                      {SALON_INFO.address}
                    </p>
                  </div>
                </div>

                <a
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#E4E7EC] bg-white px-4 py-2 text-sm font-medium text-[#111315] transition-colors hover:border-[#111315]"
                >
                  Apri su Google Maps
                  <ExternalLink className="h-4 w-4 text-[#9A6B3B]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Compact Info Summary */}
            <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#E4E7EC] pt-5 text-xs text-[#5A606B] sm:grid-cols-2">
              <li className="flex items-center gap-2">
                <CalendarCheck className="h-4 w-4 shrink-0 text-[#9A6B3B]" aria-hidden="true" />
                <span>Prenotazione consigliata</span>
              </li>
              <li className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 shrink-0 text-[#9A6B3B]" aria-hidden="true" />
                <span>Carte di credito, debito e NFC</span>
              </li>
              <li className="flex items-center gap-2">
                <Accessibility className="h-4 w-4 shrink-0 text-[#9A6B3B]" aria-hidden="true" />
                <span>Ingresso accessibile in sedia a rotelle</span>
              </li>
              <li className="flex items-center gap-2">
                <Smile className="h-4 w-4 shrink-0 text-[#9A6B3B]" aria-hidden="true" />
                <span>Adatto anche ai bambini</span>
              </li>
            </ul>
          </div>

          {/* Right Card: Weekly Opening Hours + Live Status */}
          <div className="rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E7EC] pb-5">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-[#9A6B3B]" aria-hidden="true" />
                <h3 className="font-heading text-xl font-bold text-[#111315]">
                  Orari di Apertura
                </h3>
              </div>

              {/* Live Badge (Europe/Rome, handles Thursday 12:30-15:00 break) */}
              <span
                aria-live="polite"
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                  liveStatus.isOpen
                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border border-[#E4E7EC] bg-[#F5F6F8] text-[#5A606B]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    liveStatus.isOpen ? 'bg-emerald-600' : 'bg-[#5A606B]'
                  }`}
                  aria-hidden="true"
                />
                {liveStatus.label}
              </span>
            </div>

            <dl className="mt-5 divide-y divide-[#E4E7EC] text-sm">
              {OPENING_HOURS.map((day) => {
                const isToday = day.dayIndex === liveStatus.currentDayIndex;
                const isClosed = day.ranges.length === 0;
                return (
                  <div
                    key={day.label}
                    className={`flex flex-wrap items-center justify-between gap-2 py-3 ${
                      isToday ? 'font-semibold text-[#111315]' : 'text-[#5A606B]'
                    }`}
                  >
                    <dt className="flex items-center gap-2">
                      <span>{day.label}</span>
                      {isToday && (
                        <span className="rounded-full bg-[#F5F6F8] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#9A6B3B] uppercase">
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
      </div>
    </section>
  );
}
