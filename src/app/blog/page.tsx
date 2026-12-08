import type { Metadata } from 'next';
import { ListingView } from '../cs/blog/ListingView';

export const metadata: Metadata = {
  title: 'Blog — Musicraft',
  description: 'Practical guides to music distribution: releasing on Spotify and Apple Music, switching distributors, royalties and catalog care.',
  alternates: { canonical: '/blog', languages: { en: '/blog', cs: '/cs/blog' } },
};

export default function BlogIndexEn() {
  return <ListingView lang="en" />;
}
