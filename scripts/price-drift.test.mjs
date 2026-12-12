import test from 'node:test';
import assert from 'node:assert/strict';
import { expectedRoute, localDrift, routeDrift, routePageFacts } from './price-drift.mjs';

// Shapes as the API sends them; the numbers are made up for the test, not real fares.
const oneway = { vehicles: [{ key: 'hatchback', total: 1000 }, { key: 'dzire', total: 1200 }, { key: 'crysta', total: 0 }] };
const roundtrip = { vehicles: [{ key: 'hatchback', fare: 1900 }, { key: 'tt_12', fare: 900 }] };

const html = (low, cars, round, ld = true) => `<title>A to B cab · Ghoomo Rajasthan</title>
<meta name="description" content="A to B cab, About 100 km by road, from ₹${low.toLocaleString('en-IN')}. Words."/>
<h1 class="x">A to B cab</h1><p><span>from ₹${low.toLocaleString('en-IN')}</span><span> · Hatchback</span></p>
<div data-fare="oneway" data-kind="fixed"><ul>${cars.map(([k, r]) => `<li><span data-vehicle="${k}" data-rupees="${r}">₹${r}</span></li>`).join('')}</ul></div>
<strong data-fare="roundtrip" data-rupees="${round}">from ₹${round}</strong>
${ld ? `<script type="application/ld+json">{"@type":"TaxiService","offers":{"@type":"Offer","price":${low},"priceCurrency":"INR"}}</script>` : ''}`;

test('expectedRoute: cheapest car, zero fares dropped, vans out of the round trip', () => {
  assert.deepEqual(expectedRoute(oneway, roundtrip), { table: { hatchback: 1000, dzire: 1200 }, low: 1000, roundLow: 1900 });
  assert.deepEqual(expectedRoute(null, null), { table: null, low: null, roundLow: null });
});

test('a page that matches the API has no drift', () => {
  const page = routePageFacts(html(1000, [['hatchback', 1000], ['dzire', 1200]], 1900));
  assert.deepEqual(routeDrift(page, expectedRoute(oneway, roundtrip)), []);
});

test('a stale page is caught in every spot', () => {
  const page = routePageFacts(html(800, [['hatchback', 800], ['dzire', 1200]], 1700));
  const why = routeDrift(page, expectedRoute(oneway, roundtrip));
  for (const spot of ['table hatchback', 'under H1', 'description', 'JSON-LD Offer', 'round trip']) {
    assert.ok(why.some((w) => w.startsWith(spot)), `${spot} in ${why.join(' | ')}`);
  }
});

test('no JSON-LD (a noindex route) is not a mismatch; a "WhatsApp" page with an API fare is', () => {
  const page = routePageFacts(html(1000, [['hatchback', 1000], ['dzire', 1200]], 1900, false));
  assert.deepEqual(routeDrift(page, expectedRoute(oneway, roundtrip)), []);
  const none = routePageFacts('<h1>A to B</h1><p data-fare="none">Fare on WhatsApp</p>');
  assert.match(routeDrift(none, expectedRoute(oneway, roundtrip))[0], /on WhatsApp/);
});

test('localDrift compares each car of the day-in-town table', () => {
  const local = { packages: [{ vehicle: 'dzire', baseFareRupees: 2000 }] };
  assert.deepEqual(localDrift({ dzire: 2000 }, local), []);
  assert.deepEqual(localDrift({ dzire: 1800 }, local), ['local dzire ₹1800 · API ₹2000']);
  assert.match(localDrift(null, local)[0], /no local table/);
});
