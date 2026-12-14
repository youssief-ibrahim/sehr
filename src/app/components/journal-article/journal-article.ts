import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { findArticle, recentArticles } from '../../core/data/journal.data';
import { Crumbs, Crumb } from '../crumbs/crumbs';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-journal-article',
  imports: [RouterLink, Crumbs, Icon],
  templateUrl: './journal-article.html',
  styleUrl: './journal-article.css',
})
export class JournalArticle {
  /** Route parameter, bound by withComponentInputBinding. */
  readonly slug = input.required<string>();

  private readonly documentTitle = inject(Title);

  protected readonly article = computed(() => findArticle(this.slug()));
  protected readonly more = computed(() => recentArticles(this.slug()));

  protected readonly crumbs = computed<readonly Crumb[]>(() => [
    { label: 'Home', route: '/' },
    { label: 'Journal', route: '/journal' },
    { label: this.article()?.title ?? 'Piece' },
  ]);

  constructor() {
    effect(() => {
      const article = this.article();
      this.documentTitle.setTitle(article ? `${article.title} — SEHR` : 'Journal — SEHR');
    });
  }

  protected date(value: string): string {
    return new Date(value).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
}
