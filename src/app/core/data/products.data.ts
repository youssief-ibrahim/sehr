import { IProduct } from '../interfaces/iproduct';

/**
 * The twelve compositions. The collection page and every product page
 * read from this list; nothing is hard-coded into a template.
 */
export const PRODUCTS: readonly IProduct[] = [
  {
    id: 'oud',
    name: 'Oud Cendré',
    no: '07',
    family: 'Oud',
    notes: 'Woody · Smoky',
    concentration: 'Extrait de parfum',
    glass: 'smoke',
    bg: '#E6DACA',
    price: 4850,
    sizes: [
      { ml: 30, price: 3200, stock: 6 },
      { ml: 50, price: 4850, stock: 9 },
      { ml: 100, price: 6900, stock: 3 },
    ],
    badge: 'Bestseller',
    blurb:
      'Smoke that has cooled. Laotian oud is burned down to its driest register and set against rose absolute and cypriol, so the fragrance reads like the last hour of a fire rather than the fire itself.',
    pyramid: [
      { label: 'Tête', value: 'Bergamot, pink pepper, elemi' },
      { label: 'Cœur', value: 'Oud, rose absolute, cypriol' },
      { label: 'Fond', value: 'Cedarwood, labdanum, white musk' },
    ],
    rating: 4.7,
    reviews: 214,
    pairsWith: ['ambre', 'santal', 'neroli'],
    released: '2024-09',
  },
  {
    id: 'misk',
    name: 'Misk Blanc',
    no: '03',
    family: 'Musk',
    notes: 'Musk · Iris',
    concentration: 'Eau de parfum',
    glass: 'bone',
    bg: '#EDE3D2',
    price: 5400,
    sizes: [
      { ml: 30, price: 3200, stock: 14 },
      { ml: 50, price: 5400, stock: 11 },
      { ml: 100, price: 7650, stock: 7 },
    ],
    blurb:
      'White musk held against cold iris. The orris root is dried for three years before it is touched, which is why the powder here reads dry and papery rather than sweet.',
    pyramid: [
      { label: 'Tête', value: 'Iris, orris root, bergamot' },
      { label: 'Cœur', value: 'White musk, ambrette, heliotrope' },
      { label: 'Fond', value: 'Cashmeran, sandalwood, tonka' },
    ],
    rating: 4.6,
    reviews: 168,
    pairsWith: ['rose', 'jasmin', 'bergamote'],
    released: '2023-05',
  },
  {
    id: 'figue',
    name: 'Figue Noire',
    no: '11',
    family: 'Woody',
    notes: 'Green · Fig Leaf',
    concentration: 'Eau de parfum',
    glass: 'olive',
    bg: '#E3DAC9',
    price: 3950,
    sizes: [
      { ml: 30, price: 2600, stock: 4 },
      { ml: 50, price: 3950, stock: 6 },
      { ml: 100, price: 5600, stock: 2 },
    ],
    badge: 'New',
    blurb:
      'A fig tree at dusk, leaves first. Galbanum keeps the opening bitter and green, then the sap turns milky and settles into cedar — the whole tree rather than the fruit.',
    pyramid: [
      { label: 'Tête', value: 'Fig leaf, galbanum, green mandarin' },
      { label: 'Cœur', value: 'Fig milk, coconut water, jasmine' },
      { label: 'Fond', value: 'Cedar, white moss, ambrette' },
    ],
    rating: 4.8,
    reviews: 42,
    pairsWith: ['vetiver', 'neroli', 'santal'],
    released: '2026-10',
  },
  {
    id: 'ambre',
    name: 'Ambre Fume',
    no: '09',
    family: 'Amber',
    notes: 'Amber · Incense',
    concentration: 'Eau de parfum intense',
    glass: 'amber',
    bg: '#E8DCC8',
    price: 5900,
    sizes: [
      { ml: 30, price: 3900, stock: 9 },
      { ml: 50, price: 5900, stock: 12 },
      { ml: 100, price: 8400, stock: 5 },
    ],
    blurb:
      'Amber resin burned over charcoal. Frankincense and saffron carry the smoke, and the base is sweetened only by benzoin — never by vanilla sugar.',
    pyramid: [
      { label: 'Tête', value: 'Frankincense, black pepper, saffron' },
      { label: 'Cœur', value: 'Amber resin, labdanum, myrrh' },
      { label: 'Fond', value: 'Benzoin, vanilla absolute, smoked cedar' },
    ],
    rating: 4.9,
    reviews: 301,
    pairsWith: ['oud', 'cuir', 'encens'],
    released: '2022-11',
  },
  {
    id: 'rose',
    name: 'Rose Taif',
    no: '05',
    family: 'Floral',
    notes: 'Floral · Rose',
    concentration: 'Eau de parfum',
    glass: 'rose',
    bg: '#EADFD3',
    price: 4200,
    sizes: [
      { ml: 30, price: 2750, stock: 16 },
      { ml: 50, price: 4200, stock: 8 },
      { ml: 100, price: 5950, stock: 4 },
    ],
    blurb:
      'Taif rose, picked before sunrise and distilled the same day. Raspberry leaf keeps it from turning jammy; patchouli gives it somewhere to sit.',
    pyramid: [
      { label: 'Tête', value: 'Taif rose, raspberry leaf, pink pepper' },
      { label: 'Cœur', value: 'Damask rose absolute, geranium, violet' },
      { label: 'Fond', value: 'Patchouli, white musk, honey' },
    ],
    rating: 4.5,
    reviews: 187,
    pairsWith: ['misk', 'jasmin', 'oud'],
    released: '2021-03',
  },
  {
    id: 'neroli',
    name: 'Neroli Gris',
    no: '02',
    family: 'Citrus',
    notes: 'Citrus · Neroli',
    concentration: 'Eau de parfum',
    glass: 'clear',
    bg: '#EFE6D6',
    price: 3600,
    sizes: [
      { ml: 30, price: 2400, stock: 11 },
      { ml: 50, price: 3600, stock: 13 },
      { ml: 100, price: 5100, stock: 9 },
    ],
    blurb:
      'Orange blossom without the sweetness. Bitter orange and petitgrain hold the top, green tea dries the heart, and the whole thing stays close to the skin.',
    pyramid: [
      { label: 'Tête', value: 'Neroli, bitter orange, petitgrain' },
      { label: 'Cœur', value: 'Orange blossom, green tea, iris' },
      { label: 'Fond', value: 'White musk, cedar, ambergris' },
    ],
    rating: 4.4,
    reviews: 129,
    pairsWith: ['bergamote', 'figue', 'rose'],
    released: '2020-06',
  },
  {
    id: 'vetiver',
    name: 'Vetiver Sepia',
    no: '12',
    family: 'Woody',
    notes: 'Woody · Vetiver',
    concentration: 'Eau de parfum',
    glass: 'olive',
    bg: '#E2D8C6',
    price: 4450,
    sizes: [
      { ml: 30, price: 2950, stock: 0 },
      { ml: 50, price: 4450, stock: 0 },
      { ml: 100, price: 6300, stock: 0 },
    ],
    blurb:
      'Haitian vetiver, distilled twice and left to settle. Smoked tea and orris pull it towards the colour of an old photograph rather than a green field.',
    pyramid: [
      { label: 'Tête', value: 'Grapefruit peel, nutmeg, green cardamom' },
      { label: 'Cœur', value: 'Haitian vetiver, smoked tea, orris' },
      { label: 'Fond', value: 'Oakmoss, dry cedar, tonka' },
    ],
    rating: 4.6,
    reviews: 96,
    pairsWith: ['figue', 'cuir', 'santal'],
    released: '2023-09',
  },
  {
    id: 'santal',
    name: 'Santal Ivoire',
    no: '04',
    family: 'Woody',
    notes: 'Woody · Sandalwood',
    concentration: 'Extrait de parfum',
    glass: 'bone',
    bg: '#E9DFCE',
    price: 6200,
    sizes: [
      { ml: 30, price: 4100, stock: 7 },
      { ml: 50, price: 6200, stock: 3 },
      { ml: 100, price: 8800, stock: 6 },
    ],
    badge: 'Extrait',
    blurb:
      'Sandalwood at 22%, cut with iris butter so the wood reads creamy instead of dry. Cardamom keeps the opening sharp enough to earn the softness that follows.',
    pyramid: [
      { label: 'Tête', value: 'Cardamom, violet leaf, bergamot' },
      { label: 'Cœur', value: 'Mysore sandalwood, iris butter, milk' },
      { label: 'Fond', value: 'Tonka, vanilla, white cedar' },
    ],
    rating: 4.8,
    reviews: 154,
    pairsWith: ['ambre', 'oud', 'vetiver'],
    released: '2025-02',
  },
  {
    id: 'cuir',
    name: 'Cuir Brule',
    no: '08',
    family: 'Amber',
    notes: 'Leather · Smoke',
    concentration: 'Eau de parfum intense',
    glass: 'wine',
    bg: '#E7DBCA',
    price: 5750,
    sizes: [
      { ml: 30, price: 3800, stock: 0 },
      { ml: 50, price: 5750, stock: 0 },
      { ml: 100, price: 8150, stock: 0 },
    ],
    blurb:
      'Birch tar and saffron over a leather accord built from styrax and rose. It smells of a coat that has spent a winter near a fire.',
    pyramid: [
      { label: 'Tête', value: 'Birch tar, saffron, clove' },
      { label: 'Cœur', value: 'Leather accord, styrax, rose' },
      { label: 'Fond', value: 'Vetiver, castoreum note, smoked oak' },
    ],
    rating: 4.7,
    reviews: 88,
    pairsWith: ['ambre', 'encens', 'vetiver'],
    released: '2022-04',
  },
  {
    id: 'jasmin',
    name: 'Jasmin de Nuit',
    no: '06',
    family: 'Floral',
    notes: 'Floral · Jasmine',
    concentration: 'Eau de parfum',
    glass: 'clear',
    bg: '#EEE4D4',
    price: 4600,
    sizes: [
      { ml: 30, price: 3050, stock: 10 },
      { ml: 50, price: 4600, stock: 12 },
      { ml: 100, price: 6550, stock: 8 },
    ],
    blurb:
      'Egyptian jasmine picked at night, when the flower gives up most of its oil. Tuberose and ylang press it further into the dark; benzoin closes it.',
    pyramid: [
      { label: 'Tête', value: 'Egyptian jasmine, bergamot, pear' },
      { label: 'Cœur', value: 'Tuberose, orange blossom, ylang' },
      { label: 'Fond', value: 'Sandalwood, benzoin, musk' },
    ],
    rating: 4.5,
    reviews: 132,
    pairsWith: ['rose', 'misk', 'neroli'],
    released: '2024-05',
  },
  {
    id: 'bergamote',
    name: 'Bergamote Sèche',
    no: '01',
    family: 'Citrus',
    notes: 'Citrus · Bitter Orange',
    concentration: 'Eau de parfum',
    glass: 'clear',
    bg: '#E9DFCB',
    price: 3400,
    sizes: [
      { ml: 30, price: 2250, stock: 21 },
      { ml: 50, price: 3400, stock: 18 },
      { ml: 100, price: 4850, stock: 12 },
    ],
    blurb:
      'The first composition the maison released. Calabrian bergamot dried out with fennel and hay, so it stays bitter for an hour instead of five minutes.',
    pyramid: [
      { label: 'Tête', value: 'Calabrian bergamot, grapefruit, mint' },
      { label: 'Cœur', value: 'Bitter orange, neroli, fennel' },
      { label: 'Fond', value: 'Cedar, white musk, hay' },
    ],
    rating: 4.3,
    reviews: 211,
    pairsWith: ['neroli', 'figue', 'misk'],
    released: '2019-10',
  },
  {
    id: 'encens',
    name: 'Encens Blanc',
    no: '10',
    family: 'Oud',
    notes: 'Incense · Cedar',
    concentration: 'Extrait de parfum',
    glass: 'smoke',
    bg: '#E4DAC9',
    price: 6700,
    sizes: [
      { ml: 30, price: 4400, stock: 0 },
      { ml: 50, price: 6700, stock: 0 },
      { ml: 100, price: 9500, stock: 0 },
    ],
    badge: 'Extrait',
    blurb:
      'Olibanum burned on a cold stone floor. Cedar and cypriol keep the smoke dry and grey, with nothing sweetened for comfort.',
    pyramid: [
      { label: 'Tête', value: 'Olibanum, elemi, pink pepper' },
      { label: 'Cœur', value: 'Cedar, cypriol, dry incense' },
      { label: 'Fond', value: 'Guaiac wood, labdanum, white musk' },
    ],
    rating: 4.9,
    reviews: 76,
    pairsWith: ['cuir', 'ambre', 'oud'],
    released: '2025-11',
  },
];

/**
 * The Discovery Set is sold but is not one of the twelve compositions, so it
 * lives outside PRODUCTS: the collection, the home grid and the search only
 * ever see the fragrances.
 */
export const DISCOVERY_SET_ID = 'discovery-set';

export const DISCOVERY_SET_PRODUCT: IProduct = {
  id: DISCOVERY_SET_ID,
  name: 'Discovery Set',
  no: '00',
  family: 'Musk',
  notes: 'Five 2 ml vials',
  concentration: 'Eau de parfum',
  glass: 'clear',
  bg: '#EDE5D8',
  price: 950,
  sizes: [{ ml: 10, price: 950, stock: 48 }],
  detail: 'Five 2 ml vials · 10 ml in all',
  blurb:
    'The five compositions the maison returns to most, decanted by hand into 2 ml vials: Oud Cendré, Ambre Fume, Neroli Gris, Rose Taif and Figue Noire. Wear them for a week before you commit to a flacon.',
  pyramid: [
    {
      label: 'Inside',
      value: 'Oud Cendré, Ambre Fume, Neroli Gris, Rose Taif, Figue Noire',
    },
    { label: 'Volume', value: 'Five vials of 2 ml, glass, labelled by hand' },
    { label: 'Credit', value: 'The full price of the set comes off your first flacon' },
  ],
  rating: 4.9,
  reviews: 63,
  pairsWith: [],
  released: '2025-06',
};

export function findProduct(id: string): IProduct | undefined {
  if (id === DISCOVERY_SET_ID) {
    return DISCOVERY_SET_PRODUCT;
  }
  return PRODUCTS.find((product) => product.id === id);
}
