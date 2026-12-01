import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, ShoppingBag } from 'lucide-react';
import Elias from '../components/ui/elias-author-hero';
import {
  HeroSwatchOption,
  PageId,
  SERVICES_LIST,
  SHOP_PRODUCTS,
  SITE_INFO,
} from '../data/siteData';
import { VideoPortfolioSlider } from '../components/VideoPortfolioSlider';
import { SonadangaMap } from '../components/SonadangaMap';

interface HomePageProps {
  heroTheme: HeroSwatchOption;
  onNavigate: (page: PageId) => void;
  colorSlideSlot: React.ReactNode;
}

export function HomePage({ heroTheme, onNavigate, colorSlideSlot }: HomePageProps) {
  const handleHeroRoute = (href: string) => {
    const clean = href.replace(/^#/, '') as PageId;
    if (['home', 'about', 'portfolio', 'education', 'blog', 'shop', 'contact'].includes(clean)) {
      onNavigate(clean);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Hero Section featuring Nurjahan's 1st Portrait Cutout + Integrated Elias Editorial Hero */}
      <Elias
        hideNavbar
        onNavigate={handleHeroRoute}
        themeColors={{
          page: heroTheme.page,
          accent: heroTheme.accent,
          ink: heroTheme.ink,
          muted: heroTheme.muted,
          paper: heroTheme.paper,
          splashBg: heroTheme.splashBg,
          splashInk: '#FFF8FB',
        }}
        name={{ first: 'Nurjahan', last: 'Akter' }}
        intro={{
          roles: ['Digital Marketer', 'Graphic Designer', 'Hennaly Founder'],
          headline: ['Create with craft.', 'Strategize with rigor.', 'Grow with clarity.'],
          description:
            'BBA & MBA Accounting graduate blending Social Media Marketing, Graphic Design (CSS 2025), and boutique bridal entrepreneurship in Sonadanga, Khulna.',
        }}
        portrait={{
          src: SITE_INFO.heroPortrait,
          alt: 'Nurjahan Akter full editorial portrait cutout',
          width: 720,
          height: 1120,
        }}
        bookCard={{
          href: '#portfolio',
          open: 'Open',
          close: 'Close and view next campaign',
          folio: '01',
        }}
        books={[
          {
            label: 'Featured Campaign',
            title: 'Social Media Growth',
            coverLines: ['Social', 'Media', 'Growth'],
            topics: ['Meta Ads', 'Reels'],
            art: 'sunrise',
            colors: { cover: '#0A5F8A', type: '#FFF8FB', spine: '#FBC5AE' },
            chapter: 'Niche 01',
            chapterTitle: 'Social Media Marketing',
            text: 'Turning scroll habits into loyal brand communities through crisp storytelling, Reels hooks, and ROI-driven ad funnels.',
          },
          {
            label: 'Bridal Venture',
            title: 'Hennaly Bridal Art',
            coverLines: ['Hennaly', 'Bridal', 'Henna'],
            topics: ['Khulna', 'Organic'],
            art: 'lamp',
            colors: { cover: '#120B1E', type: '#FFF8FB', spine: '#F2B6D9' },
            chapter: 'Shop 02',
            chapterTitle: 'Beauty In Detail',
            text: 'Hand-rolled organic henna cones, essential oil aftercare, and bespoke bridal mehndi bookings across Khulna.',
          },
          {
            label: 'Design System',
            title: 'Visual Identity CSS',
            coverLines: ['Visual', 'Identity', 'Systems'],
            topics: ['Branding', 'Color'],
            art: 'path',
            colors: { cover: '#5B2D5E', type: '#FFF8FB', spine: '#F2B6D9' },
            chapter: 'Craft 03',
            chapterTitle: 'Graphic Design',
            text: 'Royal plum, pastel rose, and ocean cyan color architecture engineered for memorable packaging and high-converting feeds.',
          },
        ]}
        letter={{
          eyebrow: 'Strategy Note',
          greeting: 'Dear Brands & Brides,',
          stamp: 'Khulna · Studio',
          postmark: 'SONADANGA',
          seal: 'NA',
          sealing: 'Sealed for Growth',
          counter: 'Note',
          messages: [
            'Every strong brand starts with two essentials: honest visual craft and disciplined numbers behind every campaign.',
            'From BBA & MBA Accounting clarity to Social Media Marketing and Hennaly Bridal Art, we build stories that convert.',
          ],
        }}
        socialLinks={[
          { label: 'Portfolio', href: '#portfolio' },
          { label: 'Education', href: '#education' },
          { label: 'Hennaly Shop', href: '#shop' },
          { label: 'Sonadanga Map', href: '#contact' },
        ]}
      />

      {/* Background & Text Font Color Slide Bar */}
      {colorSlideSlot}

      {/* Services Section featuring Nurjahan's 2nd Portrait Cutout (Woman with Laptop) */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Portrait Frame with 2nd Pic */}
          <div className="lg:col-span-5">
            <div
              className="relative overflow-hidden rounded-3xl border pt-8 px-6"
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <div className="mb-4 flex items-center justify-between">
                <span
                  className="font-editorial-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  Services &amp; Niches
                </span>
                <span className="font-editorial-mono text-[11px]" style={{ color: 'var(--theme-muted)' }}>
                  Sonadanga · Khulna
                </span>
              </div>
              <img
                src={SITE_INFO.servicesPortrait}
                alt="Nurjahan Akter holding laptop for Digital Marketing Services"
                className="mx-auto max-h-[480px] w-auto object-contain object-bottom"
              />
            </div>
          </div>

          {/* Right Services Grid */}
          <div className="lg:col-span-7">
            <p
              className="font-editorial-mono text-xs font-semibold tracking-[0.18em] uppercase"
              style={{ color: 'var(--theme-accent)' }}
            >
              What I Deliver
            </p>
            <h2 className="font-editorial-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Social Media Marketing Meets Visual &amp; Financial Precision
            </h2>
            <p className="mt-3 max-w-2xl text-base" style={{ color: 'var(--theme-muted)' }}>
              Trained in Graphic Design (CSS 2025) and Digital Marketing (E-Learning &amp; Earning 2026), grounded by BBA &amp; MBA degrees in Accounting.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {SERVICES_LIST.map((service) => (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border p-6 transition-transform duration-300 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--theme-card)',
                    borderColor: 'var(--theme-border)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="font-editorial-mono text-xs font-bold"
                        style={{ color: 'var(--theme-accent)' }}
                      >
                        {service.number}
                      </span>
                      <span className="text-[11px] font-medium" style={{ color: 'var(--theme-muted)' }}>
                        {service.niche}
                      </span>
                    </div>
                    <h3 className="font-editorial-display mt-3 text-lg font-bold">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--theme-muted)' }}>
                      {service.description}
                    </p>
                  </div>
                  <ul className="mt-4 space-y-1.5 border-t pt-4 text-xs" style={{ borderColor: 'var(--theme-border)' }}>
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2 font-medium">
                        <Check className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--theme-accent)' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3-Slide Video Portfolio Highlight */}
      <section
        className="border-y py-16 sm:py-20"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
        }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className="font-editorial-mono text-xs font-semibold tracking-[0.18em] uppercase"
                style={{ color: 'var(--theme-accent)' }}
              >
                Featured Reels
              </p>
              <h2 className="font-editorial-display mt-1 text-2xl font-extrabold sm:text-3xl">
                3 Portfolio Video Slides
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('portfolio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase underline underline-offset-4"
              style={{ color: 'var(--theme-accent)' }}
            >
              <span>Explore Full Portfolio</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <VideoPortfolioSlider />
        </div>
      </section>

      {/* Hennaly Bridal Shop Preview */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={SITE_INFO.shopLogo}
              alt="Hennaly Bridal Henna Art Logo"
              className="h-16 w-16 rounded-2xl border bg-white object-contain p-1.5"
              style={{ borderColor: 'var(--theme-border)' }}
            />
            <div>
              <p
                className="font-editorial-mono text-xs font-semibold tracking-[0.16em] uppercase"
                style={{ color: 'var(--theme-accent)' }}
              >
                My Shop · Bridal Venture
              </p>
              <h2 className="font-editorial-display text-2xl font-extrabold sm:text-3xl">
                Hennaly — Bridal Henna Art
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onNavigate('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase"
            style={{ backgroundColor: 'var(--theme-accent)' }}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Visit Hennaly Shop</span>
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SHOP_PRODUCTS.slice(0, 3).map((product) => (
            <div
              key={product.id}
              onClick={() => {
                onNavigate('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group cursor-pointer overflow-hidden rounded-2xl border transition-all hover:-translate-y-1"
              style={{
                backgroundColor: 'var(--theme-card)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <div className="aspect-4/3 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <span className="font-editorial-mono text-[11px] uppercase" style={{ color: 'var(--theme-accent)' }}>
                  {product.category}
                </span>
                <h3 className="mt-1 text-base font-bold">{product.name}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-editorial-mono text-sm font-bold">
                    ৳{product.price.toLocaleString()}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: 'var(--theme-accent)' }}>
                    View <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Studio Location & Direct Email Strip */}
      <section
        className="border-t py-16"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
        }}
      >
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <span
              className="font-editorial-mono text-xs font-semibold tracking-[0.16em] uppercase"
              style={{ color: 'var(--theme-accent)' }}
            >
              Khulna Studio &amp; Direct Contact
            </span>
            <h2 className="font-editorial-display mt-2 text-2xl font-extrabold sm:text-3xl">
              Find Me in Sonadanga, Khulna
            </h2>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--theme-muted)' }}>
              Available for Social Media Marketing consultations, Graphic Design campaigns, and Hennaly Bridal Henna bookings.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--theme-accent)' }} />
                <a href={`mailto:${SITE_INFO.email}`} className="font-medium break-all underline">
                  {SITE_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0" style={{ color: 'var(--theme-accent)' }} />
                <span>{SITE_INFO.location}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold tracking-wider uppercase"
              style={{
                borderColor: 'var(--theme-ink)',
                color: 'var(--theme-ink)',
              }}
            >
              <span>Open Contact Page</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="lg:col-span-7">
            <SonadangaMap heightClass="h-[320px]" />
          </div>
        </div>
      </section>
    </div>
  );
}
