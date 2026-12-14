import { Component, input, model } from '@angular/core';
import { ISizeOption, formatEgp } from '../../core/interfaces/iproduct';

/** 30 / 50 / 100 ml, each with its own price. */
@Component({
  selector: 'app-size-selector',
  templateUrl: './size-selector.html',
  styleUrl: './size-selector.css',
})
export class SizeSelector {
  readonly sizes = input.required<readonly ISizeOption[]>();
  readonly value = model.required<number>();

  protected price(value: number): string {
    return formatEgp(value);
  }
}
