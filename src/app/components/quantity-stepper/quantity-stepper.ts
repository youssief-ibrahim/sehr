import { Component, computed, input, model } from '@angular/core';
import { Icon } from '../icon/icon';

/**
 * The − 1 + control used on the product page and on every bag line.
 *
 * On a bag line `removeAtMin` is on: the minus stays live at the lowest
 * quantity and drops the line, so a line never gets stuck at one.
 */
@Component({
  selector: 'app-quantity-stepper',
  imports: [Icon],
  templateUrl: './quantity-stepper.html',
  styleUrl: './quantity-stepper.css',
})
export class QuantityStepper {
  readonly value = model(1);
  readonly min = input(1);
  readonly max = input(99);
  readonly small = input(false);
  /** Decrementing below the minimum removes the line instead of stopping. */
  readonly removeAtMin = input(false);
  readonly disabled = input(false);

  protected readonly atMax = computed(() => this.value() >= this.max());

  protected step(delta: number): void {
    if (this.disabled()) {
      return;
    }
    const next = this.value() + delta;
    if (next < this.min()) {
      if (this.removeAtMin() && this.value() <= this.min()) {
        this.value.set(this.min() - 1);
      }
      return;
    }
    if (next > this.max()) {
      return;
    }
    this.value.set(next);
  }
}
