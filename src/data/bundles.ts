/**
 * Enquiry-based combinations. Each one is assembled only from product lines in the stock list
 * and services named in the company profile (p.6) — no package prices, no fixed contents.
 */
import type { CategorySlug } from './categories';

export interface Bundle {
  id: string;
  name: string;
  summary: string;
  /** What the combination is built from. */
  includes: string[];
  /** Catalogue categories the bundle draws on (for cross-links). */
  categories: CategorySlug[];
  /** Questions that tailor the WhatsApp message. */
  ask: string;
  href?: string;
}

export const bundles: Bundle[] = [
  {
    id: 'pc-upgrade',
    name: 'PC Upgrade Combo',
    summary: 'Give a slow machine a second life instead of replacing it.',
    includes: ['Memory (RAM) upgrade', 'SSD storage', 'Graphics card or a new cabinet, where it helps', 'Fitted and set up by our technicians'],
    categories: ['laptops-desktops'],
    ask: 'My current PC is: (model / processor / RAM). I mainly use it for:',
  },
  {
    id: 'office-pc',
    name: 'Office PC Setup',
    summary: 'Workstations ready for the desk: computer, screen, printer and software.',
    includes: ['Laptop or desktop', 'Monitor from our current list', 'Ink-tank or laser printer', 'Software and hardware installation'],
    categories: ['laptops-desktops', 'monitors-displays', 'printers'],
    ask: 'Number of workstations: \nPrinting needs (colour / mono, volume): ',
  },
  {
    id: 'cctv',
    name: 'CCTV Package',
    summary: 'Cameras, recording and a viewing screen, planned around your property.',
    includes: ['Dome, bullet or IP cameras', 'Network video recorder', 'Surveillance monitor', 'Cabling and installation by our team'],
    categories: ['cctv-surveillance', 'monitors-displays'],
    ask: 'Property type: \nApproximate number of cameras: ',
    href: '/cctv-security#quote',
  },
  {
    id: 'networking',
    name: 'Networking Setup',
    summary: 'Wired and Wi-Fi networks for offices, institutions and factories.',
    includes: ['Structured cabling', 'Network rack and switches', 'Router and ceiling access points', 'Ongoing network support'],
    categories: ['networking'],
    ask: 'Premises type and size: \nApproximate number of users / devices: ',
  },
];
