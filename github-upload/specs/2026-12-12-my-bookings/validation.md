# My bookings validation

- [x] TypeScript, domain tests and static web export pass.
- [x] A new session shows an empty state and Book a table action.
- [x] The full Friday scenario creates a booking with 91,000 UZS and 18:00 kitchen start.
- [x] My bookings shows the reference, table, status, quantities and total; details open correctly.
- [x] Keep booking leaves the reservation active. Confirm cancellation marks it cancelled.
- [x] Cancellation releases the table and cancels the mock kitchen notice, including repeated calls.
- [x] Unknown references are rejected without altering other records.
- [x] Phone-width screens remain usable and a running-app screenshot is saved.
- [x] README documents setup, session-only state, demo flow and missing submission evidence.

Physical Expo Go testing, real handwriting photos and GitHub publication are separate submission checks; do not infer them from a successful web test.

Evidence: 12 Node domain tests and `npx tsc --noEmit` passed. Static web export passed. At a 390 × 844 browser viewport: a new session had an empty list; Friday 18 Dec at 19:00 / 4 guests / one plov and two salads produced 91,000 UZS and 18:00 kitchen start. References SRK-20261218-001 and -002 were created. Keep booking kept -001 confirmed; confirming cancellation showed CANCELLED, View details showed Booking cancelled, and checking the same slot offered Table 3 again. The busy Saturday branch suggested 17:00, 21:00 and 16:30. Screenshots are in docs/screenshots/. These are browser checks, not a physical-phone test.

Build evidence: `npx expo export --platform ios --platform android` succeeded for both native bundles. This checks bundling, not installation or behaviour on a physical phone.
