# Radhe Krishna Computers — Stage 1: Inventory, Findings & Plan

Inspected: 13 Dec 2026. Nothing has been built yet; this document is the basis for Stage 2.

---

## 1. Repository state

| Item | Finding |
|---|---|
| Framework / code | **None.** The folder holds only `assets/`. No `package.json`, no git repo. |
| Tooling on machine | Node 22.14, npm 10.9, Python 3.10 (PyMuPDF). **No ffmpeg** — needed for video transcoding/posters. |
| Implication | Clean Astro scaffold; nothing existing to preserve. |

## 2. Asset inventory

### Branding
| File | Details | Notes |
|---|---|---|
| `Branding/logo.jpeg` | 1600×600 JPEG, black wordmark on **opaque white** | "Radhe Krishna / Computers & Security Solutions (LLP)". No transparency, no light (reversed) version, no SVG. |
| (in profile PDF, p.13) | A *different* "RK" mark with flute + peacock motif, blue/red | Older identity? Need to know which is current. |

### Documents
| File | Details |
|---|---|
| `Documents/company-profile.pdf` | 13 pages, 8.2 MB. Text + illustrations + team photos + partner logos. |
| `Documents/stock-2026.pdf` | 2 pages. 59 lines: name · quantity · one price. |

### Video
| File | Resolution | Orient. | Length | Size | Content |
|---|---|---|---|---|---|
| `shop-broll.mp4` | **478×850** | Portrait 9:16 | 41.4 s | 11.4 MB | Shopfront signage, product shelving, workstations, service desk, office cabin. Last seconds carry a burned-in caption with address & phone. |
| `CCTV/Video-16476.mp4` | 720×1280 | Portrait | 39.6 s | 3.6 MB | "SK Industries" — 14 CP Plus IP cameras, girder mounts, junction boxes; **shows NVR monitor with all 14 live feeds**. |
| `CCTV/Video-4843.mp4` | 720×1280 | Portrait | 43.9 s | 4.4 MB | "Stringer Pvt Ltd, Shivaji Chowk, Kalyan" — office fit-out: CCTV, intercom, Wi-Fi APs, structured cabling. |
| `CCTV/Video-6764.mp4` | 576×1024 | Portrait | 49.8 s | 3.9 MB | "Parle · Khopoli site" — dome/bullet layout in industrial shed. |
| `CCTV/Video-82925.mp4` | 720×1280 | Portrait | 34.5 s | 4.7 MB | "Navkar Heights, Shivaji Chowk, Kalyan" — residential building, lifts, shopfronts; **shows a 16-camera monitor wall**. |
| `CCTV/Video-88538.mp4` | 1020×574 | Landscape | 34.9 s | 2.7 MB | "Victoria Bliss, Lonavala" — bungalow, 10 cameras, router & Wi-Fi AP. |

All are H.264 + AAC. Every CCTV video already has its own branded title/end cards (navy + gold/orange styling) burned in.

## 3. Verified business information (from the profile)

- **Business:** Radhe Krishna Computers (profile) / Radhe Krishna Computers & Security Solutions (LLP) (logo).
- **Founder/proprietor:** Mr. Manoj S. Gupta — Microsoft Certified, CCNA, 20+ years in the industry.
- **Years in existence:** **15 years** (badge graphic, p.3 — profile date unknown).
- **Phones:** 93218 20712 / 82371 59850.
- **Emails:** radhekrishnacomputer@ymail.com, accounts@ / sales@ / admin@radhekrishnacomputers.in.
- **Existing domain:** radhekrishnacomputers.in.
- **Services (9):** repairing/replacing hardware components; upgrading an existing PC; computer network debugging; network support; software/hardware installation support; CCTV sales & services; on-call service; Annual Maintenance Contracts; software/hardware troubleshooting.
- **Solution areas:** Server, Desktop, Laptop, Printer, Data Recovery; Telecom (telephone & EC line, EPABX, intercom); Non-IT: CCTV, attendance & biometric machines, access control; audio & video solutions.
- **Networking:** network design, layout, cabling, routing, switching, wireless for industries, institutions, enterprises.
- **Support:** 1–2 hour response from complaint logging; manufacturer warranty (1/3 yr) bundled; option of a resident engineer on site.
- **Sectors served:** Hospitality, Schools, Residential, Real Estate, Industrial, Banking & Finance, Transportation, Energy.
- **Named clients:** Anant Pharmaceuticals, Labpulse Analyticals, Anant Laboratories, Sohan Engineering, Parle G, Cytocure Medicare, Gopal Krishna Fabrics, Ambernath Education Soc., Shangrila Resort & Waterpark.
- **Brands shown under "Channel Partners":** HP, Canon, Brother, Epson, Hikvision, Dell. Text separately says "authorized channel partners of Dell, HP… Epson… Lenovo, LG".
- **Team (6, with photos in PDF):** Manoj Gupta (Founder), Rupesh Gupta (IT Manager, 15 yrs), Amit Sharma (System Admin, 12 yrs), Monu Gupta (Tech Support, 10 yrs), Vaishali Suryavanshi (Accounts & Audit, 7 yrs), Namrata Sutar (Billing & Accounts).
- **From the videos (verified by footage):** CP Plus IP cameras, NVR setups, dome/bullet cameras, Wi-Fi access points, intercom, structured cabling; projects in Kalyan, Khopoli, Lonavala.

Profile text I will **not** reuse: p.9 is template copy ("Mention the variety of camera types you offer…", "Example of a more detailed description") and claims facial recognition / licence-plate capture that are not evidenced elsewhere. Pp.4–7 contain generic or mismatched copy ("brilliant software professionals", "web designing, SEO", "Storage & Backup Solution from Computer Associates"). I'll write fresh, factual copy from the verified points instead.

## 4. Stock list analysis

| Category | Lines | Brands |
|---|---|---|
| Monitors | 33 | Dell, LG, Lenovo, ViewSonic, Gigabyte, AOC, Hikvision, Dahua, iBall, Zebronics, Zebster, Fingers, Geonix, Punta |
| Printers | 24 | HP (Smart Tank, LaserJet), Epson (EcoTank/M-series), Canon (PIXMA G, LBP6030B), Brother, **TSC barcode/label printers** |
| Laptop | 1 | Dell 15 (Core 3 100U / 8 GB / 512 GB SSD / Win 11) |
| TV | 1 | LG 32" (32LR571C) |

- Each line has **one price, not a range**. Every price is exactly a base × 1.18 — i.e. **GST-inclusive (18%)**. Range ₹1,935 – ₹53,000.
- 2 lines have no price (Zebster 18.5", HP Smart Tank 580).
- The second column is **quantity on hand** — will not be shown (no live-inventory claims).
- Names are raw ledger strings (typos like "MONTOR", "STAIN" for Satin). They need cleaning into name / brand / size / model.
- **The stock list has no CCTV, networking, components, storage, biometric or accessory items.** The categories the brief expects mostly come from the profile, not the stock list.

## 5. Conflicts and missing information (needs the client)

### Blocking / important
1. **Address conflict.** Profile: *Shop No. 11, Pritam Apartment, Near Bhatia Hospital, Bhatia Chowk, Ulhasnagar 421 0005* (PIN has an extra digit). Shop video and two CCTV end cards: *Koshi Niwas, Shop No. 1 & 2, Near Bhatia Chowk, Ulhasnagar*. Which is current, and the correct PIN?
2. **Which number is WhatsApp?** 93218 20712 is the one on every video end card — likely, but unconfirmed.
3. **What are the stock-list prices?** Selling price, MRP, or purchase cost? If cost, they must not be shown. Also, does the client want any price shown publicly, or "price on enquiry" only?
4. **Which logo is current** — the black wordmark JPEG or the RK flute mark in the profile? Either way I need a **transparent PNG/SVG** and ideally a light/reversed version for the dark hero. (I will not alter the logo; until then I can display the JPEG on light surfaces only.)
5. **Client-name usage.** May the website name the clients (Parle, Stringer, SK Industries, Navkar Heights, Victoria Bliss, and the profile list)?
6. **Partner wording.** Which brands can be called "authorised partner" today? Until confirmed I'll use "Brands we supply & service".

### Needed but not blocking
- Business hours and weekly off day.
- Google Maps pin / place link (and GBP listing if any).
- Date the profile was written → so "15 years" can be stated accurately (or founding year).
- Products beyond the stock list: CCTV (CP Plus/Hikvision?), networking, biometrics, components, storage, accessories — model list or at least brands carried.
- Whether team photos & names may be published.
- Domain for production (assume `radhekrishnacomputers.in`?) and hosting preference.
- Higher-resolution shop B-roll if it exists (current is 478×850).

## 6. Media risks I'll handle

- **Security exposure:** two CCTV clips show live multi-camera monitor walls, and several name sites with locality. Proposal: use them, but trim/omit the live-feed segments and the site-identifying title cards unless the client confirms the customers agreed. I'll show them in a portfolio with neutral captions ("Industrial site · 14 IP cameras").
- **Hero video:** 478×850 is soft when enlarged; the blurred backdrop hides this, and the sharp foreground stays at ~native size on desktop. The final ~4 s (address caption) must be trimmed, since the address may be the wrong one and the burned text clashes with the hero type. 11.4 MB is too heavy — target ≤ 2.5 MB H.264 + WebM, audio removed, poster frame extracted.
- **ffmpeg** is needed for this (dev-only dependency via `ffmpeg-static`, or a system install). I'll ask before installing.

## 7. Architecture proposal

```
/ (Astro 5, static output, TypeScript strict)
├─ public/
│  ├─ media/video/          hero + cctv, transcoded (mp4 + webm) + posters
│  └─ fonts/ (self-hosted Manrope + Inter, subset, woff2)
├─ src/
│  ├─ assets/
│  │  ├─ brand/              logo files
│  │  ├─ products/<slug>.{jpg,png,webp}   ← drop photos here, auto-picked
│  │  ├─ categories/<slug>.*
│  │  └─ shop/<name>.*
│  ├─ data/
│  │  ├─ business.ts         name, address, phones, email, hours, geo — single source
│  │  ├─ services.ts, sectors.ts, brands.ts, clients.ts, team.ts
│  │  ├─ categories.ts
│  │  ├─ products.ts         typed catalogue cleaned from stock-2026
│  │  ├─ bundles.ts
│  │  └─ media.ts            central asset map: key → import.meta.glob lookup, placeholder fallback
│  ├─ lib/
│  │  ├─ whatsapp.ts         buildProductMessage / buildCctvMessage / buildGeneralMessage → wa.me URL
│  │  ├─ price.ts            INR formatting, "indicative" labels
│  │  └─ motion/             gsap loader (dynamic import), reveal, mask, parallax, countUp, split-text, reduced-motion guard
│  ├─ components/            Nav, Footer, Hero, VideoFrame, Media (image-or-placeholder), ProductCard, CategoryTile, CtaButton, SectionHeading…
│  ├─ layouts/Base.astro     SEO head, OG, JSON-LD LocalBusiness, ClientRouter (view transitions)
│  ├─ styles/tokens.css      colour, type scale, spacing, easing tokens
│  └─ pages/
│     ├─ index.astro
│     ├─ products/index.astro, products/[category].astro
│     ├─ cctv-security.astro
│     ├─ services.astro, about.astro, contact.astro
│     └─ 404.astro
└─ astro.config.mjs (sitemap integration, site URL)
```

**Dependencies:** `astro`, `@astrojs/sitemap`, `gsap` (ScrollTrigger is included in the package). Fonts self-hosted via `@fontsource-variable/manrope` + `@fontsource-variable/inter`. Nothing else. No React. Search/filter on the products page is plain TS over embedded JSON (catalogue is ~60 items).

**Image mapping:** `media.ts` uses `import.meta.glob('/src/assets/products/*')`; a product with id `dell-se2426h` gets `products/dell-se2426h.jpg` automatically through Astro's `<Picture>` (AVIF/WebP, responsive widths). No file → the designed placeholder (ivory panel, thin peacock border, monogram + category label, correct aspect ratio).

**Product categories (proposed, honest):**
- From stock list, with products: *Monitors & Displays*, *Printers* (sub: Ink Tank, Laser, Barcode & Label), *Laptops*.
- From profile, as service-led categories with "ask for models" until a list arrives: *Desktops & Custom PCs / Upgrades*, *CCTV & Surveillance*, *Networking & Wi-Fi*, *Biometric & Access Control*, *Intercom & EPABX*.
- Not shown until we have data: Components, Storage, Accessories.

**Bundles (no prices):** Office workstation (desktop + monitor + printer), PC upgrade, CCTV package (cameras + NVR + install — sized by camera count), Office networking (cabling + switch + Wi-Fi AP) — all evidenced by profile or videos.

## 8. Design system (summary)

- **Colour tokens:** `--peacock #174C50`, `--sage #A9C9C0`, `--feather #B9CADB`, `--gold #E7D8A9`, `--ivory #F5F3EC`, `--charcoal #252E30`; plus derived tints only (peacock at 8/16% alpha for rules and hovers; a deeper peacock-charcoal mix for the hero overlay). No other hues.
- **Type:** Manrope (display, tight tracking, 600–800) for headings, Inter for body. Fluid scale with `clamp()`; display sizes up to ~7.5rem on desktop. Numerals in tabular figures for specs/prices.
- **Layout:** 12-column grid, generous ivory whitespace, hairline (1px peacock/12%) rules instead of card boxes, asymmetric splits (5/7, 4/8), section index numbers ("01 — Products") as an editorial device.
- **Shape:** mostly square or 2px radius; buttons rectangular with an underline/fill-sweep interaction, not pills.
- **Gold:** only for small accents — active state, a rule under the hero headline, the "indicative price" marker.
- **Motion vocabulary:** line-masked headline reveals (hero), clip-path image wipes (photos/video), counter tick-ups (credibility), horizontal scroll-linked drift (brand row), stagger only in lists. All via one `motion/` module; `prefers-reduced-motion` → content shown immediately. GSAP loaded with dynamic import after first paint.

## 9. Stage plan

| Stage | Output |
|---|---|
| 2 | Scaffold Astro; tokens, fonts, base layout, SEO head; transcode hero video; Nav (transparent→solid, mobile sheet); Hero (desktop blurred-backdrop composition, mobile native portrait). Test 360–1440. |
| 3 | Homepage sections 3–10 + motion utilities. |
| 4 | Catalogue data cleaned from stock list; Products, category pages, search/filters, detail drawer, placeholders. |
| 5 | WhatsApp utility wired to every CTA. |
| 6 | CCTV page + quotation builder + video portfolio. |
| 7 | Services, About, Contact. |
| 8 | Photos when supplied. |
| 9 | Full QA, Lighthouse, sitemap/robots/JSON-LD, deploy prep. |

After each stage: run dev server, check console, inspect in browser at all listed widths, report only what was actually tested.
