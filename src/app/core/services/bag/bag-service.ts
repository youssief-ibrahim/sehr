import { Injectable, computed, effect, signal } from '@angular/core';
import { IBagLine, IBagLineView } from '../../interfaces/ibag';
import { priceFor, stockFor } from '../../interfaces/iproduct';
import { findProduct } from '../../data/products.data';
import { DELIVERY_FEE, FREE_DELIVERY_OVER } from '../../data/site.data';

const PROMO_CODES: Readonly<Record<string, number>> = { SEHR10: 0.1 };

/** Where the bag is kept between visits. Bump the version if the shape changes. */
const STORAGE_KEY = 'sehr.bag.v1';

interface StoredBag {
  readonly lines: readonly IBagLine[];
  readonly saved: readonly IBagLine[];
  readonly note: string;
  readonly giftWrap: boolean;
  readonly promo: string | null;
}

/**
 * The bag the four screens share. It opens empty and is kept in the browser,
 * so a reload does not bring anything back the customer did not put there.
 */
@Injectable({ providedIn: 'root' })
export class BagService {
  private readonly _lines = signal<readonly IBagLine[]>([]);
  private readonly _saved = signal<readonly IBagLine[]>([]);
  private readonly _note = signal('');
  private readonly _giftWrap = signal(false);
  private readonly _promo = signal<string | null>(null);
  private readonly _promoError = signal<string | null>(null);

  readonly lines = this._lines.asReadonly();
  readonly saved = this._saved.asReadonly();
  readonly note = this._note.asReadonly();
  readonly giftWrap = this._giftWrap.asReadonly();
  readonly promo = this._promo.asReadonly();
  readonly promoError = this._promoError.asReadonly();

  constructor() {
    this.restore();
    effect(() => {
      this.persist({
        lines: this._lines(),
        saved: this._saved(),
        note: this._note(),
        giftWrap: this._giftWrap(),
        promo: this._promo(),
      });
    });
  }

  /** Lines joined with their product, ready for the bag and the summary. */
  readonly views = computed<IBagLineView[]>(() =>
    this._lines().flatMap((line) => {
      const product = findProduct(line.productId);
      if (!product) {
        return [];
      }
      const unitPrice = priceFor(product, line.ml);
      return [
        {
          ...line,
          product,
          unitPrice,
          lineTotal: unitPrice * line.qty,
          detail:
            product.detail ??
            `${product.concentration} · ${line.ml} ml · No. ${product.no}`,
          stock: stockFor(product, line.ml),
        },
      ];
    }),
  );

  /** Bottles in the bag. */
  readonly count = computed(() => this._lines().reduce((total, line) => total + line.qty, 0));

  /** Distinct fragrances in the bag. */
  readonly itemCount = computed(() => this._lines().length);

  readonly subtotal = computed(() => this.views().reduce((total, line) => total + line.lineTotal, 0));

  readonly discount = computed(() => {
    const code = this._promo();
    const rate = code ? PROMO_CODES[code] : undefined;
    return rate ? Math.round(this.subtotal() * rate) : 0;
  });

  /** Nothing is charged on an empty bag, and nothing once the threshold is met. */
  readonly deliveryFee = computed(() =>
    this.isEmpty() || this.subtotal() >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE,
  );

  readonly total = computed(() => this.subtotal() - this.discount() + this.deliveryFee());

  readonly isEmpty = computed(() => this._lines().length === 0);

  readonly deliveryUnlocked = computed(() => this.subtotal() >= FREE_DELIVERY_OVER);

  /** Flacons on hand for one size, whether or not it is in the bag. */
  stockOf(productId: string, ml: number): number {
    const product = findProduct(productId);
    return product ? stockFor(product, ml) : 0;
  }

  /** How many of this size are still free to add. */
  available(productId: string, ml: number): number {
    const inBag = this._lines().find((line) => line.productId === productId && line.ml === ml);
    return Math.max(0, this.stockOf(productId, ml) - (inBag?.qty ?? 0));
  }

  /**
   * Adds flacons, never past the stock on hand. Returns false when the bag is
   * already holding everything the atelier has of that size.
   */
  add(productId: string, ml: number, qty = 1): boolean {
    const free = this.available(productId, ml);
    if (free <= 0) {
      return false;
    }
    const add = Math.min(qty, free);
    this._lines.update((lines) => {
      const existing = lines.findIndex((line) => line.productId === productId && line.ml === ml);
      if (existing === -1) {
        return [...lines, { productId, ml, qty: add }];
      }
      return lines.map((line, index) => (index === existing ? { ...line, qty: line.qty + add } : line));
    });
    return true;
  }

  setQty(productId: string, ml: number, qty: number): void {
    if (qty < 1) {
      this.remove(productId, ml);
      return;
    }
    const capped = Math.min(qty, this.stockOf(productId, ml));
    this._lines.update((lines) =>
      lines.map((line) =>
        line.productId === productId && line.ml === ml ? { ...line, qty: Math.max(1, capped) } : line,
      ),
    );
  }

  remove(productId: string, ml: number): void {
    this._lines.update((lines) =>
      lines.filter((line) => !(line.productId === productId && line.ml === ml)),
    );
  }

  saveForLater(productId: string, ml: number): void {
    const line = this._lines().find((item) => item.productId === productId && item.ml === ml);
    if (!line) {
      return;
    }
    this.remove(productId, ml);
    this._saved.update((saved) => [...saved, line]);
  }

  moveToBag(productId: string, ml: number): void {
    const line = this._saved().find((item) => item.productId === productId && item.ml === ml);
    if (!line) {
      return;
    }
    this._saved.update((saved) =>
      saved.filter((item) => !(item.productId === productId && item.ml === ml)),
    );
    this.add(productId, ml, line.qty);
  }

  removeSaved(productId: string, ml: number): void {
    this._saved.update((saved) =>
      saved.filter((item) => !(item.productId === productId && item.ml === ml)),
    );
  }

  setNote(note: string): void {
    this._note.set(note);
  }

  setGiftWrap(giftWrap: boolean): void {
    this._giftWrap.set(giftWrap);
  }

  applyPromo(code: string): boolean {
    const normalised = code.trim().toUpperCase();
    if (!normalised) {
      this._promoError.set('Enter a promotion code.');
      return false;
    }
    if (!(normalised in PROMO_CODES)) {
      this._promoError.set('That code is not recognised.');
      return false;
    }
    this._promoError.set(null);
    this._promo.set(normalised);
    return true;
  }

  clearPromo(): void {
    this._promo.set(null);
    this._promoError.set(null);
  }

  /** Empties the bag after an order is placed. */
  clear(): void {
    this._lines.set([]);
    this._saved.set([]);
    this._note.set('');
    this._giftWrap.set(false);
    this.clearPromo();
  }

  /** Reads the stored bag back, dropping anything the maison no longer sells. */
  private restore(): void {
    let raw: string | null = null;
    try {
      raw = globalThis.localStorage?.getItem(STORAGE_KEY) ?? null;
    } catch {
      return;
    }
    if (!raw) {
      return;
    }
    let stored: Partial<StoredBag>;
    try {
      stored = JSON.parse(raw) as Partial<StoredBag>;
    } catch {
      return;
    }
    const clean = (lines: unknown): readonly IBagLine[] =>
      Array.isArray(lines)
        ? lines.flatMap((line) => {
            const candidate = line as Partial<IBagLine>;
            if (typeof candidate?.productId !== 'string' || typeof candidate?.ml !== 'number') {
              return [];
            }
            const stock = this.stockOf(candidate.productId, candidate.ml);
            const qty = Math.min(Math.max(1, Math.round(Number(candidate.qty) || 0)), stock);
            return stock > 0 && qty > 0
              ? [{ productId: candidate.productId, ml: candidate.ml, qty }]
              : [];
          })
        : [];

    this._lines.set(clean(stored.lines));
    this._saved.set(clean(stored.saved));
    this._note.set(typeof stored.note === 'string' ? stored.note : '');
    this._giftWrap.set(stored.giftWrap === true);
    const promo = typeof stored.promo === 'string' ? stored.promo : null;
    this._promo.set(promo && promo in PROMO_CODES ? promo : null);
  }

  private persist(snapshot: StoredBag): void {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // A browser that refuses storage still gets a working, unpersisted bag.
    }
  }
}
