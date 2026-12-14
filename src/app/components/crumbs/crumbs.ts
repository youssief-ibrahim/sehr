import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Crumb {
  readonly label: string;
  readonly route?: string;
}

/** Home / Collection / Oud Cendré */
@Component({
  selector: 'app-crumbs',
  imports: [RouterLink],
  templateUrl: './crumbs.html',
  styleUrl: './crumbs.css',
})
export class Crumbs {
  readonly items = input.required<readonly Crumb[]>();
}
