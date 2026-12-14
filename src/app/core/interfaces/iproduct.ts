/** Glass colours the bottles are drawn in. */
export type GlassColour = 'amber' | 'smoke' | 'rose' | 'olive' | 'clear' | 'bone' | 'wine';

/** Cap / collar metal or lacquer. */
export type CapColour = 'brass' | 'ink' | 'cream';

/** Silhouette of the flacon. */
export type BottleShape = 'classic' | 'tall' | 'cube';

/** Label print. */
export type LabelStyle = 'cream' | 'ink';

/** The six houses a composition can belong to. */
export type Family = 'Oud' | 'Amber' | 'Woody' | 'Floral' | 'Citrus' | 'Musk';

export type Concentration = 'Eau de parfum' | 'Extrait de parfum' | 'Eau de parfum intense';

export type ProductBadge = 'Bestseller' | 'New' | 'Extrait';

export interface ISizeOption {
  readonly ml: number;
  readonly price: number;
  /** Flacons on hand for this size. Zero means sold out. */
  readonly stock: number;
}

export interface INoteRow {
  readonly label: string;
  readonly value: string;
}

export interface IProduct {
  readonly id: string;
  readonly name: string;
  /** House reference number, printed on the label. */
  readonly no: string;
  readonly family: Family;
  /** The two-word register shown under the name. */
  readonly notes: string;
  readonly concentration: Concentration;
  readonly glass: GlassColour;
  /** Card ground colour for this composition. */
  readonly bg: string;
  /** Price of the 50 ml flacon, used wherever a single price is shown. */
  readonly price: number;
  readonly sizes: readonly ISizeOption[];
  readonly badge?: ProductBadge;
  /**
   * Optional line printed under the name in the bag when the product is not
   * a single flacon (the discovery set). Built from the product otherwise.
   */
  readonly detail?: string;
  readonly blurb: string;
  readonly pyramid: readonly INoteRow[];
  readonly rating: number;
  readonly reviews: number;
  /** Ids of the compositions this one is worn with. */
  readonly pairsWith: readonly string[];
  /** Release month, YYYY-MM. Drives the "Newest" sort. */
  readonly released: string;
}

export const FAMILIES: readonly Family[] = ['Oud', 'Amber', 'Woody', 'Floral', 'Citrus', 'Musk'];

export const CONCENTRATIONS: readonly Concentration[] = [
  'Eau de parfum',
  'Extrait de parfum',
  'Eau de parfum intense',
];

export const SIZES_ML: readonly number[] = [30, 50, 100];

export const FAMILY_COLOUR: Readonly<Record<Family, string>> = {
  Oud: '#38332D',
  Amber: '#B87C34',
  Woody: '#666D54',
  Floral: '#B87B79',
  Citrus: '#CFC0A2',
  Musk: '#DCCFB8',
};

/** How a product's flacon is drawn: bone glass gets an ink cap and an ink label. */
export interface IBottleLook {
  readonly glass: GlassColour;
  readonly cap: CapColour;
  readonly label: LabelStyle;
  readonly liquid: boolean;
}

export function bottleLook(product: Pick<IProduct, 'glass'>): IBottleLook {
  return {
    glass: product.glass,
    cap: product.glass === 'bone' ? 'ink' : 'brass',
    label: product.glass === 'bone' ? 'ink' : 'cream',
    liquid: product.glass === 'clear',
  };
}

/** Below this many flacons on hand, the product page says how few are left. */
export const LOW_STOCK_AT = 5;

/** Flacons on hand for one size. */
export function stockFor(product: IProduct, ml: number): number {
  return product.sizes.find((size) => size.ml === ml)?.stock ?? 0;
}

/** Flacons on hand across every size. */
export function totalStock(product: IProduct): number {
  return product.sizes.reduce((total, size) => total + size.stock, 0);
}

/** False only when every size is sold out. */
export function isInStock(product: IProduct): boolean {
  return totalStock(product) > 0;
}

/** True for a size that is running out but not yet gone. */
export function isLowStock(units: number): boolean {
  return units > 0 && units <= LOW_STOCK_AT;
}

export function priceFor(product: IProduct, ml: number): number {
  return product.sizes.find((size) => size.ml === ml)?.price ?? product.price;
}

export function perMl(product: IProduct, ml: number): number {
  return Math.round(priceFor(product, ml) / ml);
}

export function formatEgp(value: number): string {
  return `EGP ${value.toLocaleString('en-US')}`;
}
