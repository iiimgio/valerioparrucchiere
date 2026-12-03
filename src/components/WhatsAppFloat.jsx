import { MessageCircle } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function WhatsAppFloat() {
  const quickMessage = encodeURIComponent(
    `Ciao ${SALON_INFO.name}! Vorrei ricevere informazioni o prenotare un appuntamento.`
  );
  const href = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${quickMessage}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrivici su WhatsApp"
      className="group fixed right-5 bottom-5 z-40 inline-flex min-h-[54px] min-w-[54px] items-center justify-center gap-2.5 rounded-full bg-[#141413] px-4 text-[#FAF8F5] shadow-[0_10px_30px_rgba(20,20,19,0.28)] ring-1 ring-[#B8925A]/50 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B8925A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8925A] sm:right-6 sm:bottom-6 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 text-[#B8925A] transition-colors group-hover:text-[#FAF8F5]" aria-hidden="true" />
      <span className="hidden text-xs font-semibold tracking-wider uppercase sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
