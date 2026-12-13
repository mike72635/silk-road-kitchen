# Pre-order requirements

Follow the user flow and UML. A Booking owns zero or one PreOrder; a PreOrder owns at least one OrderItem. Each OrderItem refers to one MenuItem. Store confirmed quantities separately from the editable draft. Quantities are integer 1–20; zero removes an item. Total is the sum of unit price times quantity.

One plov plus two Achichuk salads must cost 91,000 UZS. At 19:00 arrival the kitchen starts at 18:00 (longest preparation is 60 minutes). The separate order cutoff is 17:00. Pre-orders with less than two hours' notice are rejected without creating a booking. A future table booking with no pre-order is still allowed.

Validate contact/slot/items and recheck table availability before changing any records. Assign a unique session reference, confirm the booking, associate it with its customer/table and notify the local Kitchen. Do not claim a real restaurant was notified. Prevent repeated confirmation taps. Preserve a failed draft. A missing confirmation after app restart must show a useful session-expired screen. Review is delegated by the user; no new dependency is needed.
