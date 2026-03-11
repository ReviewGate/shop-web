# shop-web

The Shelf online store front end: product catalogue and cart. This is the public part of the site —
shoppers and search crawlers see it.

## Stack

- Angular 21, standalone components, signals, the new control flow (`@if` / `@for` / `@switch`).
- RxJS for data streams, `HttpClient` for the network.
- SCSS with no preprocessor frameworks; the look comes from tokens in `src/styles.scss`.

## Running it

```bash
npm install
npm start          # dev server at http://localhost:4200
npm run build      # production build into dist/shop-web
npm run lint
```

The front end calls the API over relative paths (`/api/catalog`, `/api/cart`) — in dev they are
proxied to the staging environment, in production they are served from the same domain.

## Layout

```
src/app/
├── core/
│   ├── api/          # the only place with HttpClient: catalog.api.ts, cart.api.ts
│   ├── models/       # domain models; money is integer cents
│   └── tokens/       # DI tokens for browser APIs: WINDOW, DOCUMENT, LOCAL_STORAGE
├── features/
│   ├── catalog/      # catalogue screen: facade + component
│   └── cart/         # cart screen, cart badge in the header
├── shared/           # reusable pieces: MoneyPipe, TranslatePipe, the i18n dictionary
├── app.routes.ts     # routes and path constants
└── app.config.ts     # application providers
```

The data flow on a screen is always the same:

```
component → feature facade → *.api.ts → network
```

## Conventions

Architecture decisions and the reasons behind them live in [`docs/adr`](docs/adr).
In short — the things people ask about most often:

- Screen state comes only from the feature facade, the network lives only in `*.api.ts` (ADR-001).
- `window`, `document`, `localStorage` go through the DI tokens in `core/tokens`, otherwise
  server-side rendering breaks (ADR-002).
- Subscriptions use the `async` pipe or `takeUntilDestroyed` (ADR-003).
- Loading data handles three states: loading, error, empty (ADR-004).
- Money is an integer number of cents, display goes through `MoneyPipe` (ADR-005).
- Public `@Input()`/`@Output()` are a contract: an edit ships together with an entry in
  [`CHANGELOG.md`](CHANGELOG.md) and updated consumers (ADR-006).
- Routing paths come from the `app.routes.ts` constants (ADR-008), text from the i18n dictionary (ADR-009).

## Tests

We do not treat unit tests as mandatory: we cover calculations and facades with them, where a mistake
is expensive (`MoneyPipe`, cart totals). Screens are checked by hand against the release checklist.
