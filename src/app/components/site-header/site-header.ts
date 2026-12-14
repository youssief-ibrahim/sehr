import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ANNOUNCEMENTS, NavLink, PRIMARY_NAV } from '../../core/data/site.data';
import { BagService } from '../../core/services/bag/bag-service';
import { formatEgp, bottleLook } from '../../core/interfaces/iproduct';
import { PRODUCTS } from '../../core/data/products.data';
import { Icon } from '../icon/icon';
import { Bottle } from '../bottle/bottle';

const SEARCH_LIMIT = 4;

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, Icon, Bottle],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeader {
  private readonly router = inject(Router);
  private readonly bag = inject(BagService);

  protected readonly nav = PRIMARY_NAV;
  protected readonly announcements = ANNOUNCEMENTS;
  protected readonly bagCount = this.bag.count;
  protected readonly menuOpen = signal(false);
  protected readonly searchOpen = signal(false);
  protected readonly query = signal('');

  private readonly url = toSignal(
    this.router.events.pipe(map(() => this.router.url)),
    { initialValue: this.router.url },
  );

  /** Everything in the maison that matches the term, before the panel is trimmed. */
  private readonly matches = computed(() => {
    const term = this.query().trim().toLowerCase();
    if (!term) {
      return [];
    }
    return PRODUCTS.filter((product) =>
      `${product.name} ${product.notes} ${product.family} ${product.concentration}`
        .toLowerCase()
        .includes(term),
    );
  });

  protected readonly results = computed(() => this.matches().slice(0, SEARCH_LIMIT));
  protected readonly moreResults = computed(() => Math.max(0, this.matches().length - SEARCH_LIMIT));

  protected readonly look = bottleLook;

  protected bagLabel(): string {
    const count = this.bagCount();
    if (count === 0) {
      return 'Bag, empty';
    }
    return count === 1 ? 'Bag, 1 bottle' : `Bag, ${count} bottles`;
  }

  protected isActive(link: NavLink): boolean {
    const [path, query] = link.route.split('?');
    const current = this.url();
    if (current.split('?')[0] !== path) {
      return false;
    }
    const wanted = new URLSearchParams(query ?? '');
    const actual = new URLSearchParams(current.split('?')[1] ?? '');
    return [...wanted.entries()].every(([key, value]) => actual.get(key) === value);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected openSearch(): void {
    this.searchOpen.set(true);
    this.menuOpen.set(false);
  }

  protected closeSearch(): void {
    this.searchOpen.set(false);
    this.query.set('');
  }

  protected onQuery(value: string): void {
    this.query.set(value);
  }

  protected submitSearch(event: Event): void {
    event.preventDefault();
    const term = this.query().trim();
    this.closeSearch();
    void this.router.navigate(['/collection'], { queryParams: term ? { q: term } : {} });
  }

  /** Hands the full result list to the collection page. */
  protected seeAllResults(): void {
    const term = this.query().trim();
    this.closeSearch();
    void this.router.navigate(['/collection'], { queryParams: term ? { q: term } : {} });
  }

  protected price(value: number): string {
    return formatEgp(value);
  }
}
