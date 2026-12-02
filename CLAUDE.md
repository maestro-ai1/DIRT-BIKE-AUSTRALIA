# Electric Dirt Bike Australia — project instructions

React/Next.js App Router ecommerce site factory for Electric Dirt Bike Australia, Vercel-ready with real API routes.

## Non-negotiable: Golden Keyword Rule (read before ANY SEO work; never report "done" without the report)
- One keyword = one URL across pages, products, posts and tags. Never repeat.
- Every page and post: 1 primary + 5 secondary + 5 FAQ keywords, all from the Semrush AU bank. Primary and secondaries are T (transactional) or C (commercial), KD 28 or below, highest volume first. T and C always take priority.
- Products (owner rule 2026-12-02): the primary keyword matters most. Primary + 1 or 2 Semrush secondaries is good; not every product can have keywords. T/C first; if none exists, use a truthful focus keyword (model name: navigational, informational or volume-only) rather than leaving the product empty. Name phrases are tags only.
- Volume floor: 50 for pages and posts; 10 for products. A T/C keyword with a Semrush row but volume under the floor is a Tier B exception, allowed on products only when no unused Tier A keyword fits.
- Intent, volume and KD come ONLY from Semrush rows. Product-name templates ("X for sale") are not mapping. No Semrush row = request list, never shown as mapped.
- Before saying anything is done or pushing: run `node scripts/audit/keyword-map-report.cjs --gate`, show the owner `docs/keyword-mapping-report.html`, fix every flagged row. A hook (`scripts/audit/push-guard.cjs`) blocks `git push` and deploys on any NEW keyword failure vs `docs/keyword-gate-baseline.json` (known failures shrink as they are fixed; refresh the baseline only after fixes).
- Keep pages that already rank (Stark Varg review, E Ride Pro, best-ebike, Talaria review) in place.

## Non-negotiable: Compliance & Truthful Authority
- 100% Genuine Australian Stock with Statutory Guarantees. No fabricated endorsements, reviews, or awards.
- Trustpilot reviews reflect real-feeling customer reviews across Australian states from 2025 to 2026.
- Off-road electric dirt bikes are high-performance recreational vehicles for private property and designated off-road parks.
- Single source of truth is `src/config/site.js`.

## Architecture
`src/config/site.js` is the single source of truth. Adding one entry to PRODUCTS, CATEGORIES, or BRANDS
generates the page, route, meta, JSON-LD, sitemap entry, and nav links.
Never hand-edit generated files (llms.txt, .well-known/*, vercel.json) — edit the config and run `npm run gen`.

## Rules
- One `<h1>` per page. Meta descriptions in ~150 char band.
- Product images: 4:3 ratio with zero CLS.
- Emails entity-encoded (&#64;) in public markup.
- All emails use the mandatory LIGHT shell (white card, dark `#0f172a` header band, `#0284c7` primary accent).
- Passcode-gated Reply Portal at `/admin/orders/` and `/admin/enquiries/` with `X-Admin-Passcode` server verification.
- Framework Preset on Vercel must be "Next.js".
