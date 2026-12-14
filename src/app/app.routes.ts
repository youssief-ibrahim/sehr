import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/home-page/home-page').then((m) => m.HomePage),
    title: 'SEHR — Maison de Parfum, Cairo',
  },
  {
    path: 'collection',
    loadComponent: () => import('./components/collection-page/collection-page').then((m) => m.CollectionPage),
    title: 'The Collection — SEHR',
  },
  {
    path: 'product/:id',
    loadComponent: () =>
      import('./components/product-page/product-page').then((m) => m.ProductPage),
    title: 'Fragrance — SEHR',
  },
  {
    path: 'bag',
    loadComponent: () => import('./components/bag-page/bag-page').then((m) => m.BagPage),
    title: 'Your bag — SEHR',
  },
  {
    path: 'journal',
    loadComponent: () => import('./components/journal-page/journal-page').then((m) => m.JournalPage),
    title: 'The Journal — SEHR',
  },
  {
    path: 'journal/:slug',
    loadComponent: () =>
      import('./components/journal-article/journal-article').then((m) => m.JournalArticle),
    title: 'Journal — SEHR',
  },
  {
    path: 'atelier',
    loadComponent: () => import('./components/atelier-page/atelier-page').then((m) => m.AtelierPage),
    title: 'The Atelier — SEHR',
  },
  {
    path: 'care',
    loadComponent: () => import('./components/care-page/care-page').then((m) => m.CarePage),
    title: 'Care — SEHR',
  },
  { path: '**', redirectTo: '' },
];
