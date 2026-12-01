import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  BLOG_POSTS,
  CASE_STUDIES,
  EDUCATION_HISTORY,
  PageId,
  PORTFOLIO_VIDEO_SLIDES,
  SERVICES_LIST,
  SHOP_PRODUCTS,
} from '../data/siteData';

interface SearchResultItem {
  id: string;
  title: string;
  section: string;
  subtitle: string;
  targetPage: PageId;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');

  const allItems: SearchResultItem[] = useMemo(() => {
    return [
      ...SERVICES_LIST.map((s) => ({
        id: `srv-${s.id}`,
        title: s.title,
        section: 'Home · Services',
        subtitle: s.niche,
        targetPage: 'home' as PageId,
      })),
      ...PORTFOLIO_VIDEO_SLIDES.map((v) => ({
        id: `vid-${v.id}`,
        title: v.title,
        section: `Portfolio · Video Slide ${v.slideNumber}`,
        subtitle: v.niche,
        targetPage: 'portfolio' as PageId,
      })),
      ...CASE_STUDIES.map((c) => ({
        id: `cs-${c.id}`,
        title: c.title,
        section: 'Portfolio · Case Study',
        subtitle: c.category,
        targetPage: 'portfolio' as PageId,
      })),
      ...EDUCATION_HISTORY.map((e) => ({
        id: `edu-${e.id}`,
        title: `${e.title} (${e.institution})`,
        section: 'Education',
        subtitle: e.focus,
        targetPage: 'education' as PageId,
      })),
      ...BLOG_POSTS.map((b) => ({
        id: `blog-${b.id}`,
        title: b.title,
        section: 'Blog',
        subtitle: b.category,
        targetPage: 'blog' as PageId,
      })),
      ...SHOP_PRODUCTS.map((p) => ({
        id: `shop-${p.id}`,
        title: p.name,
        section: `Shop · ৳${p.price}`,
        subtitle: p.category,
        targetPage: 'shop' as PageId,
      })),
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
    );
  }, [query, allItems]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--theme-bg)',
          borderColor: 'var(--theme-border)',
          color: 'var(--theme-ink)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3.5"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--theme-accent)' }} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search portfolio videos, education (BBA/MBA/NTC/CSS), blog, or Hennaly shop..."
            className="w-full bg-transparent text-sm outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border"
            style={{ borderColor: 'var(--theme-border)' }}
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] divide-y overflow-y-auto" style={{ borderColor: 'var(--theme-border)' }}>
          {filtered.length === 0 ? (
            <p className="p-8 text-center text-sm" style={{ color: 'var(--theme-muted)' }}>
              No results matched “{query}”. Try searching Social Media, Bridal, Accounting, or Cones.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.targetPage);
                  onClose();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-black/5"
              >
                <div>
                  <span
                    className="font-editorial-mono text-[10px] tracking-wider uppercase"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {item.section}
                  </span>
                  <p className="mt-0.5 text-sm font-semibold">{item.title}</p>
                  <p className="text-xs" style={{ color: 'var(--theme-muted)' }}>
                    {item.subtitle}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
