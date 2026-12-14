import { Component, input } from '@angular/core';

export type IconName =
  | 'search'
  | 'user'
  | 'bag'
  | 'arrow'
  | 'check'
  | 'tick'
  | 'truck'
  | 'return'
  | 'leaf'
  | 'star'
  | 'star-o'
  | 'plus'
  | 'minus'
  | 'chev'
  | 'close'
  | 'menu';

/** The hairline icon set used across the store. */
@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
  styleUrl: './icon.css',
})
export class Icon {
  readonly name = input.required<IconName>();
}
