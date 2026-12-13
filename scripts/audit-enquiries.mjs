#!/usr/bin/env node
/**
 * Enquiry audit — run after `npm run build`:  npm run audit:enquiries
 *
 * 1. Every wa.me link in dist/ (href and data-href): correct number, a real message, encoded
 *    exactly as encodeURIComponent would, nothing like "undefined" in the text, opens in a new
 *    tab with rel="noopener" and the screen-reader hint.
 * 2. Every tel: link points at one of the business numbers.
 * 3. The message builders themselves, including the CCTV enquiry (not yet on a page): each
 *    required field present, visitor text cleaned, URL round-trips.
 *
 * esbuild ships with Astro; it bundles src/lib/whatsapp.ts (resolving the @/ alias from
 * tsconfig) so the real builders are tested, not a copy.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const failures = [];
const fail = (where, msg) => failures.push(`${where}: ${msg}`);

// ---- Business numbers (source of truth) -------------------------------------------------------
const businessSrc = readFileSync(join(root, 'src/data/business.ts'), 'utf8');
const waNumber = businessSrc.match(/whatsapp:\s*\{[^}]*e164:\s*'(\d+)'/)?.[1];
const phones = [...businessSrc.matchAll(/\{\s*display:[^}]*e164:\s*'(\d+)'\s*\}/g)].map((m) => m[1]);
const serviceWaNumber = businessSrc.match(/serviceWhatsapp:\s*\{[^}]*e164:\s*'(\d+)'/)?.[1];
if (!waNumber || !serviceWaNumber) throw new Error('Could not read the WhatsApp numbers from src/data/business.ts');
const waNumbers = [waNumber, serviceWaNumber];

// ---- 1 & 2: built pages ----------------------------------------------------------------------
const htmlFiles = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? htmlFiles(p) : p.endsWith('.html') ? [p] : [];
  });

const unescape = (s) =>
  s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const messages = new Map(); // text -> first page seen
let linkCount = 0;
let telCount = 0;
let pages;
try {
  pages = htmlFiles(dist);
} catch {
  console.error('No dist/ folder — run `npm run build` first.');
  process.exit(1);
}

for (const file of pages) {
  const page = '/' + relative(dist, file).replace(/\\/g, '/').replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');

  for (const m of html.matchAll(/<a\b[^>]*>/g)) {
    const tag = m[0];
    const href = tag.match(/\shref="([^"]*)"/)?.[1];
    if (!href) continue;
    if (href.startsWith('https://wa.me/')) {
      if (!/\starget="_blank"/.test(tag)) fail(page, `WhatsApp link without target="_blank"`);
      if (!/\srel="[^"]*noopener/.test(tag)) fail(page, `WhatsApp link without rel="noopener"`);
      if (!/\saria-describedby="wa-hint"/.test(tag)) fail(page, `WhatsApp link without aria-describedby="wa-hint"`);
    }
    if (href.startsWith('tel:')) {
      telCount++;
      const n = href.replace(/^tel:\+?/, '');
      if (!phones.includes(n)) fail(page, `tel: link to an unknown number ${n}`);
    }
  }

  const urls = [...html.matchAll(/(?:href|data-href)="(https:\/\/wa\.me\/[^"]*)"/g)].map((m) => unescape(m[1]));
  if (urls.length && !html.includes('id="wa-hint"')) fail(page, 'WhatsApp links but no #wa-hint element');

  for (const raw of urls) {
    linkCount++;
    let url;
    try {
      url = new URL(raw);
    } catch {
      fail(page, `unparseable URL ${raw.slice(0, 60)}`);
      continue;
    }
    const number = url.pathname.slice(1);
    if (!waNumbers.includes(number)) fail(page, `wrong number ${number}`);
    const encoded = raw.split('?text=')[1] ?? '';
    const text = url.searchParams.get('text') ?? '';
    if (!text) fail(page, 'empty message');
    if (encodeURIComponent(text) !== encoded) fail(page, `message not encoded with encodeURIComponent: ${text.slice(0, 50)}`);
    if (!text.startsWith('Hello Radhe Krishna Computers,')) fail(page, `unexpected opening: ${text.slice(0, 50)}`);
    if (/\b(undefined|null|NaN)\b|\[object/.test(text)) fail(page, `placeholder leaked into message: ${text.slice(0, 80)}`);
    if (raw.length > 2000) fail(page, `URL is ${raw.length} characters`);
    if (!messages.has(text)) messages.set(text, page);
  }
}

// ---- 3: the builders themselves -------------------------------------------------------------
const bundled = await build({
  entryPoints: [join(root, 'src/lib/whatsapp.ts')],
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  write: false,
  tsconfig: join(root, 'tsconfig.json'),
  logLevel: 'silent',
});
const wa = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`);

const expect = (cond, msg) => cond || fail('builders', msg);
const full = wa.cctvEnquiryMessage({
  property: 'Factory / warehouse',
  cameras: '17–32',
  coverage: 'Both indoor and outdoor',
  installation: 'Yes — supply and install',
  location: '  Ulhasnagar   3\n& Ambernath ',
  notes: 'Gate + loading bay; night vision?',
});
for (const label of ['Property: Factory / warehouse', 'Approx. cameras: 17–32', 'Coverage: Both indoor and outdoor', 'Installation: Yes — supply and install', 'Location: Ulhasnagar 3 & Ambernath', 'Notes: Gate + loading bay; night vision?']) {
  expect(full.includes(label), `CCTV message missing "${label}"`);
}
expect(!/₹|\bRs\b|price of/i.test(full), 'CCTV message must not state a price');
const empty = wa.cctvEnquiryMessage({});
expect((empty.match(/Not specified/g) ?? []).length === 5, 'unanswered CCTV fields should read "Not specified"');
expect(!empty.includes('Notes:'), 'empty notes should be omitted');
expect(wa.cctvEnquiryMessage({ location: 'x'.repeat(500) }).includes('x'.repeat(80) + '\n'), 'location should be capped at 80 characters');
const cctvUrl = wa.cctvEnquiry({ location: 'Kalyan (W) #12 & "Shop"' });
expect(new URL(cctvUrl).searchParams.get('text') === wa.cctvEnquiryMessage({ location: 'Kalyan (W) #12 & "Shop"' }), 'CCTV URL does not round-trip');
expect(wa.sourcingEnquiryMessage('   ').includes('looking for a product'), 'blank sourcing search should fall back to "a product"');

// Contact page builder: empty, partial and full forms; multi-line messages keep their lines.
expect(wa.contactEnquiryMessage({}) === 'Hello Radhe Krishna Computers, I would like to make an enquiry.', 'empty contact message is wrong');
const contactFull = wa.contactEnquiryMessage({ name: '  Priya  ', topic: 'Repair or service', message: 'Line one\nLine two & "three"' });
expect(contactFull.startsWith('Hello Radhe Krishna Computers, this is Priya. I\'m getting in touch about: Repair or service.'), 'contact greeting is wrong');
expect(contactFull.endsWith('Line one\nLine two & "three"'), 'contact message body should keep its lines');
expect(new URL(wa.contactEnquiry({ message: contactFull })).searchParams.get('text') !== null, 'contact URL has no text');
expect(wa.contactEnquiryMessage({ message: 'x'.repeat(2000) }).length < 700, 'contact message should be capped');
expect(!/undefined|null/.test(wa.serviceEnquiryMessage('') + wa.amcEnquiryMessage()), 'service/AMC message contains undefined');

// ---- Report ---------------------------------------------------------------------------------
console.log(`Pages scanned:            ${pages.length}`);
console.log(`WhatsApp links checked:   ${linkCount} (${messages.size} distinct messages)`);
console.log(`tel: links checked:       ${telCount}`);
console.log(`WhatsApp number:          +${waNumber}`);
console.log('\nSample CCTV enquiry:\n' + full.replace(/^/gm, '  │ '));
if (failures.length) {
  console.error(`\n✗ ${failures.length} problem(s):`);
  for (const f of failures.slice(0, 50)) console.error('  - ' + f);
  process.exit(1);
}
console.log('\n✓ All enquiry links and message builders passed.');
