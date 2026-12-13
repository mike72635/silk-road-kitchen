# My bookings requirements

Follow mission.md, tech-stack.md and the My bookings reference. User review and routine decisions are delegated. No dependencies or storage changes.

Show only bookings created in the current session, newest first, including cancelled bookings. Show the reference, status, date, Tashkent time, guests, table, dish quantities and total. Open full details using the existing confirmation route. Show a Book a table action when empty.

Cancel needs a second inline confirmation with a Keep booking action, usable on both web and native. Mark the booking cancelled, release its table and mark its mock kitchen notice cancelled. Repeated cancellation is harmless; unknown references give a readable error. Preserve cancellation history and do not send a real kitchen message. Refresh still clears all session data.

Controls remain at least 56 px with 18 pt text. Validate the Friday 19:00 / 4 guests / one plov / two salads story and cancellation at 390 px. Save an actual running-app screenshot. Digital references remain labelled as such; photographs, physical-device checks and GitHub publication require actual evidence before being marked complete.
