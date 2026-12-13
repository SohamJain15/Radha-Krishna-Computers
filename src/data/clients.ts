/**
 * Clients. Names from the company profile ("profile") and the project videos ("videos").
 * `url` is set only where the client's own website was found and checked (Dec 2026);
 * Anant Pharmaceuticals and Anant Laboratories share one site (Anant Labs, Ambernath).
 * Clients with a website come first, so the top row is all linked.
 * No quotes are shown: none were given by the clients.
 */
export interface Client {
  name: string;
  sector: string;
  source: 'profile' | 'videos';
  url?: string;
}

export const clients: Client[] = [
  { name: 'Parle Products', sector: 'FMCG', source: 'profile', url: 'https://parleproducts.com' },
  { name: 'Anant Pharmaceuticals', sector: 'Pharmaceuticals', source: 'profile', url: 'https://anantlabs.com' },
  { name: 'Anant Laboratories', sector: 'Laboratory', source: 'profile', url: 'https://anantlabs.com' },
  { name: 'Shangrila Resort & Waterpark', sector: 'Hospitality', source: 'profile', url: 'https://shangrilawaterpark.com' },
  { name: 'Stinger Drafting Pvt. Ltd.', sector: 'Steel detailing', source: 'videos', url: 'https://www.stingerdrafting.co.in' },
  { name: 'Labpulse Analyticals', sector: 'Laboratory', source: 'profile' },
  { name: 'Cytocure Medicare', sector: 'Healthcare', source: 'profile' },
  { name: 'Sohan Engineering', sector: 'Engineering', source: 'profile' },
  { name: 'Gopal Krishna Fabrics', sector: 'Textiles', source: 'profile' },
  { name: 'Ambernath Education Society', sector: 'Education', source: 'profile' },
  { name: 'SK Industries', sector: 'Industrial', source: 'videos' },
  { name: 'Navkar Heights', sector: 'Residential', source: 'videos' },
  { name: 'Victoria Bliss', sector: 'Residential', source: 'videos' },
];
