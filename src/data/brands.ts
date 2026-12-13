/**
 * Brands. "profile" brands are the six shown under "Channel Partners" in the company profile;
 * partnership status is NOT claimed on the site until the client confirms it per brand.
 * "stock" brands appear in the stock list. CP Plus appears in the installation videos.
 */
export interface Brand {
  name: string;
  source: 'profile' | 'stock' | 'installations';
}

export const brands: Brand[] = [
  { name: 'HP', source: 'profile' },
  { name: 'Dell', source: 'profile' },
  { name: 'Canon', source: 'profile' },
  { name: 'Epson', source: 'profile' },
  { name: 'Brother', source: 'profile' },
  { name: 'Hikvision', source: 'profile' },
  { name: 'Lenovo', source: 'stock' },
  { name: 'LG', source: 'stock' },
  { name: 'ViewSonic', source: 'stock' },
  { name: 'CP Plus', source: 'installations' },
  { name: 'TSC', source: 'stock' },
  { name: 'Gigabyte', source: 'stock' },
  { name: 'AOC', source: 'stock' },
  { name: 'Dahua', source: 'stock' },
];

export const BRAND_HEADING = 'Brands we supply & service';
