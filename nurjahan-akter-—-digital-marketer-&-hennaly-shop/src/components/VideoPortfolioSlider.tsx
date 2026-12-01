import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import { PORTFOLIO_VIDEO_SLIDES } from '../data/siteData';

export function VideoPortfolioSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(18);

  const slide = PORTFOLIO_VIDEO_SLIDES[activeIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((idx) => (idx + 1) % PORTFOLIO_VIDEO_SLIDES.length);
          return 0;
        }
        return prev + 1.25;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const selectSlide = (idx: number) => {
    setActiveIndex(idx);
    setProgress(0);
    setIsPlaying(true);
  };

  const activeBeatIndex =
    progress < 34 ? 0 : progress < 68 ? 1 : 2;

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{
        backgroundColor: 'var(--theme-card)',
        borderColor: 'var(--theme-border)',
      }}
    >
      {/* Top Slide Switcher Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4"
        style={{ borderColor: 'var(--theme-border)' }}
      >
        <div>
          <span
            className="font-editorial-mono text-[11px] font-medium tracking-[0.16em] uppercase"
            style={{ color: 'var(--theme-accent)' }}
          >
            Video Portfolio Reel · {slide.slideNumber}
          </span>
          <h3 className="font-editorial-display mt-0.5 text-lg font-bold sm:text-xl">
            {slide.title}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          {PORTFOLIO_VIDEO_SLIDES.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectSlide(idx)}
                className="font-editorial-mono rounded-full border px-3 py-1.5 text-xs font-semibold transition-all"
                style={{
                  borderColor: active ? 'var(--theme-accent)' : 'var(--theme-border)',
                  backgroundColor: active ? 'var(--theme-accent)' : 'transparent',
                  color: active ? '#FFFFFF' : 'var(--theme-ink)',
                }}
              >
                0{idx + 1}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() =>
              selectSlide(
                (activeIndex - 1 + PORTFOLIO_VIDEO_SLIDES.length) %
                  PORTFOLIO_VIDEO_SLIDES.length
              )
            }
            className="flex h-8 w-8 items-center justify-center rounded-full border"
            style={{ borderColor: 'var(--theme-border)' }}
            aria-label="Previous video slide"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => selectSlide((activeIndex + 1) % PORTFOLIO_VIDEO_SLIDES.length)}
            className="flex h-8 w-8 items-center justify-center rounded-full border"
            style={{ borderColor: 'var(--theme-border)' }}
            aria-label="Next video slide"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Split: Animated Cinema Frame + Campaign Breakdown */}
      <div className="grid lg:grid-cols-12">
        <div className="relative aspect-4/3 overflow-hidden bg-[#0C0420] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
          <img
            src={slide.poster}
            alt={slide.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out"
            style={{
              transform: isPlaying
                ? `scale(${1 + (progress / 100) * 0.08})`
                : 'scale(1)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30" />

          {/* Top Cinema Overlay */}
          <div className="absolute top-4 right-4 left-4 flex items-center justify-between text-xs text-white">
            <span className="font-editorial-mono rounded-full bg-black/55 px-3 py-1 tracking-wider uppercase backdrop-blur-xs">
              {slide.niche}
            </span>
            <span className="font-editorial-mono rounded-full bg-black/55 px-3 py-1 backdrop-blur-xs">
              {slide.duration}
            </span>
          </div>

          {/* Center Play / Pause Button */}
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause video reel' : 'Play video reel'}
            className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/55 text-white backdrop-blur-md transition-transform hover:scale-105"
          >
            {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="ml-0.5 h-6 w-6" />}
          </button>

          {/* Bottom Storyboard Beat & Progress Scrubber */}
          <div className="absolute right-4 bottom-4 left-4 text-white">
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-white/90">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D391B0]" />
              <span>{slide.storyboardBeats[activeBeatIndex]}</span>
            </div>
            <div
              className="h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/25"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
                setProgress(pct);
              }}
            >
              <div
                className="h-full transition-all duration-100"
                style={{
                  width: `${progress}%`,
                  backgroundColor: '#D391B0',
                }}
              />
            </div>
          </div>
        </div>

        {/* Right Details Column */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <p
              className="font-editorial-mono text-[11px] tracking-[0.14em] uppercase"
              style={{ color: 'var(--theme-muted)' }}
            >
              Client · {slide.client}
            </p>
            <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--theme-ink)' }}>
              {slide.summary}
            </p>

            <div className="mt-6 space-y-2.5">
              <p
                className="font-editorial-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                style={{ color: 'var(--theme-accent)' }}
              >
                Storyboard Sequence
              </p>
              {slide.storyboardBeats.map((beat, idx) => (
                <div
                  key={beat}
                  className="rounded-lg border px-3 py-2 text-xs transition-colors"
                  style={{
                    borderColor:
                      idx === activeBeatIndex ? 'var(--theme-accent)' : 'var(--theme-border)',
                    backgroundColor:
                      idx === activeBeatIndex ? 'var(--theme-surface)' : 'transparent',
                    color: 'var(--theme-ink)',
                  }}
                >
                  {beat}
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-6 grid grid-cols-3 gap-3 border-t pt-5"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            {slide.metrics.map((m) => (
              <div key={m.label}>
                <p
                  className="font-editorial-display text-lg font-extrabold sm:text-xl"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {m.value}
                </p>
                <p className="text-[11px]" style={{ color: 'var(--theme-muted)' }}>
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
