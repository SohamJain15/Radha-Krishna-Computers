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
| Stage 1 inventory, open client questions, plan | `docs/STAGE-1-INVENTORY-AND-PLAN.md` |

## Pending client confirmation

Address (two versions in circulation), WhatsApp number, business hours, Maps link, whether stock-list
prices may be published, official transparent/SVG logo, client-name and partner-status wording,
whether team names and photos may be published (the About page shows roles only), and usage rights
for the manufacturers' product photos (sources in `scripts/product-photo-sources.json`).
Unconfirmed values are flagged in `src/data/business.ts` and are not displayed.
