# ADR-006. The public inputs and outputs of a shared component are a contract

- **Status:** accepted
- **Date:** 2025-09-02

## Context

We renamed `@Input() disabled` to `isDisabled` on the button from `shared`, bringing it in line with
our naming convention. The build passed: consumer templates were not checked strictly, and an unknown
input was simply ignored. In production the checkout button became permanently enabled, including on
an empty cart. We noticed a day later, from support tickets.

The lesson: for a shared component the inputs and outputs are just as public an interface as a
service's. The only difference is that the compiler says nothing about them.

## Decision

Renaming, removing or retyping a public `@Input()`/`@Output()` of a shared component counts as a
**breaking change**. The same pull request must carry:

- an entry in `CHANGELOG.md`;
- an update of every consumer.

Components that live inside a single feature and are not exported outside it are out of scope.

## Consequences

- Such edits became noticeably more expensive — deliberately: the cost of a mistake beats the cost of an update.
- `CHANGELOG.md` stopped being a formality; the history of the contract is visible in it.

**Checked automatically:** the `public-io-is-a-contract` rule in `.reviewgate/config.yml`.
