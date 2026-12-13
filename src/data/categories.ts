/**
 * Product categories.
 * "stocked" categories have models in the client's stock list (src/data/products.ts).
 * The others are supplied and installed to order (company profile); their product lists are
 * still to come from the client, so they lead with an enquiry rather than a model list.
 *
 * Images: src/assets/categories/<slug>.jpg (see src/lib/images.ts).
 */
export type CategorySlug =
  | 'monitors-displays'
  | 'printers'
  | 'laptops-desktops'
  | 'cctv-surveillance'
  | 'networking'
  | 'biometric-access'
  | 'intercom-epabx';

export interface Category {
  slug: CategorySlug;
  name: string;
  short: string;
  description: string;
  stocked: boolean;
  /**
   * Interim image until a dedicated category photo exists at src/assets/categories/<slug>.*:
   * a real frame from the client's own shop or installation footage.
   */
  fallbackImage?: string;
  /** Where an enquiry is better served by a dedicated page. */
  href?: string;
  /**
   * For categories supplied to order: what we provide, from the company profile's service and
   * capability lists. Models are recommended per site rather than listed.
   */
  offer?: string[];
}

export const categories: Category[] = [
  {
    slug: 'monitors-displays',
    name: 'Monitors & Displays',
    short: 'Office, CCTV and large-format screens',
    description: 'From 18.5-inch office screens to 32-inch surveillance monitors — Dell, LG, Lenovo, ViewSonic, Hikvision and more.',
    stocked: true,
  },
  {
    slug: 'printers',
    name: 'Printers',
    short: 'Ink tank, laser and label printers',
    description: 'Ink-tank and laser printers for home and office, and thermal barcode and label printers for shops and warehouses.',
    stocked: true,
  },
  {
    slug: 'laptops-desktops',
    name: 'Laptops & Desktops',
    short: 'Ready-made, configured and upgraded',
    description: 'Laptops for work and study, and desktops assembled or upgraded to the job they need to do.',
    stocked: true,
    fallbackImage: 'shop/cabinets',
  },
  {
    slug: 'cctv-surveillance',
    name: 'CCTV & Surveillance',
    short: 'Cameras, recorders, installation',
    description: 'Dome, bullet and IP cameras with network video recorders, supplied and installed by our own team.',
    stocked: false,
    fallbackImage: 'installations/lift-dome',
    href: '/cctv-security',
  },
  {
    slug: 'networking',
    name: 'Networking & Wi-Fi',
    short: 'Cabling, racks, switches, access points',
    description: 'Structured cabling, racks, routers, switches and wireless access points for offices, institutions and factories.',
    stocked: false,
    fallbackImage: 'installations/network-rack',
    offer: ['Structured cabling', 'Network racks and switches', 'Routers and ceiling access points', 'Network debugging and ongoing support'],
  },
  {
    slug: 'biometric-access',
    name: 'Biometric & Access Control',
    short: 'Attendance machines and door access',
    description: 'Biometric attendance machines and access-control systems for offices, schools and industrial units.',
    stocked: false,
    offer: ['Biometric attendance machines', 'Access control for doors and premises', 'Installation and setup by our team'],
  },
  {
    slug: 'intercom-epabx',
    name: 'Intercom & EPABX',
    short: 'Office telephony and intercoms',
    description: 'Intercom handsets, EPABX telephone exchanges and lines for cabins, desks and reception.',
    stocked: false,
    offer: ['Desk-to-desk and cabin intercoms', 'Office telephone exchanges (EPABX)', 'Installation and setup by our team'],
  },
];

export const categoryBySlug = (slug: CategorySlug) => categories.find((c) => c.slug === slug)!;
