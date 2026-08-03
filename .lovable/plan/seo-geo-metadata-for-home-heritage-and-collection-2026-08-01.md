# SEO & GEO metadata for Home, Heritage and Collection

Rewrite the page metadata so each page targets how people (and AI answer engines) actually search: product category + "Dubai / UAE" intent, rather than poetic brand-only phrasing.

## What changes on each page

**Home (`/`)**

- Title: "Al Mehtab — Nuts, Dried Fruits & Spices Supplier in Dubai" (keyword + geo, under 60 chars)
- Description: century-old Dubai trading house supplying single-origin pistachios, almonds, saffron, dates and spices to trade partners worldwide.
- Absolute canonical + `og:url` on `https://almehtab-draft1.lovable.app/`
- Add `og:image` / `twitter:image` using the hero image
- Add Organization JSON-LD (name, Dubai address, founding year 1927, emails, website)

**Heritage (`/heritage`)**

- Title: "Heritage — Kochar Family Trading House in Dubai Since 1927"
- Description: five generations, Deira origins, sourcing standards — with the geo and date signals answer engines quote.
- Absolute canonical + `og:url`; fix the existing "Old Deira" / "four generations" wording in the meta to match the page (five generations, Deira)
- Add AboutPage JSON-LD

**Collection (`/collection`)**

- Title: "Collection — Premium Nuts, Dried Fruits & Spices | Al Mehtab"
- Description: names the actual catalogue ( pistachio,  almond, saffron, dates, figs, prunes, cardamom, cumin, cloves, cinnamon) so category queries match.
- Absolute canonical + `og:url`
- Add ItemList JSON-LD listing the products with links to their detail pages

## Supporting fixes (needed for the above to actually work)

- **Root (`__root.tsx`)**: remove the page-level `og:image` / `twitter:image` (a screenshot URL) so each page's own preview image is used; keep sitewide defaults only. Correct "since 1925" to 1927.
- **Product pages**: add self-referencing absolute canonical + `og:url` (currently missing) and Product JSON-LD with origin and category.
- **Contact page**: absolute canonical/og:url plus LocalBusiness JSON-LD (Bay Square Dubai, hours, emails) — the strongest local/GEO signal on the site.
- `**public/robots.txt**` and `**public/sitemap.xml**`: currently absent. Add both, sitemap listing home, heritage, collection, contact and every product URL.

## Technical notes

All metadata stays in each route's `head()` in `createFileRoute`. Canonical goes on leaf routes only (never root). JSON-LD is injected via `head().scripts` with `type: "application/ld+json"`. Absolute URLs use `https://almehtab-draft1.lovable.app`.

Social platforms cache previews, so changed share images may take time to refresh.