# SEHR — Maison de Parfum, Cairo

The SEHR store front end as a conventional Angular CLI project with Tailwind CSS: home,
collection, product detail, bag, journal, atelier and care.

Built with **Angular 21.2** (standalone components, the current router, zoneless change
detection, signals) and **Tailwind CSS 4.3**, wired the standard way through
`.postcssrc.json` and `@tailwindcss/postcss`. The design tokens live once in
`src/styles.css` under `@theme` and are used as Tailwind utilities everywhere else.

## Run it

```bash
npm install
npm start
```

Then open <https://sehr-pearl.vercel.app>.

To check the production build:

```bash
npm run build      # writes dist/sehr/browser
npm run serve:dist # serves that build on http://localhost:4300
```

`npm start` uses the Angular dev server. `serve:dist` is a small static server that
falls back to `index.html` so client-side routes survive a reload.

## Routes

| Route | Screen |
| --- | --- |
| `/` | Home |
| `/collection` | Collection, with working filters and sorting |
| `/product/:id` | Product detail, e.g. `/product/oud` |
| `/bag` | Bag and checkout steps |
| `/journal` | Journal index |
| `/journal/:slug` | One journal article |
| `/atelier` | The house: story, perfumer, method, materials, ritual |
| `/care` | Shipping, returns, refills, contact, FAQ, privacy |

The collection also accepts query parameters, so the header and footer links are real
links: `/collection?conc=Extrait%20de%20parfum`, `/collection?family=Woody`,
`/collection?q=rose`. `/care` and `/atelier` take anchors (`/care#refills`,
`/atelier#perfumer`).

## What is where

```
src/
  styles.css                  design tokens (@theme), fonts, base layer, button/eyebrow/link primitives
  app/
    app.ts|html|css           shell: header, router outlet, footer
    app.routes.ts             the eight lazily loaded routes
    app.config.ts             providers
    core/
      data/                   products, site copy, journal articles
      interfaces/             IProduct, IBagLine, IFilterState, IArticle and the small helpers
      services/bag/           BagService: lines, quantities, stock, totals, promo, storage
      whatsapp/               the order message and the wa.me link
    components/
      site-header/ site-footer/ crumbs/ icon/ bottle/ vial/
      product-card/ filter-rail/ size-selector/ quantity-stepper/ order-summary/
      home-page/ collection-page/ product-page/ bag-page/
      journal-page/ journal-article/ atelier-page/ care-page/
```

Every component is one folder with `<name>.ts`, `<name>.html` and `<name>.css` side by
side, and the template and styles are in their own files rather than inline in the
decorator.

The bottles are drawn as SVG by `components/bottle` — three silhouettes by seven glass
colourways — so nothing depends on photography.

## How the shop behaves

- **Bag.** It opens empty and is kept in the browser, so a reload keeps what the
  customer added and nothing else. Remove deletes the line; at a quantity of one the
  minus becomes "Remove from bag" and drops it. Save for later moves a line under the
  bag and Move to bag brings it back. The header badge counts bottles.
- **Stock.** Every size of every composition carries a count in `core/data/products.data.ts`.
  The bag and the product page cannot go past it, the product page says when only a few
  are left, and a sold-out composition cannot be added anywhere. Three of the twelve are
  sold out on purpose.
- **Checkout.** Delivery details are validated, then "Place the order on WhatsApp" writes
  the order out and opens `https://wa.me/201027259714?text=...` in a new tab. Nothing is
  sent from the app; the customer presses send in WhatsApp. The message is built by
  `buildOrderMessage()` in `core/whatsapp/order-message.ts`.
- **Collection.** Family, concentration, size, price range and availability filters with
  live facet counts, removable chips, clear all, five sort orders, load more. Out-of-stock
  cards say "Sold out" and have no quick add.
- **Search.** The header icon opens an overlay over the twelve compositions; it matches
  name, notes, family and concentration, says so when nothing matches, and hands the full
  list to the collection page.
- **Promotion.** `SEHR10` takes 10% off. Delivery is complimentary over EGP 2,000 and
  EGP 60 below it.

## Notes on the design

- The bag badge counts bottles, not lines.
- The collection's filter chips only appear when a filter is applied.
- Journal articles, the atelier page and the care page are written for this build; there
  is no CMS behind them.
- Fonts (Cormorant Garamond, Inter) are self-hosted from `public/fonts`.
