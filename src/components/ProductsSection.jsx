import { motion } from 'framer-motion';
import { Droplets, ShieldCheck, Sparkles } from 'lucide-react';
import { RazorWatermark } from './GroomingWatermarks';

const EASE = [0.16, 1, 0.3, 1];

const PRODUCT_AREAS = [
  {
    icon: Droplets,
    title: 'Detersione & Benessere Cute',
    description:
      'Shampoo delicati ad uso frequente e lozioni specifiche rinforzanti o riequilibranti per mantenere la cute sana e vitale.',
    tags: ['Uso quotidiano', 'Cute equilibrata', 'Delicato'],
  },
  {
    icon: Sparkles,
    title: 'Styling & Definizione',
    description:
      "Cere opache, paste modellanti e pomate a base d'acqua per fissare il look senza appesantire o lasciare residui.",
    tags: ['Effetto naturale', 'Zero residui', 'Tenuta flessibile'],
  },
  {
    icon: ShieldCheck,
    title: 'Trattamento Barba & Rasatura',
    description:
      'Oli nutrienti, balsami ammorbidenti e lozioni dopobarba calmanti per una pelle morbida e priva di irritazioni.',
    tags: ['Pelle protetta', 'Barba morbida', 'Azione lenitiva'],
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
          <p className="font-mono text-xs tracking-[0.14em] text-[#9E7240] uppercase">
            05 / Cura & Prodotti Professionali
          </p>
          <h2 className="mt-5 font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.03em] text-[#121211] sm:text-4xl lg:text-5xl">
            Formulazioni selezionate per capelli e barba.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            In salone utilizziamo esclusivamente linee professionali dedicate alla cura
            maschile, scelte per efficacia, leggerezza e tollerabilità cutanea.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-3">
          {PRODUCT_AREAS.map(({ icon: Icon, title, description, tags }) => (
            <article key={title} className="border-t border-[#E2DDD5] pt-8">
              <Icon className="h-7 w-7 text-[#9E7240]" strokeWidth={1.25} aria-hidden="true" />
              <h3 className="mt-6 font-heading text-xl font-semibold tracking-[-0.03em] text-[#121211]">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{description}</p>
              <p className="mt-6 font-mono text-[11px] leading-relaxed tracking-[0.14em] text-[#57534E] uppercase">
                {tags.join('  /  ')}
              </p>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
