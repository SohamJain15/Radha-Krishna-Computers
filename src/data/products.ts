/**
 * Product catalogue — built from the client's stock list (assets/Documents/stock-2026.pdf, 59 lines).
 *
 * Cleaning rules:
 *  - Names normalised from the ledger strings (e.g. "MONTOR" → Monitor, "STAIN" → Satin, size first).
 *  - Specs only from what the ledger line states (size, ports, colour, refresh rate, CPU/RAM/SSD).
 *  - Lines that are the same model in different finishes or editions are grouped as variants.
 *  - Quantities are NOT recorded: the site never claims live stock.
 *
 * Prices: `stockListPriceInr` is the single GST-inclusive figure on the stock list. Whether it is a
 * selling price or a purchase cost is unconfirmed, so it is never rendered while
 * PRICE_DISPLAY === 'enquiry' (see src/lib/price.ts).
 *
 * Images: src/assets/products/<product id>.jpg (or .png/.webp) — see src/lib/images.ts.
 */
import type { CategorySlug } from './categories';

export interface Spec {
  label: string;
  value: string;
}

export interface Variant {
  id: string;
  label: string;
  model: string;
  stockListPriceInr?: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategorySlug;
  /** Sub-type within the category, used for filtering. */
  type: string;
  specs: Spec[];
  variants: Variant[];
  featured?: boolean;
}

const one = (model: string, price?: number, label = model): Variant[] => [
  { id: model.toLowerCase().replace(/[^a-z0-9]+/g, '-'), label, model, stockListPriceInr: price },
];
const size = (inches: string): Spec => ({ label: 'Screen', value: `${inches}″` });

export const products: Product[] = [
  // ---------------- Monitors & displays ----------------
  { id: 'dell-e2026h', name: 'Dell 20″ Monitor E2026H', brand: 'Dell', category: 'monitors-displays', type: 'Monitor', specs: [size('20')], variants: one('E2026H', 5600) },
  { id: 'dell-se2226hx', name: 'Dell 22″ Monitor SE2226HX', brand: 'Dell', category: 'monitors-displays', type: 'Monitor', specs: [size('22')], variants: one('SE2226HX', 6350) },
  { id: 'dell-se2225hm', name: 'Dell 22″ Monitor SE2225HM', brand: 'Dell', category: 'monitors-displays', type: 'Monitor', specs: [size('22')], variants: one('SE2225HM', 5950) },
  { id: 'dell-se2426h', name: 'Dell 24″ Monitor SE2426H', brand: 'Dell', category: 'monitors-displays', type: 'Monitor', specs: [size('24')], variants: one('SE2426H', 7900), featured: true },
  { id: 'lg-22mr410', name: 'LG 22″ Monitor 22MR410-B', brand: 'LG', category: 'monitors-displays', type: 'Monitor', specs: [size('22')], variants: one('22MR410-B', 5800) },
  { id: 'lg-24mr400', name: 'LG 24″ Monitor 24MR400-B', brand: 'LG', category: 'monitors-displays', type: 'Monitor', specs: [size('24')], variants: one('24MR400-B', 6550) },
  { id: 'lg-27u411a', name: 'LG 27″ Monitor 27U411A-B', brand: 'LG', category: 'monitors-displays', type: 'Monitor', specs: [size('27')], variants: one('27U411A-B', 8550) },
  { id: 'lg-32lr571c', name: 'LG 32″ TV 32LR571C', brand: 'LG', category: 'monitors-displays', type: 'Television', specs: [size('32')], variants: one('32LR571C', 15340) },
  { id: 'lenovo-l22-4e', name: 'Lenovo 22″ IPS Monitor L22-4E', brand: 'Lenovo', category: 'monitors-displays', type: 'Monitor', specs: [size('22'), { label: 'Panel', value: 'IPS' }], variants: one('L22-4E', 6250) },
  { id: 'lenovo-l22-42', name: 'Lenovo 22″ Monitor L22-42', brand: 'Lenovo', category: 'monitors-displays', type: 'Monitor', specs: [size('22'), { label: 'Colour', value: 'Cloud Grey' }], variants: one('L22-42', 6400) },
  { id: 'lenovo-l24-4c', name: 'Lenovo 24″ IPS Monitor L24-4C', brand: 'Lenovo', category: 'monitors-displays', type: 'Monitor', specs: [size('24'), { label: 'Panel', value: 'IPS' }], variants: one('L24-4C', 8500) },
  { id: 'viewsonic-va2025-h', name: 'ViewSonic 20″ Monitor VA2025-H', brand: 'ViewSonic', category: 'monitors-displays', type: 'Monitor', specs: [size('20')], variants: one('VA2025-H', 4850) },
  { id: 'viewsonic-va2215-h', name: 'ViewSonic 22″ Monitor VA2215-H', brand: 'ViewSonic', category: 'monitors-displays', type: 'Monitor', specs: [size('22')], variants: one('VA2215-H', 5250) },
  { id: 'viewsonic-vx2480-shdj', name: 'ViewSonic 24″ Monitor VX2480-SHDJ', brand: 'ViewSonic', category: 'monitors-displays', type: 'Monitor', specs: [size('24')], variants: one('VX2480-SHDJ', 8450) },
  { id: 'gigabyte-gs22f12i', name: 'Gigabyte 22″ Monitor GS22F12I', brand: 'Gigabyte', category: 'monitors-displays', type: 'Monitor', specs: [size('22')], variants: one('GS22F12I', 5450) },
  { id: 'gigabyte-gs25f2a', name: 'Gigabyte 25″ Monitor GS25F2A', brand: 'Gigabyte', category: 'monitors-displays', type: 'Monitor', specs: [size('25')], variants: one('GS25F2A', 9350) },
  { id: 'aoc-q27b3m2', name: 'AOC 27″ Monitor Q27B3M2', brand: 'AOC', category: 'monitors-displays', type: 'Monitor', specs: [size('27')], variants: one('Q27B3M2', 8380) },
  { id: 'hikvision-ds-d5022qe-f', name: 'Hikvision 22″ Monitor DS-D5022QE-F', brand: 'Hikvision', category: 'monitors-displays', type: 'Monitor', specs: [size('22')], variants: one('DS-D5022QE-F', 4621) },
  { id: 'hikvision-ds-d5024fc-c', name: 'Hikvision 24″ Monitor DS-D5024FC-C', brand: 'Hikvision', category: 'monitors-displays', type: 'Monitor', specs: [size('24')], variants: one('DS-D5024FC-C', 5867) },
  { id: 'hikvision-ds-d5032qe', name: 'Hikvision 32″ Monitor DS-D5032QE', brand: 'Hikvision', category: 'monitors-displays', type: 'Monitor', specs: [size('32')], variants: one('DS-D5032QE', 13032), featured: true },
  { id: 'dahua-22', name: 'Dahua 22″ Monitor', brand: 'Dahua', category: 'monitors-displays', type: 'Monitor', specs: [size('22')], variants: one('22″', 4714) },
  { id: 'iball-21-5-hdmi', name: 'iBall 21.5″ HDMI Monitor', brand: 'iBall', category: 'monitors-displays', type: 'Monitor', specs: [size('21.5'), { label: 'Input', value: 'HDMI' }, { label: 'Colour', value: 'Black' }], variants: one('21.5″ HDMI', 4800) },
  {
    id: 'iball-23-8-hdmi',
    name: 'iBall 23.8″ HDMI Monitor',
    brand: 'iBall',
    category: 'monitors-displays',
    type: 'Monitor',
    specs: [size('23.8'), { label: 'Input', value: 'HDMI' }],
    variants: [
      { id: 'black', label: 'Black', model: '23.8″ HDMI, Black', stockListPriceInr: 5900 },
      { id: 'white', label: 'White', model: '23.8″ HDMI, White', stockListPriceInr: 5951 },
    ],
  },
  { id: 'iball-24-144hz', name: 'iBall 24″ 144 Hz Monitor with Speakers', brand: 'iBall', category: 'monitors-displays', type: 'Monitor', specs: [size('24'), { label: 'Refresh rate', value: '144 Hz' }, { label: 'Audio', value: 'Built-in speakers' }, { label: 'Colour', value: 'Black' }], variants: one('24″ 144 Hz', 5950) },
  { id: 'zebronics-a25fhd', name: 'Zebronics LED Monitor A25FHD', brand: 'Zebronics', category: 'monitors-displays', type: 'Monitor', specs: [{ label: 'Panel', value: 'LED' }], variants: one('A25FHD', 5664) },
  { id: 'zebster-18-5', name: 'Zebster 18.5″ Monitor', brand: 'Zebster', category: 'monitors-displays', type: 'Monitor', specs: [size('18.5')], variants: one('18.5″') },
  { id: 'fingers-satin-1952n', name: 'Fingers 20″ Monitor Satin-1952N', brand: 'Fingers', category: 'monitors-displays', type: 'Monitor', specs: [size('20')], variants: one('Satin-1952N', 3890) },
  { id: 'fingers-satin-2150', name: 'Fingers 22″ Monitor Satin-2150', brand: 'Fingers', category: 'monitors-displays', type: 'Monitor', specs: [size('22')], variants: one('Satin-2150', 4975) },
  { id: 'geonix-gxtf-wvhdf185', name: 'Geonix 18.5″ Monitor GXTF-WVHDF185', brand: 'Geonix', category: 'monitors-displays', type: 'Monitor', specs: [size('18.5')], variants: one('GXTF-WVHDF185', 2006) },
  { id: 'geonix-20-hdmi', name: 'Geonix 20″ HDMI Monitor', brand: 'Geonix', category: 'monitors-displays', type: 'Monitor', specs: [size('20'), { label: 'Input', value: 'HDMI' }], variants: one('20″ HDMI', 2242) },
  { id: 'geonix-gxtf-wvhdf22', name: 'Geonix 22″ Monitor GXTF-WVHDF22', brand: 'Geonix', category: 'monitors-displays', type: 'Monitor', specs: [size('22')], variants: one('GXTF-WVHDF22', 3127) },
  { id: 'punta-pixel20', name: 'Punta 20″ LED Monitor Pixel20', brand: 'Punta', category: 'monitors-displays', type: 'Monitor', specs: [size('20'), { label: 'Panel', value: 'LED' }], variants: one('Pixel20', 1935) },
  { id: 'punta-pixel22', name: 'Punta 22″ LED Monitor Pixel22', brand: 'Punta', category: 'monitors-displays', type: 'Monitor', specs: [size('22'), { label: 'Panel', value: 'LED' }], variants: one('Pixel22', 2797) },

  // ---------------- Printers ----------------
  { id: 'hp-smart-tank-585', name: 'HP Smart Tank 585', brand: 'HP', category: 'printers', type: 'Ink tank', specs: [], variants: one('Smart Tank 585', 12508) },
  { id: 'hp-smart-tank-580', name: 'HP Smart Tank 580', brand: 'HP', category: 'printers', type: 'Ink tank', specs: [], variants: one('Smart Tank 580') },
  { id: 'hp-smart-tank-525', name: 'HP Smart Tank 525 All-in-One', brand: 'HP', category: 'printers', type: 'Ink tank', specs: [{ label: 'Functions', value: 'All-in-one' }], variants: one('Smart Tank 525', 9794) },
  { id: 'hp-laserjet-tank-mfp-1020w', name: 'HP LaserJet Tank MFP 1020w', brand: 'HP', category: 'printers', type: 'Laser', specs: [{ label: 'Functions', value: 'Multifunction' }], variants: one('LaserJet Tank MFP 1020w', 14160) },
  {
    id: 'hp-laserjet-pro-m126',
    name: 'HP LaserJet Pro M126',
    brand: 'HP',
    category: 'printers',
    type: 'Laser',
    specs: [],
    variants: [
      { id: 'm126a', label: 'M126a', model: 'LaserJet Pro M126a', stockListPriceInr: 16402 },
      { id: 'm126nw', label: 'M126nw', model: 'LaserJet Pro M126nw', stockListPriceInr: 21830 },
    ],
    featured: true,
  },
  { id: 'hp-laserjet-pro-1108', name: 'HP LaserJet Pro 1108', brand: 'HP', category: 'printers', type: 'Laser', specs: [], variants: one('LaserJet Pro 1108', 13806) },
  {
    id: 'hp-laserjet-1008',
    name: 'HP LaserJet 1008',
    brand: 'HP',
    category: 'printers',
    type: 'Laser',
    specs: [],
    variants: [
      { id: '1008a', label: '1008a', model: 'LaserJet 1008a', stockListPriceInr: 10030 },
      { id: '1008w', label: '1008w', model: 'LaserJet Pro 1008w', stockListPriceInr: 11918 },
    ],
  },
  { id: 'hp-laserjet-pro-mfp-4104dw', name: 'HP LaserJet Pro MFP 4104dw', brand: 'HP', category: 'printers', type: 'Laser', specs: [{ label: 'Functions', value: 'Multifunction' }], variants: one('LaserJet Pro MFP 4104dw', 30326) },
  { id: 'hp-laserjet-mfp-m233sdw', name: 'HP LaserJet MFP M233sdw', brand: 'HP', category: 'printers', type: 'Laser', specs: [{ label: 'Functions', value: 'Multifunction' }], variants: one('LaserJet MFP M233sdw', 23600) },
  { id: 'epson-l3360', name: 'Epson L3360', brand: 'Epson', category: 'printers', type: 'Ink tank', specs: [], variants: one('L3360', 15700) },
  { id: 'epson-l8050', name: 'Epson L8050', brand: 'Epson', category: 'printers', type: 'Ink tank', specs: [], variants: one('L8050', 23001), featured: true },
  { id: 'epson-m1120', name: 'Epson M1120', brand: 'Epson', category: 'printers', type: 'Ink tank', specs: [], variants: one('M1120', 11900) },
  {
    id: 'epson-m2110-m2120',
    name: 'Epson M2110 / M2120',
    brand: 'Epson',
    category: 'printers',
    type: 'Ink tank',
    specs: [],
    variants: [
      { id: 'm2110', label: 'M2110', model: 'M2110', stockListPriceInr: 15704 },
      { id: 'm2120', label: 'M2120', model: 'M2120', stockListPriceInr: 15300 },
    ],
  },
  { id: 'brother-dcp-t220', name: 'Brother DCP-T220', brand: 'Brother', category: 'printers', type: 'Ink tank', specs: [], variants: one('DCP-T220', 12508) },
  { id: 'canon-lbp6030b', name: 'Canon LBP6030B', brand: 'Canon', category: 'printers', type: 'Laser', specs: [], variants: one('LBP6030B', 10750) },
  { id: 'canon-pixma-g2012', name: 'Canon PIXMA G2012 All-in-One', brand: 'Canon', category: 'printers', type: 'Ink tank', specs: [{ label: 'Functions', value: 'All-in-one' }], variants: one('PIXMA G2012', 11000) },
  { id: 'canon-pixma-g3012', name: 'Canon PIXMA G3012 All-in-One', brand: 'Canon', category: 'printers', type: 'Ink tank', specs: [{ label: 'Functions', value: 'All-in-one' }], variants: one('PIXMA G3012', 13400) },
  { id: 'tsc-da310', name: 'TSC DA310 Barcode Printer', brand: 'TSC', category: 'printers', type: 'Barcode & label', specs: [{ label: 'Print method', value: 'Direct thermal' }], variants: one('DA310', 21476) },
  { id: 'tsc-te210', name: 'TSC TE210 Barcode Printer', brand: 'TSC', category: 'printers', type: 'Barcode & label', specs: [], variants: one('TE210', 13806) },
  {
    id: 'tsc-te244',
    name: 'TSC TE244 Barcode Printer',
    brand: 'TSC',
    category: 'printers',
    type: 'Barcode & label',
    specs: [],
    variants: [
      { id: 'te244', label: 'TE244', model: 'TE244', stockListPriceInr: 12862 },
      { id: 'te244-pro', label: 'TE244 Pro', model: 'TE244 Pro', stockListPriceInr: 14514 },
    ],
    featured: true,
  },

  // ---------------- Laptops ----------------
  {
    id: 'dell-15-dc15250',
    name: 'Dell 15 Laptop DC15250',
    brand: 'Dell',
    category: 'laptops-desktops',
    type: 'Laptop',
    specs: [
      { label: 'Processor', value: 'Intel Core 3 100U' },
      { label: 'Memory', value: '8 GB' },
      { label: 'Storage', value: '512 GB SSD' },
      { label: 'Display', value: '15.6″' },
      { label: 'OS', value: 'Windows 11' },
      { label: 'Colour', value: 'Black' },
    ],
    variants: one('DC15250', 53000, 'Core 3 · 8 GB · 512 GB'),
    featured: true,
  },
];

export const featuredProducts = products.filter((p) => p.featured);
export const productsIn = (category: CategorySlug) => products.filter((p) => p.category === category);

export const productUrl = (p: Pick<Product, 'id' | 'category'>) => `/products/${p.category}/${p.id}`;
export const productById = (id: string) => products.find((p) => p.id === id);

/** Brands present in the stock list, most lines first — drives the brand filter. */
export const catalogueBrands: { name: string; count: number }[] = Object.entries(
  products.reduce<Record<string, number>>((acc, p) => ((acc[p.brand] = (acc[p.brand] ?? 0) + 1), acc), {}),
)
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
