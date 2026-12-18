import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PLACES } from '../content/places/index.ts';
import { nearestPlaces, placeDescription, placeTitle, whenShort } from './place-meta.ts';

const len = (s: string) => [...s].length;
const bySlug = (slug: string) => PLACES.find((p) => p.slug === slug)!;

test('every place: title at most 60, description at most 155, all different', () => {
  for (const locale of ['en', 'hi'] as const) {
    const titles = PLACES.map((p) => placeTitle(p, locale));
    const descs = PLACES.map((p) => placeDescription(p, locale));
    for (const [i, t] of titles.entries()) assert.ok(len(t) <= 60, `${PLACES[i].slug} ${locale}: ${t}`);
    for (const [i, d] of descs.entries()) assert.ok(len(d) <= 155, `${PLACES[i].slug} ${locale}: ${d}`);
    assert.equal(new Set(titles).size, titles.length);
    assert.equal(new Set(descs).size, descs.length);
  }
});

test('Hindi title: the Latin name, and "कहाँ है" only where the page answers it', () => {
  assert.equal(placeTitle(bySlug('bikaner'), 'hi'), 'बीकानेर (Bikaner) घूमने की जगहें, कब जाएँ, कहाँ है');
  assert.equal(placeTitle(bySlug('neemrana'), 'hi'), 'नीमराना (Neemrana) घूमने की जगहें, कब जाएँ');
  for (const p of PLACES) {
    for (const locale of ['en', 'hi'] as const) {
      const promises = /कहाँ है|Where it is/.test(placeTitle(p, locale) + placeDescription(p, locale));
      if (promises) assert.ok(p[locale].where, `${p.slug} ${locale}: promises "where" without the answer`);
    }
  }
});

test('the plan rows come out of the template as written', () => {
  assert.equal(
    placeDescription(bySlug('bikaner'), 'hi'),
    'बीकानेर में घूमने की जगहें: जूनागढ़ क़िला, करणी माता मंदिर, देशनोक, ऊँट अनुसंधान केंद्र। सही समय: अक्टूबर से मार्च। कैसे पहुँचें, कितने दिन, और गाड़ी।',
  );
  assert.equal(placeTitle(bySlug('sambhar-lake'), 'hi'), 'सांभर झील (Sambhar Lake) घूमने की जगहें, कब जाएँ, कहाँ है');
  assert.equal(placeTitle(bySlug('bikaner'), 'en'), 'Bikaner: places to visit, best time, how to reach');
  assert.equal(whenShort('October to March. The Camel Festival is held in January.', 'en'), 'October to March');
  assert.equal(whenShort('अक्टूबर से मार्च। ऊँट उत्सव जनवरी में होता है।', 'hi'), 'अक्टूबर से मार्च');
  assert.equal(whenShort(bySlug('jaipur').en.when, 'en'), 'October to March');
  assert.equal(whenShort(bySlug('mount-abu').en.when, 'en'), 'all year');
  assert.equal(whenShort(bySlug('mount-abu').hi.when, 'hi'), 'पूरे साल');
  assert.equal(whenShort('Whenever the river is full.', 'en'), null);
});

test('descriptions: a clean best time or none, and no generic sight names', () => {
  for (const p of PLACES) {
    const en = placeDescription(p, 'en');
    assert.ok(!/Best time: [^.]*\b(is|which)\b/.test(en), `${p.slug}: ${en}`);
    assert.ok(!/(: |, )The [a-z]+(,|\.)/.test(en), `${p.slug}: ${en}`);
  }
});

test('nearby: the six nearest on the map, never the place itself', () => {
  for (const p of PLACES) {
    const near = nearestPlaces(p, PLACES);
    assert.equal(near.length, 6);
    assert.ok(!near.some((x) => x.slug === p.slug));
  }
  const jaipur = nearestPlaces(bySlug('jaipur'), PLACES).map((x) => x.slug);
  assert.ok(jaipur.includes('sambhar-lake') && jaipur.includes('abhaneri'), jaipur.join());
  assert.ok(!jaipur.includes('jaisalmer'));
});
