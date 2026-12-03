import { AnimatePresence, motion } from 'framer-motion';
import { Phone, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function FloatingSummaryBar({ selectedServices, onClearAll }) {
  const count = selectedServices.length;
  const totalMinutes = selectedServices.reduce(
    (sum, s) => sum + (s.durationMinutes || 0),
    0
  );
  const totalPrice = selectedServices.reduce(
    (sum, s) => sum + (s.priceValue || 0),
    0
  );

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          role="region"
          aria-label="Riepilogo servizi selezionati"
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 36, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-3xl sm:inset-x-6 sm:bottom-5"
        >
          <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#111315] px-4 py-3.5 text-white shadow-[0_18px_48px_rgba(17,19,21,0.32)] sm:flex-row sm:items-center sm:justify-between sm:px-5">
            {/* Summary Info */}
            <div className="flex items-center justify-between gap-4 sm:justify-start">
              <div>
                <p className="text-xs font-medium text-[#9CA3AF]">
                  {count === 1 ? '1 servizio' : `${count} servizi`} • ~{totalMinutes} min
                </p>
                <p className="mt-0.5 font-heading text-lg font-bold text-white">
                  Totale indicativo:{' '}
                  <span className="text-[#D49B5E]">€ {totalPrice}</span>
                </p>
              </div>

              {/* Mobile Clear Button */}
              <button
                type="button"
                onClick={onClearAll}
                aria-label="Azzera selezione servizi"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-white/15 text-[#9CA3AF] transition-colors hover:border-white/40 hover:text-white sm:hidden"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2.5">
              <motion.a
                href={SALON_INFO.phoneHref}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#9A6B3B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B27E47] sm:flex-none"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Chiama per Prenotare
              </motion.a>

              {/* Desktop Clear Button */}
              <button
                type="button"
                onClick={onClearAll}
                aria-label="Azzera selezione servizi"
                className="hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/15 text-[#9CA3AF] transition-colors hover:border-white/40 hover:text-white sm:inline-flex"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
