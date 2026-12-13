/**
 * CCTV page content. Every project detail is read from the on-screen captions of the client's
 * own installation videos (assets/Videos/CCTV). Client names, sites and towns are withheld on
 * the site, and the clips were cropped to remove live camera feeds.
 */
import type { VideoKey } from './media';

export interface Project {
  id: string;
  video: VideoKey;
  /** Sector-level description only. */
  title: string;
  cameras?: number;
  summary: string;
  scope: string[];
  brands?: string[];
  source: string;
}

export const projects: Project[] = [
  {
    id: 'industrial',
    video: 'cctvIndustrial',
    title: 'Industrial plant',
    cameras: 64,
    summary: 'Dome and bullet HD cameras across production, packing, corridors, the mezzanine and perimeter walls.',
    scope: ['Column- and girder-mounted dome and bullet cameras', 'Corridor, entry and clean-room corner coverage', 'Junction boxes and a network rack installed'],
    source: 'Video-6764 captions',
  },
  {
    id: 'factory',
    video: 'cctvFactory',
    title: 'Factory',
    cameras: 14,
    summary: 'IP cameras inside and out, recording around the clock on a network video recorder.',
    scope: ['Dome and wide-angle cameras over the production floor', 'Bullet cameras on the gates and perimeter, with built-in IR for low light', 'Switch and NVR racked; all 14 cameras live on one screen'],
    brands: ['CP Plus'],
    source: 'Video-16476 captions',
  },
  {
    id: 'building',
    video: 'cctvBuilding',
    title: 'Residential tower with shops',
    cameras: 16,
    summary: 'Entrances, lobby, passages, parking, the shopfronts and the lifts — all on one screen.',
    scope: ['Bullet cameras at the building corners covering the shopfronts and road', 'Dome cameras inside the lifts', 'All 16 cameras viewable together on one screen'],
    brands: ['Hikvision'],
    source: 'Video-82925 captions',
  },
  {
    id: 'office',
    video: 'cctvOffice',
    title: 'Office fit-out',
    summary: 'CCTV, intercom, Wi-Fi and networking delivered as one project.',
    scope: ['Dome cameras covering cabins, workstations and passages', 'Wall-mounted network racks, patch panel and structured cabling', 'Ceiling-mounted mesh Wi-Fi access points and a cabin intercom system'],
    brands: ['CP Plus'],
    source: 'Video-4843 captions',
  },
  {
    id: 'residence',
    video: 'cctvResidence',
    title: 'Private residence',
    cameras: 10,
    summary: 'Round-the-clock coverage of a bungalow’s boundary walls and entrances.',
    scope: ['Ten cameras around the property', 'Router and Wi-Fi access point across the property'],
    source: 'Video-88538 captions',
  },
];

export interface Equipment {
  id: 'dome' | 'bullet' | 'ip' | 'nvr' | 'monitor' | 'rack';
  title: string;
  body: string;
  link?: { href: string; label: string };
}

export const equipment: Equipment[] = [
  { id: 'dome', title: 'Dome cameras', body: 'Discreet ceiling and wall cameras for lobbies, cabins, corridors and lifts.' },
  { id: 'bullet', title: 'Bullet cameras', body: 'For gates, perimeters, shopfronts and roads — with built-in infrared for low light.' },
  { id: 'ip', title: 'IP cameras', body: 'Network cameras that record over structured cabling — what we fit on factory sites.' },
  { id: 'nvr', title: 'Network video recorders', body: 'Every camera recording around the clock, with all of them live on one screen.' },
  {
    id: 'monitor',
    title: 'Surveillance monitors',
    body: 'Dedicated viewing screens from 22″ to 32″, from our current list.',
    link: { href: '/products/monitors-displays?brand=Hikvision%2CDahua', label: 'See monitors' },
  },
  { id: 'rack', title: 'Racks, switches & cabling', body: 'Network racks, switches, patch panels and tidy cable runs that keep the system dependable.' },
];

export const process: { title: string; body: string }[] = [
  { title: 'Site survey', body: 'We walk the premises with you — entrances, perimeter, blind spots, and where the recordings will be watched.' },
  { title: 'Camera plan', body: 'Each position is chosen for what it has to see, with the right camera type for indoors or out.' },
  { title: 'Cabling & installation', body: 'Our own team runs the cabling, mounts the cameras and sets up the rack and recorder.' },
  { title: 'Checked live', body: 'Every camera is checked on screen and recording before we hand the system over.' },
  { title: 'Support', body: 'A one-to-two-hour response once a complaint is logged, and annual maintenance contracts to keep it running.' },
];

/** Brands seen in the installation footage. Not a partnership claim. */
export const cctvBrands = ['CP Plus', 'Hikvision'];
