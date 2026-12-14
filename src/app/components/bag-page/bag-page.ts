import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PRODUCTS } from '../../core/data/products.data';
import { COMPLETE_THE_SET, FREE_DELIVERY_OVER } from '../../core/data/site.data';
import { IProduct, bottleLook, formatEgp, isInStock, priceFor } from '../../core/interfaces/iproduct';
import { BagService } from '../../core/services/bag/bag-service';
import { whatsappOrderLink } from '../../core/whatsapp/order-message';
import { Bottle } from '../bottle/bottle';
import { Crumbs, Crumb } from '../crumbs/crumbs';
import { Icon } from '../icon/icon';
import { OrderSummary } from '../order-summary/order-summary';
import { QuantityStepper } from '../quantity-stepper/quantity-stepper';

type Step = 1 | 2 | 3 | 4;

const COUNT_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

@Component({
  selector: 'app-bag-page',
  imports: [RouterLink, ReactiveFormsModule, Bottle, Crumbs, Icon, OrderSummary, QuantityStepper],
  templateUrl: './bag-page.html',
  styleUrl: './bag-page.css',
})
export class BagPage {
  private readonly forms = inject(FormBuilder);
  protected readonly bag = inject(BagService);

  protected readonly crumbs: readonly Crumb[] = [{ label: 'Home', route: '/' }, { label: 'Bag' }];
  protected readonly step = signal<Step>(1);
  protected readonly orderNumber = signal('');
  protected readonly orderTotal = signal('');
  /** The wa.me link for the order that was just written out. */
  protected readonly whatsappLink = signal('');

  protected readonly lines = this.bag.views;
  protected readonly saved = this.bag.saved;
  protected readonly itemCount = this.bag.itemCount;
  protected readonly isEmpty = this.bag.isEmpty;
  protected readonly giftWrap = this.bag.giftWrap;
  protected readonly note = this.bag.note;
  protected readonly look = bottleLook;
  protected readonly freeOver = formatEgp(FREE_DELIVERY_OVER);

  protected readonly countWord = computed(() => COUNT_WORDS[Math.min(10, this.itemCount())] ?? 'Your');

  /** Two compositions offered under the bag, never one already in it. */
  protected readonly completeSet = computed(() => {
    const inBag = new Set(this.lines().map((line) => line.productId));
    return COMPLETE_THE_SET.map((id) => PRODUCTS.find((product) => product.id === id))
      .filter((product): product is IProduct => Boolean(product))
      .filter((product) => isInStock(product) && !inBag.has(product.id))
      .map((product) => ({ product, price: formatEgp(priceFor(product, 50)) }));
  });

  protected readonly delivery = this.forms.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(6)]],
    address: ['', [Validators.required]],
    city: ['Cairo', [Validators.required]],
    postcode: [''],
  });

  protected readonly payment = signal<'cod' | 'atelier'>('cod');

  protected showError(field: string): boolean {
    const control = this.delivery.get(field);
    return Boolean(control && control.invalid && (control.dirty || control.touched));
  }

  protected goToStep(step: Step): void {
    if (step === 1 || (step === 2 && this.step() > 2)) {
      this.step.set(step);
    }
  }

  protected goToDelivery(): void {
    if (this.isEmpty()) {
      return;
    }
    this.step.set(2);
  }

  protected continueToPayment(): void {
    if (this.delivery.invalid) {
      this.delivery.markAllAsTouched();
      return;
    }
    this.step.set(3);
  }

  /**
   * Writes the order out and hands it to WhatsApp. Nothing is sent from here:
   * the customer reads the message and presses send in WhatsApp.
   */
  protected placeOrder(): void {
    const reference = `SEHR-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const contact = this.delivery.getRawValue();

    this.orderTotal.set(formatEgp(this.bag.total()));
    this.orderNumber.set(reference);
    this.whatsappLink.set(
      whatsappOrderLink({
        reference,
        lines: this.lines(),
        subtotal: this.bag.subtotal(),
        discount: this.bag.discount(),
        promo: this.bag.promo(),
        deliveryFee: this.bag.deliveryFee(),
        total: this.bag.total(),
        name: contact.name,
        phone: contact.phone,
        address: contact.address,
        city: contact.city,
        note: this.bag.note(),
        giftWrap: this.bag.giftWrap(),
      }),
    );

    window.open(this.whatsappLink(), '_blank', 'noopener');
    this.step.set(4);
    this.bag.clear();
  }

  protected onNote(value: string): void {
    this.bag.setNote(value);
  }

  protected toggleGift(): void {
    this.bag.setGiftWrap(!this.giftWrap());
  }

  protected remove(productId: string, ml: number): void {
    this.bag.remove(productId, ml);
  }

  protected saveForLater(productId: string, ml: number): void {
    this.bag.saveForLater(productId, ml);
  }

  protected moveToBag(productId: string, ml: number): void {
    this.bag.moveToBag(productId, ml);
  }

  protected removeSaved(productId: string, ml: number): void {
    this.bag.removeSaved(productId, ml);
  }

  protected setQty(productId: string, ml: number, qty: number): void {
    this.bag.setQty(productId, ml, qty);
  }

  protected readonly unitLabel = (product: IProduct, ml: number): string =>
    formatEgp(priceFor(product, ml));

  protected readonly egp = (value: number): string => formatEgp(value);

  protected readonly savedViews = computed(() =>
    this.bag.saved().flatMap((line) => {
      const product = PRODUCTS.find((item) => item.id === line.productId);
      return product ? [{ ...line, product }] : [];
    }),
  );
}
