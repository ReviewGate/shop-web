# ADR-005. Money is an integer number of cents

- **Status:** accepted
- **Date:** 2025-06-24

## Context

A 33% discount on a $199.90 item produced `133.93300000000002` in the cart and `133.93` on the
receipt. A one-cent gap across several thousand orders cost us two days of reconciliation with
accounting. The cause was the usual one: money lived in a `number` as dollars and cents, and
floating-point arithmetic did its thing.

## Decision

- Money is stored and passed as an **integer number of cents** at every level: api, model, store, form.
- Formatting for display goes through `MoneyPipe` only.
- `parseFloat`, `toFixed` and any floating-point arithmetic over dollar amounts are forbidden.

## Consequences

- Sums, discounts and taxes are computed exactly.
- When integrating with an external api that returns fractional dollars, the conversion happens once
  in `*.api.ts` — past that point only cents travel through the code.
- Reading `19990` instead of `199.90` while debugging feels odd for the first week.

**Checked automatically:** the `money-in-minor-units` rule in `.reviewgate/config.yml`.
