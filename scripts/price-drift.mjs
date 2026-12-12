/**
 * Price drift — does every live page still show the backend's fare TODAY?
 *
 *   npm run prices:drift                                   (the live site, Amplify default URL)
 *   BASE_URL=https://ghoomorajasthan.com npm run prices:drift
 *   BASE_URL=http://localhost:3300 API_URL=https://api.hellomycabs.com/api/v1 npm run prices:drift
 *
 * Why it exists (12 Dec 2026): the backend fares changed on 8 Dec, but the pages built on
 * 28 Nov still showed the old ones four days later — /cab/jaipur-to-delhi ₹2,800 against
 * ₹3,200 in the API, /cab/kota-to-delhi ₹6,150 against ₹5,650. On Amplify the pages' 24 h
 * `revalidate` refreshed nothing (x-nextjs-cache HIT/STALE, the 28 Nov HTML), and a restored
 * .next/cache/fetch-cache can feed a new build yesterday's API answers. The daily rebuild
 * (.github/workflows/rebuild-daily.yml) is what refreshes the fares; this script proves it did.
 *
 * `fares:check` compares a sample of 15 fare tables; this covers EVERY route page (English and
 * Hindi) and every place page with a day-in-town table, and every spot on a route page where
 * a fare is printed:
 *   · the fare table (data-fare="oneway": each car's data-rupees) = the API's `total` per car;
 *   · the "from ₹X" under the H1, the "from ₹X" in the meta description and the JSON-LD
 *     Offer price = the cheapest of those cars (lib/fares.ts `cheapest`);
 *   · any ₹ in the <title> = that cheapest fare (route titles carry none today);
 *   · the round trip's data-rupees = the cheapest non-van round-trip fare (RoutePage.tsx);
 *   · a page saying "fare on WhatsApp" while the API has a fare, or the reverse;
 *   · place pages: the day-in-town table (data-fare="local") = /fare/local `baseFareRupees`.
 * The expected figures are read from the API the same way the pages read them
 * (lib/route-fares.ts): Hello My Cab's routes from /fares/all, Ghoomo's own roads from
 * /fare/oneway and /fare/roundtrip. Nothing is hard-coded. Exits 1 on any mismatch.
 * Reads only: public pages and the public API.
 */
import { pathToFileURL } from 'node:url';

const VANS = (key) => key.startsWith('tt_') || key === 'urbania';
const num = (s) => Number(String(s).replace(/[^\d]/g, ''));
const RUPEES = /₹\s?([\d,]+)/;

/** What the API says a route page must show. Pure; mirrors lib/fares.ts onewayView/roundtripView/cheapest. */
export function expectedRoute(oneway, roundtrip) {
  const cars = (oneway?.vehicles ?? []).filter((v) => typeof v.total === 'number' && v.total > 0);
  const table = cars.length ? Object.fromEntries(cars.map((v) => [v.key, v.total])) : null;
  const low = cars.length ? Math.min(...cars.map((v) => v.total)) : null;
  const round = (roundtrip?.vehicles ?? []).filter((v) => typeof v.fare === 'number' && v.fare > 0 && !VANS(v.key));
  return { table, low, roundLow: round.length ? Math.min(...round.map((v) => v.fare)) : null };
}

/** The fare table inside a `data-fare="<kind>"` block: { vehicle: rupees }, or null when the page has none. */
export function fareTable(html, kind) {
  const start = html.indexOf(`data-fare="${kind}"`);
  if (start < 0) return null;
  const end = html.indexOf('</ul>', start);
  const block = html.slice(start, end < 0 ? undefined : end);
  return Object.fromEntries([...block.matchAll(/data-vehicle="([^"]+)" data-rupees="(\d+)"/g)].map((m) => [m[1], Number(m[2])]));
}

/** Every price a route page prints, as numbers (null where the page prints none). Pure. */
export function routePageFacts(html) {
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const h1End = html.indexOf('</h1>');
  const tableAt = html.indexOf('data-fare="');
  // The lead line between the H1 and the fare box: "from ₹2,800 · Hatchback".
  const lead = h1End >= 0 ? html.slice(h1End, tableAt > h1End ? tableAt : h1End + 4000) : '';
  const offer = html.match(/"@type":"Offer","price":(\d+)/);
  const round = html.match(/data-fare="roundtrip" data-rupees="(\d+)"/);
  const m = (s) => (s.match(RUPEES) ? num(s.match(RUPEES)[1]) : null);
  return {
    title: m(title),
    description: m(description),
    lead: m(lead.replace(/<[^>]+>/g, ' ')),
    // Only indexable routes carry the TaxiService JSON-LD (RoutePage.tsx); none = nothing to compare.
    hasLd: html.includes('"@type":"TaxiService"'),
    offer: offer ? Number(offer[1]) : null,
    table: fareTable(html, 'oneway'),
    onWhatsapp: html.includes('data-fare="none"'),
    roundLow: round ? Number(round[1]) : null,
  };
}

/** Every difference between a route page and the API, as words. Pure. */
export function routeDrift(page, want) {
  const out = [];
  if (!want.table) {
    if (page.table) out.push('page shows a fare table, API has no fare');
    return out;
  }
  if (!page.table) return [page.onWhatsapp ? `page says "on WhatsApp", API from ₹${want.low}` : 'no fare table on the page'];
  for (const k of new Set([...Object.keys(page.table), ...Object.keys(want.table)])) {
    if (page.table[k] !== want.table[k]) out.push(`table ${k} ₹${page.table[k] ?? '—'} · API ₹${want.table[k] ?? '—'}`);
  }
  const spots = [['under H1', page.lead], ['description', page.description], ...(page.hasLd ? [['JSON-LD Offer', page.offer]] : [])];
  for (const [where, v] of spots) {
    if (v !== want.low) out.push(`${where} ₹${v ?? '—'} · API ₹${want.low}`);
  }
  if (page.title !== null && page.title !== want.low) out.push(`title ₹${page.title} · API ₹${want.low}`);
  if (want.roundLow !== null && page.roundLow !== null && page.roundLow !== want.roundLow) out.push(`round trip ₹${page.roundLow} · API ₹${want.roundLow}`);
  if (want.roundLow === null && page.roundLow !== null) out.push(`round trip ₹${page.roundLow} on the page, API has none`);
  return out;
}

/** Day-in-town table against /fare/local. Pure. */
export function localDrift(pageTable, local) {
  const want = Object.fromEntries((local?.packages ?? []).filter((p) => p.baseFareRupees > 0).map((p) => [p.vehicle, p.baseFareRupees]));
  if (!Object.keys(want).length) return pageTable && Object.keys(pageTable).length ? ['page shows a local table, API has none'] : [];
  if (!pageTable) return [`no local table on the page, API from ₹${Math.min(...Object.values(want))}`];
  const out = [];
  for (const k of new Set([...Object.keys(pageTable), ...Object.keys(want)])) {
    if (pageTable[k] !== want[k]) out.push(`local ${k} ₹${pageTable[k] ?? '—'} · API ₹${want[k] ?? '—'}`);
  }
  return out;
}

async function inBatches(items, size, fn) {
  const out = [];
  for (let i = 0; i < items.length; i += size) out.push(...(await Promise.all(items.slice(i, i + size).map(fn))));
  return out;
}

async function main() {
  // The custom domain was mid-DNS-change on 12 Dec 2026; the Amplify default URL serves the same build.
  const BASE = (process.env.BASE_URL ?? 'https://main.d371x1lvh7vmsp.amplifyapp.com').replace(/\/+$/, '');
  const API = (process.env.API_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://api.hellomycabs.com/api/v1').replace(/\/+$/, '');
  if (['localhost', '127.0.0.1'].includes(new URL(BASE).hostname) && !process.env.API_URL && !process.env.NEXT_PUBLIC_API_BASE_URL) {
    throw new Error('A local build needs an explicit API_URL — the one the build read its fares from.');
  }
  const root = new URL('..', import.meta.url).pathname;
  const { ROUTES } = await import(root + 'src/content/routes/list.ts');
  const { PLACES, fareCity } = await import(root + 'src/content/places/index.ts');

  // The API allows 120 requests a minute per address (ratelimit-policy 120;w=60). A 429 or a 5xx
  // is NOT "no fare": wait and ask again, and if it still fails, stop without a verdict — a
  // fare missing because the API was busy must never read as a page that is wrong.
  class ApiDown extends Error {}
  const api = async (p) => {
    for (let attempt = 0; ; attempt++) {
      let r;
      try {
        r = await fetch(`${API}/public${p}`, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
      } catch (e) {
        if (attempt < 2) continue;
        throw new ApiDown(`${p}: ${e.message}`);
      }
      if (r.status === 429 || r.status >= 500) {
        if (attempt >= 3) throw new ApiDown(`${p}: HTTP ${r.status}`);
        const wait = Math.min(65, Number(r.headers.get('retry-after')) || 15);
        console.log(`note: API ${r.status} on ${p}, waiting ${wait}s`);
        await new Promise((ok) => setTimeout(ok, wait * 1000));
        continue;
      }
      const b = await r.json().catch(() => null);
      return r.ok && b?.ok ? b.data : null; // a 4xx / ok:false is the API's own "no fare here"
    }
  };
  const page = async (path) => {
    const r = await fetch(BASE + path, { headers: { 'cache-control': 'no-cache' }, redirect: 'follow', signal: AbortSignal.timeout(30000) });
    return { status: r.status, cache: r.headers.get('x-nextjs-cache'), html: r.status === 200 ? await r.text() : '' };
  };

  const all = await api('/fares/all');
  if (!all?.routes?.length) throw new Error(`${API}/public/fares/all did not answer — cannot compare. Nothing checked.`);
  const fails = [];
  let checked = 0;
  let missing = 0;

  // ── route pages ──────────────────────────────────────────────────────────
  // One API read at a time (the rate limit above); the pages are fetched six at a time.
  const wants = await inBatches(ROUTES, 1, async (r) => {
    if (r.source === 'hmc') {
      const x = all.routes.find((y) => y.pickup === r.pickup && y.drop === r.drop);
      return { r, want: expectedRoute(x?.oneway, x?.roundtrip) };
    }
    const q = `pickup=${encodeURIComponent(r.pickup)}&drop=${encodeURIComponent(r.drop)}`;
    const ow = await api(`/fare/oneway?${q}`);
    const rt = await api(`/fare/roundtrip?${q}`);
    return { r, want: expectedRoute(ow, rt) };
  });
  const jobs = wants.flatMap(({ r, want }) => ['', '/hi'].map((pre) => ({ path: `${pre}/cab/${r.slug}`, want })));
  await inBatches(jobs, 6, async ({ path, want }) => {
    const p = await page(path);
    if (p.status === 404) { missing++; return; }
    if (p.status !== 200) { fails.push({ path, cache: p.cache, why: [`HTTP ${p.status}`] }); return; }
    checked++;
    const why = routeDrift(routePageFacts(p.html), want);
    if (why.length) fails.push({ path, cache: p.cache, why });
  });

  // ── place pages: the day-in-town table ───────────────────────────────────
  const towns = PLACES.filter((p) => fareCity(p) && p.nearest?.how !== 'roundTrip');
  const locals = new Map();
  for (const city of new Set(towns.map(fareCity))) locals.set(city, await api(`/fare/local?city=${encodeURIComponent(city)}`));
  const placeJobs = towns.flatMap((p) => ['', '/hi'].map((pre) => ({ path: `${pre}/destinations/${p.slug}`, city: fareCity(p) })));
  await inBatches(placeJobs, 6, async ({ path, city }) => {
    const p = await page(path);
    if (p.status === 404) { missing++; return; }
    if (p.status !== 200) { fails.push({ path, cache: p.cache, why: [`HTTP ${p.status}`] }); return; }
    checked++;
    const why = localDrift(fareTable(p.html, 'local'), locals.get(city));
    if (why.length) fails.push({ path, cache: p.cache, why });
  });

  fails.sort((a, b) => a.path.localeCompare(b.path));
  for (const f of fails) console.log(`FAIL ${f.path}${f.cache ? ` [x-nextjs-cache ${f.cache}]` : ''}\n       ${f.why.join('\n       ')}`);
  console.log(`\n${BASE} vs ${API}: ${checked} pages checked, ${missing} not served (404, skipped), ${fails.length} with a price that differs.`);
  if (fails.length) {
    console.log('Stale fares: rebuild the site — Actions → "Rebuild daily" → Run workflow, or Amplify console → Redeploy this version.');
    process.exit(1);
  }
  if (!checked) {
    console.log('No page answered 200 — nothing was compared.');
    process.exit(1);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await main().catch((e) => {
    // Exit 2, not 1: the API could not be read, so nothing is known about the pages.
    console.error(`NO VERDICT — ${e.message}`);
    process.exit(2);
  });
}
