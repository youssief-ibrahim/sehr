import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTS } from '../../core/data/products.data';
import { PRESS, RITUAL } from '../../core/data/site.data';
import { Crumbs, Crumb } from '../crumbs/crumbs';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-atelier-page',
  imports: [RouterLink, Crumbs, Icon],
  templateUrl: './atelier-page.html',
  styleUrl: './atelier-page.css',
})
export class AtelierPage {
  protected readonly crumbs: readonly Crumb[] = [{ label: 'Home', route: '/' }, { label: 'Atelier' }];
  protected readonly ritual = RITUAL;
  protected readonly press = PRESS;

  protected readonly facts = [
    { value: `${PRODUCTS.length}`, label: 'Compositions' },
    { value: '6', label: 'Months rest' },
    { value: '22%', label: 'Concentration' },
  ];
}
