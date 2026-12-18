// Hindi of (en)/destinations/[place] — the text is in content/places (hi:).
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PLACES, placeBySlug } from '@/content/places';
import { pageMetadata } from '@/lib/seo';
import { PlacePage, placeDescription, placeTitle } from '../../../_destinations/PlacePage';

// Every place is built ahead; any other slug is a 404.
export const dynamicParams = false;
// The local fares come from the backend at build time. `revalidate` does not refresh them on
// Amplify (12 Dec 2026); the nightly rebuild does (lib/api.ts header).
export const revalidate = 86400;
export function generateStaticParams() {
  return PLACES.map((p) => ({ place: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ place: string }> }): Promise<Metadata> {
  const p = placeBySlug((await params).place);
  if (!p) return {};
  return {
    // The whole title: it carries the place's own words, not the layout's " · brand" (lib/place-meta.ts).
    title: { absolute: placeTitle(p, 'hi') },
    description: placeDescription(p, 'hi'),
    ...pageMetadata(`/destinations/${p.slug}`, 'hi'),
  };
}

export default async function Page({ params }: { params: Promise<{ place: string }> }) {
  const p = placeBySlug((await params).place);
  if (!p) notFound();
  return <PlacePage place={p} locale="hi" />;
}
