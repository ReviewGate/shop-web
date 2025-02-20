# Architecture decisions of shop-web

Each document describes one decision: why we took it, what exactly we decided, and what we pay for it.
Decisions are never rewritten after the fact — if we change our minds, we file a new ADR with the
status "supersedes ADR-XXX".

Some of these decisions are checked automatically during review: rules with the same numbers live
in [`.reviewgate/config.yml`](../../.reviewgate/config.yml), and a finding on a pull request shows
the rule identifier.

| ADR | About | Rules |
|-----|-------|---------|
| [001](ADR-001-layers.md) | The screen talks to a facade, the network is in the api layer | `state-through-facade`, `http-only-in-api-layer` |
| [002](ADR-002-web-api-tokens.md) | Browser APIs through DI tokens | `web-api-di-tokens` |
| [003](ADR-003-streams.md) | Unsubscribing and a flat pipe | `no-leaking-subscriptions`, `flat-pipe` |
| [004](ADR-004-screen-states.md) | Three screen states, held-back input | `three-states-on-load`, `debounce-user-input` |
| [005](ADR-005-money.md) | Money is integer cents | `money-in-minor-units` |
| [006](ADR-006-component-contract.md) | Public `@Input`/`@Output` is a contract | `public-io-is-a-contract` |
| [007](ADR-007-styles.md) | No inline styles, no `::ng-deep` | `no-static-inline-style`, `no-ng-deep` |
| [008](ADR-008-routes.md) | Routes from constants | `routes-from-constants` |
| [009](ADR-009-i18n.md) | Text through i18n | `user-facing-text-via-i18n` |
