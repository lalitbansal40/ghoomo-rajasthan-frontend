import type { Metadata } from 'next';
import { dict, formatRupees, type Locale } from '@/i18n';
import type { GhoomoRoute } from '@/content/routes/list';
import { pageMetadata } from '@/lib/seo';
import { routeFares } from '@/lib/route-fares';
import { cheapest } from '@/lib/fares';
import { routeSearchTitle } from '@/lib/route-search';
import { routeDescription, routeIndexable, routeNames } from './RoutePage';

/**
 * A route page's title, description and robots. The title says what the page is in the words
 * people search, with the backend's km and lowest fare in it when the build has them
 * ("जयपुर से दिल्ली की दूरी लगभग 306 किमी, कैब/टैक्सी ₹3,200 से", "Kota to Jaipur Taxi: 246 km, One
 * Way from ₹2,950" — SEO plan 18 Dec 2026, P1-2). Without either number, the plain title
 * ("Jaipur to Udaipur cab") with as much after it as fits in 60 characters (with the
 * " · Ghoomo Rajasthan" the layout adds). A held route, or one without words of our own, is
 * noindex — before and after launch.
 */
export async function routeMetadata(route: GhoomoRoute, locale: Locale): Promise<Metadata> {
  const { from, to } = routeNames(route, locale);
  const { oneway, roundtrip } = await routeFares(route);
  const low = cheapest(oneway);
  const numbered = routeSearchTitle({
    from,
    to,
    km: oneway?.km ?? null,
    measured: oneway?.distanceMeasured === true,
    fare: low ? formatRupees(low.rupees) : null,
    locale,
  });
  return {
    title: numbered ? { absolute: numbered } : plainTitle(from, to, locale),
    description: routeDescription(route, oneway, locale, roundtrip),
    ...pageMetadata(`/cab/${route.slug}`, locale, routeIndexable(route)),
  };
}

function plainTitle(from: string, to: string, locale: Locale): string {
  // "Ranthambore (Sawai Madhopur)" reads well on the page; in a title the bracket is dropped if it will not fit.
  const full = dict(locale).route.title(from, to);
  const short = dict(locale).route.title(from.replace(/ \(.*\)$/, ''), to.replace(/ \(.*\)$/, ''));
  const tails = locale === 'hi' ? [' — गाड़ी के हिसाब से किराया', ''] : [' — fares by car, sights on the way', ' — fares by car', ''];
  const suffix = locale === 'hi' ? ' · घूमो राजस्थान' : ' · Ghoomo Rajasthan';
  const base = [...(full + suffix)].length <= 60 ? full : short;
  return base + (tails.find((tail) => [...(base + tail + suffix)].length <= 60) ?? '');
}
