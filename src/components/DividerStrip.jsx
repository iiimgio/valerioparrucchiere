const STRIP_ITEMS = [
  'CORSO DELLA GIOVECCA 185/B, FERRARA',
  'TAGLIO SARTORIALE',
  'BARBA & PANNO CALDO',
  'SU APPUNTAMENTO',
];

export default function DividerStrip() {
  return (
    <div className="border-y border-[#E4E7EC] bg-[#F5F6F8] py-3.5 text-[#5A606B]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 text-center text-[11px] font-semibold tracking-[0.16em] sm:px-6 sm:text-xs lg:px-8">
        {STRIP_ITEMS.map((item, index) => (
          <span key={item} className="inline-flex items-center gap-4">
            <span>{item}</span>
            {index < STRIP_ITEMS.length - 1 && (
              <span className="text-[#9A6B3B]" aria-hidden="true">
                •
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
