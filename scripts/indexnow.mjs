/**
 * IndexNow: tells Bing, Yandex, Seznam, Naver and other IndexNow engines that the site's pages
 * are new or changed, so they recrawl them soon. Google does not use IndexNow.
 *
 *   npm run indexnow            → submits every URL in the live sitemap
 *   npm run indexnow -- <url>…  → submits only the given URLs
 *
 * The key is public by design: search engines check that /<key>.txt on the site holds it,
 * which proves the submission comes from the site's owner. Run it after a deploy is live.
 */
const SITE = 'https://www.radhekrishnacomputers.in';
const KEY = '0f35096af8c535edae419f3379de1b8d';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const host = new URL(SITE).host;
const keyLocation = `${SITE}/${KEY}.txt`;

async function text(url) {
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res.text();
}

const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);

async function sitemapUrls() {
  const index = await text(`${SITE}/sitemap-index.xml`);
  const urls = [];
  for (const sitemap of locs(index)) urls.push(...locs(await text(sitemap)));
  return [...new Set(urls)];
}

async function main() {
  // The key file must be live first, or every engine rejects the submission.
  const served = (await text(keyLocation)).trim();
  if (served !== KEY) throw new Error(`${keyLocation} does not hold the key yet. Deploy first.`);

  const args = process.argv.slice(2);
  const urlList = (args.length ? args : await sitemapUrls()).filter((u) => new URL(u).host === host);
  if (!urlList.length) throw new Error('No URLs to submit.');

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: KEY, keyLocation, urlList }),
  });

  // 200 = accepted, 202 = accepted and key check pending. Anything else is a failure.
  if (res.status === 200 || res.status === 202) {
    console.log(`IndexNow: submitted ${urlList.length} URL(s) — HTTP ${res.status}.`);
  } else {
    throw new Error(`HTTP ${res.status} ${await res.text()}`);
  }
}

// Set exitCode instead of throwing, so Node exits cleanly (an uncaught throw after fetch can crash Node on Windows).
main().catch((err) => {
  console.error(`IndexNow: ${err.message}`);
  process.exitCode = 1;
});
