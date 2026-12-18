import { sitePhotos } from '@/lib/site-photos';
import type { Metadata } from 'next';
import { baseMetadata, pageMetadata } from '@/lib/seo';
import { Home } from '../_home/Home';

const homeMetadata: Metadata = {
  title: { absolute: 'घूमो राजस्थान (Ghoomo Rajasthan): राजस्थान टूर और कैब' },
  description:
    'घूमो राजस्थान (Ghumo Rajasthan): जयपुर, उदयपुर, जोधपुर, जैसलमेर के टूर, शहरों के बीच कैब और घूमने की जगहें — एक गाड़ी, रास्ता जानने वाला ड्राइवर।',
  ...pageMetadata('/', 'hi'),
};

export async function generateMetadata(): Promise<Metadata> {
  const own = (await sitePhotos())['home-hero'];
  if (!own) return homeMetadata;
  const base = baseMetadata('hi', '', '');
  return { ...homeMetadata,
    openGraph: { ...base.openGraph, images: [{ url: own.variants.og, width: 1200, height: 630, alt: own.alt.hi }] },
    twitter: { ...base.twitter, images: [own.variants.og] },
  };
}

export const revalidate = 86400;

export default function HindiHomePage() {
  return <Home locale="hi" />;
}
