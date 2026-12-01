import { useState } from 'react';
import { ArrowUpRight, Clock, X } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/siteData';

const BLOG_CATEGORIES = ['All', 'Social Media', 'Design & Color', 'Analytics', 'Bridal Business'] as const;

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof BLOG_CATEGORIES)[number]>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const visiblePosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p
            className="font-editorial-mono text-xs font-semibold tracking-[0.18em] uppercase"
            style={{ color: 'var(--theme-accent)' }}
          >
            Journal &amp; Marketing Notes
          </p>
          <h1 className="font-editorial-display mt-2 text-3xl font-black tracking-tight sm:text-5xl">
            Blog &amp; Strategy Essays
          </h1>
          <p className="mt-3 text-base" style={{ color: 'var(--theme-muted)' }}>
            Insights on Social Media Marketing, color psychology, accounting-led growth, and running Hennaly Bridal Henna Art.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {BLOG_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  borderColor: active ? 'var(--theme-accent)' : 'var(--theme-border)',
                  backgroundColor: active ? 'var(--theme-accent)' : 'var(--theme-card)',
                  color: active ? '#FFFFFF' : 'var(--theme-ink)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {visiblePosts.map((post) => (
          <article
            key={post.id}
            onClick={() => setActivePost(post)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border transition-transform hover:-translate-y-1"
            style={{
              backgroundColor: 'var(--theme-card)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <div className="aspect-4/3 overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span
                    className="font-editorial-mono font-semibold uppercase"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1" style={{ color: 'var(--theme-muted)' }}>
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime} · {post.date}
                  </span>
                </div>
                <h2 className="font-editorial-display mt-3 text-xl font-bold leading-snug">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--theme-muted)' }}>
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 text-xs font-bold uppercase" style={{ color: 'var(--theme-accent)' }}>
                <span>Read Article</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setActivePost(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border p-6 sm:p-8 shadow-2xl"
            style={{
              backgroundColor: 'var(--theme-bg)',
              borderColor: 'var(--theme-border)',
              color: 'var(--theme-ink)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className="font-editorial-mono text-xs font-semibold uppercase"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {activePost.category} · {activePost.date}
                </span>
                <h2 className="font-editorial-display mt-1 text-2xl font-extrabold">
                  {activePost.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border"
                style={{ borderColor: 'var(--theme-border)' }}
                aria-label="Close article"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <img
              src={activePost.image}
              alt={activePost.title}
              className="mt-5 aspect-4/3 w-full rounded-xl object-cover"
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed" style={{ color: 'var(--theme-muted)' }}>
              {activePost.content.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
