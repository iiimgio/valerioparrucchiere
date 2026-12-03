import { motion } from 'framer-motion';
import { Droplets, ShieldCheck, Sparkles } from 'lucide-react';
import { RazorWatermark } from './GroomingWatermarks';

const EASE = [0.22, 1, 0.36, 1];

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
      className="relative overflow-hidden border-b border-[#E4E7EC] bg-white py-16 md:py-24"
    >
      <RazorWatermark className="absolute -right-8 -bottom-8 h-60 w-72 sm:right-4 sm:h-64 sm:w-80" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#9A6B3B] uppercase">
            Cura & Prodotti Professionali
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
            Formulazioni selezionate per capelli e barba.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A606B] sm:text-base">
            In salone utilizziamo esclusivamente linee professionali dedicate alla cura
            maschile, scelte per efficacia, leggerezza e tollerabilità cutanea.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRODUCT_AREAS.map(({ icon: Icon, title, description, tags }) => (
            <motion.article
              key={title}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="group flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-[#F5F6F8] p-7 transition-all hover:border-[#9A6B3B] hover:bg-white hover:shadow-[0_12px_28px_rgba(17,19,21,0.06)]"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#E4E7EC] bg-white text-[#9A6B3B] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold text-[#111315]">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A606B]">
                  {description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E4E7EC] pt-4">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#E4E7EC] bg-white px-3 py-1 text-xs font-medium text-[#111315]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
