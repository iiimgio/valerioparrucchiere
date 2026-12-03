import { motion } from 'framer-motion';
import { Scissors } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1];

export default function EditorialDivider({ bgClass = 'bg-white' }) {
  return (
    <div
      aria-hidden="true"
      className={`${bgClass} py-2`}
    >
      <div className="mx-auto flex max-w-7xl items-center px-4 sm:px-6 lg:px-10">
        {/* Left solid + bronze dashed stitch */}
        <div className="relative h-px flex-1 bg-[#E4E7EC]">
          <div className="absolute inset-y-0 right-0 w-24 border-t border-dashed border-[#9A6B3B]/70 sm:w-40" />
        </div>

        {/* Animated Sartorial Scissors */}
        <motion.div
          initial={{ x: -16, opacity: 0.4, rotate: -10 }}
          whileInView={{ x: 0, opacity: 1, rotate: [0, -16, 6, -8, 0] }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mx-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E7EC] bg-white text-[#9A6B3B] shadow-sm"
        >
          <Scissors className="h-3.5 w-3.5" />
        </motion.div>

        {/* Right bronze dashed stitch + solid */}
        <div className="relative h-px flex-1 bg-[#E4E7EC]">
          <div className="absolute inset-y-0 left-0 w-24 border-t border-dashed border-[#9A6B3B]/70 sm:w-40" />
        </div>
      </div>
    </div>
  );
}
