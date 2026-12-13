# Table booking validation

- [x] TypeScript passes.
- [x] Domain checks pass for capacity, overlap, adjacency, cancellation and alternatives.
- [x] The form shows date/time, guest count, name and phone.
- [x] A valid Friday 19:00/four-person selection finds a table.
- [x] The busy Saturday slot reports no table and usable alternatives.
- [x] Invalid contact data is reported; Continue keeps a valid draft for Pre-order.

Evidence: TypeScript and five domain tests passed. Web checks found Table 3 for Friday/19:00/four guests, reported missing name, showed the full Saturday with 17:00/21:00/16:30 alternatives, and retained a valid test draft on Pre-order.
