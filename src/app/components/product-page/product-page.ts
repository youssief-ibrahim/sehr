import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { PRODUCTS, findProduct } from '../../core/data/products.data';
import {
  BottleShape,
  Concentration,
  LOW_STOCK_AT,
  IProduct,
  bottleLook,
  formatEgp,
  isInStock,
  isLowStock,
  perMl,
  priceFor,
  stockFor,
} from '../../core/interfaces/iproduct';
import { BagService } from '../../core/services/bag/bag-service';
import { Bottle } from '../bottle/bottle';
import { Crumbs, Crumb } from '../crumbs/crumbs';
import { Icon } from '../icon/icon';
import { ProductCard } from '../product-card/product-card';
import { QuantityStepper } from '../quantity-stepper/quantity-stepper';
import { SizeSelector } from '../size-selector/size-selector';

const CONCENTRATION_STRENGTH: Readonly<Record<Concentration, number>> = {
  'Extrait de parfum': 22,
  'Eau de parfum intense': 18,
  'Eau de parfum': 15,
};

const THUMB_SHAPES: readonly BottleShape[] = ['classic', 'cube', 'tall'];

@Component({
  selector: 'app-product-page',
  imports: [RouterLink, Bottle, Crumbs, Icon, ProductCard, QuantityStepper, SizeSelector],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPage {
  /** Route parameter, bound by withComponentInputBinding. */
  readonly id = input.required<string>();

  private readonly bag = inject(BagService);
  private readonly documentTitle = inject(Title);
  private readonly timer = { handle: 0 };

  protected readonly product = computed(() => findProduct(this.id()));
  protected readonly look = bottleLook;
  protected readonly shapes = THUMB_SHAPES;
  protected readonly lowStockAt = LOW_STOCK_AT;
  protected readonly assure = [
    { icon: 'truck', line: 'Free delivery', sub: 'over EGP 2,000' },
    { icon: 'leaf', line: 'Two samples', sub: 'with every order' },
    { icon: 'return', line: '30-day', sub: 'returns' },
  ] as const;

  protected readonly selectedSize = signal<number | null>(null);
  protected readonly qty = signal(1);
  protected readonly shape = signal<BottleShape>('classic');
  protected readonly addedLine = signal<{ ml: number; qty: number } | null>(null);

  protected readonly size = computed(() => {
    const product = this.product();
    if (!product) {
      return 50;
    }
    const chosen = this.selectedSize();
    if (chosen && product.sizes.some((option) => option.ml === chosen)) {
      return chosen;
    }
    const preferred = product.sizes.find((option) => option.ml === 50 && option.stock > 0);
    return preferred?.ml ?? product.sizes.find((option) => option.stock > 0)?.ml ?? product.sizes[0].ml;
  });

  protected readonly price = computed(() => {
    const product = this.product();
    return product ? priceFor(product, this.size()) : 0;
  });

  protected readonly priceLabel = computed(() => formatEgp(this.price()));
  protected readonly perMlLabel = computed(() => {
    const product = this.product();
    return product ? `EGP ${perMl(product, this.size())} / ml · ${this.size()} ml` : '';
  });

  /** Flacons of the selected size the atelier has, and how many are still free. */
  protected readonly stock = computed(() => {
    const product = this.product();
    return product ? stockFor(product, this.size()) : 0;
  });

  protected readonly inBag = computed(() => {
    const product = this.product();
    return product ? this.bag.available(product.id, this.size()) : 0;
  });

  protected readonly soldOut = computed(() => {
    const product = this.product();
    return product ? !isInStock(product) : true;
  });

  protected readonly lowStock = computed(() => isLowStock(this.stock()));

  /** The stepper never goes past what is left after the bag. */
  protected readonly maxQty = computed(() => Math.max(1, Math.min(this.stock(), this.inBag())));

  protected readonly canAdd = computed(
    () => !this.soldOut() && this.stock() > 0 && this.inBag() > 0,
  );

  protected readonly addLabel = computed(() => {
    if (this.soldOut()) {
      return 'Sold out';
    }
    if (this.inBag() <= 0) {
      return 'All stock in your bag';
    }
    return 'Add to bag';
  });

  protected readonly badge = computed(() => {
    const product = this.product();
    if (!product) {
      return '';
    }
    const strength = CONCENTRATION_STRENGTH[product.concentration];
    return product.concentration === 'Extrait de parfum'
      ? `Extrait · ${strength}%`
      : product.concentration;
  });

  protected readonly composition = computed(() => {
    const product = this.product();
    if (!product) {
      return '';
    }
    const strength = CONCENTRATION_STRENGTH[product.concentration];
    const kind = product.concentration === 'Extrait de parfum' ? 'extrait' : 'eau de parfum';
    return `A ${strength}% ${kind} in a base of perfumer's alcohol and a touch of jojoba, so it sits close to the skin rather than in the room. Aged six months in stainless steel before bottling.`;
  });

  protected readonly stars = computed(() => {
    const rating = this.product()?.rating ?? 0;
    const filled = Math.floor(rating);
    return Array.from({ length: 5 }, (_, index) => index < filled);
  });

  protected readonly thumbWords = computed(() => {
    const product = this.product();
    const row = product?.pyramid[1] ?? product?.pyramid[0];
    if (!row) {
      return [];
    }
    return row.value
      .split(',')
      .slice(0, 3)
      .map((word) => word.trim());
  });

  protected readonly pairs = computed<IProduct[]>(() => {
    const product = this.product();
    if (!product) {
      return [];
    }
    return product.pairsWith
      .map((id) => PRODUCTS.find((item) => item.id === id))
      .filter((item): item is IProduct => Boolean(item));
  });

  protected readonly crumbs = computed<readonly Crumb[]>(() => [
    { label: 'Home', route: '/' },
    { label: 'Collection', route: '/collection' },
    { label: this.product()?.name ?? 'Fragrance' },
  ]);

  constructor() {
    effect(() => {
      const product = this.product();
      this.documentTitle.setTitle(product ? `${product.name} — SEHR` : 'Fragrance — SEHR');
    });

    effect(() => {
      // A new product in the same route resets the chosen size and quantity.
      this.id();
      this.selectedSize.set(null);
      this.qty.set(1);
      this.shape.set('classic');
      this.addedLine.set(null);
    });
  }

  protected chooseSize(ml: number): void {
    this.selectedSize.set(ml);
    this.qty.set(1);
  }

  protected addToBag(): void {
    const product = this.product();
    if (!product || !this.canAdd()) {
      return;
    }
    const ml = this.size();
    const wanted = Math.min(this.qty(), this.inBag());
    if (!this.bag.add(product.id, ml, wanted)) {
      return;
    }
    this.addedLine.set({ ml, qty: wanted });
    this.qty.set(1);
    window.clearTimeout(this.timer.handle);
    this.timer.handle = window.setTimeout(() => this.addedLine.set(null), 5000);
  }
}
