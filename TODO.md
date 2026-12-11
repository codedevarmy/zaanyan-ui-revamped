# TODO

- [x] Build the Zaanyan homepage with responsive navigation, real logo and existing travel imagery, destination discovery, service highlights, signature experiences, reasons to travel with Zaanyan, partner programme and trip inquiry calls to action.
- [x] Build destination landing and destination detail routes with clear navigation and package discovery.
- [x] Build the sample Uzbekistan tour detail page with the 4 Nights / 5 Days summary, Hotel/Meals/Transfers/Sightseeing/Tour Guide services, booking date and traveller inputs, price placeholder, inquiry submission, inclusions, exclusions and special notes.
- [x] Implement an expandable day-by-day itinerary for all five days, including Amirsoy, Chimgan, Charvak and airport transfer details from the supplied example.
- [x] Keep all inquiry and booking interactions frontend-only; do not imply payment processing or confirmed reservation.
- [x] Deliver a polished responsive experience in the approved evergreen, ivory and saffron editorial travel-journal style, using TanStack Start and file-based routes.
- [x] Add a Tours catalogue with more package ideas across multiple destinations, showing trip title, destination, travel style, suggested duration and destination-relevant imagery; keep unpublished rates and availability out of the catalogue.
- [x] Add live catalogue filters for destination, travel style and duration, plus a result count and a reset option; update visible packages when a filter changes.
- [x] Add 2-, 3-, 4- and 5-day illustrative itinerary plans to every tour package using seeded Faker.js timing and pacing data generated at build time; show duration controls and day-by-day plans on each tour detail page.
- [x] Use TanStack Router file-based routing, Tailwind CSS v4 and shadcn/ui components; keep Uzbekistan out of the shared navbar and accessible through destination/package routes.
- [ ] Add a booking-request checkout route from every tour detail page with a native date picker, adult and child selectors, name/email inputs, request review step, and explicit messaging that no payment is taken and no reservation is confirmed until Zaanyan responds.
- [ ] Add a filterable traveller reviews and ratings section to tour detail pages with destination, experience-category and minimum-rating filters; show only genuine, authorized customer reviews and never fabricate testimonials or scores.

- [x] Add New Zealand and Europe destinations and illustrative packages to the shared catalog; derive destination and tour filters, dynamic itinerary plans, and any published starting prices from that catalog without inventing unlisted rates.
- [x] Add Asia and North America sample packages to the shared catalog; expose their destination filters and 2–5-day itinerary plans without publishing invented prices.
- [x] Add a responsive destination-package detail photo gallery and preserve the verified-only customer-review section.
- [x] Add destination-page filters for trip duration, published-price bands, quote-only packages, activity type, nights and city.
- [x] Style the tour-detail ‘Browse more tour ideas’ navigation as a prominent, keyboard-focusable secondary CTA with visible hover and focus states.
- [x] Finish the responsive Contact Us page route inspired by the supplied Zaanyan reference, with direct `mailto:info@zaanyantravels.com`, phone and WhatsApp contact options, accessible name/email/phone/destination/message fields, and frontend-only `mailto:` submission. Avoid unverified response-time or business-hour promises.
- [x] Add one responsive, keyboard-operable shadcn/Base UI “Partner access” navbar dropdown linking “Agent Login” to `/login` and “Become a Partner” to `/b2b-partner`.
- [ ] Finalize the `/login` page with the referenced partner welcome, benefits, email/username and password layout, account-recovery and signup paths; keep authentication unavailable and never transmit or store credentials unless a verified auth backend is configured.
- [ ] Finalize the `/b2b-partner` page with partner benefits, eligibility, an enquiry form and the owner-confirmed ₹5,000/year membership and 13-month offer. Keep application handling frontend-only until a backend is configured; omit bank/UPI instructions, legal terms, activation/response promises and other unverified commercial claims.
