import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ARTICLES } from '../../core/data/journal.data';
import { Crumbs, Crumb } from '../crumbs/crumbs';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-journal-page',
  imports: [RouterLink, Crumbs, Icon],
  templateUrl: './journal-page.html',
  styleUrl: './journal-page.css',
})
export class JournalPage {
  protected readonly articles = ARTICLES;
  protected readonly crumbs: readonly Crumb[] = [{ label: 'Home', route: '/' }, { label: 'Journal' }];

  protected date(value: string): string {
    return new Date(value).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
}
