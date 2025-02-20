# ADR-001. The screen talks to a facade, the network lives in the api layer

- **Status:** accepted
- **Date:** 2025-02-20

## Context

The first three catalogue screens called `HttpClient` straight from the components. When we added
a product-list cache, seven components had to change — we missed two, and in production the price
on a card disagreed with the price in the list. A separate pain: component tests had to spin up
`HttpTestingController` even where the network had nothing to do with the case.

## Decision

- A feature component receives state **only** from its own feature facade (`*.facade.ts`).
- The facade is the single place that knows where the data comes from: store, cache or api.
- Network calls live **only** in `*.api.ts`. Neither a facade, nor a domain service, nor a resolver
  injects `HttpClient` directly.

This rule is about feature components. A facade reaching into the api layer is its job, not a breach.

## Consequences

- Changing the data source (added a cache, moved to another endpoint) is a one-file edit.
- A component is tested by substituting the facade, with no network stubs.
- A simple screen gains one more file. We consider that an acceptable price:
  a "simple screen" stays simple for about six months on average.

**Checked automatically:** the `state-through-facade` and `http-only-in-api-layer` rules
in `.reviewgate/config.yml`.
