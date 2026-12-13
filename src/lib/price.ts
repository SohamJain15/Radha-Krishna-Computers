import type { Product } from '@/data/products';

/**
 * Price display policy — one switch for the whole site.
 * 'enquiry'    — no figures shown. Current setting: whether the stock-list figures are selling
 *                prices or purchase costs is unconfirmed.
 * 'indicative' — show the stock-list figure (or the range across variants) marked "indicative",
 *                once the client confirms the figures are selling prices.
 */
export const PRICE_DISPLAY = 'enquiry' as 'enquiry' | 'indicative';

export const PRICE_NOTE = 'Prices change with the market — message us for today’s price and availability.';

/** Shown wherever a figure could appear: no live stock, no fixed price. */
export const PRICE_DISCLAIMER =
  PRICE_DISPLAY === 'indicative'
    ? 'Prices shown are indicative and include GST. They move with the market, so please confirm the exact price and availability with us before buying.'
    : 'We don’t publish fixed prices because they move with the market. Message us for today’s price and to check availability.';

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export function priceLabel(amount?: number): string {
  if (PRICE_DISPLAY === 'enquiry' || amount == null) return 'Price on enquiry';
  return `${inr.format(amount)} · indicative`;
}

/** A product's price line: a single figure or the range across its variants. */
export function productPriceLabel(product: Product): string {
  const amounts = product.variants.map((v) => v.stockListPriceInr).filter((n): n is number => n != null);
  if (PRICE_DISPLAY === 'enquiry' || !amounts.length) return 'Price on enquiry';
  const lo = Math.min(...amounts);
  const hi = Math.max(...amounts);
  return lo === hi ? `${inr.format(lo)} · indicative` : `${inr.format(lo)} – ${inr.format(hi)} · indicative`;
}
