import type { Metadata } from 'next';
import { ListingView } from './ListingView';

export const metadata: Metadata = {
  title: 'Blog — Musicraft',
  description: 'Praktické návody k distribuci hudby: vydávání na Spotify a Apple Music, přechod mezi distributory, výplaty a péče o katalog.',
  alternates: { canonical: '/cs/blog', languages: { cs: '/cs/blog', en: '/blog' } },
};

export default function BlogIndexCs() {
  return <ListingView lang="cs" />;
}
