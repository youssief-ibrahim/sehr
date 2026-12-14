import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FOOTER_COLUMNS } from '../../core/data/site.data';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
})
export class SiteFooter {
  protected readonly columns = FOOTER_COLUMNS;
  protected readonly copyright = '© 2026 Sehr Parfums';
  protected readonly meta = ['EGP · English'];
}
