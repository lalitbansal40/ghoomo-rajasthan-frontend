import type { Place } from '../content/places/types.ts';

/**
 * A place page's search title and description, and the places nearest to it (SEO plan
 * 18 Dec 2026, P1-1 and P1-5). Searchers type "बीकानेर में घूमने की जगह", "bikaner kaha hai",
 * "ajmer kab jana chahiye", so the Hindi title says those words and carries the Latin-script
 * name for the Hinglish queries. A title promises "कहाँ है" only when the page answers it — a
 * place with a `where` line (content/places, rendered first under the name and as the first
 * question). Pure: every word comes from the place's own text.
 */
type Locale = 'en' | 'hi';

const TITLE_MAX = 60;
const DESC_MAX = 155;
const len = (s: string) => [...s].length;
const first = (list: string[], max: number) => list.find((s) => len(s) <= max);

/** The full title (no layout suffix is added to it): the first wording that fits 60 characters. */
export function placeTitle(place: Place, locale: Locale): string {
  const where = !!place[locale].where;
  if (locale === 'hi') {
    const hi = place.hi.name;
    const en = place.en.name;
    const list = [
      where ? `${hi} (${en}) घूमने की जगहें, कब जाएँ, कहाँ है` : null,
      `${hi} (${en}) घूमने की जगहें, कब जाएँ`,
      where ? `${hi} घूमने की जगहें, कब जाएँ, कहाँ है` : null,
      `${hi} घूमने की जगहें, कब जाएँ`,
    ].filter((x): x is string => !!x);
    return first(list, TITLE_MAX) ?? `${hi} घूमने की जगहें`;
  }
  const name = place.en.name;
  const list = [
    `${name}: places to visit, best time, how to reach · Ghoomo Rajasthan`,
    `${name}: places to visit, best time, how to reach`,
    `${name}: places to visit, best time`,
  ];
  return first(list, TITLE_MAX) ?? `${name}: places to visit`;
}

const MONTHS = {
  en: 'January|February|March|April|May|June|July|August|September|October|November|December',
  hi: 'जनवरी|फ़रवरी|फरवरी|मार्च|अप्रैल|मई|जून|जुलाई|अगस्त|सितंबर|सितम्बर|अक्टूबर|नवंबर|नवम्बर|दिसंबर|दिसम्बर',
};

/**
 * "When to go" as a clean phrase for a search line: a month range from its first sentence
 * ("अक्टूबर से मार्च", "October to March"), or "all year" / "पूरे साल" — and null when the first
 * sentence is neither, so the line leaves the best time out rather than cut a sentence oddly.
 */
export function whenShort(when: string, locale: Locale): string | null {
  const head = when.split(locale === 'hi' ? /[।:;]/ : /[.:;]/)[0].trim();
  const m = MONTHS[locale];
  const range = head.match(new RegExp(locale === 'hi' ? `(${m})\\s+से\\s+(${m})` : `(${m})\\s+to\\s+(${m})`));
  if (range) return range[0];
  if (locale === 'hi' ? /^पूरे साल/.test(head) : /^All year/i.test(head)) return locale === 'hi' ? 'पूरे साल' : 'all year';
  return null;
}

/**
 * The sights a search line names: not a generic one ("The village", "The wall", "The valley" —
 * an English name of "The" and one plain word, and the same place in the Hindi list), first n.
 */
function sights(place: Place, locale: Locale, n: number): string {
  return place[locale].see
    .filter((_, i) => !/^The [a-z]+$/.test(place.en.see[i]?.name ?? ''))
    .slice(0, n)
    .map((s) => s.name.replace(/\s*\(.*?\)/g, '').trim())
    .join(', ');
}

/** The sights, the best time, then what else the page answers — the longest that fits 155. */
export function placeDescription(place: Place, locale: Locale): string {
  const t = place[locale];
  const where = !!t.where;
  const when = whenShort(t.when, locale);
  const list: string[] = [];
  for (const n of [3, 2, 1]) {
    const see = sights(place, locale, n);
    if (locale === 'hi') {
      const lead = `${t.name} में घूमने की जगहें: ${see}।` + (when ? ` सही समय: ${when}।` : '');
      if (where) list.push(`${lead} कहाँ है, कैसे पहुँचें, कितने दिन और ड्राइवर के साथ गाड़ी।`);
      list.push(`${lead} कैसे पहुँचें, कितने दिन, और गाड़ी।`, lead);
    } else {
      const lead = `Places to visit in ${t.name}: ${see}.` + (when ? ` Best time: ${when}.` : '');
      if (where) list.push(`${lead} Where it is, how to reach, how many days, and a car with driver.`);
      list.push(`${lead} How to reach, how many days, and a car with driver.`, `${lead} How to reach, how many days, and a car.`, lead);
    }
  }
  const fit = first(list, DESC_MAX);
  if (fit) return fit;
  const last = list[list.length - 1];
  return `${[...last].slice(0, DESC_MAX - 1).join('').replace(/\s+\S*$/, '')}…`;
}

/** Great-circle distance in km between two points — only to order places, never shown. */
function haversine(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** The places nearest this one on the map (not the first of its region), nearest first. */
export function nearestPlaces(place: Place, all: Place[], n = 6): Place[] {
  return all
    .filter((x) => x.slug !== place.slug)
    .map((x) => ({ x, d: haversine(place, x) }))
    .sort((a, b) => a.d - b.d || a.x.slug.localeCompare(b.x.slug))
    .slice(0, n)
    .map(({ x }) => x);
}
