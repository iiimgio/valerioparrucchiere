import { MapPin, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { openCookiePreferences } from '../utils/cookieConsent';
import BrandMonogram from './BrandMonogram';

export default function Footer({ onOpenLegal }) {
  return (
    <footer className="bg-[#121211] text-[#FAF9F6]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:grid-cols-3">
          {/* Brand with VP Monogram & Address */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <BrandMonogram variant="dark" className="h-10 w-10" />
              <div className="flex flex-col leading-none">
                <span className="font-heading text-lg font-bold tracking-[0.06em] text-[#FAF9F6]">
                  {SALON_INFO.brandTitle}
                </span>
                <span className="mt-1 font-mono text-[10px] font-medium tracking-[0.14em] text-[#9CA3AF] uppercase">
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

        {/* Bottom Legal Bar */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-[#9CA3AF] lg:flex-row lg:items-center">
          <p>
            © {new Date().getFullYear()} {SALON_INFO.fullName} — {SALON_INFO.city}
            {SALON_INFO.vatNumber && (
              <>
                {' '}• P.IVA{' '}
                <span className="font-mono text-[#FAF9F6]/85">{SALON_INFO.vatNumber}</span>
              </>
            )}
          </p>

          <nav aria-label="Documenti legali" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#FAF9F6]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookie')}
              className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#FAF9F6]"
            >
              Cookie Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('legal')}
              className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#FAF9F6]"
            >
              Note Legali
            </button>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#FAF9F6]"
            >
              Preferenze Cookie
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
