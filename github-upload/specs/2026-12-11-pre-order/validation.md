# Pre-order validation

- [x] TypeScript and domain tests pass.
- [x] One plov/two salads show 91,000 UZS and 18:00 preparation for 19:00 arrival.
- [x] A pre-order inside the two-hour deadline is rejected; an empty order can still book.
- [x] A stale availability result cannot double-book a table.
- [x] Confirmed item quantities do not change when the draft changes.
- [x] The mock kitchen receives names, quantities and start time.
- [x] The browser flow reaches confirmation with a reference and correct details.
- [x] A direct confirmation URL after a reset explains that session data is gone.

Evidence: `npm test` passed 10 domain tests and `npx tsc --noEmit` passed. Browser: Friday 18 Dec 2026, 19:00, 4 guests, Test Guest, one plov/two salads; total 91,000 UZS, kitchen 18:00, reference SRK-20261218-001. Reload showed Booking not found with the session-only explanation.
