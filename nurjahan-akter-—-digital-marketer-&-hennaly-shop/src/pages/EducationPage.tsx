import { BookOpen, GraduationCap, Wrench } from 'lucide-react';
import { EDUCATION_HISTORY } from '../data/siteData';

const TOOLSTACK = [
  'Meta Business Suite & Ads Manager',
  'Social Media Funnel & Reels Strategy',
  'Adobe Illustrator & Photoshop',
  'Canva Brand Systems',
  'Financial & ROAS Spreadsheets',
  'Google Ads & Analytics Basics',
  'MS Office & NTC Reporting',
  'Color Palette & Packaging Craft',
];

export function EducationPage() {
  const degrees = EDUCATION_HISTORY.filter((e) => e.type === 'Academic Degree');
  const trainings = EDUCATION_HISTORY.filter((e) => e.type === 'Professional Training');

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div className="max-w-3xl">
        <p
          className="font-editorial-mono text-xs font-semibold tracking-[0.18em] uppercase"
          style={{ color: 'var(--theme-accent)' }}
        >
          Academic &amp; Professional Credentials
        </p>
        <h1 className="font-editorial-display mt-2 text-3xl font-black tracking-tight sm:text-5xl">
          Education &amp; Training
        </h1>
        <p className="mt-3 text-base" style={{ color: 'var(--theme-muted)' }}>
          Grounded in BBA &amp; MBA Accounting education and expanded through certified training in Computer Official Applications (NTC 2023), Graphic Design (CSS 2025), and Digital Marketing (E-Learning &amp; Earning 2026).
        </p>
      </div>

      {/* Academic Degrees */}
      <section className="mt-12">
        <div className="mb-6 flex items-center gap-2.5">
          <GraduationCap className="h-5 w-5" style={{ color: 'var(--theme-accent)' }} />
          <h2 className="font-editorial-display text-xl font-extrabold uppercase tracking-wide">
            Academic Degrees
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {degrees.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--theme-card)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="font-editorial-mono text-xs font-bold uppercase"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {item.period}
                </span>
                <span className="font-editorial-mono text-xs" style={{ color: 'var(--theme-muted)' }}>
                  Accounting Dept
                </span>
              </div>
              <h3 className="font-editorial-display mt-3 text-2xl font-extrabold">{item.title}</h3>
              <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--theme-muted)' }}>
                {item.institution}
              </p>
              <p className="mt-3 text-sm font-medium">{item.focus}</p>
              <ul
                className="mt-4 space-y-2 border-t pt-4 text-sm"
                style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-muted)' }}
              >
                {item.highlights.map((hl) => (
                  <li key={hl}>• {hl}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Professional Training */}
      <section className="mt-14">
        <div className="mb-6 flex items-center gap-2.5">
          <BookOpen className="h-5 w-5" style={{ color: 'var(--theme-accent)' }} />
          <h2 className="font-editorial-display text-xl font-extrabold uppercase tracking-wide">
            Professional Training Timeline
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {trainings.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border p-6"
              style={{
                backgroundColor: 'var(--theme-card)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="font-editorial-mono rounded-full px-3 py-1 text-xs font-bold text-white"
                    style={{ backgroundColor: 'var(--theme-accent)' }}
                  >
                    {item.period}
                  </span>
                  <span className="font-editorial-mono text-[11px] uppercase" style={{ color: 'var(--theme-muted)' }}>
                    Certified
                  </span>
                </div>
                <h3 className="font-editorial-display mt-4 text-xl font-bold">{item.title}</h3>
                <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--theme-accent)' }}>
                  {item.institution}
                </p>
                <p className="mt-3 text-sm font-medium">{item.focus}</p>
              </div>
              <ul
                className="mt-5 space-y-1.5 border-t pt-4 text-xs leading-relaxed"
                style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-muted)' }}
              >
                {item.highlights.map((hl) => (
                  <li key={hl}>• {hl}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Toolstack Matrix */}
      <section
        className="mt-14 rounded-2xl border p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
        }}
      >
        <div className="flex items-center gap-2.5">
          <Wrench className="h-4 w-4" style={{ color: 'var(--theme-accent)' }} />
          <h2 className="font-editorial-display text-lg font-bold">Core Software &amp; Strategy Stack</h2>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLSTACK.map((tool) => (
            <div
              key={tool}
              className="rounded-xl border px-4 py-3 text-sm font-medium"
              style={{
                backgroundColor: 'var(--theme-card)',
                borderColor: 'var(--theme-border)',
              }}
            >
              {tool}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
