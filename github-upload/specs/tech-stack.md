# Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Language | TypeScript, strict mode | Clear models and checked props |
| Framework | Expo SDK 58 / React Native from the default template | Android, iOS and web |
| Navigation | Expo Router JavaScript tabs and Stack | Home/Menu/My bookings tabs; details and forms are stack screens |
| State | React context, useState and local BookingService | Session-only state, as requested |
| Data | Four menu items and six tables in TypeScript | No backend in the starter |
| Styling | React Native StyleSheet and system fonts | No extra UI framework |
| Testing | TypeScript compiler and Node built-in test runner | No new testing library |

## UI
Cream #FBF8F3, green #235B4E, dark text #24352F, white cards. Body/buttons at least 18 pt; primary controls at least 56 px tall. Supplementary captions may be 14–16 pt. Support a 390 px phone. Design references are in docs; they are digital drawings, not handwritten photos.

## Models
Customer(name, phone, makeBooking); Table(number, seats, bookings, isFree); Booking(confirmationNumber, customer, table, date, time, guests, status, optional preOrder, confirm, cancel); PreOrder(booking, createdAt, items, total, kitchenStartAt); OrderItem(menuItem, quantity, subtotal); MenuItem(id, name, category, priceUZS, preparationMinutes, description, imageKey). BookingService searches and confirms; Kitchen records local pre-order notifications.

## Booking rules
Asia/Tashkent, UTC+05:00. Open daily 11:00–23:00. A reservation lasts two hours; half-hour starts 11:00–21:00. Groups 1–8. Ignore cancelled bookings when checking conflicts. Select the smallest free table with enough seats. An arrival must be in the future.

Pre-orders need at least 120 minutes' notice. Dishes cook in parallel, so kitchenStartAt = arrival minus the longest preparation time. Create a PreOrder only for one or more items. Quantities are integers 1–20. Booking without a pre-order is allowed. Check name and phone before confirming; accept +998 plus nine local digits, or the nine local digits alone.

## Libraries
Only the installed Expo-template packages: React, React Native, Expo, Expo Router, safe-area-context, screens, StatusBar and their template runtime dependencies. No AsyncStorage, backend SDK, date library, UI kit or extra package. Tests use Node built-ins. Photos and credits are local.

## Run
npm install; npx tsc --noEmit; npm test; npx expo start (Expo Go) or npx expo start --web. Expo Go must support SDK 58. Record web and physical-phone checks separately; never claim a phone test that was not performed.
