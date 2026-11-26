# Project memory

## Product intent & audience

- Catalog and quote-request site for automatic transmission parts
- End customers browse/search parts and submit quote requests; admins manage catalog and inquiries
- Multilingual audience: Arabic, English, French

## Brand personality & voice

- Automotive parts B2B/B2C catalog — utilitarian, parts-focused, search-driven
- Multilingual; Arabic likely implies RTL support needed

## Visual design & UX direction

- React stack: Vite, TypeScript, Tailwind CSS, Lucide icons, React Router
- Pages inferred: home, catalog, transmission search, library, quote requests, contact, admin dashboard
- PHP legacy version: MySQL-backed, admin panel, multilingual support
- Anticipate RTL layout handling for Arabic

## Decisions, constraints & rationale

- Project cloned from GitHub: `businessmohamed60-netizen/Transtorck`
- Two codebases coexist: modern React app in `src/` (primary) and legacy PHP app in `transtork/` (original being migrated)
- React version uses Supabase as backend/data layer
- No explicit user decisions yet on which version to continue; awaiting direction

## Open questions & assumptions

- Assumption: React + Supabase version is the intended forward path; PHP version is legacy reference
- Unclear: Is Supabase project configured/connected, or does it need setup?
- Unclear: Should the PHP version be removed, kept as reference, or maintained in parallel?
- Unclear: Full scope of admin dashboard features and catalog data model
- Unclear: Design system or branding assets beyond defaults