/**
 * Links in the body of a page to the matching page on hellomycabs.com — Hello My Cab, our
 * sister brand for outstation one-way trips (same owner, same drivers and bookings system).
 *
 * One link, on a page whose subject has a page of its own there: a road to the same road, a
 * destination to its town (or to the guide for getting there). Never the same block on every
 * page — a sitewide cross-site block reads to Google as a link scheme (18 Dec 2026). Pages
 * with no matching target get no link; the footer's one link to the home page stays.
 *
 * Only targets that hellomycabs.com offers for indexing: its Wave 1 (hello-my-cabs-website
 * src/lib/indexing-tiers.ts; live sitemaps /sitemaps/sitemap/{routes,cities,guides}.xml,
 * checked 18 Dec 2026). When it opens a new wave, add its pages here — a pair or a place
 * slug and the path, nothing else.
 */
export const HMC_ORIGIN = 'https://www.hellomycabs.com';

/** A Ghoomo road (backend keys, `PICKUP>DROP`) → its hellomycabs.com route page. */
export const HMC_ROUTE_PAGES: Readonly<Record<string, string>> = {
  'JAIPUR>DELHI': '/jaipur-to-delhi-cab',
  'JAIPUR>DELHI_AIRPORT': '/jaipur-to-delhi-airport-cab',
  'JAIPUR>KOTA': '/jaipur-to-kota-cab',
  'JAIPUR>AGRA': '/jaipur-to-agra-cab',
  'JAIPUR>SIKAR': '/jaipur-to-sikar-cab',
  'DELHI>JAIPUR': '/delhi-to-jaipur-cab',
  'DELHI>CHANDIGARH': '/delhi-to-chandigarh-cab',
  'DELHI>KOTA': '/delhi-to-kota-cab',
  'DELHI>AGRA': '/delhi-to-agra-cab',
  'DELHI>HARIDWAR': '/delhi-to-haridwar-cab',
  'DELHI_AIRPORT>JAIPUR': '/delhi-airport-to-jaipur-cab',
  'KOTA>JAIPUR': '/kota-to-jaipur-cab',
  'KOTA>DELHI': '/kota-to-delhi-cab',
  'SIKAR>JAIPUR': '/sikar-to-jaipur-cab',
  // Jaipur ↔ Khatu Shyam ji is Wave 1 there, but Ghoomo has no such road page; the Khatu
  // destination below links the guide instead.
};

/**
 * A Ghoomo destination (/destinations/<slug>) → the hellomycabs.com page for that town:
 * `city`, its cab-service page; `guide`, how to get there.
 */
export const HMC_PLACE_PAGES: Readonly<Record<string, { path: string; kind: 'city' | 'guide' }>> = {
  jaipur: { path: '/cab-service-in-jaipur', kind: 'city' },
  kota: { path: '/cab-service-in-kota', kind: 'city' },
  'khatu-shyam-ji': { path: '/guides/how-to-reach-khatu-shyam', kind: 'guide' },
};

/** The hellomycabs.com page for a road, or null when it has none open for indexing. */
export function hmcRouteHref(pickup: string, drop: string): string | null {
  const path = HMC_ROUTE_PAGES[`${pickup}>${drop}`];
  return path ? HMC_ORIGIN + path : null;
}

/** The hellomycabs.com page for a destination, or null. */
export function hmcPlaceLink(slug: string): { href: string; kind: 'city' | 'guide' } | null {
  const page = HMC_PLACE_PAGES[slug];
  return page ? { href: HMC_ORIGIN + page.path, kind: page.kind } : null;
}
