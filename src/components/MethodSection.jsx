import { motion } from 'framer-motion';
import { CombBrushWatermark } from './GroomingWatermarks';

const EASE = [0.22, 1, 0.36, 1];

const METHOD_STEPS = [
  {
    number: '01',
    title: 'Consulenza & Analisi',
    description:
      "Valutazione della morfologia del viso, dell'attaccatura e della struttura naturale del capello prima di iniziare.",
  },
  {
    number: '02',
    title: 'Taglio Sartoriale',
    description:
      'Tecnica combinata forbice e macchinetta per sfumature pulite, volumi bilanciati e una ricrescita ordinata nel tempo.',
  },
  {
    number: '03',
    title: 'Rituale Barba & Panno Caldo',
    description:
      'Definizione precisa dei contorni a rasoio con impacco emolliente caldo e prodotti lenitivi per rispettare la pelle.',
  },
  {
    number: '04',
    title: 'Styling & Mantenimento',
    description:
      'Finitura finale su misura e consigli pratici per gestire facilmente taglio e barba anche a casa.',
  },
];

export default function MethodSection() {
  return (
    <section
      id="il-metodo"
      className="relative overflow-hidden border-b border-[#E4E7EC] bg-white py-16 md:py-24"
    >
      <CombBrushWatermark className="absolute -top-6 right-4 h-64 w-72 sm:right-10 sm:h-72 sm:w-80" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#9A6B3B] uppercase">
            Il Metodo in Salone
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
            Quattro fasi sartoriali per un risultato impeccabile.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A606B] sm:text-base">
            Ogni appuntamento segue un percorso preciso e mai frettoloso, studiato per
            garantire ordine, comfort e tenuta del taglio nel tempo.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {METHOD_STEPS.map((step) => (
            <motion.article
              key={step.number}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="group flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-[#F5F6F8] p-6 transition-colors hover:border-[#9A6B3B] hover:bg-white hover:shadow-[0_12px_28px_rgba(17,19,21,0.06)]"
            >
              <div>
                <span className="font-heading text-4xl font-bold tracking-tight text-[#9A6B3B]">
                  {step.number}
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold text-[#111315]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A606B]">
                  {step.description}
                </p>
              </div>
              <div
                aria-hidden="true"
                className="mt-6 h-0.5 w-10 rounded-full bg-[#E4E7EC] transition-all duration-300 group-hover:w-16 group-hover:bg-[#9A6B3B]"
              />
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
