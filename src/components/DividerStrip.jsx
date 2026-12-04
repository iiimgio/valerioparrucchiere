const MARQUEE_ITEMS = [
  'TAGLIO SARTORIALE UOMO',
  'MODELLATURA BARBA & PANNO CALDO',
  'CONSULENZA SU MISURA',
  'CORSO DELLA GIOVECCA 185/B, FERRARA',
  'PAGAMENTI CARTE & NFC',
  'TAGLIO BIMBO & RAGAZZO',
];

function MarqueeGroup({ hidden = false }) {
  return (
    <div
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-6 pr-6 text-[11px] font-semibold tracking-[0.16em] text-[#57534E] sm:text-xs"
    >
      {MARQUEE_ITEMS.map((item) => (
        <span key={item} className="inline-flex items-center gap-6 whitespace-nowrap">
          <span>{item}</span>
          <span className="text-[#9E7240]" aria-hidden="true">
            •
          </span>
        </span>
      ))}
    </div>
  );
}

export default function DividerStrip() {
  return (
    <div className="marquee-wrapper overflow-hidden border-y border-[#E2DDD5] bg-[#F2EFE9] py-3.5">
      <div className="animate-marquee">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}
