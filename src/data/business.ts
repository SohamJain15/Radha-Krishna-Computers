/**
 * Single source of truth for business facts.
 * Every value here is taken from the client's company profile or their own videos.
 * Anything marked `pending` is unconfirmed: components must not display it until it is filled in.
 */

export interface Phone {
  display: string;
  /** E.164 without "+" — used for tel: and wa.me links. */
  e164: string;
}

export const business = {
  legalName: 'Radhe Krishna Computers & Security Solutions LLP',
  /** As written on the client's logo and shop signboard. */
  displayName: 'Radhe Krishna',
  descriptor: 'Computers & Security Solutions',
  shortName: 'Radhe Krishna Computers',

  founder: {
    name: 'Manoj S. Gupta',
    credentials: 'Microsoft Certified, CCNA',
    experienceYears: 20, // "over 20 years of experience" — company profile p.3
  },
  /** "15 Years" badge — company profile p.3. Profile date not yet confirmed. */
  yearsInBusiness: 15,

  phones: [
    { display: '93218 20712', e164: '919321820712' },
    { display: '82371 59850', e164: '918237159850' },
  ] satisfies Phone[],

  /**
   * WhatsApp: 93218 20712 is the number on every project video end card.
   * ASSUMPTION pending client confirmation.
   */
  whatsapp: { display: '93218 20712', e164: '919321820712', confirmed: false },

  emails: {
    sales: 'sales@radhekrishnacomputers.in',
    accounts: 'accounts@radhekrishnacomputers.in',
    admin: 'admin@radhekrishnacomputers.in',
    general: 'radhekrishnacomputer@ymail.com',
  },

  /** Supplied by the client (Stage 7). */
  social: {
    instagram: { handle: 'radhekrishna_computer', url: 'https://www.instagram.com/radhekrishna_computer/' },
  },

  /**
   * Address is in conflict between sources (see docs/STAGE-1-INVENTORY-AND-PLAN.md §5):
   *  - profile:  Shop No. 11, Pritam Apartment, Near Bhatia Hospital, Bhatia Chowk, Ulhasnagar 421 0005
   *  - videos:   Koshi Niwas, Shop No. 1 & 2, Near Bhatia Chowk, Ulhasnagar 421004
   * Only the locality common to both is used until the client confirms.
   */
  locality: 'Bhatia Chowk, Ulhasnagar',
  region: 'Maharashtra',
  country: 'IN',
  address: { pending: true as const, street: null, postalCode: null },

  hours: { pending: true as const },
  mapsUrl: { pending: true as const },
} as const;

export type Business = typeof business;
