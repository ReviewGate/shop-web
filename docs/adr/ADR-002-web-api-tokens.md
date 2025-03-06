# ADR-002. Browser APIs are reached through DI tokens

- **Status:** accepted
- **Date:** 2025-03-06

## Context

We turned on server-side rendering of the catalogue for the sake of search results. Half the screens
went down at once with `window is not defined`. The cause was direct calls to `window`, `document`
and `localStorage` scattered across components and services: they worked on the client, but on the server those objects do not exist.

## Decision

Browser APIs are available only through the DI tokens in `core/tokens`: `WINDOW`, `DOCUMENT`,
`LOCAL_STORAGE`, `NAVIGATOR`, `LOCATION`. Reaching for a global object directly is forbidden.

## Consequences

- Server-side rendering no longer breaks: on the server the tokens return safe stubs.
- In tests the behaviour is swapped through a provider, with no global mocks.
- You have to remember the token where you used to write `window` without thinking. This is the case
  where the inconvenience is caught in review more cheaply than a rendering failure in production.

**Checked automatically:** the `web-api-di-tokens` rule in `.reviewgate/config.yml`.
