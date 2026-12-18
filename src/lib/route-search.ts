import { distanceCopy } from './distance-copy.ts';

/**
 * A route page's search title and description with the backend's own km and lowest fare in
 * them (SEO plan 18 Dec 2026, P1-2) — the numbers people search for ("jaipur se ajmer kitni
 * door", "kota to jaipur taxi price"). Pure: the page passes in what it fetched at build, so a
 * title never carries a number the page does not show. No km and no fare → null, and the
 * caller keeps its plain title; never a guessed number.
 */
export interface RouteSearchFacts {
  /** The two ends as the page names them; a " (…)" bracket is dropped first when it will not fit. */
  from: string;
  to: string;
  km: number | null;
  /** The backend measured the road (distanceCopy then drops "about"). */
  measured: boolean;
  /** The lowest one-way fare, already formatted ("₹3,200"); null when there is none. */
  fare: string | null;
  locale: 'en' | 'hi';
}

const TITLE_MAX = 60;
const DESC_MAX = 155;
const len = (s: string) => [...s].length;
const first = (list: string[], max: number) => list.find((s) => len(s) <= max) ?? null;
const unbracket = (s: string) => s.replace(/ \(.*\)$/, '');

/** Each wording with the full names, then with the bracket dropped, before the next wording. */
function ladder(f: RouteSearchFacts, wordings: Array<(from: string, to: string) => string>): string | null {
  const names: Array<[string, string]> = [[f.from, f.to]];
  if (unbracket(f.from) !== f.from || unbracket(f.to) !== f.to) names.push([unbracket(f.from), unbracket(f.to)]);
  return first(wordings.flatMap((w) => names.map(([a, b]) => w(a, b))), TITLE_MAX);
}

/** The absolute title (no layout suffix added), or null when the backend gave neither km nor fare. */
export function routeSearchTitle(f: RouteSearchFacts): string | null {
  const { km, fare, measured } = f;
  if (!km && !fare) return null;
  if (f.locale === 'hi') {
    const dist = km ? distanceCopy(km, 'hi', measured) : null;
    if (dist && fare)
      return ladder(f, [
        (a, b) => `${a} से ${b} कैब/टैक्सी: ${dist}, ${fare} से`,
        (a, b) => `${a} से ${b} कैब: ${dist}, ${fare} से`,
        (a, b) => `${a} से ${b} कैब: ${km} किमी, ${fare} से`,
      ]);
    if (dist) return ladder(f, [(a, b) => `${a} से ${b} कैब/टैक्सी: ${dist}`, (a, b) => `${a} से ${b} कैब: ${km} किमी`]);
    return ladder(f, [(a, b) => `${a} से ${b} कैब/टैक्सी: ${fare} से`, (a, b) => `${a} से ${b} कैब: ${fare} से`]);
  }
  const brand = ' · Ghoomo Rajasthan';
  const core: Array<(a: string, b: string) => string> =
    km && fare
      ? [(a, b) => `${a} to ${b} Taxi: ${km} km, One Way from ${fare}`, (a, b) => `${a} to ${b} Taxi: ${km} km, from ${fare}`]
      : km
        ? [(a, b) => `${a} to ${b} Taxi: ${km} km, One Way`, (a, b) => `${a} to ${b} Taxi: ${km} km`]
        : [(a, b) => `${a} to ${b} Taxi: One Way from ${fare}`, (a, b) => `${a} to ${b} Taxi from ${fare}`];
  return ladder(f, [(a, b) => core[0](a, b) + brand, ...core]);
}

/**
 * The search description with the km and the fare up front, then what the page really has:
 * the sights on the way only where the road has them written, the round trip only where the
 * backend prices one. Null when there is no fare (the caller keeps its own line) or it will not fit.
 */
export function routeSearchDescription(f: RouteSearchFacts & { onTheWay: boolean; roundTrip: boolean }): string | null {
  if (!f.fare) return null;
  const { km, measured, fare } = f;
  const names: Array<[string, string]> = [[f.from, f.to]];
  if (unbracket(f.from) !== f.from || unbracket(f.to) !== f.to) names.push([unbracket(f.from), unbracket(f.to)]);
  const list: string[] = [];
  if (f.locale === 'hi') {
    const tail = f.onTheWay ? 'रास्ते में क्या देखें, टोल और व्हाट्सऐप पर बुकिंग।' : 'टोल और व्हाट्सऐप पर बुकिंग।';
    for (const full of [true, false])
      for (const [from, to] of names) {
        const lead = km ? `${from} से ${to} कैब: ${distanceCopy(km, 'hi', measured)}, किराया ${fare} से` : `${from} से ${to} कैब: किराया ${fare} से`;
        list.push(full ? `${lead} — हर गाड़ी का किराया पहले देखें। ${tail}` : `${lead} — हर गाड़ी का किराया पहले देखें।`);
      }
    return first(list, DESC_MAX);
  }
  const items = [f.onTheWay ? 'sights on the way' : null, 'tolls', f.roundTrip ? 'the round trip' : null].filter((x): x is string => !!x);
  const things = items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : items[0];
  for (const full of [true, false])
    for (const [from, to] of names) {
      const lead = km ? `${from} to ${to} cab, one way: ${distanceCopy(km, 'en', measured, true)}, from ${fare}.` : `${from} to ${to} cab, one way, from ${fare}.`;
      list.push(full ? `${lead} See the fare for every car before you book, ${things}.` : `${lead} See the fare for every car before you book.`);
    }
  return first(list, DESC_MAX);
}
