import { useState } from 'react';
import { CASE_STUDIES } from '../data/siteData';
import { VideoPortfolioSlider } from '../components/VideoPortfolioSlider';

const CATEGORIES = ['All', 'Social Media Marketing', 'Graphic Design', 'Brand Strategy'] as const;

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filteredStudies =
    selectedCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === selectedCategory);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div className="max-w-3xl">
        <p
          className="font-editorial-mono text-xs font-semibold tracking-[0.18em] uppercase"
          style={{ color: 'var(--theme-accent)' }}
        >
          Social Media Marketing &amp; Creative Work
        </p>
        <h1 className="font-editorial-display mt-2 text-3xl font-black tracking-tight sm:text-5xl">
          Portfolio &amp; 3 Video Campaign Slides
        </h1>
        <p className="mt-3 text-base" style={{ color: 'var(--theme-muted)' }}>
          Interactive video campaign reels and visual case studies spanning Social Media Marketing, Graphic Design, and Hennaly Bridal Art.
        </p>
      </div>

      {/* 3 Portfolio Video Slides */}
      <section className="mt-10">
        <VideoPortfolioSlider />
      </section>

      {/* Filterable Case Studies */}
      <section className="mt-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-editorial-display text-2xl font-extrabold">Selected Case Studies</h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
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

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredStudies.map((study) => (
            <article
              key={study.id}
              className="overflow-hidden rounded-2xl border"
              style={{
                backgroundColor: 'var(--theme-card)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <div className="aspect-4/3 overflow-hidden">
                <img
                  src={study.image}
                  alt={study.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-xs">
                  <span
                    className="font-editorial-mono font-semibold uppercase"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {study.category}
                  </span>
                  <span className="font-editorial-mono" style={{ color: 'var(--theme-muted)' }}>
                    {study.year}
                  </span>
                </div>
                <h3 className="font-editorial-display mt-2 text-xl font-bold">{study.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--theme-muted)' }}>
                  {study.summary}
                </p>
                <p
                  className="mt-4 border-t pt-3 text-xs font-semibold"
                  style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-ink)' }}
                >
                  Outcome: {study.outcome}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
