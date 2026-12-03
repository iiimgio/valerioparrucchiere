import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

const NAV_LINKS = [
  { label: 'Chi Siamo', href: '#chi-siamo' },
  { label: 'Servizi & Listino', href: '#servizi' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Recensioni', href: '#recensioni' },
  { label: 'Contatti', href: '#prenota' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF8F5]/88 backdrop-blur-md border-b border-[#E5DFD5] shadow-[0_2px_20px_rgba(20,20,19,0.04)]'
            : 'bg-[#141413]/70 backdrop-blur-md border-b border-white/10'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Logo */}
          <a
            href="#top"
            className="group flex flex-col leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8925A]"
            aria-label={`${SALON_INFO.name} ${SALON_INFO.subtitle} — Torna in cima`}
          >
            <span
              className={`font-serif text-xl sm:text-2xl font-semibold tracking-[0.18em] transition-colors ${
                isScrolled ? 'text-[#1C1B1A]' : 'text-[#FAF8F5]'
              }`}
            >
              {SALON_INFO.name}
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-[0.34em] text-[#B8925A]">
              {SALON_INFO.subtitle}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navigazione principale" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-[#B8925A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8925A] ${
                  isScrolled ? 'text-[#1C1B1A]' : 'text-[#FAF8F5]/90'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#prenota"
              className="hidden sm:inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#B8925A] px-6 py-2.5 text-sm font-medium tracking-wide text-[#FAF8F5] transition-colors hover:bg-[#9E7A45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8925A]"
            >
              Prenota Ora
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Apri menu di navigazione"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border transition-colors lg:hidden ${
                isScrolled
                  ? 'border-[#E5DFD5] text-[#1C1B1A] hover:border-[#B8925A]'
                  : 'border-white/20 text-[#FAF8F5] hover:border-[#B8925A]'
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu di navigazione"
        className={`fixed inset-0 z-50 flex flex-col bg-[#141413] text-[#FAF8F5] transition-all duration-300 lg:hidden ${
          isOpen
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 -translate-y-4'
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-5 sm:px-8">
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold tracking-[0.18em] text-[#FAF8F5]">
              {SALON_INFO.name}
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-[0.34em] text-[#B8925A]">
              {SALON_INFO.subtitle}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Chiudi menu di navigazione"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/20 text-[#FAF8F5] transition-colors hover:border-[#B8925A] hover:text-[#B8925A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-center gap-2 px-6 py-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="flex min-h-[56px] items-center justify-between border-b border-white/10 font-serif text-3xl font-medium tracking-wide text-[#FAF8F5] transition-colors hover:text-[#B8925A]"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-5 w-5 text-[#B8925A]" aria-hidden="true" />
            </a>
          ))}

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="#prenota"
              onClick={() => setIsOpen(false)}
              className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#B8925A] px-6 text-base font-medium tracking-wide text-[#FAF8F5] transition-colors hover:bg-[#9E7A45]"
            >
              Prenota Appuntamento
            </a>
            <p className="text-center text-xs tracking-wide text-[#FAF8F5]/60">
              {SALON_INFO.address} • {SALON_INFO.phoneDisplay}
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
