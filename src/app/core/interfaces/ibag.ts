import { IProduct } from './iproduct';

/** One line of the bag: a flacon, its size and how many. */
export interface IBagLine {
  readonly productId: string;
  readonly ml: number;
  readonly qty: number;
}

/** A bag line joined with its product, money and the stock it is held against. */
export interface IBagLineView extends IBagLine {
  readonly product: IProduct;
  readonly unitPrice: number;
  readonly lineTotal: number;
  /** What is printed under the name: concentration, size and house number. */
  readonly detail: string;
  /** Flacons the atelier has of this size. */
  readonly stock: number;
}
