import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { POSTS, getPost } from '@/content/blog';
import { ArticleView, articleMetadata } from '../../cs/blog/ArticleView';

type Params = { slug: string };

export function generateStaticParams() {
  return POSTS.filter((p) => p.lang === 'en').map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost('en', slug);
  return post ? articleMetadata(post) : {};
}

export default async function BlogPostEn({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost('en', slug);
  if (!post) notFound();
  return <ArticleView post={post} />;
}
