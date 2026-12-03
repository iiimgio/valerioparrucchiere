export const SALON_INFO = {
  brandTitle: 'VALERIO',
  brandSubtitle: 'PARRUCCHIERE MASCHILE • FERRARA',
  fullName: 'Valerio Parrucchiere Maschile',
  city: 'Ferrara',
  streetShort: 'Corso della Giovecca 185/B',
  address: 'Corso della Giovecca, 185/B, 44121 Ferrara FE',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Valerio+Parrucchiere+Maschile,+Corso+della+Giovecca+185%2FB,+44121+Ferrara+FE',
  phoneDisplay: '+39 0532 247321',
  phoneShort: '0532 247321',
  phoneHref: 'tel:+390532247321',
  googleRating: '4,7 / 5',
  googleRatingCompact: '4,7/5',
  googleReviewsCount: 45,
};

export const SALON_IMAGES = {
  hero: {
    local: '/images/hero-valerio.jpg',
    fallback:
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1000&q=85',
    alt: 'Valerio Parrucchiere Maschile — Taglio uomo e cura della barba a Ferrara',
  },
  interior: {
    local: '/images/salone-interno.jpg',
    fallback:
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85',
    alt: 'Interno curato e luminoso del salone maschile',
  },
};

export const OPENING_HOURS = [
  { dayIndex: 1, label: 'Lunedì', display: 'Chiuso', ranges: [] },
  {
    dayIndex: 2,
    label: 'Martedì',
    display: '08:30 – 19:00',
    ranges: [{ open: 8 * 60 + 30, close: 19 * 60 }],
  },
  {
    dayIndex: 3,
    label: 'Mercoledì',
    display: '08:30 – 19:00',
    ranges: [{ open: 8 * 60 + 30, close: 19 * 60 }],
  },
  {
    dayIndex: 4,
    label: 'Giovedì',
    display: '08:30 – 12:30 / 15:00 – 19:00',
    ranges: [
      { open: 8 * 60 + 30, close: 12 * 60 + 30 },
      { open: 15 * 60, close: 19 * 60 },
    ],
  },
  {
    dayIndex: 5,
    label: 'Venerdì',
    display: '08:30 – 19:00',
    ranges: [{ open: 8 * 60 + 30, close: 19 * 60 }],
  },
  {
    dayIndex: 6,
    label: 'Sabato',
    display: '08:30 – 16:30',
    ranges: [{ open: 8 * 60 + 30, close: 16 * 60 + 30 }],
  },
  { dayIndex: 0, label: 'Domenica', display: 'Chiuso', ranges: [] },
];

export const SERVICE_CATEGORIES = [
  'Tutti',
  'Taglio & Styling',
  'Barba & Rasatura',
  'Trattamenti',
  'Bambino',
];

export const SERVICES = [
  {
    id: 'taglio-sartoriale-uomo',
    category: 'Taglio & Styling',
    name: 'Taglio Sartoriale Uomo',
    duration: '45 min',
    durationMinutes: 45,
    description:
      'Consulenza personalizzata, shampoo specifico, taglio a forbice e macchinetta, asciugatura e styling finale.',
    price: '€ 25',
    priceValue: 25,
  },
  {
    id: 'taglio-uomo-barba',
    category: 'Taglio & Styling',
    name: 'Taglio Uomo & Rifinitura Barba',
    duration: '60 min',
    durationMinutes: 60,
    description:
      'Servizio completo: taglio su misura abbinato alla modellatura della barba con panno caldo e balsamo lenitivo.',
    price: '€ 38',
    priceValue: 38,
  },
  {
    id: 'modellatura-barba',
    category: 'Barba & Rasatura',
    name: 'Modellatura Barba & Panno Caldo',
    duration: '30 min',
    durationMinutes: 30,
    description:
      'Definizione dei contorni a rasoio, impacco emolliente con panno caldo e applicazione di olio nutriente.',
    price: '€ 16',
    priceValue: 16,
  },
  {
    id: 'rasatura-tradizionale',
    category: 'Barba & Rasatura',
    name: "Rasatura Tradizionale all'Italiana",
    duration: '30 min',
    durationMinutes: 30,
    description:
      'Doppio passaggio a rasoio a mano libera, alternanza panno caldo/freddo e balsamo dopobarba lenitivo.',
    price: '€ 18',
    priceValue: 18,
  },
  {
    id: 'trattamento-cute',
    category: 'Trattamenti',
    name: 'Trattamento Cute & Massaggio Rilassante',
    duration: '25 min',
    durationMinutes: 25,
    description:
      'Applicazione di lozione rinforzante o seboregolatrice abbinata a massaggio stimolante e rilassante.',
    price: '€ 15',
    priceValue: 15,
  },
  {
    id: 'taglio-bimbo-ragazzo',
    category: 'Bambino',
    name: 'Taglio Bimbo / Ragazzo',
    duration: '30 min',
    durationMinutes: 30,
    description:
      'Taglio preciso, curato e delicato pensato appositamente per bambini e ragazzi in un ambiente sereno.',
    price: '€ 18',
    priceValue: 18,
  },
];

export const GALLERY_FILTERS = ['Tutti', 'Tagli & Styling', 'Barba & Salone'];

export const GALLERY_ITEMS = [
  {
    id: 'gallery-1',
    title: 'Taglio Sartoriale & Sfumatura',
    category: 'Tagli & Styling',
    caption: 'Sfumatura pulita e volumi bilanciati studiati sulla fisionomia del viso.',
    local: '/images/taglio-1.jpg',
    fallback:
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85',
    alt: 'Taglio uomo sartoriale con sfumatura pulita',
  },
  {
    id: 'gallery-2',
    title: 'Precisione a Forbice',
    category: 'Tagli & Styling',
    caption: 'Lavorazione a forbice per una caduta naturale e facile da gestire ogni giorno.',
    local: '/images/taglio-2.jpg',
    fallback:
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85',
    alt: 'Rifinitura taglio uomo a forbice in salone',
  },
  {
    id: 'gallery-3',
    title: 'Modellatura Barba & Panno Caldo',
    category: 'Barba & Salone',
    caption: 'Contorni definiti a rasoio, panno caldo emolliente e olio nutriente.',
    local: '/images/barba-1.jpg',
    fallback:
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85',
    alt: 'Modellatura barba di precisione con rasoio',
  },
  {
    id: 'gallery-4',
    title: 'Styling Naturale Contemporaneo',
    category: 'Tagli & Styling',
    caption: 'Asciugatura e finish opaco leggero per uno stile ordinato e moderno.',
    local: '/images/styling-1.jpg',
    fallback:
      'https://images.unsplash.com/photo-1593702288056-7927b442d0fa?auto=format&fit=crop&w=900&q=85',
    alt: 'Asciugatura e styling naturale per capelli maschili',
  },
  {
    id: 'gallery-5',
    title: 'Il Salone in Corso della Giovecca',
    category: 'Barba & Salone',
    caption: 'Ambiente curato, igienizzato e luminoso nel centro di Ferrara.',
    local: '/images/salone-interno.jpg',
    fallback:
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85',
    alt: 'Postazione di lavoro ordinata e luminosa in salone maschile',
  },
  {
    id: 'gallery-6',
    title: 'Cura dei Dettagli',
    category: 'Barba & Salone',
    caption: 'Strumentazione professionale sterilizzata e rituale tradizionale.',
    local: '/images/hero-valerio.jpg',
    fallback:
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=85',
    alt: 'Strumenti e cura artigianale del taglio maschile',
  },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Marco T.',
    service: 'Taglio Sartoriale Uomo',
    rating: 5,
    text: 'Valerio è un vero professionista: ascolta con attenzione come porti i capelli e cura ogni dettaglio del taglio. Salone pulitissimo, puntuale sugli appuntamenti e atmosfera rilassata.',
  },
  {
    id: 'rev-2',
    author: 'Andrea B.',
    service: 'Taglio Uomo & Rifinitura Barba',
    rating: 5,
    text: 'Uno dei migliori parrucchieri maschili a Ferrara. Taglio impeccabile che tiene la forma per settimane e rifinitura barba precisissima con panno caldo. Consigliatissimo.',
  },
  {
    id: 'rev-3',
    author: 'Stefano R.',
    service: 'Taglio Uomo & Bimbo',
    rating: 5,
    text: 'Cordialità, grande mano con le forbici e massima attenzione all’igiene. Ci vado regolarmente anche con mio figlio: pazienza, gentilezza e risultato sempre ordinato.',
  },
];
