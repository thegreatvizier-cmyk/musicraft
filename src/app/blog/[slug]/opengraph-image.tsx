import { POSTS } from '@/content/blog';
import { renderOg } from '../../cs/blog/og';

export const runtime = 'nodejs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Musicraft blog';

export function generateStaticParams() {
  return POSTS.filter((p) => p.lang === 'en').map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderOg('en', slug);
}
