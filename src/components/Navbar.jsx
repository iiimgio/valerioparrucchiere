import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import BrandMonogram from './BrandMonogram';

const NAV_LINKS = [
  { label: 'Il Salone', href: '#il-salone' },
  { label: 'Servizi', href: '#servizi' },
  { label: 'Galleria', href: '#galleria' },
  { label: 'Orari & Contatti', href: '#contatti' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 h-20 border-b border-[#E4E7EC] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand with Custom VP Monogram */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A6B3B]"
          aria-label={`${SALON_INFO.fullName} — Torna in cima`}
        >
          <BrandMonogram
            variant="light"
            className="h-10 w-10 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-heading text-lg font-bold tracking-[0.06em] text-[#111315] sm:text-xl">
              {SALON_INFO.brandTitle}
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-[0.14em] text-[#5A606B] uppercase">
              {SALON_INFO.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navigazione principale" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5A606B] transition-colors hover:text-[#111315] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A6B3B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Call CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <motion.a
            href={SALON_INFO.phoneHref}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="group hidden min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#111315] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9A6B3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B] sm:inline-flex"
          >
            <Phone
              className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-12"
              aria-hidden="true"
            />
            <span>Chiama: {SALON_INFO.phoneShort}</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-panel"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#E4E7EC] bg-white text-[#111315] transition-colors hover:border-[#111315] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Clean Mobile Menu Drawer */}
      {menuOpen && (
        <div
          id="mobile-menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Menu di navigazione"
          className="fixed inset-x-0 top-20 bottom-0 z-40 flex flex-col justify-between border-t border-[#E4E7EC] bg-white px-4 py-6 sm:px-6 md:hidden"
        >
          <nav className="flex flex-col divide-y divide-[#E4E7EC]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[52px] items-center font-heading text-xl font-semibold text-[#111315] transition-colors hover:text-[#9A6B3B]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-3 border-t border-[#E4E7EC] pt-5">
            <a
              href={SALON_INFO.phoneHref}
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#111315] px-5 text-sm font-medium text-white transition-colors hover:bg-[#9A6B3B]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Chiama: {SALON_INFO.phoneShort}
            </a>
            <p className="text-center text-xs text-[#5A606B]">{SALON_INFO.address}</p>
          </div>
        </div>
      )}
    </header>
  );
}
