/**
 * Company content. Every statement is sourced from the client's company profile (page noted)
 * or their project videos. Rewritten for the web, but nothing added.
 */

/** Profile p.2 — the company's stated philosophy. */
export const philosophy =
  'We deliver not just the hardware box, but the complete hardware and software solution the customer actually needs.';

export interface Fact {
  value: number;
  /** Shown after the number, e.g. "+" or " hr". */
  suffix?: string;
  prefix?: string;
  label: string;
  note: string;
  /** Animate a count-up. Off for ranges, where counting would misrepresent the figure. */
  count?: boolean;
}

/** Figures for the credibility section. All verified; see notes. */
export const facts: Fact[] = [
  { value: 18, label: 'Years in business', note: 'Company profile', count: true },
  { value: 20, suffix: '+', label: 'Years of founder experience', note: 'Manoj S. Gupta — Microsoft Certified, CCNA', count: true },
  { value: 2, prefix: '1–', suffix: ' hr', label: 'Response from a logged complaint', note: 'Support commitment, company profile' },
  { value: 64, label: 'Cameras on a single industrial site', note: 'One of our completed installations', count: true },
];

export interface Service {
  title: string;
  body: string;
  /** Page or section with more on this service. */
  href?: string;
  hrefLabel?: string;
}

/** Profile p.6 — the nine listed services, in the profile's order, plus data recovery (p.5, client request). */
export const services: Service[] = [
  { title: 'Hardware repair & replacement', body: 'Diagnosis, repair and like-for-like replacement of failed components in desktops, laptops and printers.' },
  { title: 'Data recovery', body: 'Quick and affordable recovery at low cost — lost files brought back from hard drives, SSDs, pen drives and memory cards.', href: '/services#data-recovery', hrefLabel: 'More on data recovery' },
  { title: 'PC upgrades', body: 'More memory, faster SSD storage, new graphics or a new cabinet — extending the life of a machine you already own.' },
  { title: 'Network debugging', body: 'Tracing slow, dropping or unreachable connections back to the cable, switch, router or setting at fault.' },
  { title: 'Network support', body: 'Ongoing care for office networks: devices added, users moved, connectivity kept up.' },
  { title: 'Software & hardware installation', body: 'Operating systems, business software, printers and peripherals set up and configured correctly the first time.' },
  { title: 'CCTV sales & service', body: 'Surveying, supplying, installing and maintaining camera systems for homes, offices, buildings and factories.' },
  { title: 'On-call service', body: 'An engineer on site when something stops working, not a ticket in a queue.' },
  { title: 'Annual Maintenance Contracts', body: 'Scheduled upkeep for your computers and accessories under one yearly agreement.' },
  { title: 'Troubleshooting', body: 'Methodical diagnosis of software and hardware faults, from start-up errors to intermittent crashes.' },
];

/** Profile p.6 & p.8 — support commitments. */
export const support = [
  'A response within one to two hours of a complaint being logged.',
  'Manufacturer warranty of one or three years, as applicable, bundled with the products we supply.',
  'Site and telephone support — and, where needed, a full-time resident engineer at your premises.',
];

/** Profile p.12 — sectors served. */
export const sectors = [
  'Hospitality',
  'Schools',
  'Residential',
  'Real estate',
  'Industrial',
  'Banking & finance',
  'Transportation',
  'Energy',
];

export interface Strength {
  title: string;
  body: string;
}

/** Why choose us — each point traceable to the profile. */
export const strengths: Strength[] = [
  {
    title: 'Led by a certified engineer',
    body: 'The founder, Manoj S. Gupta, is a Microsoft Certified, CCNA-qualified engineer with more than twenty years in the industry — and still close to the work.',
  },
  {
    title: 'One team for the whole job',
    body: 'Computers, printers, networking, CCTV, biometrics, access control and intercoms from the same people, so nothing falls between two vendors.',
  },
  {
    title: 'Support that turns up',
    body: 'A one-to-two-hour response once a complaint is logged, site and telephone support, and a resident engineer when a business needs one on the premises.',
  },
  {
    title: 'A team that stays',
    body: 'Our IT manager has fifteen years of experience; our system administrator has been with us for twelve, our support engineer for ten.',
  },
  {
    title: 'Discreet with your information',
    body: 'We do not disclose information about our clients to anyone, and we use what you share only for the job you gave us.',
  },
];

/** Security capabilities — profile p.9/p.11 and the installation videos. */
export const securityCapabilities = [
  { title: 'CCTV installation', body: 'Dome, bullet and IP cameras planned around your entrances, perimeter and working areas.' },
  { title: 'Recording & monitoring', body: 'Network video recorders that keep every camera recording, with a live view of all of them on one screen.' },
  { title: 'Networking & Wi-Fi', body: 'Structured cabling, network racks, switches and ceiling access points that keep cameras and offices online.' },
  { title: 'Access control', body: 'Controlled entry for doors and premises.' },
  { title: 'Biometric attendance', body: 'Biometric attendance machines for offices, schools and factories.' },
  { title: 'Intercom & EPABX', body: 'Desk-to-desk and cabin intercoms and office telephone exchanges.' },
];

export interface ServiceGroup {
  id: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  items: (Service & { href?: string })[];
}

const svc = (title: string) => {
  const s = services.find((x) => x.title === title);
  if (!s) throw new Error(`Unknown service: ${title}`);
  return s;
};

/**
 * Services page grouping. The nine profile services (p.6) plus the profile's solution areas:
 * data recovery (p.5), network design & cabling (p.7), telecom and non-IT security (p.5).
 */
export const serviceGroups: ServiceGroup[] = [
  {
    id: 'computers',
    title: 'Computers & printers',
    summary: 'Desktops, laptops, servers and printers — repaired, upgraded and set up at our service desk or on your premises.',
    image: 'shop/technician',
    imageAlt: 'A Radhe Krishna technician working on an opened machine at the service desk.',
    items: [
      svc('Hardware repair & replacement'),
      svc('PC upgrades'),
      svc('Software & hardware installation'),
      svc('Troubleshooting'),
      svc('Data recovery'),
    ],
  },
  {
    id: 'networks',
    title: 'Networks & Wi-Fi',
    summary: 'Designed, cabled and looked after for offices, institutions and industrial sites.',
    image: 'installations/network-rack',
    imageAlt: 'A wall-mounted network rack, with cabling run neatly along the wall above it.',
    items: [
      { title: 'Network design & cabling', body: 'Layout, structured cabling, routing, switching and wireless coverage planned for the building.' },
      svc('Network debugging'),
      svc('Network support'),
    ],
  },
  {
    id: 'security',
    title: 'Security & office systems',
    summary: 'Cameras, entry control, attendance and office communication from the same team that runs your network.',
    image: 'installations/lift-dome',
    imageAlt: 'A dome camera installed inside a lift.',
    items: [
      { ...svc('CCTV sales & service'), href: '/cctv-security', hrefLabel: 'See CCTV & security' },
      { title: 'Access control & biometric attendance', body: 'Controlled entry for doors and premises, and biometric attendance machines for staff.' },
      { title: 'Intercom, EPABX & telephone lines', body: 'Cabin and desk intercoms, office telephone exchanges and telephone line work.' },
    ],
  },
  {
    id: 'care',
    title: 'Ongoing care',
    summary: 'For businesses that can’t afford to wait: someone who already knows your setup, on call.',
    image: 'shop/service-counter',
    imageAlt: 'Staff at the service counter inside the Radhe Krishna store.',
    items: [
      svc('On-call service'),
      svc('Annual Maintenance Contracts'),
      { title: 'Resident engineer', body: 'Where a business needs it, a full-time engineer based at your premises.' },
    ],
  },
];

/** Team — company profile p.12, names published at the client's request.
 *  Rupesh Gupta is shown with the proprietors (business.coProprietor), not here. */
export const team: { name: string; role: string; tenure?: string }[] = [
  { name: 'Amit Sharma', role: 'System administrator', tenure: 'With us for 12 years' },
  { name: 'Monu Gupta', role: 'Technical support engineer', tenure: 'With us for 10 years' },
  { name: 'Vaishali Suryavanshi', role: 'Manager, accounts & audit', tenure: 'With us for 7 years' },
  { name: 'Namrata Sutar', role: 'Billing & accounts executive' },
];

/** Profile p.2 — what the company does, in its own terms. */
export const about =
  'Complete, end-to-end solutions in computers, networking, IT, security cameras, access control and biometrics — and Annual Maintenance Contracts for computers and accessories, for businesses that depend on them.';
