/**
 * Brands. "profile" brands are the six shown under "Channel Partners" in the company profile;
 * partnership status is NOT claimed on the site until the client confirms it per brand.
 * "stock" brands appear in the stock list. CP Plus appears in the installation videos.
 *
 * `logo` is a file in src/assets/brands/. Sources: Wikimedia Commons (the manufacturers' own
 * wordmarks), CP Plus from cpplusworld.com. `ratio` is the logo's width / height, used to
 * reserve space before it loads; `scale` evens out optical size (square marks read smaller).
 * A brand without a logo is set in type.
 */
export interface Brand {
  name: string;
  source: 'profile' | 'stock' | 'installations';
  logo?: string;
  ratio?: number;
  scale?: number;
}

export const brands: Brand[] = [
  { name: 'HP', source: 'profile', logo: 'hp.svg', ratio: 1, scale: 1.7 },
  { name: 'Dell', source: 'profile', logo: 'dell.svg', ratio: 1, scale: 1.7 },
  { name: 'Canon', source: 'profile', logo: 'canon.svg', ratio: 4.78 },
  { name: 'Epson', source: 'profile', logo: 'epson.svg', ratio: 4.07 },
  { name: 'Brother', source: 'profile', logo: 'brother.svg', ratio: 4.14 },
  { name: 'Hikvision', source: 'profile', logo: 'hikvision.svg', ratio: 7.5, scale: 0.85 },
  { name: 'Lenovo', source: 'stock', logo: 'lenovo.svg', ratio: 4.76 },
  { name: 'LG', source: 'stock', logo: 'lg.svg', ratio: 2.18, scale: 1.4 },
  { name: 'ViewSonic', source: 'stock', logo: 'viewsonic.svg', ratio: 6.16, scale: 0.9 },
  { name: 'CP Plus', source: 'installations', logo: 'cpplus.png', ratio: 6 },
  { name: 'TSC', source: 'stock' },
  { name: 'Gigabyte', source: 'stock', logo: 'gigabyte.svg', ratio: 4.63, scale: 1.15 },
  { name: 'AOC', source: 'stock', logo: 'aoc.svg', ratio: 3.02, scale: 1.1 },
  { name: 'Dahua', source: 'stock', logo: 'dahua.svg', ratio: 3.22, scale: 1.1 },
];

export const BRAND_HEADING = 'Brands we supply & service';
