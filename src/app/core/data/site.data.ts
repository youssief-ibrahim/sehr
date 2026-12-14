import { DISCOVERY_SET_PRODUCT } from './products.data';

export interface NavLink {
  readonly label: string;
  /** Route for links that exist in this build. */
  readonly route: string;
}

/** Complimentary delivery threshold, in EGP. */
export const FREE_DELIVERY_OVER = 2000;

/** Charged below the threshold, in EGP. */
export const DELIVERY_FEE = 60;

export const PRIMARY_NAV: readonly NavLink[] = [
  { label: 'Collection', route: '/collection' },
  { label: 'Extraits', route: '/collection?conc=Extrait%20de%20parfum' },
  { label: 'Journal', route: '/journal' },
  { label: 'Atelier', route: '/atelier' },
];

export const ANNOUNCEMENTS: readonly string[] = [
  `Complimentary delivery over EGP ${FREE_DELIVERY_OVER.toLocaleString('en-US')}`,
  'Two samples with every order',
  '30-day returns',
];

export interface FooterColumn {
  readonly heading: string;
  readonly items: readonly NavLink[];
}

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    heading: 'Shop',
    items: [
      { label: 'All fragrances', route: '/collection' },
      { label: 'Extraits de parfum', route: '/collection?conc=Extrait%20de%20parfum' },
      { label: 'Discovery set', route: '/product/discovery-set' },
      { label: 'Bottle refills', route: '/care#refills' },
    ],
  },
  {
    heading: 'Maison',
    items: [
      { label: 'Our story', route: '/atelier' },
      { label: 'The atelier', route: '/atelier#workshop' },
      { label: 'Perfumers', route: '/atelier#perfumer' },
      { label: 'Materials', route: '/atelier#materials' },
      { label: 'Journal', route: '/journal' },
    ],
  },
  {
    heading: 'Care',
    items: [
      { label: 'Shipping', route: '/care#shipping' },
      { label: 'Returns', route: '/care#returns' },
      { label: 'Bottle refills', route: '/care#refills' },
      { label: 'Contact', route: '/care#contact' },
      { label: 'FAQ', route: '/care#faq' },
    ],
  },
];

export const PRESS: readonly { name: string; italic: boolean }[] = [
  { name: 'Vogue Arabia', italic: false },
  { name: 'Monocle', italic: true },
  { name: 'Wallpaper', italic: false },
  { name: "Harper's Bazaar", italic: true },
  { name: 'Brownbook', italic: false },
];

export interface RitualStep {
  readonly numeral: string;
  readonly title: string;
  readonly body: string;
}

export const RITUAL: readonly RitualStep[] = [
  {
    numeral: 'i.',
    title: 'Warm the skin first',
    body: 'An extrait opens slowly. Apply after a shower, while the skin is still warm, so the top notes lift instead of sitting flat.',
  },
  {
    numeral: 'ii.',
    title: 'Two presses, never more',
    body: 'One at the base of the throat, one at the wrist. Press, do not rub — friction breaks the resin and shortens the wear.',
  },
  {
    numeral: 'iii.',
    title: 'Let it settle for a minute',
    body: 'The first sixty seconds are the alcohol. What remains after that is the composition, and it lasts the better part of a day.',
  },
];

/** Two compositions offered under the bag. In stock, and never one already in it. */
export const COMPLETE_THE_SET: readonly string[] = ['ambre', 'santal'];

/** The Discovery Set, sold on the home and collection pages. */
export const DISCOVERY_SET = {
  id: DISCOVERY_SET_PRODUCT.id,
  price: DISCOVERY_SET_PRODUCT.price,
  was: 1400,
  vials: [
    { glass: 'smoke', no: '07', height: 150 },
    { glass: 'amber', no: '09', height: 186 },
    { glass: 'clear', no: '02', height: 128 },
    { glass: 'rose', no: '05', height: 170 },
    { glass: 'olive', no: '11', height: 142 },
  ] as const,
};
