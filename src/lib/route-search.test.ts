import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routeSearchDescription, routeSearchTitle } from './route-search.ts';

const len = (s: string | null) => [...(s ?? '')].length;

test('Hindi title: the distance first, then the cab and the lowest fare, as the backend gave them', () => {
  assert.equal(routeSearchTitle({ from: 'जयपुर', to: 'दिल्ली', km: 306, measured: false, fare: '₹3,200', locale: 'hi' }), 'जयपुर से दिल्ली की दूरी लगभग 306 किमी, कैब/टैक्सी ₹3,200 से');
  assert.equal(routeSearchTitle({ from: 'जयपुर', to: 'दिल्ली', km: 306, measured: true, fare: '₹3,200', locale: 'hi' }), 'जयपुर से दिल्ली की दूरी 306 किमी, कैब/टैक्सी ₹3,200 से');
  // A longer pair keeps the distance and the fare, and says "टैक्सी" alone.
  assert.equal(routeSearchTitle({ from: 'जोधपुर', to: 'माउंट आबू', km: 242, measured: false, fare: '₹3,660', locale: 'hi' }), 'जोधपुर से माउंट आबू की दूरी लगभग 242 किमी, टैक्सी ₹3,660 से');
  // Longer still: "कैब" alone, the shortest word for it.
  assert.equal(routeSearchTitle({ from: 'जयपुर', to: 'खाटू श्याम जी', km: 82, measured: false, fare: '₹2,200', locale: 'hi' }), 'जयपुर से खाटू श्याम जी की दूरी लगभग 82 किमी, कैब ₹2,200 से');
  // Too long for the distance-first wording: the older "कैब:" wording, still with km and fare.
  assert.equal(routeSearchTitle({ from: 'दिल्ली एयरपोर्ट', to: 'रणथंभौर (सवाई माधोपुर)', km: 400, measured: false, fare: '₹5,300', locale: 'hi' }), 'दिल्ली एयरपोर्ट से रणथंभौर कैब: लगभग 400 किमी, ₹5,300 से');
});

test('English title: Taxi, km, One Way and the fare, with the brand only when it fits', () => {
  assert.equal(routeSearchTitle({ from: 'Kota', to: 'Jaipur', km: 246, measured: false, fare: '₹2,950', locale: 'en' }), 'Kota to Jaipur Taxi: about 246 km, One Way from ₹2,950');
  assert.equal(routeSearchTitle({ from: 'Kota', to: 'Jaipur', km: 246, measured: true, fare: '₹2,950', locale: 'en' }), 'Kota to Jaipur Taxi: 246 km, One Way from ₹2,950');
  assert.equal(routeSearchTitle({ from: 'Kota', to: 'Bundi', km: 36, measured: false, fare: '₹9', locale: 'en' }), 'Kota to Bundi Taxi: about 36 km, One Way from ₹9');
  assert.equal(routeSearchTitle({ from: 'Abu', to: 'Pali', km: 9, measured: true, fare: '₹9', locale: 'en' }), 'Abu to Pali Taxi: 9 km, One Way from ₹9 · Ghoomo Rajasthan');
});

test('a long name drops its bracket before the wording shrinks; nothing passes 60', () => {
  const t = routeSearchTitle({ from: 'जयपुर', to: 'रणथंभौर (सवाई माधोपुर)', km: 180, measured: false, fare: '₹2,500', locale: 'hi' });
  assert.equal(t, 'जयपुर से रणथंभौर की दूरी लगभग 180 किमी, कैब/टैक्सी ₹2,500 से');
  for (const locale of ['en', 'hi'] as const) {
    const long = routeSearchTitle({ from: 'Delhi Airport (Indira Gandhi International)', to: 'Ranthambore (Sawai Madhopur)', km: 1234.5, measured: false, fare: '₹12,345', locale });
    assert.ok(long === null || len(long) <= 60, long ?? '');
  }
});

test('no km and no fare: no title of numbers, the caller keeps its own', () => {
  assert.equal(routeSearchTitle({ from: 'Jaipur', to: 'Delhi', km: null, measured: false, fare: null, locale: 'en' }), null);
  assert.equal(routeSearchTitle({ from: 'जयपुर', to: 'दिल्ली', km: null, measured: false, fare: null, locale: 'hi' }), null);
  assert.equal(routeSearchTitle({ from: 'Jaipur', to: 'Delhi', km: 306, measured: false, fare: null, locale: 'en' }), 'Jaipur to Delhi Taxi: about 306 km, One Way');
  assert.equal(routeSearchTitle({ from: 'जयपुर', to: 'दिल्ली', km: null, measured: false, fare: '₹3,200', locale: 'hi' }), 'जयपुर से दिल्ली कैब/टैक्सी: ₹3,200 से');
});

test('descriptions: lower-case "about", only what the page has, at most 155', () => {
  const en = routeSearchDescription({ from: 'Kota', to: 'Jaipur', km: 246, measured: false, fare: '₹2,950', locale: 'en', onTheWay: true, roundTrip: true });
  assert.equal(en, 'Kota to Jaipur cab, one way: about 246 km by road, from ₹2,950. See the fare for every car before you book, sights on the way, tolls and the round trip.');
  const bare = routeSearchDescription({ from: 'Kota', to: 'Jaipur', km: 246, measured: false, fare: '₹2,950', locale: 'en', onTheWay: false, roundTrip: false });
  assert.ok(bare && !bare.includes('sights') && !bare.includes('round trip'), bare ?? '');
  const hi = routeSearchDescription({ from: 'जयपुर', to: 'दिल्ली', km: 306, measured: false, fare: '₹3,200', locale: 'hi', onTheWay: true, roundTrip: true });
  assert.equal(hi, 'जयपुर से दिल्ली की दूरी लगभग 306 किमी, कैब किराया ₹3,200 से — हर गाड़ी का किराया पहले देखें। रास्ते में क्या देखें, टोल और व्हाट्सऐप पर बुकिंग।');
  assert.ok(len(hi) <= 155 && len(en) <= 155);
  assert.equal(routeSearchDescription({ from: 'Kota', to: 'Jaipur', km: 246, measured: false, fare: null, locale: 'en', onTheWay: true, roundTrip: true }), null);
});

test('a description drops the bracket before it drops what the page has', () => {
  const d = routeSearchDescription({ from: 'Jaipur', to: 'Ranthambore (Sawai Madhopur)', km: 148, measured: false, fare: '₹2,300', locale: 'en', onTheWay: false, roundTrip: true });
  assert.equal(d, 'Jaipur to Ranthambore cab, one way: about 148 km by road, from ₹2,300. See the fare for every car before you book, tolls and the round trip.');
});

test('an estimate is never shown as exact: the fare goes, then the km, never the "about"', () => {
  for (const locale of ['en', 'hi'] as const) {
    for (const [from, to] of [['Delhi Airport (IGI)', 'Ranthambore (Sawai Madhopur)'], ['Mehandipur Balaji', 'Mandawa and Nawalgarh'], ['जयपुर', 'दिल्ली']]) {
      const t = routeSearchTitle({ from, to, km: 1234, measured: false, fare: '₹12,345', locale });
      assert.ok(t && len(t) <= 60, t ?? '');
      if (t.includes('1234')) assert.ok(/about 1234 km|लगभग 1234 किमी/.test(t), t);
    }
  }
});

test('a long description drops one item before it drops all of them', () => {
  const d = routeSearchDescription({ from: 'Delhi Airport (IGI)', to: 'Jaipur', km: 280, measured: false, fare: '₹3,300', locale: 'en', onTheWay: true, roundTrip: true });
  assert.ok(d && len(d) <= 155 && /tolls/.test(d), d ?? '');
});
