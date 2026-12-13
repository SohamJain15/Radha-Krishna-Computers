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
  /** Second proprietor — confirmed by the owner (Dec 2026). Experience from profile p.12. */
  coProprietor: {
    name: 'Rupesh Gupta',
    role: 'IT manager',
    experienceYears: 15,
  },
  /** Years in business — confirmed by the owner as 18 (Dec 2026). */
  yearsInBusiness: 18,

  phones: [
    { display: '93218 20712', e164: '919321820712' },
    { display: '82371 59850', e164: '918237159850' },
  ] satisfies Phone[],

  /**
   * WhatsApp: 93218 20712 is the number on every project video end card.
   * ASSUMPTION pending client confirmation.
   */
  whatsapp: { display: '93218 20712', e164: '919321820712', confirmed: false },
  /** Service desk WhatsApp: repairs, data recovery, AMC and other service enquiries (client request). */
  serviceWhatsapp: { display: '82371 59850', e164: '918237159850' },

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
   * Address and map pin from the shop's Google Business listing (Dec 2026). This is the
   * "Koshi Niwas" address on the project videos; the profile's Pritam Apartment address is older.
   */
  locality: 'Bhatia Chowk, Ulhasnagar',
  region: 'Maharashtra',
  country: 'IN',
  address: {
    pending: false as const,
    street: 'Shop No. 1 & 2, Koshi Niwas, Near Fire Brigade, Bhatia Chowk',
    city: 'Ulhasnagar',
    postalCode: '421005',
  },

  hours: { pending: true as const },

  /** Google Maps listing. `cid` is the listing's customer id (works in maps.google.com/?cid=). */
  maps: {
    name: 'Radhe Krishna Computers & Security Solutions',
    cid: '8371451312168599832',
    lat: 19.2069201,
    lng: 73.1637201,
    /** Opens the listing (reviews, photos, directions) in Google Maps. */
    url: 'https://maps.google.com/?cid=8371451312168599832',
    /** Directions from the visitor's current location. */
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=19.2069201%2C73.1637201',
    /** Keyless embed of the listing. */
    embedUrl:
      'https://maps.google.com/maps?q=Radhe+Krishna+Computers+%26+Security+Solutions,+Bhatia+Chowk,+Ulhasnagar&z=17&output=embed',
  },
} as const;

export type Business = typeof business;
