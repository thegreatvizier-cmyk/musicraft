import Link from 'next/link';
import { POSTS, postPath } from '@/content/blog';
import { BlogShell, formatDate } from './BlogShell';

// Blog index shared by the Czech (/cs/blog) and English (/blog) blog.
const INDEX = {
  cs: { intro: 'Praktické návody k distribuci hudby, jak je řešíme s našimi umělci a labely.', min: 'min čtení', switchHref: '/blog' },
  en: { intro: 'Practical guides to music distribution, the way we handle it with our artists and labels.', min: 'min read', switchHref: '/cs/blog' },
} as const;

export function ListingView({ lang }: { lang: 'cs' | 'en' }) {
  const t = INDEX[lang];
  const posts = POSTS.filter((p) => p.lang === lang).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <BlogShell lang={lang} switchHref={t.switchHref}>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Blog</h1>
        <p className="text-lg mb-14 max-w-2xl" style={{ color: 'rgba(232,232,240,0.8)', lineHeight: 1.7 }}>
          {t.intro}
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, idx) => (
            <Link
              key={post.slug}
              href={postPath(post)}
              className="flex flex-col rounded-2xl overflow-hidden transition-all hover:scale-[1.02]"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <img src={`${postPath(post)}/opengraph-image`} alt={post.title} width={1200} height={630} loading={idx < 3 ? 'eager' : 'lazy'} style={{ display: 'block', width: '100%', height: 'auto' }} />
              <div className="p-6 flex-1">
              <p className="text-sm mb-2" style={{ color: 'rgba(232,232,240,0.7)' }}>
                {formatDate(post.date, lang)} · {post.readingMinutes} {t.min}
              </p>
              <h2 className="sr-only">{post.title}</h2>
              <p className="text-sm" style={{ color: 'rgba(232,232,240,0.85)', lineHeight: 1.7 }}>{post.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </BlogShell>
  );
}
