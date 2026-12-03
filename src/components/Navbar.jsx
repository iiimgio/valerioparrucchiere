import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import BrandMonogram from './BrandMonogram';

const NAV_LINKS = [
  { id: 'il-salone', label: 'Il Salone', href: '#il-salone' },
  { id: 'il-metodo', label: 'Il Metodo', href: '#il-metodo' },
  { id: 'servizi', label: 'Servizi', href: '#servizi' },
  { id: 'galleria', label: 'Galleria', href: '#galleria' },
  { id: 'recensioni', label: 'Recensioni', href: '#recensioni' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
  { id: 'contatti', label: 'Dove Siamo', href: '#contatti' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Scroll-Spy: highlight the section currently in view
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      if (window.scrollY < 220) {
        setActiveSection('');
        return;
      }

      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll while mobile drawer is open, and auto-close on desktop resize
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [isOpen]);

  const handleMobileNavClick = (event, targetId) => {
    event.preventDefault();
    setIsOpen(false);

    // Wait a tick so body overflow is restored before smooth scrolling
    requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E4E7EC] bg-[#FFFFFF]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Brand with Custom VP Monogram */}
          <a
            href="#top"
            onClick={() => setIsOpen(false)}
            className="group flex min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A6B3B]"
            aria-label={`${SALON_INFO.fullName} — Torna in cima`}
          >
            <BrandMonogram
              variant="light"
              className="h-10 w-10 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex min-w-0 flex-col leading-none">
              <span className="font-heading text-lg font-bold tracking-[0.06em] text-[#111315] sm:text-xl">
                {SALON_INFO.brandTitle}
              </span>
              <span className="mt-1 truncate text-[10px] font-medium tracking-[0.12em] text-[#5A606B] uppercase">
                {SALON_INFO.brandSubtitle}
              </span>
            </div>
          </a>

          {/* Desktop Nav (lg+) with Animated Scroll-Spy */}
          <nav
            aria-label="Navigazione principale"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A6B3B] ${
                    isActive
                      ? 'text-[#111315]'
                      : 'text-[#5A606B] hover:text-[#111315]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavLink"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#9A6B3B]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: Desktop CTA (lg+) & Mobile/Tablet Hamburger (<lg) */}
          <div className="flex shrink-0 items-center gap-2.5">
            <motion.a
              href={SALON_INFO.phoneHref}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="group hidden min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#111315] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9A6B3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B] lg:inline-flex"
            >
              <Phone
                className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-12"
                aria-hidden="true"
              />
              <span>Chiama: {SALON_INFO.phoneShort}</span>
            </motion.a>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Chiudi menu' : 'Apri menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu-panel"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E4E7EC] bg-[#FFFFFF] text-[#111315] transition-colors hover:border-[#111315] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3B] lg:hidden"
            >
              {isOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Drawer — Rendered OUTSIDE <header> to avoid backdrop-filter fixed trap */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu di navigazione"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-20 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-[#E4E7EC] bg-[#FFFFFF] px-4 py-6 sm:px-6 lg:hidden"
          >
            <nav aria-label="Menu mobile" className="flex flex-col divide-y divide-[#E4E7EC]">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => handleMobileNavClick(event, link.id)}
                    className={`flex min-h-[52px] items-center justify-between font-heading text-lg font-semibold transition-colors ${
                      isActive
                        ? 'text-[#9A6B3B]'
                        : 'text-[#111315] hover:text-[#9A6B3B]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        className="h-2 w-2 rounded-full bg-[#9A6B3B]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="mt-6 space-y-3 border-t border-[#E4E7EC] pt-5">
              <a
                href={SALON_INFO.phoneHref}
                onClick={() => setIsOpen(false)}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#111315] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#9A6B3B]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Chiama Ora: {SALON_INFO.phoneDisplay}
              </a>
              <p className="text-center text-xs text-[#5A606B]">
                Corso della Giovecca, 185/B • Ferrara
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
