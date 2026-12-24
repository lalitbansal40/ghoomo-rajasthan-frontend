import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { PLACES } from '@/content/places';
import { DestinationsList } from '../../_destinations/DestinationsList';

export const metadata: Metadata = {
  // "places to visit in rajasthan", "rajasthan tourist places": the count is the places we have pages for.
  title: { absolute: `${PLACES.length} Places to Visit in Rajasthan, by Region` },
  description:
    'Every place worth the drive in Rajasthan, by region — what to see, when to go, how long to stay, and a car with a driver to take you there.',
  ...pageMetadata('/destinations', 'en'),
};

export default function DestinationsPage() {
  return <DestinationsList locale="en" />;
}
