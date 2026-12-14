import { Component, computed, inject, input, output, signal } from '@angular/core';
import { BagService } from '../../core/services/bag/bag-service';
import { FREE_DELIVERY_OVER } from '../../core/data/site.data';
import { formatEgp } from '../../core/interfaces/iproduct';
import { Icon } from '../icon/icon';

/** The sticky order summary on the bag screen. */
@Component({
  selector: 'app-order-summary',
  imports: [Icon],
  templateUrl: './order-summary.html',
  styleUrl: './order-summary.css',
})
export class OrderSummary {
  private readonly bag = inject(BagService);

  /** The summary offers checkout only on the bag step. */
  readonly showCheckout = input(true);

  readonly checkout = output<void>();

  protected readonly itemCount = this.bag.itemCount;
  protected readonly subtotal = computed(() => formatEgp(this.bag.subtotal()));
  protected readonly discount = computed(() => formatEgp(this.bag.discount()));
  protected readonly total = computed(() => formatEgp(this.bag.total()));
  protected readonly deliveryFee = this.bag.deliveryFee;
  protected readonly deliveryFeeLabel = computed(() => formatEgp(this.bag.deliveryFee()));
  protected readonly deliveryUnlocked = this.bag.deliveryUnlocked;
  protected readonly isEmpty = this.bag.isEmpty;

  /** How far the subtotal is towards complimentary delivery, and what is left. */
  protected readonly deliveryProgress = computed(() =>
    Math.min(100, (this.bag.subtotal() / FREE_DELIVERY_OVER) * 100),
  );
  protected readonly deliveryRemaining = computed(() =>
    formatEgp(Math.max(0, FREE_DELIVERY_OVER - this.bag.subtotal())),
  );
  protected readonly giftWrap = this.bag.giftWrap;
  protected readonly promo = this.bag.promo;
  protected readonly promoError = this.bag.promoError;

  protected readonly code = signal('');

  protected readonly summaryLine = computed(
    () => `${this.itemCount()} ${this.itemCount() === 1 ? 'item' : 'items'} · ${this.subtotal()}`,
  );

  protected onCode(value: string): void {
    this.code.set(value);
  }

  protected applyPromo(event: Event): void {
    event.preventDefault();
    if (this.bag.applyPromo(this.code())) {
      this.code.set('');
    }
  }

  protected removePromo(): void {
    this.bag.clearPromo();
    this.code.set('');
  }
}
