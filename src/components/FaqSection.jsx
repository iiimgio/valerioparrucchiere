import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];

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

  const toggleItem = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="faq" className="bg-[#FAF9F6] py-24 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-[0.14em] text-[#9E7240] uppercase">
              07 / Domande Frequenti
            </p>
            <h2 className="mt-5 font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.03em] text-[#121211] sm:text-4xl">
              Informazioni utili prima della visita.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Appuntamenti, pagamenti, accessibilità e durata dei servizi in Corso della
              Giovecca.
            </p>
          </div>

          <div className="divide-y divide-[#E2DDD5] border-y border-[#E2DDD5] lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9E7240]"
                  >
                    <span className="font-heading text-base font-semibold tracking-[-0.03em] text-[#121211] sm:text-lg">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className={`inline-flex shrink-0 ${
                        isOpen ? 'text-[#9E7240]' : 'text-[#121211]'
                      }`}
                    >
                      <Plus className="h-5 w-5" strokeWidth={1.25} aria-hidden="true" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${item.id}-panel`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 text-sm leading-relaxed text-[#57534E] sm:text-base">
                          {item.answer}
                        </p>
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
