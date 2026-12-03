import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1];

const FAQ_ITEMS = [
  {
    id: 'faq-prenotazione',
    question: 'È necessario prenotare prima di venire in salone?',
    answer:
      'Sì, la prenotazione è consigliata per garantire la massima puntualità ed evitare attese. Puoi chiamare direttamente il +39 0532 247321 per verificare subito il primo orario disponibile.',
  },
  {
    id: 'faq-pagamenti',
    question: 'Quali metodi di pagamento sono accettati?',
    answer:
      'Accettiamo contanti, carte di credito, bancomat e pagamenti rapidi contactless / NFC tramite smartphone e smartwatch.',
  },
  {
    id: 'faq-bambini',
    question: 'Effettuate anche tagli per bambini e ragazzi?',
    answer:
      'Certamente, il salone è accogliente e attrezzato anche per i più piccoli, con tagli dedicati, curati e delicati.',
  },
  {
    id: 'faq-accessibilita',
    question: 'Il salone ha un ingresso accessibile?',
    answer:
      'Sì, il salone in Corso della Giovecca 185/B a Ferrara dispone di un ingresso comodo a piano strada, accessibile anche in sedia a rotelle.',
  },
  {
    id: 'faq-durata',
    question: 'Quanto dura in media un appuntamento?',
    answer:
      'Circa 30 minuti per una modellatura barba o taglio bimbo, 45 minuti per il taglio sartoriale uomo e 60 minuti per il servizio combinato taglio + barba.',
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-y border-[#E4E7EC] bg-[#F5F6F8] py-16 md:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Header */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#9A6B3B] uppercase">
              Domande Frequenti
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
              Informazioni utili prima della visita.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A606B] sm:text-base">
              Tutto quello che serve sapere su appuntamenti, pagamenti, accessibilità e
              durata dei servizi in Corso della Giovecca.
            </p>
          </div>

          {/* Right Animated Accordion */}
          <div className="space-y-3 lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-xl border bg-white transition-colors ${
                    isOpen ? 'border-[#9A6B3B]' : 'border-[#E4E7EC]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9A6B3B] sm:px-6"
                  >
                    <span className="font-heading text-base font-semibold text-[#111315] sm:text-lg">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isOpen
                          ? 'bg-[#9A6B3B] text-white'
                          : 'bg-[#F5F6F8] text-[#111315]'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${item.id}-panel`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#E4E7EC] px-5 py-4 text-sm leading-relaxed text-[#5A606B] sm:px-6">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
