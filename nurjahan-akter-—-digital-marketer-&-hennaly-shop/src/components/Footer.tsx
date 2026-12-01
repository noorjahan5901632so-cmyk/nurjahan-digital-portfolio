import { Mail, MapPin } from 'lucide-react';
import { PageId, SITE_INFO } from '../data/siteData';

export function Footer({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const go = (id: PageId) => {
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="border-t py-12 transition-colors"
      style={{
        backgroundColor: 'var(--theme-bg)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4">
            <img
              src={SITE_INFO.brandLogo}
              alt="Nurjahan Akter Logo"
              className="h-14 w-14 rounded-2xl border bg-white object-contain p-1"
              style={{ borderColor: 'var(--theme-border)' }}
            />
            <img
              src={SITE_INFO.shopLogo}
              alt="Hennaly Bridal Logo"
              className="h-14 w-14 rounded-2xl border bg-white object-contain p-1"
              style={{ borderColor: 'var(--theme-border)' }}
            />
          </div>
          <p className="font-editorial-display mt-4 text-lg font-extrabold">Nurjahan Akter</p>
          <p className="mt-1 max-w-sm text-sm" style={{ color: 'var(--theme-muted)' }}>
            Digital Marketer, Social Media Strategist, Graphic Designer, and Founder of Hennaly Bridal Henna Art.
          </p>
        </div>

        <div className="md:col-span-3">
          <p
            className="font-editorial-mono text-xs font-bold tracking-[0.14em] uppercase"
            style={{ color: 'var(--theme-accent)' }}
          >
            Pages
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm font-medium">
            {(['home', 'about', 'portfolio', 'education', 'blog', 'shop', 'contact'] as PageId[]).map(
              (page) => (
                <li key={page}>
                  <button
                    type="button"
                    onClick={() => go(page)}
                    className="capitalize transition-opacity hover:opacity-75"
                  >
                    {page}
                  </button>
                </li>
              )
            )}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p
            className="font-editorial-mono text-xs font-bold tracking-[0.14em] uppercase"
            style={{ color: 'var(--theme-accent)' }}
          >
            Contact &amp; Studio
          </p>
          <div className="mt-3 space-y-2.5 text-sm">
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--theme-accent)' }} />
              <a href={`mailto:${SITE_INFO.email}`} className="break-all underline">
                {SITE_INFO.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0" style={{ color: 'var(--theme-accent)' }} />
              <span>{SITE_INFO.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div
        className="mx-auto mt-10 flex max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t px-4 pt-6 text-xs sm:px-6 lg:px-10"
        style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-muted)' }}
      >
        <p>© {new Date().getFullYear()} Nurjahan Akter &amp; Hennaly Bridal Henna Art.</p>
        <p>Sonadanga, Khulna · Bangladesh</p>
      </div>
    </footer>
  );
}
