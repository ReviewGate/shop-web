# Changelog

Format — [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versions follow
[semver](https://semver.org/lang/ru/).

Edits to the public `@Input()`/`@Output()` of shared components land here without exception —
they are breaking changes for neighbouring teams (ADR-006).

## [Unreleased]

## [1.4.0] — 2026-06-18

### Changed

- `shop-cart-badge`: the `compact: boolean` input is replaced by `size: 'compact' | 'regular'`
  (`regular` by default). Consumers updated: the application header. Reason — we needed a third
  badge size for the mobile menu, and a boolean flag cannot express that.
- The catalogue remembers the last search query and restores it when you come back
  to the storefront.

### Fixed

- The old price is no longer shown when the backend sends it equal to the current one: the value
  is dropped while parsing the catalogue response.

## [1.3.0] — 2026-05-14

### Added

- Cart screen: changing quantity, removing a line, order total.
- `shop-cart-badge` — the badge with the item count in the header.

### Changed

- Retrying after a catalogue error goes to the server immediately, skipping the input pause.

## [1.2.0] — 2026-04-02

### Added

- The i18n dictionary and `TranslatePipe`: storefront text no longer lives as strings in templates.

### Changed

- `shop-product-price`: the `price: number` input (dollars) is replaced by `priceMinor: number`
  (cents). The component was removed in 1.3.0, price markup moved into the catalogue card.
  Consumers at the time of the edit: catalogue, cart.

## [1.1.0] — 2026-02-26

### Added

- Catalogue search with a 300 ms input pause.
- Skeleton and error screen for the catalogue.

## [1.0.0] — 2026-01-29

### Added

- The first version of the storefront: product catalogue, a card with a price and an "Add to cart" button.
