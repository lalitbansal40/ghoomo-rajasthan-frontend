import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HMC_PLACE_PAGES, HMC_ROUTE_PAGES, hmcPlaceLink, hmcRouteHref } from './hmc-links.ts';
import { ROUTES } from './routes/list.ts';
import { PLACES } from './places/index.ts';

test('every hellomycabs.com link belongs to a page Ghoomo has', () => {
  for (const key of Object.keys(HMC_ROUTE_PAGES)) {
    const [pickup, drop] = key.split('>');
    assert.ok(ROUTES.some((r) => r.pickup === pickup && r.drop === drop), key);
  }
  for (const slug of Object.keys(HMC_PLACE_PAGES)) assert.ok(PLACES.some((p) => p.slug === slug), slug);
});

test('a link only where there is a matching page — never on every page', () => {
  assert.equal(hmcRouteHref('JAIPUR', 'DELHI'), 'https://www.hellomycabs.com/jaipur-to-delhi-cab');
  assert.equal(hmcRouteHref('JAIPUR', 'JAISALMER'), null);
  assert.equal(hmcPlaceLink('jaisalmer'), null);
  assert.deepEqual(hmcPlaceLink('jaipur'), { href: 'https://www.hellomycabs.com/cab-service-in-jaipur', kind: 'city' });
  assert.ok(Object.keys(HMC_ROUTE_PAGES).length < ROUTES.length / 4);
  assert.ok(Object.keys(HMC_PLACE_PAGES).length < PLACES.length / 4);
  for (const path of [...Object.values(HMC_ROUTE_PAGES), ...Object.values(HMC_PLACE_PAGES).map((p) => p.path)]) {
    assert.match(path, /^\/[a-z0-9/-]+$/, path);
  }
});
