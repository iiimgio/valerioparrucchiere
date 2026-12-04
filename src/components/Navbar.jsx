import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import BrandMonogram from './BrandMonogram';

const EASE = [0.16, 1, 0.3, 1];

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
        if (el && el.offsetTop <= scrollPosition) current = id;
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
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
    requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E2DDD5] bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-8 xl:gap-8 xl:px-12">
          <a
            href="#top"
            onClick={() => setIsOpen(false)}
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7240]"
            aria-label={`${SALON_INFO.fullName} — Torna in cima`}
          >
            <BrandMonogram variant="light" className="h-9 w-9 shrink-0" />
            <div className="flex shrink-0 flex-col leading-none whitespace-nowrap">
              <span className="font-heading text-lg font-bold tracking-[0.08em] whitespace-nowrap text-[#121211]">
                {SALON_INFO.brandTitle}
              </span>
              <span className="mt-1.5 font-mono text-[10px] tracking-[0.14em] whitespace-nowrap text-[#57534E] uppercase">
                PARRUCCHIERE MASCHILE
              </span>
            </div>
          </a>

          <nav
            aria-label="Navigazione principale"
            className="hidden items-center gap-4 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative shrink-0 py-2 text-[11px] font-medium tracking-[0.07em] whitespace-nowrap uppercase transition-colors duration-500 xl:text-[13px] xl:tracking-[0.12em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7240] ${
                    isActive ? 'text-[#121211]' : 'text-[#57534E] hover:text-[#121211]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavLink"
                      transition={{ duration: 0.5, ease: EASE }}
                      className="absolute right-0 bottom-0 left-0 h-px bg-[#9E7240]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <motion.a
              href={SALON_INFO.phoneHref}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="group hidden min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-sm bg-[#121211] px-4 py-2.5 text-xs font-medium tracking-[0.08em] whitespace-nowrap text-[#FAF9F6] uppercase transition-colors duration-500 hover:bg-[#9E7240] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7240] lg:inline-flex xl:px-5 xl:text-[13px] xl:tracking-[0.1em]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="whitespace-nowrap">{SALON_INFO.phoneShort}</span>
            </motion.a>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Chiudi menu' : 'Apri menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu-panel"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#E2DDD5] bg-[#FAF9F6] text-[#121211] transition-colors hover:border-[#121211] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7240] lg:hidden"
            >
              {isOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer rendered OUTSIDE <header> (backdrop-filter containing-block fix) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu di navigazione"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-x-0 top-20 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-[#E2DDD5] bg-[#FAF9F6] px-5 py-6 sm:px-8 lg:hidden"
          >
            <nav aria-label="Menu mobile" className="flex flex-col divide-y divide-[#E2DDD5]">
              {NAV_LINKS.map((link, index) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => handleMobileNavClick(event, link.id)}
                    className={`flex min-h-[52px] items-center justify-between font-heading text-xl font-semibold tracking-[-0.03em] transition-colors ${
                      isActive ? 'text-[#9E7240]' : 'text-[#121211] hover:text-[#9E7240]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs tracking-[0.14em] text-[#57534E]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-6 space-y-3 border-t border-[#E2DDD5] pt-5">
              <a
                href={SALON_INFO.phoneHref}
                onClick={() => setIsOpen(false)}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm bg-[#121211] px-5 text-[13px] font-medium tracking-[0.1em] text-[#FAF9F6] uppercase transition-colors hover:bg-[#9E7240]"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                Chiama Ora: {SALON_INFO.phoneDisplay}
              </a>
              <p className="text-center font-mono text-[11px] tracking-[0.14em] text-[#57534E] uppercase">
                Corso della Giovecca, 185/B • Ferrara
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
