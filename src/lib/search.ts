/**
 * Normalisation shared by the build (index text) and the browser (query), so "24 inch",
 * "24\"", "SE2426H" and "se-2426h" all find the same monitor. In the browser, number-only terms
 * match from the start of a word ("24" finds 24″ screens, not model "L22-4E").
 */
export function normalise(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[″"”“'’]/g, ' ')
    .replace(/-/g, '')
    .replace(/[^a-z0-9.+ ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
