import { ArrowRight, Award, Sparkles } from 'lucide-react';
import { PageId, SITE_INFO } from '../data/siteData';

const NICHES = [
  {
    title: 'Social Media Marketing',
    detail: 'Audience growth, Reels storytelling, Meta Ads Manager & community engagement across Facebook and Instagram.',
  },
  {
    title: 'Graphic Design & Visual Systems',
    detail: 'CSS 2025 trained brand identity, packaging, social post kits, and color psychology palettes.',
  },
  {
    title: 'Accounting-Backed Ad Strategy',
    detail: 'Applying BBA & MBA Accounting rigor to ROAS tracking, pricing tiers, and unit-economic marketing budgets.',
  },
  {
    title: 'Hennaly Bridal Henna Art',
    detail: 'Founder & lead artist delivering organic bridal henna cones, aftercare kits, and custom mehndi artistry in Khulna.',
  },
];

export function AboutPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left: 3rd Portrait Cutout (Teal Hijab) */}
        <div className="lg:col-span-5">
          <div
            className="overflow-hidden rounded-3xl border pt-8 px-6"
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <div className="mb-3 flex items-center justify-between text-xs">
              <span
                className="font-editorial-mono font-semibold tracking-[0.16em] uppercase"
                style={{ color: 'var(--theme-accent)' }}
              >
                About Nurjahan
              </span>
              <span className="font-editorial-mono" style={{ color: 'var(--theme-muted)' }}>
                Khulna, BD
              </span>
            </div>
            <img
              src={SITE_INFO.aboutPortrait}
              alt="Nurjahan Akter in teal hijab portrait cutout"
              className="mx-auto max-h-[540px] w-auto object-contain object-bottom"
            />
          </div>
        </div>

        {/* Right: Story & Niches */}
        <div className="lg:col-span-7">
          <p
            className="font-editorial-mono text-xs font-semibold tracking-[0.18em] uppercase"
            style={{ color: 'var(--theme-accent)' }}
          >
            Digital Marketer · Designer · Founder
          </p>
          <h1 className="font-editorial-display mt-2 text-3xl font-black tracking-tight sm:text-5xl">
            Where Analytical Numbers Meet Creative Brand Craft
          </h1>

          <div className="mt-6 space-y-4 text-base leading-relaxed" style={{ color: 'var(--theme-muted)' }}>
            <p>
              I am <strong style={{ color: 'var(--theme-ink)' }}>Nurjahan Akter</strong>, a digital marketer, graphic designer, and entrepreneur based in{' '}
              <strong style={{ color: 'var(--theme-ink)' }}>Sonadanga, Khulna</strong>.
            </p>
            <p>
              My academic path in <strong style={{ color: 'var(--theme-ink)' }}>BBA and MBA (Accounting Department)</strong> taught me how businesses actually make and sustain profit. Rather than separating numbers from creativity, I pursued certified training in{' '}
              <strong style={{ color: 'var(--theme-ink)' }}>Computer Official Application (NTC, 2023)</strong>,{' '}
              <strong style={{ color: 'var(--theme-ink)' }}>Graphic Design (CSS, 2025)</strong>, and{' '}
              <strong style={{ color: 'var(--theme-ink)' }}>Digital Marketing (E-Learning &amp; Earning, 2026)</strong>.
            </p>
            <p>
              Alongside client Social Media Marketing campaigns, I founded{' '}
              <strong style={{ color: 'var(--theme-ink)' }}>Hennaly Bridal Henna Art</strong>—putting every branding, video reel, and customer-conversion framework into practice firsthand.
            </p>
          </div>

          {/* Dual Brand Lockup */}
          <div
            className="mt-8 grid gap-4 rounded-2xl border p-5 sm:grid-cols-2"
            style={{
              backgroundColor: 'var(--theme-card)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <div className="flex items-center gap-3.5">
              <img
                src={SITE_INFO.brandLogo}
                alt="Nurjahan Akter Logo"
                className="h-14 w-14 rounded-xl border bg-white object-contain p-1"
                style={{ borderColor: 'var(--theme-border)' }}
              />
              <div>
                <p className="text-sm font-bold">Nurjahan Akter</p>
                <p className="text-xs" style={{ color: 'var(--theme-muted)' }}>
                  Create · Strategize · Grow
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3.5">
              <img
                src={SITE_INFO.shopLogo}
                alt="Hennaly Bridal Logo"
                className="h-14 w-14 rounded-xl border bg-white object-contain p-1"
                style={{ borderColor: 'var(--theme-border)' }}
              />
              <div>
                <p className="text-sm font-bold">Hennaly Bridal Art</p>
                <p className="text-xs" style={{ color: 'var(--theme-muted)' }}>
                  Beauty in every detail
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onNavigate('portfolio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold tracking-wider text-white uppercase"
              style={{ backgroundColor: 'var(--theme-accent)' }}
            >
              <span>View Portfolio &amp; Videos</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('education');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-xs font-bold tracking-wider uppercase"
              style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-ink)' }}
            >
              <Award className="h-4 w-4" style={{ color: 'var(--theme-accent)' }} />
              <span>View Education</span>
            </button>
          </div>
        </div>
      </div>

      {/* Niches Section */}
      <section className="mt-20">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4" style={{ color: 'var(--theme-accent)' }} />
          <span
            className="font-editorial-mono text-xs font-semibold tracking-[0.18em] uppercase"
            style={{ color: 'var(--theme-accent)' }}
          >
            My Core Niches
          </span>
        </div>
        <h2 className="font-editorial-display mt-2 text-2xl font-extrabold sm:text-3xl">
          Focused Expertise Across Growth, Craft &amp; Commerce
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {NICHES.map((niche, idx) => (
            <div
              key={niche.title}
              className="rounded-2xl border p-6"
              style={{
                backgroundColor: 'var(--theme-card)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <span
                className="font-editorial-mono text-xs font-bold"
                style={{ color: 'var(--theme-accent)' }}
              >
                0{idx + 1}
              </span>
              <h3 className="font-editorial-display mt-3 text-lg font-bold">{niche.title}</h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--theme-muted)' }}>
                {niche.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
