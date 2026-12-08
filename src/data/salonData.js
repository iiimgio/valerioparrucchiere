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
  // Dati fiscali e legali da completare con quelli reali prima della pubblicazione definitiva
  vatNumber: '[INSERISCI P.IVA]',
  email: 'info@valerioparrucchiere.it',
  legalUpdatedAt: 'Dicembre 2026',
};

export const SALON_IMAGES = {
  hero: {
    local: '/images/hero-valerio.jpg',
    fallback:
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1000&q=85',
    alt: 'Valerio Parrucchiere Maschile — Taglio uomo e barba a Ferrara',
  },
  interior: {
    local: '/images/salone-interno.jpg',
    fallback:
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85',
    alt: 'Interno del salone in Corso della Giovecca a Ferrara',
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
  'Taglio',
  'Barba & Rasatura',
  'Trattamenti',
  'Bambino',
];

export const SERVICES = [
  {
    id: 'taglio-sartoriale-uomo',
    category: 'Taglio',
    name: 'Taglio Uomo',
    duration: '45 min',
    durationMinutes: 45,
    description:
      'Shampoo, taglio a forbice e macchinetta in base alla forma della testa e asciugatura finale.',
    price: '€ 25',
    priceValue: 25,
  },
  {
    id: 'taglio-uomo-barba',
    category: 'Taglio',
    name: 'Taglio Uomo & Barba',
    duration: '60 min',
    durationMinutes: 60,
    description:
      'Taglio completo abbinato a regolazione della barba, rifinitura contorni e panno caldo.',
    price: '€ 38',
    priceValue: 38,
  },
  {
    id: 'modellatura-barba',
    category: 'Barba & Rasatura',
    name: 'Regolazione Barba & Panno Caldo',
    duration: '30 min',
    durationMinutes: 30,
    description:
      'Sistemazione lunghezze, contorni puliti a rasoio, panno caldo emolliente e olio o balsamo finale.',
    price: '€ 16',
    priceValue: 16,
  },
  {
    id: 'rasatura-tradizionale',
    category: 'Barba & Rasatura',
    name: 'Rasatura Tradizionale a Rasoio',
    duration: '30 min',
    durationMinutes: 30,
    description:
      'Doppio passaggio a mano libera, panno caldo e freddo per chiudere i pori e dopobarba lenitivo.',
    price: '€ 18',
    priceValue: 18,
  },
  {
    id: 'trattamento-cute',
    category: 'Trattamenti',
    name: 'Trattamento Cute & Fiala',
    duration: '25 min',
    durationMinutes: 25,
    description:
      'Lavaggio con shampoo specifico e applicazione di lozione rinforzante o riequilibrante con massaggio.',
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
      'Taglio ordinato e comodo per bambini e ragazzi, fatto con calma e attenzione.',
    price: '€ 18',
    priceValue: 18,
  },
];

export const GALLERY_FILTERS = ['Tutti', 'Tagli', 'Barba & Salone'];

export const GALLERY_ITEMS = [
  {
    id: 'gallery-1',
    title: 'Taglio corto e sfumatura',
    category: 'Tagli',
    caption: 'Sfumatura pulita sui lati e lunghezza naturale sopra, facile da pettinare a casa.',
    local: '/images/taglio-1.jpg',
    fallback:
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85',
    alt: 'Taglio uomo corto con sfumatura pulita',
  },
  {
    id: 'gallery-2',
    title: 'Lavoro a forbice',
    category: 'Tagli',
    caption: 'Taglio rifinito a forbice per seguire il verso naturale dei capelli.',
    local: '/images/taglio-2.jpg',
    fallback:
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85',
    alt: 'Rifinitura taglio uomo a forbice in salone',
  },
  {
    id: 'gallery-3',
    title: 'Barba e contorni a rasoio',
    category: 'Barba & Salone',
    caption: 'Linee pulite su guance e collo, panno caldo e olio ammorbidente.',
    local: '/images/barba-1.jpg',
    fallback:
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85',
    alt: 'Regolazione barba e contorni a rasoio',
  },
  {
    id: 'gallery-4',
    title: 'Taglio medio naturale',
    category: 'Tagli',
    caption: 'Lunghezze equilibrate e asciugatura semplice senza eccesso di prodotti.',
    local: '/images/styling-1.jpg',
    fallback:
      'https://images.unsplash.com/photo-1593702288056-7927b442d0fa?auto=format&fit=crop&w=900&q=85',
    alt: 'Taglio uomo medio con asciugatura naturale',
  },
  {
    id: 'gallery-5',
    title: 'Il salone in Corso della Giovecca',
    category: 'Barba & Salone',
    caption: 'Postazione ordinata e pulita al civico 185/B, Ferrara.',
    local: '/images/salone-interno.jpg',
    fallback:
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85',
    alt: 'Postazione di lavoro in salone maschile',
  },
  {
    id: 'gallery-6',
    title: 'Rifinitura e dettagli',
    category: 'Barba & Salone',
    caption: 'Attrezzatura igienizzata ad ogni cliente e cura nelle rifiniture.',
    local: '/images/hero-valerio.jpg',
    fallback:
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=85',
    alt: 'Strumenti e rifinitura taglio maschile',
  },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Marco T.',
    service: 'Taglio Uomo',
    rating: 5,
    text: 'Vado da Valerio da anni. Puntuale sugli orari, locale sempre pulito e taglio che resta in ordine anche quando ricresce. Non serve aggiungere altro.',
  },
  {
    id: 'rev-2',
    author: 'Andrea B.',
    service: 'Taglio Uomo & Barba',
    rating: 5,
    text: 'Bravo davvero con le forbici e molto preciso sulla barba. Ti ascolta senza fretta e capisce al volo cosa vuoi. Per me è un punto di riferimento a Ferrara.',
  },
  {
    id: 'rev-3',
    author: 'Stefano R.',
    service: 'Taglio Uomo & Bimbo',
    rating: 5,
    text: 'Cortesia, mano sicura e zero attese se prenoti prima. Ci porto anche mio figlio di 8 anni e si trova benissimo.',
  },
];
