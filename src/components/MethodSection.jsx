import { motion } from 'framer-motion';
import { CombBrushWatermark } from './GroomingWatermarks';

const EASE = [0.16, 1, 0.3, 1];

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
      className="relative overflow-hidden bg-[#FAF9F6] py-24 lg:py-32"
    >
      <CombBrushWatermark className="absolute -top-6 right-4 h-64 w-72 sm:right-10 sm:h-72 sm:w-80" />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.14em] text-[#9E7240] uppercase">
            02 / Il Metodo in Salone
          </p>
          <h2 className="mt-5 font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.03em] text-[#121211] sm:text-4xl lg:text-5xl">
            Quattro fasi sartoriali per un risultato impeccabile.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {METHOD_STEPS.map((step) => (
            <article
              key={step.number}
              className="group border-t-2 border-[#E2DDD5] pt-6 transition-colors duration-700 hover:border-[#9E7240]"
            >
              <span className="font-mono text-3xl font-medium tracking-[0.04em] text-[#9E7240]">
                {step.number}
              </span>
              <h3 className="mt-6 font-heading text-xl font-semibold tracking-[-0.03em] text-[#121211]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
