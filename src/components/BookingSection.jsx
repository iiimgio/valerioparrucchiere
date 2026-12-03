import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Sun,
  Sunset,
  User,
} from 'lucide-react';
import { OPENING_HOURS, SALON_INFO, SERVICES } from '../data/salonData';

function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatItalianDate(isoDate) {
  if (!isoDate) return 'Da concordare';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
}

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
  const isOpen =
    todayEntry &&
    todayEntry.open !== null &&
    todayEntry.close !== null &&
    currentMinutes >= todayEntry.open &&
    currentMinutes < todayEntry.close;

  return {
    isOpen,
    currentDayIndex,
    label: isOpen ? 'Aperto ora' : 'Chiuso ora',
  };
}

export default function BookingSection({ selectedService }) {
  const [service, setService] = useState(SERVICES[0].name);
  const [preferredDate, setPreferredDate] = useState(getTodayIsoDate());
  const [timeSlot, setTimeSlot] = useState('Mattina (09:00 – 13:00)');
  const [fullName, setFullName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [liveStatus, setLiveStatus] = useState(() => getLiveOpeningStatus());

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  // Refresh live open/closed badge every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStatus(getLiveOpeningStatus());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  const minDate = useMemo(() => getTodayIsoDate(), []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    if (!trimmedName) {
      setErrorMessage('Inserisci il tuo nome e cognome per inviare la richiesta.');
      return;
    }

    setErrorMessage('');
    const formattedDate = formatItalianDate(preferredDate);
    const message = [
      `Ciao ${SALON_INFO.name}!`,
      `Vorrei richiedere un appuntamento:`,
      `• Nome: ${trimmedName}`,
      `• Servizio: ${service}`,
      `• Giorno preferito: ${formattedDate}`,
      `• Fascia oraria: ${timeSlot}`,
      `Attendo vostra conferma, grazie!`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="prenota"
      className="border-t border-[#E5DFD5] bg-[#F2EDE4]/55 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#B8925A] uppercase">
            Prenotazione & Contatti
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-[1.12] font-medium text-[#1C1B1A] sm:text-4xl lg:text-5xl">
            Prenota il tuo <em className="italic text-[#B8925A]">appuntamento</em> in pochi
            secondi.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#6E6A63] sm:text-base">
            Compila i dettagli qui sotto: il messaggio verrà preparato automaticamente su
            WhatsApp per confermare subito il tuo orario senza attese.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Interactive WhatsApp Appointment Configurator */}
          <div className="rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-6 shadow-[0_8px_30px_rgba(20,20,19,0.04)] sm:p-8 lg:col-span-7">
            <h3 className="font-serif text-2xl font-medium text-[#1C1B1A] sm:text-3xl">
              Configura la tua richiesta
            </h3>
            <p className="mt-1.5 text-sm text-[#6E6A63]">
              Nessun account richiesto — conferma diretta con il nostro staff.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              {/* Service Select */}
              <div>
                <label
                  htmlFor="booking-service"
                  className="mb-2 block text-xs font-semibold tracking-wider text-[#1C1B1A] uppercase"
                >
                  Servizio desiderato
                </label>
                <select
                  id="booking-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-[#E5DFD5] bg-white px-4 py-3 text-sm text-[#1C1B1A] transition-colors focus:border-[#B8925A] focus:outline-none"
                >
                  {SERVICES.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name} — {item.price} ({item.duration})
                    </option>
                  ))}
                </select>
              </div>

              {/* Date + Time Slot */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1C1B1A] uppercase"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#B8925A]" aria-hidden="true" />
                    Giorno preferito
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={minDate}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-[#E5DFD5] bg-white px-4 py-3 text-sm text-[#1C1B1A] transition-colors focus:border-[#B8925A] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1C1B1A] uppercase">
                    <Clock className="h-3.5 w-3.5 text-[#B8925A]" aria-hidden="true" />
                    Fascia oraria
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      {
                        value: 'Mattina (09:00 – 13:00)',
                        short: 'Mattina',
                        icon: Sun,
                      },
                      {
                        value: 'Pomeriggio (14:00 – 19:00)',
                        short: 'Pomeriggio',
                        icon: Sunset,
                      },
                    ].map(({ value, short, icon: Icon }) => {
                      const active = timeSlot === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setTimeSlot(value)}
                          aria-pressed={active}
                          className={`inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border px-3 text-sm font-medium transition-all ${
                            active
                              ? 'border-[#141413] bg-[#141413] text-[#FAF8F5]'
                              : 'border-[#E5DFD5] bg-white text-[#1C1B1A] hover:border-[#B8925A]'
                          }`}
                        >
                          <Icon className="h-4 w-4 text-[#B8925A]" aria-hidden="true" />
                          {short}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1C1B1A] uppercase"
                >
                  <User className="h-3.5 w-3.5 text-[#B8925A]" aria-hidden="true" />
                  Nome e Cognome
                </label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Es. Giulia Bianchi"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  aria-invalid={Boolean(errorMessage)}
                  className="min-h-[48px] w-full rounded-xl border border-[#E5DFD5] bg-white px-4 py-3 text-sm text-[#1C1B1A] placeholder:text-[#6E6A63]/60 transition-colors focus:border-[#B8925A] focus:outline-none"
                />
                {errorMessage && (
                  <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                    {errorMessage}
                  </p>
                )}
              </div>

              {/* Submit WhatsApp CTA */}
              <button
                type="submit"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#B8925A] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#FAF8F5] transition-colors hover:bg-[#9E7A45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8925A]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Richiedi su WhatsApp
              </button>
            </form>
          </div>

          {/* Right Column: Info, Live Opening Hours & Quick Contacts */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-6 sm:p-8 lg:col-span-5">
            <div>
              {/* Live Status Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DFD5] pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#6E6A63] uppercase">
                    Orari di Apertura
                  </p>
                  <p className="mt-1 font-serif text-2xl font-medium text-[#1C1B1A]">
                    Ti aspettiamo in salone
                  </p>
                </div>

                {/* Live JS Open/Closed Badge */}
                <span
                  aria-live="polite"
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide ${
                    liveStatus.isOpen
                      ? 'bg-emerald-950/10 text-emerald-800 border border-emerald-700/25'
                      : 'bg-[#F2EDE4] text-[#6E6A63] border border-[#E5DFD5]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      liveStatus.isOpen ? 'bg-emerald-600 animate-pulse' : 'bg-[#6E6A63]'
                    }`}
                    aria-hidden="true"
                  />
                  {liveStatus.label}
                </span>
              </div>

              {/* Weekly Hours Table */}
              <dl className="mt-5 space-y-2.5 text-sm">
                {OPENING_HOURS.map((item) => {
                  const isToday = item.dayIndex === liveStatus.currentDayIndex;
                  return (
                    <div
                      key={item.label}
                      className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 ${
                        isToday ? 'bg-[#F2EDE4] font-semibold text-[#1C1B1A]' : 'text-[#6E6A63]'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{item.label}</span>
                        {isToday && (
                          <span className="text-[10px] font-semibold tracking-wider text-[#9E7A45] uppercase">
                            Oggi
                          </span>
                        )}
                      </dt>
                      <dd className={item.open === null ? 'text-[#6E6A63]/75' : 'text-[#1C1B1A]'}>
                        {item.hours}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              {/* Address + Google Maps Link */}
              <div className="mt-6 rounded-xl border border-[#E5DFD5] bg-[#F2EDE4]/65 p-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#B8925A]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#6E6A63] uppercase">
                      Dove Siamo
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1C1B1A]">
                      {SALON_INFO.address}
                    </p>
                    <a
                      href={SALON_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#9E7A45] transition-colors hover:text-[#1C1B1A]"
                    >
                      Apri su Google Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Call & Instagram Actions */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={SALON_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#1C1B1A] bg-[#141413] px-4 py-2.5 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#B8925A] hover:border-[#B8925A]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Chiama Ora
              </a>
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#E5DFD5] bg-white px-4 py-2.5 text-sm font-medium text-[#1C1B1A] transition-colors hover:border-[#B8925A] hover:text-[#9E7A45]"
              >
                <Instagram className="h-4 w-4 text-[#B8925A]" aria-hidden="true" />
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
