import { Concentration, Family } from './iproduct';

/** The availability filter only ever hides what is sold out. */
export type Availability = 'all' | 'in-stock';

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name' | 'newest';

export interface IFilterState {
  readonly families: readonly Family[];
  readonly concentrations: readonly Concentration[];
  readonly sizes: readonly number[];
  readonly minPrice: number;
  readonly maxPrice: number;
  readonly availability: Availability;
}

/** One row of the filter rail, with how many compositions it would leave. */
export interface IFacetOption {
  readonly label: string;
  readonly count: number;
}

export interface IFamilyFacet extends IFacetOption {
  readonly value: Family;
  readonly colour: string;
}

export interface IConcentrationFacet extends IFacetOption {
  readonly value: Concentration;
}

export interface ISizeFacet extends IFacetOption {
  readonly value: number;
}

export interface IFacets {
  readonly families: readonly IFamilyFacet[];
  readonly concentrations: readonly IConcentrationFacet[];
  readonly sizes: readonly ISizeFacet[];
  readonly inStock: number;
}

export interface ISortOption {
  readonly key: SortKey;
  readonly label: string;
}

export const SORT_OPTIONS: readonly ISortOption[] = [
  { key: 'featured', label: 'Featured' },
  { key: 'price-asc', label: 'Price ↑' },
  { key: 'price-desc', label: 'Price ↓' },
  { key: 'name', label: 'Name A–Z' },
  { key: 'newest', label: 'Newest' },
];

export function emptyFilters(minPrice: number, maxPrice: number): IFilterState {
  return {
    families: [],
    concentrations: [],
    sizes: [],
    minPrice,
    maxPrice,
    availability: 'all',
  };
}
