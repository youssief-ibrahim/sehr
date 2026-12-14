import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DISCOVERY_SET_PRODUCT, PRODUCTS } from '../../core/data/products.data';
import { DISCOVERY_SET, PRESS, RITUAL } from '../../core/data/site.data';
import { bottleLook, formatEgp } from '../../core/interfaces/iproduct';
import { BagService } from '../../core/services/bag/bag-service';
import { ProductCard } from '../product-card/product-card';
import { Bottle } from '../bottle/bottle';
import { Vial } from '../vial/vial';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, ProductCard, Bottle, Vial, Icon],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  private readonly bag = inject(BagService);

  protected readonly featured = PRODUCTS.slice(0, 4);
  protected readonly ritual = RITUAL;
  protected readonly press = PRESS;
  protected readonly discovery = DISCOVERY_SET;
  protected readonly look = bottleLook;
  protected readonly discoveryId = DISCOVERY_SET_PRODUCT.id;

  protected readonly facts = ['22% concentration', '50 ml refillable', 'Aged 6 months'];
  protected readonly stats = [
    { value: `${PRODUCTS.length}`, label: 'Compositions' },
    { value: '6', label: 'Months rest' },
    { value: '22%', label: 'Concentration' },
  ];
  protected readonly setPrice = formatEgp(DISCOVERY_SET.price);
  protected readonly setWas = formatEgp(DISCOVERY_SET.was);

  protected readonly setAdded = signal(false);
  protected readonly subscribed = signal(false);
  protected readonly subscribeError = signal('');

  protected addToBag(productId: string): void {
    this.bag.add(productId, 50, 1);
  }

  protected addDiscoverySet(): void {
    if (this.bag.add(DISCOVERY_SET_PRODUCT.id, DISCOVERY_SET_PRODUCT.sizes[0].ml, 1)) {
      this.setAdded.set(true);
    }
  }

  protected subscribe(event: Event): void {
    event.preventDefault();
    const input = (event.target as HTMLFormElement).querySelector('input');
    const email = input?.value.trim() ?? '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.subscribeError.set('That email address does not look complete.');
      return;
    }
    this.subscribeError.set('');
    this.subscribed.set(true);
    if (input) {
      input.value = '';
    }
  }
}
