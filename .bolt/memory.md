# Project memory

## Product intent & audience

- TRANSTORK website — a parts/transmission product catalog and quote-request web app.
- Target audience: French-speaking B2B customers (mechanics, procurement) seeking transmission parts.
- Primary language: French; supports English and Arabic with a language switcher (RTL layout for Arabic).

## Brand personality & voice

- Industrial / technical B2B tone; professional, reliable, catalog-oriented.
- Multilingual (FR default, EN, AR) with RTL awareness.

## Visual design & UX direction

- Multi-page app using React Router (the one non-template dependency).
- Pages: Home, Product catalog (search + filters), Transmission lookup, Technical library, About, Contact, Quote request flow, Admin sign-in + dashboard.
- Quote list persists locally (localStorage) across visits.
- Lucide React icons used throughout; Tailwind CSS for styling.
- RTL layout must flip cleanly when Arabic is selected.
- Homepage hero is a two-photo image carousel/slider:
  - Auto-rotation every 6 seconds.
  - Manual navigation: prev/next buttons + clickable position indicators.
  - Responsive across mobile and desktop.
  - CTA buttons (catalog access + transmission search) overlaid on all slides.
- About page hero image updated to a "Global R&D and Manufacturing" visual.
- About page now includes a "Test Laboratory" section with a dedicated photo, presenting performance testing, durability testing, and quality control.

## Decisions, constraints & rationale

- Cloned from GitHub repo `businessmohamed60-netizen/Transtorck`; only the modern React app was brought in, the legacy PHP version was excluded.
- Static catalog data and local quote storage chosen to keep app self-contained (no backend required).
- No database yet — products, quote requests, and admin dashboard are in-memory/localStorage; user has been offered backend wiring as a follow-up.
- Uses `@/` path alias (`src/`) per global instructions; no deep relative imports.
- Hero evolved from single static image to a two-photo carousel per user request; auto-play + manual controls added for a more production-worthy, interactive homepage.
- About page corrected: company R&D is in the UK and manufacturing is in China (not Germany). Old Germany-related visual removed to avoid contradiction. Content now clearly presents: design, R&D, engineering, quality, and international production.
- Test Laboratory section added to About page per user request with a new photo covering performance, durability, and quality-control testing.
- Multilingual system harmonized across the entire site: navigation, Home, Catalog, Products, Quote, Contact, Library, and Admin pages are all wired to FR/EN/AR translation keys. Hardcoded French UI strings in main pages removed/replaced.

## Open questions & assumptions

- Whether to wire products, quotes, and admin into a real database (user hasn't confirmed yet).
- Admin auth mechanism is currently client-side/local; not production-secure — needs real auth if used.
- Arabic translations and RTL completeness have been improved site-wide but should still be verified end-to-end by a native speaker.
- Product catalog data accuracy/currency assumed as-is from the repo.
- Carousel currently has exactly two slides; extensibility to more slides not yet requested.
- Auto-play interval (6s) is hardcoded; user hasn't indicated a preference for adjustable timing.
- Test Laboratory section content added with FR/EN/AR translations; terminology accuracy for technical testing terms in AR not yet verified.