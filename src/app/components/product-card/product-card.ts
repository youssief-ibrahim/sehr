import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IProduct,
  bottleLook,
  formatEgp,
  isInStock,
  stockFor,
} from '../../core/interfaces/iproduct';
import { BagService } from '../../core/services/bag/bag-service';
import { Bottle } from '../bottle/bottle';

/** The card used on the home page, the collection grid and the pairings rail. */
@Component({
  selector: 'app-product-card',
  imports: [RouterLink, Bottle],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  private readonly bag = inject(BagService);

  readonly product = input.required<IProduct>();
  readonly showQuickAdd = input(true);
  /** The collection grid draws a slightly taller frame than the home page. */
  readonly tall = input(false);

  readonly quickAdd = output<IProduct>();

  protected readonly look = bottleLook;
  protected readonly price = computed(() => formatEgp(this.product().price));
  protected readonly inStock = computed(() => isInStock(this.product()));

  /** Quick add takes the 50 ml flacon, or the only size a set comes in. */
  private readonly quickAddMl = computed(() => {
    const product = this.product();
    return product.sizes.some((size) => size.ml === 50) ? 50 : (product.sizes[0]?.ml ?? 50);
  });

  /** How many of that flacon are still free to add. */
  protected readonly quickAddFree = computed(() =>
    stockFor(this.product(), this.quickAddMl()) > 0
      ? this.bag.available(this.product().id, this.quickAddMl())
      : 0,
  );

  protected readonly quickAddLabel = computed(() =>
    this.quickAddFree() > 0 ? `Quick add — ${this.quickAddMl()} ml` : 'All stock in bag',
  );

  protected onQuickAdd(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    if (this.quickAddFree() <= 0) {
      return;
    }
    this.quickAdd.emit(this.product());
  }
}
