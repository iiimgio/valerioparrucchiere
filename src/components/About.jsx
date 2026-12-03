import { SALON_INFO } from '../data/salonData';

const STATS = [
  {
    value: '10+',
    label: 'Anni di Esperienza',
    detail: 'Formazione continua in taglio sartoriale e colorimetria avanzata.',
  },
  {
    value: '100%',
    label: 'Consulenza Personalizzata',
    detail: 'Analisi morfologica del viso e diagnosi della cute prima di ogni servizio.',
  },
  {
    value: 'Bio',
    label: 'Prodotti Bio & Cruelty-Free',
    detail: 'Formule professionali senza ammoniaca, delicate sulla fibra e sull’ambiente.',
  },
];

export default function About() {
  return (
    <section
      id="chi-siamo"
      className="bg-[#FAF8F5] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Asymmetric Editorial Photo */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl bg-[#F2EDE4]">
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=85"
                  alt={`Interno luminoso e minimalista di ${SALON_INFO.name}`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#E5DFD5] pt-3 text-xs tracking-wider text-[#6E6A63] uppercase">
                <span>Atelier Contemporaneo</span>
                <span>{SALON_INFO.city}</span>
              </div>
            </div>
          </div>

          {/* Narrative Copy & 3 Minimalist Metric Boxes */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#B8925A] uppercase">
              Chi Siamo & Filosofia
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.12] font-medium text-[#1C1B1A] sm:text-4xl lg:text-5xl">
              Un approccio <em className="italic text-[#B8925A]">sartoriale</em> alla
              salute e alla luce dei tuoi capelli.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#6E6A63]">
              <p>
                In <strong className="font-medium text-[#1C1B1A]">{SALON_INFO.name}</strong>{' '}
                crediamo che un grande taglio o un colore luminoso non debbano mai sembrare
                artefatti. Ogni appuntamento inizia con un momento di ascolto e un’analisi
                morfologica del viso, della texture naturale e delle tue abitudini quotidiane.
              </p>
              <p>
                Lavoriamo esclusivamente con formule professionali senza ammoniaca,
                trattamenti ricostituenti di origine botanica e rituali dedicati al benessere
                della cute. Perché un capello sano è la base imprescindibile di un’eleganza
                senza sforzo.
              </p>
            </div>

            {/* 3 Minimalist Boxes */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col justify-between rounded-xl border border-[#E5DFD5] bg-[#F2EDE4]/65 p-5 transition-colors hover:border-[#B8925A]/60"
                >
                  <span className="font-serif text-3xl font-semibold text-[#B8925A] sm:text-4xl">
                    {stat.value}
                  </span>
                  <div className="mt-3">
                    <h3 className="font-sans text-sm font-semibold text-[#1C1B1A]">
                      {stat.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#6E6A63]">
                      {stat.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
