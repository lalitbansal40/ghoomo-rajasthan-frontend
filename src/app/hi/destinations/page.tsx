// Hindi of (en)/destinations — owner to read; keep in step with the English.
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { PLACES } from '@/content/places';
import { DestinationsList } from '../../_destinations/DestinationsList';

// "rajasthan me ghumne ki jagah" (SEO plan 18 Dec 2026): the count is the places we have pages for.
// "राजस्थान टूरिस्ट प्लेस" / "rajasthan tourist places" (GSC 25 Dec 2026): the Latin words for the
// Hinglish searches, which this page (521 impressions, no click) is shown for.
export const metadata: Metadata = {
  title: { absolute: `राजस्थान में घूमने की ${PLACES.length} जगहें (Rajasthan Tourist Places)` },
  description: `राजस्थान में घूमने की ${PLACES.length} जगहें, इलाक़े के हिसाब से — जयपुर, उदयपुर, जैसलमेर से खाटू श्याम जी तक। क्या देखें, कब जाएँ, कितने दिन और गाड़ी।`,
  ...pageMetadata('/destinations', 'hi'),
};

export default function HindiDestinationsPage() {
  return <DestinationsList locale="hi" />;
}
