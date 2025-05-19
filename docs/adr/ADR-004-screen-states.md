# ADR-004. A data screen: three states and held-back input

- **Status:** accepted
- **Date:** 2025-05-19

## Context

Two support complaints in a single month.

The first: on a 500 from the api the catalogue screen stayed in its skeleton forever. The user
had no idea what had happened and reloaded the page over and over. There simply was no error branch
in the code — it had been filed under "we will finish it later".

The second: catalogue search fired a request on every keystroke. A twelve-letter word meant
twelve requests, and the backend was seeing bursts from a single user.

## Decision

- Every data load handles **three** states: loading, error, empty result.
  A missing error branch is a defect, not unfinished work.
- Input fields that drive a request to the api get a `debounceTime` of at least 300 ms
  and `distinctUntilChanged`.

## Consequences

- Every screen became slightly more verbose; in exchange the "it hangs and says nothing" class of
  support tickets disappeared. 300 ms came from live measurements: 200 ms still let extra requests
  through, while 500 ms already felt like lag.

**Checked automatically:** the `three-states-on-load` and `debounce-user-input` rules
in `.reviewgate/config.yml`.
