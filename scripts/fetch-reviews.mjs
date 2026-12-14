/**
 * Google reviews → src/data/reviews.json, via the Places API (New).
 *
 * Runs before `dev` and `build` (npm pre-scripts). Needs GOOGLE_PLACES_API_KEY in the environment
 * (or in a local .env file). Without a key, or if Google answers with an error, the existing
 * reviews.json is kept untouched, so a build never fails because of reviews.
 *
 * Cost control: a fresh file (younger than MAX_AGE_HOURS) is reused instead of calling Google,
 * unless run with --force. Production refreshes once a day through a scheduled rebuild.
 *
 * README → "Google reviews" explains how to create the key.
 */
import { readFile, writeFile } from 'node:fs/promises';

const OUT = 'src/data/reviews.json';
const MAX_AGE_HOURS = 12;
const SEARCH_QUERY = 'Radhe Krishna Computers & Security Solutions, Bhatia Chowk, Ulhasnagar';
const FORCE = process.argv.includes('--force');

try {
  process.loadEnvFile?.('.env');
} catch {
  // no .env file: fine
}
const key = process.env.GOOGLE_PLACES_API_KEY;

const current = JSON.parse(await readFile(OUT, 'utf8'));

if (!key) {
  console.log('reviews: no GOOGLE_PLACES_API_KEY, keeping existing reviews.json');
  process.exit(0);
}
const ageHours = current.fetchedAt ? (Date.now() - Date.parse(current.fetchedAt)) / 36e5 : Infinity;
if (!FORCE && ageHours < MAX_AGE_HOURS) {
  console.log(`reviews: fetched ${ageHours.toFixed(1)} h ago, reusing (use --force to refresh)`);
  process.exit(0);
}

const headers = { 'Content-Type': 'application/json', 'X-Goog-Api-Key': key };

async function google(url, init) {
  const res = await fetch(url, { ...init, headers: { ...headers, ...init.headers } });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${res.status} ${body?.error?.message ?? res.statusText}`);
  return body;
}

try {
  // 1. Place ID: from env, from the last run, or looked up once by name.
  let placeId = process.env.GOOGLE_PLACE_ID || current.placeId;
  if (!placeId) {
    const found = await google('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: { 'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress' },
      body: JSON.stringify({ textQuery: SEARCH_QUERY, regionCode: 'IN' }),
    });
    const place = found.places?.[0];
    if (!place) throw new Error(`no place found for "${SEARCH_QUERY}"`);
    placeId = place.id;
    console.log(`reviews: found place ${place.displayName?.text} — ${place.formattedAddress} (${placeId})`);
  }

  // 2. Rating, count and the (up to five) reviews Google selects as most relevant.
  const p = await google(`https://places.googleapis.com/v1/places/${placeId}?languageCode=en`, {
    method: 'GET',
    headers: { 'X-Goog-FieldMask': 'id,rating,userRatingCount,googleMapsUri,reviews' },
  });

  const reviews = (p.reviews ?? [])
    .filter((r) => (r.text?.text ?? r.originalText?.text ?? '').trim())
    .map((r) => ({
      author: r.authorAttribution?.displayName ?? 'Google user',
      authorUrl: r.authorAttribution?.uri ?? null,
      authorPhoto: r.authorAttribution?.photoUri ?? null,
      rating: r.rating ?? null,
      text: (r.text?.text ?? r.originalText?.text).trim(),
      publishTime: r.publishTime ?? null,
      translatedFrom: null,
      url: r.googleMapsUri ?? null,
    }));

  // Merge, never replace: the saved list is curated (best six first, staff reviews left out).
  // Reviews Google returns that aren't saved yet go in just after the six featured ones.
  const known = new Set(current.reviews.map((r) => r.author.toLowerCase()));
  const fresh = reviews.filter((r) => (r.rating ?? 0) >= 4 && !known.has(r.author.toLowerCase()));
  const merged = [...current.reviews.slice(0, 6), ...fresh, ...current.reviews.slice(6)];

  const next = {
    fetchedAt: new Date().toISOString(),
    placeId,
    rating: p.rating ?? current.rating,
    userRatingCount: p.userRatingCount ?? current.userRatingCount,
    googleMapsUri: p.googleMapsUri ?? current.googleMapsUri,
    reviews: merged,
  };
  // Google sometimes withholds review texts (e.g. for a project without access to them).
  if (!reviews.length) console.log('reviews: Google returned no review texts, keeping the saved ones');
  else console.log(`reviews: ${fresh.length} new 4★/5★ review(s) added`);
  await writeFile(OUT, JSON.stringify(next, null, 2) + '\n');
  console.log(`reviews: ${next.rating}★ from ${next.userRatingCount} reviews, ${next.reviews.length} saved`);
} catch (err) {
  console.warn(`reviews: Google request failed (${err.message}), keeping existing reviews.json`);
}
