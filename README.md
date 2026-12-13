# Radhe Krishna Computers — website

Astro 6 · TypeScript · CSS scroll-driven animations (no animation library) · static output.

```
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/
npm run check      # type-check .astro + .ts
npm run audit:enquiries  # after a build: every WhatsApp/tel link + the message builders
npm run media      # re-encode footage from /assets into /public/media (ffmpeg-static)
npm run placeholders  # blurred image previews (also runs automatically before dev and build)
npm run reviews    # refresh Google reviews now (also runs before dev and build; needs a key, see below)
node scripts/import-product-photos.mjs <folder>  # normalise packshots named <product id>.* into src/assets/products
```

Judge image and animation speed on `npm run build && npm run preview`: the dev server resizes images
on demand, so it is always slower.

Node 22.12+ is required. Astro 7 needs Node ≥ 22.23 — upgrade Node before upgrading Astro.

## Where things live

| What | Where |
|---|---|
| Raw client material (never served, never edited) | `assets/` |
| Business facts (phones, emails, address, hours) | `src/data/business.ts` |
| Video / photo mapping | `src/data/media.ts` |
| Colour, type, spacing, motion tokens | `src/styles/tokens.css` |
| Products (from the stock list), variants, specs | `src/data/products.ts` |
| Categories, and what to-order categories offer | `src/data/categories.ts` |
| Enquiry-only combinations (no prices) | `src/data/bundles.ts` |
| Price display switch (`enquiry` ↔ `indicative`) | `src/lib/price.ts` |
| Product photos: drop `src/assets/products/<product id>.jpg` | picked up by `src/lib/images.ts` |
| Where each product photo came from (official manufacturer pages) | `scripts/product-photo-sources.json` |
| WhatsApp message builders (all CTAs, CCTV enquiry) | `src/lib/whatsapp.ts` |
| CCTV enquiry questions and options | `src/data/cctv-enquiry.ts` |
| CCTV page: projects (from the footage captions), equipment, installation steps | `src/data/cctv.ts` |
| Motion: reveals, counters (`src/lib/motion/`); scroll effects and reveal styles | `src/styles/motion.css` |
| Footage pipeline (trim, mute, H.264 + VP9, posters) | `scripts/process-media.mjs` |
| Transparent logo + favicon derived from the supplied JPEG | `scripts/derive-logo.py` |
| Google listing: address, map pin, embed and directions links | `src/data/business.ts` (`maps`) |
| Google reviews (written by `scripts/fetch-reviews.mjs`) | `src/data/reviews.json` |
| Clients and their websites | `src/data/clients.ts` |
| Brand logos (+ sources in `src/data/brands.ts`) | `src/assets/brands/` |
| Stage 1 inventory, open client questions, plan | `docs/STAGE-1-INVENTORY-AND-PLAN.md` |

## Google reviews

The home page shows the rating, review count and up to five reviews from the shop's Google
Business listing, fetched with the Places API (New) by `scripts/fetch-reviews.mjs` before every
`dev` and `build`. Without a key, or if Google errors, the last saved `src/data/reviews.json` is
used and the build carries on. Calls are skipped if the file is under 12 hours old.

Cost: Place Details with reviews is inside Google's free monthly allowance at this volume
(one call per build, about 30 a month), but Google requires a billing account on the project.

### Getting the API key

1. Open https://console.cloud.google.com and sign in with the business's Google account.
2. Project picker (top bar) → **New project** → name it "Radhe Krishna Website" → **Create**, then select it.
3. Left menu → **Billing** → link or create a billing account and add a card. Optional but
   recommended: **Billing → Budgets & alerts** → create a budget of ₹100 with email alerts.
4. **APIs & Services → Library** → search **Places API (New)** → **Enable**.
5. **APIs & Services → Credentials → Create credentials → API key**. Copy the key.
6. Click the new key → **API restrictions → Restrict key** → tick only **Places API (New)** → **Save**.
   Leave "Application restrictions" as None: the key is used at build time, never in the browser.
7. Optional cap: **APIs & Services → Places API (New) → Quotas** → set requests per day to 50.
8. Local: create `.env` in the project root (git-ignored) with
   `GOOGLE_PLACES_API_KEY=your-key`, then run `npm run reviews`. The first run looks up the
   listing's Place ID and saves it in `reviews.json`.
9. Production: Vercel → Project → **Settings → Environment Variables** → add `GOOGLE_PLACES_API_KEY`.

### Daily refresh

`.github/workflows/refresh-reviews.yml` asks Vercel to rebuild every day, which fetches fresh
reviews. Set it up with: Vercel → Project → **Settings → Git → Deploy Hooks** → create a hook
for `main` → copy its URL → GitHub repo → **Settings → Secrets and variables → Actions** →
new secret `VERCEL_DEPLOY_HOOK` with that URL.

## Pending client confirmation

Address (the Google listing's Koshi Niwas address is now used; confirm it), WhatsApp number, business hours, whether stock-list
prices may be published, official transparent/SVG logo, client-name and partner-status wording,
whether team photos may be published (team names are shown on the About page), and usage rights
for the manufacturers' product photos (sources in `scripts/product-photo-sources.json`).
Unconfirmed values are flagged in `src/data/business.ts` and are not displayed.
