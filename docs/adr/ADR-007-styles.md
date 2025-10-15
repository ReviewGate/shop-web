# ADR-007. Styles: no static inline, no ::ng-deep

- **Status:** accepted
- **Date:** 2025-10-15

## Context

A `::ng-deep` from the product card leaked into the checkout modal — the rule was written to fix
padding in one place, and something shifted in another, two screens away. Style encapsulation exists
for exactly this reason.

In parallel: static `style="..."` attributes in templates ignored the theme and got in the way of
overriding the look through classes.

## Decision

- A static inline style (a `style` attribute holding a constant) is forbidden — the value belongs to
  an SCSS class. A dynamic `[style.x]` binding is fine: that is behaviour, not decoration.
- `::ng-deep` is forbidden in new code. If you need to affect the internals of someone else's
  component, agree with them on its public styling API.

Existing `::ng-deep` occurrences count as technical debt and go away when we touch the file in
question for some other reason.

## Consequences

- A component's styling no longer escapes its boundaries.
- Sometimes you have to go to the component's owner for a CSS variable instead of a quick hack.

**Checked automatically:** the `no-static-inline-style` and `no-ng-deep` rules
in `.reviewgate/config.yml`.
