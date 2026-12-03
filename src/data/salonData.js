export const SALON_INFO = {
  name: 'ATELIER AUREA',
  subtitle: 'HAIR STUDIO',
  city: 'Milano',
  address: 'Via Brera 28, 20121 Milano (MI)',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Via+Brera+28+Milano',
  phoneDisplay: '+39 02 0000 0000',
  phoneHref: 'tel:+390200000000',
  whatsappNumber: '390000000000',
  instagramHandle: '@atelieraurea.hair',
  instagramUrl: 'https://www.instagram.com/atelieraurea.hair',
  email: 'info@atelieraurea.it',
  vatNumber: 'IT 01234567890',
  googleRating: '4.9/5',
  googleReviewsCount: 184,
};

export const OPENING_HOURS = [
  { dayIndex: 1, label: 'Lunedì', hours: 'Chiuso', open: null, close: null },
  { dayIndex: 2, label: 'Martedì', hours: '09:00 – 19:00', open: 9 * 60, close: 19 * 60 },
  { dayIndex: 3, label: 'Mercoledì', hours: '09:00 – 19:00', open: 9 * 60, close: 19 * 60 },
  { dayIndex: 4, label: 'Giovedì', hours: '09:00 – 19:00', open: 9 * 60, close: 19 * 60 },
  { dayIndex: 5, label: 'Venerdì', hours: '09:00 – 19:00', open: 9 * 60, close: 19 * 60 },
  { dayIndex: 6, label: 'Sabato', hours: '09:00 – 19:00', open: 9 * 60, close: 19 * 60 },
  { dayIndex: 0, label: 'Domenica', hours: 'Chiuso', open: null, close: null },
];

export const SERVICE_CATEGORIES = [
  'Tutti',
  'Taglio & Styling',
  'Colore & Balayage',
  'Trattamenti & Cura',
  'Uomo & Barber',
];

export const SERVICES = [
  {
    id: 'taglio-sartoriale-donna',
    category: 'Taglio & Styling',
    name: 'Taglio Sartoriale & Piega',
    duration: '60 min',
    description:
      'Consulenza morfologica del viso, detersione riequilibrante, taglio personalizzato a forbice e finish naturale.',
    price: '€ 58',
  },
  {
    id: 'piega-editorial',
    category: 'Taglio & Styling',
    name: 'Piega Editorial / Onde Morbide',
    duration: '45 min',
    description:
      'Shampoo specifico per tipologia di fibra, termoprotezione botanica e styling setoso a spazzola o onde leggere.',
    price: '€ 35',
  },
  {
    id: 'frangia-ritocco',
    category: 'Taglio & Styling',
    name: 'Restyling Contorno Viso & Frangia',
    duration: '30 min',
    description:
      'Definizione delle ciocche frontali e curtain bangs per valorizzare lo sguardo tra un taglio e l’altro.',
    price: '€ 22',
  },
  {
    id: 'balayage-miele',
    category: 'Colore & Balayage',
    name: 'Balayage Sartoriale & Gloss',
    duration: '150 min',
    description:
      'Schiaritura a mano libera con transizioni impercettibili, tonalizzante acido lucidante e piega inclusa.',
    price: 'da € 135',
  },
  {
    id: 'colore-organico',
    category: 'Colore & Balayage',
    name: 'Colore Senza Ammoniaca',
    duration: '90 min',
    description:
      'Copertura uniforme e luminosa con pigmenti delicati e oli vegetali protettivi per il massimo comfort cutaneo.',
    price: 'da € 65',
  },
  {
    id: 'gloss-riflessante',
    category: 'Colore & Balayage',
    name: 'Gloss Riflessante & Luce',
    duration: '60 min',
    description:
      'Bagno di luce demi-permanente per ravvivare i riflessi, neutralizzare toni indesiderati e sigillare le cuticole.',
    price: '€ 48',
  },
  {
    id: 'babylights',
    category: 'Colore & Balayage',
    name: 'Babylights & Face Framing',
    duration: '120 min',
    description:
      'Micro-schiariture ultrasottili attorno al viso per un effetto baciato dal sole naturale e a bassa manutenzione.',
    price: 'da € 95',
  },
  {
    id: 'rituale-ricostruzione',
    category: 'Trattamenti & Cura',
    name: 'Rituale Ricostruzione Molecolare',
    duration: '45 min',
    description:
      'Trattamento intensivo con aminoacidi e peptidi biomimetici per riparare i legami interni della fibra capillare.',
    price: '€ 45',
  },
  {
    id: 'head-spa-detox',
    category: 'Trattamenti & Cura',
    name: 'Head Spa Detox & Massaggio Cute',
    duration: '50 min',
    description:
      'Esfoliazione delicata della cute, argilla bianca purificante, vapore tiepido e massaggio drenante rilassante.',
    price: '€ 55',
  },
  {
    id: 'laminazione-botanica',
    category: 'Trattamenti & Cura',
    name: 'Laminazione Botanica Effetto Seta',
    duration: '60 min',
    description:
      'Sigillatura anticrespo a base di oli spremuti a freddo per capelli specchiati, disciplinati e leggeri.',
    price: '€ 65',
  },
  {
    id: 'taglio-uomo',
    category: 'Uomo & Barber',
    name: 'Taglio Uomo Sartoriale',
    duration: '40 min',
    description:
      'Consulenza di stile, taglio a forbice e sfumatura calibrata, lavaggio energizzante con massaggio e styling.',
    price: '€ 35',
  },
  {
    id: 'rituale-barba',
    category: 'Uomo & Barber',
    name: 'Definizione Barba & Panno Caldo',
    duration: '30 min',
    description:
      'Modellatura di precisione, impacco con panno caldo agli oli essenziali e balsamo lenitivo post-rasatura.',
    price: '€ 25',
  },
];

export const LOOKBOOK_ITEMS = [
  {
    id: 'look-1',
    title: 'Balayage Miele Naturale',
    category: 'Colore & Balayage',
    technique: 'Schiaritura a mano libera + Gloss caldo',
    image:
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=85',
    alt: 'Capelli lunghi con balayage miele naturale e onde morbide',
  },
  {
    id: 'look-2',
    title: 'Bob Scolpito & Gloss',
    category: 'Taglio & Styling',
    technique: 'Taglio geometrico morbido + Laminazione',
    image:
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=85',
    alt: 'Bob contemporaneo lucido con styling definito in salone',
  },
  {
    id: 'look-3',
    title: 'Onde Editorial & Luce',
    category: 'Taglio & Styling',
    technique: 'Piega a spazzola + Finish seta',
    image:
      'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=85',
    alt: 'Styling con onde naturali luminose e movimento leggero',
  },
  {
    id: 'look-4',
    title: 'Schiaritura Sun-Kissed',
    category: 'Colore & Balayage',
    technique: 'Babylights & Face Framing senza ammoniaca',
    image:
      'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85',
    alt: 'Lavorazione colore sartoriale in salone di hair styling',
  },
  {
    id: 'look-5',
    title: 'Rituale Taglio & Volume',
    category: 'Trattamenti & Cura',
    technique: 'Taglio scalato + Ricostruzione molecolare',
    image:
      'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85',
    alt: 'Consulenza e rifinitura taglio sartoriale in studio',
  },
  {
    id: 'look-6',
    title: 'Riflessi Bronde & Gloss',
    category: 'Colore & Balayage',
    technique: 'Tonalizzazione acida + Piega naturale',
    image:
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=900&q=85',
    alt: 'Riflessi bronde luminosi e taglio curato',
  },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Chiara M.',
    service: 'Balayage Sartoriale & Gloss',
    rating: 5,
    date: '2 settimane fa',
    text: 'Finalmente un salone che ascolta davvero prima di iniziare. Il balayage ha una sfumatura così naturale che sembra baciata dal sole, e i capelli sono rimasti morbidissimi anche dopo settimane.',
  },
  {
    id: 'rev-2',
    author: 'Elena R.',
    service: 'Taglio Sartoriale & Piega',
    rating: 5,
    date: '1 mese fa',
    text: 'Ambiente calmo, luminoso e curato in ogni dettaglio. Il taglio è stato studiato sulla forma del mio viso e riesce a mantenere la piega benissimo anche quando li asciugo a casa da sola.',
  },
  {
    id: 'rev-3',
    author: 'Matteo G.',
    service: 'Taglio Uomo & Head Spa',
    rating: 5,
    date: '3 settimane fa',
    text: 'Precisione impeccabile sul taglio e un massaggio alla cute davvero rigenerante. Puntualità assoluta, prodotti profumatissimi e nessuna fretta: una vera esperienza di cura.',
  },
];
