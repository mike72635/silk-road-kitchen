# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."

## Run

Use Node.js 24 LTS and npm. The project uses Expo SDK 58.

```sh
npm ci
npm run typecheck
npm test
npm run web
```

For a phone, run `npm start` and scan the QR code with an Expo Go version that supports SDK 58. The computer and phone should be on the same Wi-Fi. Physical-phone testing has not been performed.

## Try the booking flow

1. Home → Book a table. The default is the next Friday at 19:00, for 4 guests.
2. Enter a name and an Uzbek phone number. Use Check availability, then Continue to pre-order.
3. Add Tashkent plov once and Achichuk salad twice. The total is **91,000 UZS**. Kitchen start is **18:00**; the pre-order deadline is **17:00**.
4. Confirm. The app displays the date, table and a reference number.
5. Open My bookings. Use View details, or Cancel booking → Yes, cancel booking. Keep booking leaves it active.

The Saturday date named in the form is deliberately full at 19:00. Select it and check availability to try the alternative-time branch. A reservation lasts two hours; tables seat 2, 2, 4, 4, 6 and 8 people. Starts are every half-hour from 11:00 to 21:00, in Tashkent time.

## Data and code

This is a local practice app. It does not reserve real restaurant tables. Drafts and bookings live in React context and BookingService memory, and disappear on refresh or app close. There is no backend, account, payment or AsyncStorage. Kitchen notices are simulated; cancellations mark their notice cancelled. Pre-orders close two hours before arrival, while a future table-only booking is still allowed.

`src/models/` contains the six UML classes. `src/services/` checks availability and confirms/cancels bookings. `src/state/` shares the session state. `src/app/` contains the three tab screens and the booking stack screens. Menu photos and their licenses are listed in [image credits](docs/image-credits.md).

## Design and validation

[Design files](docs/README.md) include seven wireframes, a user flow, a class diagram and a sequence diagram. These are **digital references**, not photos of handwriting. The constitution is in `specs/`; each of the five feature folders has a plan, requirements and validation evidence. The git history keeps a separate branch merge for every phase.

The Node tests cover table capacity/overlap, cancellation, contact validation, pre-order totals, the exact two-hour cutoff, draft snapshots and a final availability recheck. Run `npm run typecheck` and `npm test`; `npx expo export --platform web` checks the web build. Browser checks include the full booking flow, unavailable-time alternatives, cancellation and a 390 px phone viewport. See [validation](specs/2026-12-12-my-bookings/validation.md).

## Before submitting

- Copy the wireframes, flow and UML diagrams by hand, photograph them, and add the actual photos under `docs/wireframes/` and `docs/uml/`.
- Run the app on your phone with Expo Go and check the buttons, text and scrolling.
- Push this git repository to GitHub and make sure the teacher has access.
- Submit the **GitHub repository URL and a running-app screenshot** on eClass. The screenshots are in `docs/screenshots/`. A ZIP alone is not the requested submission.

## Repository and history

Repository: https://github.com/mike72635/silk-road-kitchen (private; give the teacher access before submitting).

The files were uploaded through the GitHub website because this environment blocked the CLI authentication request. The website upload is a snapshot. The original git history, including all five feature merges, is preserved in `silk-road-kitchen-history.bundle`. To restore it, download that bundle and run:

```sh
git clone silk-road-kitchen-history.bundle restored-silk-road-kitchen
```
