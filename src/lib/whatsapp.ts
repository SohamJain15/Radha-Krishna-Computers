/**
 * WhatsApp is the primary enquiry channel. Every CTA on the site gets its link from here, so
 * messages stay consistent and correctly URL-encoded. Each builder has a `…Message` form (the
 * plain text, for checks and previews) and a URL form.
 *
 * The number comes from src/data/business.ts (still awaiting client confirmation).
 * Safe to import in client scripts: at runtime it only pulls in business.ts.
 */
import { business } from '@/data/business';
import type { Product, Variant } from '@/data/products';
import type { Bundle } from '@/data/bundles';

export function whatsappUrl(message: string, number: string = business.whatsapp.e164): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message.trim())}`;
}

const GREETING = `Hello ${business.shortName},`;

/** Visitor-typed text: one line, trimmed, bounded. */
export function clean(text: string | undefined, max = 120): string {
  return (text ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

/** Joins blocks with blank lines; a block may be several lines. Empty blocks are dropped. */
function compose(...blocks: (string | string[] | false | undefined)[]): string {
  return blocks
    .filter((b): b is string | string[] => Boolean(b && b.length))
    .map((b) => (Array.isArray(b) ? b.join('\n') : b))
    .join('\n\n');
}

// ---- General ---------------------------------------------------------------------------------

export const generalEnquiryMessage = () =>
  `${GREETING} I found you through your website and would like to make an enquiry.`;
export const generalEnquiry = () => whatsappUrl(generalEnquiryMessage());

/** "Ask about this" on a listed service. */
export const serviceEnquiryMessage = (service: string) =>
  `${GREETING} I'd like help with ${clean(service, 80).toLowerCase() || 'a service'}. Could you tell me how you can help and what it would involve?`;
export const serviceEnquiry = (service: string) => whatsappUrl(serviceEnquiryMessage(service));

export const amcEnquiryMessage = () =>
  `${GREETING} I'd like to know about an Annual Maintenance Contract for our computers and equipment. Could you share the details?`;
export const amcEnquiry = () => whatsappUrl(amcEnquiryMessage());

/** Contact page message builder. All fields optional; only what is filled in is sent. */
export interface ContactEnquiry {
  name?: string;
  topic?: string;
  message?: string;
}
export function contactEnquiryMessage(e: ContactEnquiry = {}): string {
  const name = clean(e.name, 60);
  const topic = clean(e.topic, 60);
  const message = (e.message ?? '').trim().slice(0, 600);
  return compose(
    `${GREETING}${name ? ` this is ${name}.` : ''} ${topic ? `I'm getting in touch about: ${topic}.` : 'I would like to make an enquiry.'}`,
    message,
  );
}
export const contactEnquiry = (e: ContactEnquiry = {}) => whatsappUrl(contactEnquiryMessage(e));

// ---- Products --------------------------------------------------------------------------------

export function productEnquiryMessage(product: Product, variant?: Variant): string {
  const v = variant ?? product.variants[0];
  const details = [`Product: ${product.name}`, `Brand: ${product.brand}`];
  if (v && product.variants.length > 1) details.push(`Variant: ${v.label}`);
  if (v?.model && !product.name.includes(v.model)) details.push(`Model: ${v.model}`);
  return compose(
    `${GREETING} I'd like to enquire about:`,
    details,
    'Could you share the current price and whether it is available?',
  );
}
export const productEnquiry = (product: Product, variant?: Variant) =>
  whatsappUrl(productEnquiryMessage(product, variant));

export const categoryEnquiryMessage = (categoryName: string) =>
  `${GREETING} I'm looking for ${categoryName.toLowerCase()}. Could you share the options you have and current prices?`;
export const categoryEnquiry = (categoryName: string) => whatsappUrl(categoryEnquiryMessage(categoryName));

/** Catalogue search with no results: ask whether it can be sourced. */
export const sourcingEnquiryMessage = (wanted: string) =>
  `${GREETING} I'm looking for ${clean(wanted, 80) || 'a product'}. Is it something you can supply? Could you share the price?`;
export const sourcingEnquiry = (wanted: string) => whatsappUrl(sourcingEnquiryMessage(wanted));

export function bundleEnquiryMessage(bundle: Bundle): string {
  return compose(
    `${GREETING} I'm interested in a ${bundle.name}.`,
    bundle.ask,
    'Could you suggest options and share current prices?',
  );
}
export const bundleEnquiry = (bundle: Bundle) => whatsappUrl(bundleEnquiryMessage(bundle));

// ---- CCTV ------------------------------------------------------------------------------------

export interface CctvEnquiry {
  property?: string;
  cameras?: string;
  coverage?: string;
  installation?: string;
  location?: string;
  notes?: string;
}

const NOT_SAID = 'Not specified';

/**
 * Structured CCTV enquiry (brief: property type, camera count, indoor/outdoor, installation,
 * location). Asks for advice and a quotation; never states a price.
 */
export function cctvEnquiryMessage(e: CctvEnquiry = {}): string {
  const notes = clean(e.notes, 300);
  return compose(
    `${GREETING} I'd like a quotation for a CCTV system.`,
    [
      `Property: ${clean(e.property) || NOT_SAID}`,
      `Approx. cameras: ${clean(e.cameras) || NOT_SAID}`,
      `Coverage: ${clean(e.coverage) || NOT_SAID}`,
      `Installation: ${clean(e.installation) || NOT_SAID}`,
      `Location: ${clean(e.location, 80) || NOT_SAID}`,
    ],
    notes && `Notes: ${notes}`,
    'Could you advise on a suitable setup and arrange a site visit if needed?',
  );
}
export const cctvEnquiry = (e: CctvEnquiry = {}) => whatsappUrl(cctvEnquiryMessage(e));

export const siteVisitMessage = () =>
  `${GREETING} I'd like to discuss CCTV for my property. Could someone visit to assess it?`;
export const siteVisitEnquiry = () => whatsappUrl(siteVisitMessage());
