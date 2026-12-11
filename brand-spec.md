# Zaanyan Travels — brand specification

## Contact-page extension

Mode: Extension. Preserve the existing travel-journal aesthetic, shared navigation/footer, file-based TanStack routes, and the existing frontend-only enquiry conventions. Contact route: `/contact`.

## Official identity asset

- Zaanyan Travels logo: `/public/images/zaanyan-logo.png` (official site asset sourced from `https://zaanyantravels.com/wp-content/uploads/2026/01/cropped-cropped-Copy-of-services-LLP-2-2.png`).
- Use the logo as an image; do not recreate it with text or CSS.

## Visual tokens already present in `styles.css`

- Primary: evergreen `--pine` `#173d34`.
- Secondary: `--pine2` `#245247`; deeper accent: `--pine3` `#316c5b`.
- Canvas: ivory `--ivory` `#f8f6ef`; paper `--paper` `#fffefa`; soft neutral `--sand` `#ebe7dc`.
- Accent: saffron `--saffron` `#d7a94b`.
- Text: `--ink` `#202923`; line: `--line` `#e3e0d7`.
- Headings: Playfair Display (`--serif`); body: DM Sans (`--sans`).
- Spacing: 8px rhythm with fluid page gutter `--gutter`; radius mostly 3–7px; light, restrained shadows (`--shadow-sm`, `--shadow`).

## Contact-page guardrails

- Keep page content concise and scannable; preserve keyboard focus visibility and responsive layout.
- Show the exact email link `mailto:info@zaanyantravels.com`.
- Do not claim response-time or business-hour guarantees without owner verification.
- Keep enquiry/booking submission frontend-only unless a verified backend integration is added; communicate the user's next step accurately.


## Partner Access extension (v0)

- Mode: Extension. One shared `Partner access` shadcn/Base UI dropdown routes to `/login` and `/b2b-partner`.
- The new login page is a nonfunctional UI draft. The project has no authentication service configured; do not collect, transmit or store credentials until an auth provider and backend are deliberately added.
- The partner page may state ₹5,000/year and a 13-month offer, confirmed by the project owner on 2026-12-11. No bank/UPI details, payment flow, activation SLA, or legal/contract promises are included without independently verified instructions.
- Keep the existing pine/ivory/saffron, Playfair Display + DM Sans, 8px rhythm, compact 3–7px corners and restrained shadow language. Display real logo asset via `/images/zaanyan-logo.png`.
- v0 exposes layout assumptions and form placeholders for user review before fully polishing the new routes.
