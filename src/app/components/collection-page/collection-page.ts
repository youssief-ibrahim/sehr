import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DISCOVERY_SET_PRODUCT, PRODUCTS } from '../../core/data/products.data';
import { DISCOVERY_SET } from '../../core/data/site.data';
import {
  CONCENTRATIONS,
  FAMILIES,
  FAMILY_COLOUR,
  Family,
  IProduct,
  SIZES_ML,
  formatEgp,
  isInStock,
  stockFor,
} from '../../core/interfaces/iproduct';
import {
  IFacets,
  IFilterState,
  SORT_OPTIONS,
  SortKey,
  emptyFilters,
} from '../../core/interfaces/ifilter';
import { BagService } from '../../core/services/bag/bag-service';
import { FilterRail } from '../filter-rail/filter-rail';
import { ProductCard } from '../product-card/product-card';
import { Crumbs, Crumb } from '../crumbs/crumbs';
import { Icon } from '../icon/icon';

interface IChip {
  readonly key: string;
  readonly label: string;
}

/** The price rail runs on the single price each card shows, rounded out. */
const PRICE_BOUNDS = {
  min: Math.floor(Math.min(...PRODUCTS.map((product) => product.price)) / 100) * 100,
  max: Math.ceil(Math.max(...PRODUCTS.map((product) => product.price)) / 100) * 100,
};
const PAGE_SIZE = 9;

@Component({
  selector: 'app-collection-page',
  imports: [RouterLink, FilterRail, ProductCard, Crumbs, Icon],
  templateUrl: './collection-page.html',
  styleUrl: './collection-page.css',
})
export class CollectionPage {
  private readonly bag = inject(BagService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly bounds = PRICE_BOUNDS;
  protected readonly sortOptions = SORT_OPTIONS;
  protected readonly discoveryPrice = formatEgp(DISCOVERY_SET.price);
  protected readonly discoveryAdded = signal(false);
  protected readonly discoveryId = DISCOVERY_SET_PRODUCT.id;

  protected readonly state = signal<IFilterState>(emptyFilters(PRICE_BOUNDS.min, PRICE_BOUNDS.max));
  protected readonly sort = signal<SortKey>('featured');
  protected readonly query = signal('');
  protected readonly visible = signal(PAGE_SIZE);
  protected readonly filtersOpen = signal(false);
  private discoveryTimer = 0;

  protected readonly crumbs: readonly Crumb[] = [{ label: 'Home', route: '/' }, { label: 'Collection' }];

  protected readonly filtered = computed<IProduct[]>(() => {
    const state = this.state();
    const term = this.query().trim().toLowerCase();
    const matches = PRODUCTS.filter((product) => {
      if (!this.passes(product, state)) {
        return false;
      }
      if (!term) {
        return true;
      }
      return `${product.name} ${product.notes} ${product.family} ${product.concentration}`
        .toLowerCase()
        .includes(term);
    });
    return this.applySort(matches, this.sort());
  });

  protected readonly shown = computed(() => this.filtered().slice(0, this.visible()));
  protected readonly total = computed(() => this.filtered().length);
  protected readonly progress = computed(() =>
    this.total() ? Math.min(100, (this.shown().length / this.total()) * 100) : 0,
  );
  protected readonly hasMore = computed(() => this.shown().length < this.total());

  protected readonly facets = computed<IFacets>(() => {
    const state = this.state();
    return {
      families: FAMILIES.map((family) => ({
        value: family,
        label: family,
        colour: FAMILY_COLOUR[family],
        count: PRODUCTS.filter(
          (product) => product.family === family && this.passes(product, state, 'families'),
        ).length,
      })),
      concentrations: CONCENTRATIONS.map((concentration) => ({
        value: concentration,
        label: concentration,
        count: PRODUCTS.filter(
          (product) =>
            product.concentration === concentration && this.passes(product, state, 'concentrations'),
        ).length,
      })),
      sizes: SIZES_ML.map((ml) => ({
        value: ml,
        label: `${ml} ml`,
        count: PRODUCTS.filter(
          (product) => product.sizes.some((size) => size.ml === ml) && this.passes(product, state, 'sizes'),
        ).length,
      })),
      inStock: PRODUCTS.filter((product) => isInStock(product) && this.passes(product, state, 'availability'))
        .length,
    };
  });

  protected readonly chips = computed<IChip[]>(() => {
    const state = this.state();
    const chips: IChip[] = [];
    if (this.query().trim()) {
      chips.push({ key: 'q', label: `“${this.query().trim()}”` });
    }
    for (const family of state.families) {
      chips.push({ key: `family:${family}`, label: family });
    }
    for (const concentration of state.concentrations) {
      chips.push({ key: `conc:${concentration}`, label: concentration });
    }
    for (const size of state.sizes) {
      chips.push({ key: `size:${size}`, label: `${size} ml` });
    }
    if (state.minPrice > this.bounds.min || state.maxPrice < this.bounds.max) {
      chips.push({ key: 'price', label: `${formatEgp(state.minPrice)} — ${formatEgp(state.maxPrice)}` });
    }
    if (state.availability === 'in-stock') {
      chips.push({ key: 'availability:in-stock', label: 'In stock' });
    }
    return chips;
  });

  protected readonly sortLabel = computed(
    () => SORT_OPTIONS.find((option) => option.key === this.sort())?.label ?? 'Featured',
  );

  constructor() {
    // The address bar drives the family, concentration and search filters.
    // Only a parameter that actually changed is applied, so clearing one chip
    // never wipes the filters the customer set by hand in the rail.
    let seen: { q: string; conc: string | null; family: string | null } = {
      q: '',
      conc: null,
      family: null,
    };

    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const term = params.get('q') ?? '';
      const concentration = params.get('conc');
      const family = params.get('family');
      if (term === seen.q && concentration === seen.conc && family === seen.family) {
        return;
      }
      seen = { q: term, conc: concentration, family };

      this.query.set(term);
      this.state.update((state) => ({
        ...state,
        concentrations:
          concentration && CONCENTRATIONS.includes(concentration as never)
            ? [concentration as IFilterState['concentrations'][number]]
            : [],
        families: family && FAMILIES.includes(family as Family) ? [family as Family] : [],
      }));
      this.visible.set(PAGE_SIZE);
    });
  }

  protected patch(change: Partial<IFilterState>): void {
    this.state.update((state) => ({ ...state, ...change }));
    this.visible.set(PAGE_SIZE);
  }

  protected onSort(value: string): void {
    this.sort.set(value as SortKey);
    this.visible.set(PAGE_SIZE);
  }

  protected loadMore(): void {
    this.visible.update((count) => count + 3);
  }

  protected clearAll(): void {
    this.state.set(emptyFilters(this.bounds.min, this.bounds.max));
    this.query.set('');
    this.visible.set(PAGE_SIZE);
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: null, conc: null, family: null },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  protected removeChip(chip: IChip): void {
    const state = this.state();
    if (chip.key === 'q') {
      this.query.set('');
      void this.syncUrl({ q: null });
      return;
    }
    if (chip.key.startsWith('family:')) {
      const family = chip.key.slice('family:'.length) as Family;
      this.patch({ families: state.families.filter((item) => item !== family) });
      void this.syncUrl({ family: null });
      return;
    }
    if (chip.key.startsWith('conc:')) {
      const concentration = chip.key.slice('conc:'.length);
      this.patch({
        concentrations: state.concentrations.filter((item) => item !== concentration),
      });
      void this.syncUrl({ conc: null });
      return;
    }
    if (chip.key.startsWith('size:')) {
      const size = Number(chip.key.slice('size:'.length));
      this.patch({ sizes: state.sizes.filter((item) => item !== size) });
      return;
    }
    if (chip.key === 'price') {
      this.patch({ minPrice: this.bounds.min, maxPrice: this.bounds.max });
      return;
    }
    this.patch({ availability: 'all' });
  }

  protected addToBag(productId: string): void {
    this.bag.add(productId, 50, 1);
  }

  protected addDiscoverySet(): void {
    if (this.bag.add(DISCOVERY_SET_PRODUCT.id, DISCOVERY_SET_PRODUCT.sizes[0].ml, 1)) {
      this.discoveryAdded.set(true);
      window.clearTimeout(this.discoveryTimer);
      this.discoveryTimer = window.setTimeout(() => this.discoveryAdded.set(false), 4000);
    }
  }

  /** Keeps the address bar honest when a filter chip is removed. */
  private syncUrl(params: Record<string, null>): Promise<boolean> {
    return this.router.navigate([], {
      relativeTo: this.route,
      queryParams: params,
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  private passes(
    product: IProduct,
    state: IFilterState,
    skip: 'families' | 'concentrations' | 'sizes' | 'availability' | null = null,
  ): boolean {
    if (skip !== 'families' && state.families.length && !state.families.includes(product.family)) {
      return false;
    }
    if (
      skip !== 'concentrations' &&
      state.concentrations.length &&
      !state.concentrations.includes(product.concentration)
    ) {
      return false;
    }
    if (
      skip !== 'sizes' &&
      state.sizes.length &&
      !product.sizes.some((size) => state.sizes.includes(size.ml) && stockFor(product, size.ml) > 0)
    ) {
      return false;
    }
    if (product.price < state.minPrice || product.price > state.maxPrice) {
      return false;
    }
    if (skip !== 'availability' && state.availability === 'in-stock' && !isInStock(product)) {
      return false;
    }
    return true;
  }

  private applySort(products: IProduct[], sort: SortKey): IProduct[] {
    const list = [...products];
    switch (sort) {
      case 'price-asc':
        return list.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return list.sort((a, b) => b.price - a.price);
      case 'name':
        return list.sort((a, b) => a.name.localeCompare(b.name));
      case 'newest':
        return list.sort((a, b) => b.released.localeCompare(a.released));
      default:
        return list;
    }
  }
}
