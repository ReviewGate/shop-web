# ADR-003. Streams: unsubscribing is mandatory, the pipe stays flat

- **Status:** accepted
- **Date:** 2025-04-11

## Context

We found a leak on the product page: switching quickly between cards piled up subscriptions,
and by the hundredth navigation the tab was eating close to 400 MB. The author was sure the stream
was finite — and it was, until a `switchMap` on filter changes was added to it.

The second story from the same sprint was a `pipe` with seven nested callbacks that nobody could
read in review, the author included a week later.

## Decision

- Unsubscribing: prefer the `async` pipe in the template, then `takeUntilDestroyed` with an explicit
  `inject(DestroyRef)`. A manual `subscribe()` with no lifecycle management is forbidden —
  no matter whether the stream looks finite or not.
- An operator callback longer than roughly three lines moves into a private method.
- Side effects go strictly into `tap()`, so that they are visible when reading the chain.

## Consequences

- Leaks of this class stopped reaching production.
- Components grew by a couple of private methods, but the chain now reads top to bottom.

**Checked automatically:** the `no-leaking-subscriptions` and `flat-pipe` rules
in `.reviewgate/config.yml`.
