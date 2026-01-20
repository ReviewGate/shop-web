# ADR-008. Routes come from constants only

- **Status:** accepted
- **Date:** 2026-01-20

## Context

Moving `/product/:id` to `/catalog/:id` for the sake of consistent links turned into a hunt through
the code: path strings turned up in 34 places — in templates, in components, in guard redirects. We
missed three, and users with bookmarked links kept getting a 404 for another week.

## Decision

Routing paths are never written as strings in templates or components. The single source is
the constants in `app.routes.ts`.

## Consequences

- Renaming a route is a one-file edit; consumers are updated by the compiler.
- A link in a template got slightly longer to look at; readability did not suffer.

**Checked automatically:** the `routes-from-constants` rule in `.reviewgate/config.yml`.
