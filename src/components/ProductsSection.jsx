import { motion } from 'framer-motion';
import { RazorWatermark } from './GroomingWatermarks';

const EASE = [0.16, 1, 0.3, 1];

const CARE_COLUMNS = [
  {
    title: 'Capelli e cute',
    description:
      'Usiamo shampoo delicati adatti anche a lavaggi frequenti e lozioni specifiche per cute sensibile, sebo o caduta stagionale. Prodotti semplici, efficaci e senza profumazioni invadenti.',
  },
  {
    title: 'Barba e rasatura',
    description:
      'Per la barba lavoriamo con saponi emollienti, panno caldo, oli ammorbidenti e dopobarba lenitivi senza alcol aggressivo, così la pelle resta morbida e non si arrossa.',
  },
];

export default function ProductsSection() {
  return (
    <section
      id="prodotti"
      className="relative overflow-hidden bg-[#FAF9F6] py-24 lg:py-32"
    >
      <RazorWatermark className="absolute -right-8 -bottom-8 h-60 w-72 sm:right-4 sm:h-64 sm:w-80" />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.03em] text-[#121211] sm:text-4xl lg:text-5xl">
            I prodotti che usiamo in salone.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Poche linee scelte per esperienza diretta, delicate sulla pelle e pensate per
            l’uso di tutti i giorni.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-2">
          {CARE_COLUMNS.map((item) => (
            <article key={item.title} className="border-t border-[#E2DDD5] pt-8">
              <h3 className="font-heading text-xl font-semibold tracking-[-0.03em] text-[#121211]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
