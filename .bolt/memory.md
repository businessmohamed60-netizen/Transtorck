# Project memory

## Product intent & audience

- **Transtorck**: French auto-parts catalog site with a quote/devis feature.
- Public pages: Home, Catalogue, RechercheBoite (box/vehicle search), Bibliothèque, À Propos, Contact, Devis, Produit.
- Includes an admin login + dashboard for content management.
- Audience: French-speaking automotive repair shops, parts resellers, and vehicle owners searching for compatible parts.

## Brand personality & voice

- French-language UI throughout.
- Functional, catalog-oriented tone; part discovery and quotation are the core flows.

## Visual design & UX direction

- Stack: React + Vite + TypeScript, Tailwind CSS, react-router-dom, lucide-react icons, Supabase backend.
- Search-driven UX (RechercheBoite page) and catalog browsing are primary entry points.
- Quote request flow (Devis) is a key conversion path.

## Decisions, constraints & rationale

- Repo cloned from `https://github.com/businessmohamed60-netizen/Transtorck.git` into the workspace.
- Git commands are blocked in this environment; repo was downloaded as a zip archive and copied into the project directory.

## Open questions & assumptions

- Supabase project URL and anon key configuration not yet verified — `.env` may need setup.
- Admin authentication mechanism (Supabase auth vs custom) unconfirmed.
- Catalog data source (Supabase tables vs static/local data) not yet inspected.
- Brand color palette, typography, and detailed component patterns not yet reviewed from the codebase.
- Next intended action (build, typecheck, or feature changes) pending user input.