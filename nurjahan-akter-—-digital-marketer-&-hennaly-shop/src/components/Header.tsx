import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { PageId, SITE_INFO } from '../data/siteData';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'education', label: 'Education' },
  { id: 'blog', label: 'Blog' },
  { id: 'shop', label: 'Shop' },
  { id: 'contact', label: 'Contact' },
];

export function Header({
  activePage,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenSearch,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (id: PageId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--theme-bg) 90%, transparent)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Left: Nurjahan Akter Brand Logo + Menu */}
        <div className="flex items-center gap-6 lg:gap-8">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="group flex shrink-0 items-center gap-3 text-left focus:outline-none"
            aria-label="Nurjahan Akter Home"
          >
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border p-1 transition-transform duration-300 group-hover:scale-105"
              style={{
                backgroundColor: '#FFFFFF',
                borderColor: 'var(--theme-border)',
              }}
            >
              <img
                src={SITE_INFO.brandLogo}
                alt="Nurjahan Akter Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <span
                className="font-editorial-display block text-[15px] font-extrabold tracking-tight"
                style={{ color: 'var(--theme-ink)' }}
              >
                Nurjahan Akter
              </span>
              <span
                className="font-editorial-mono block text-[10px] tracking-[0.16em] uppercase"
                style={{ color: 'var(--theme-muted)' }}
              >
                Digital Marketer
              </span>
            </div>
          </button>

          {/* Desktop Primary Navigation (Left-aligned after logo) */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative px-3 py-2 text-[13px] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-colors"
                  style={{
                    color: isActive ? 'var(--theme-accent)' : 'var(--theme-ink)',
                  }}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute right-3 bottom-1 left-3 h-[2px]"
                      style={{ backgroundColor: 'var(--theme-accent)' }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Search, Cart, and Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-[12px] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-opacity hover:opacity-80"
            style={{
              borderColor: 'var(--theme-border)',
              color: 'var(--theme-ink)',
              backgroundColor: 'var(--theme-card)',
            }}
            aria-label="Search site"
          >
            <Search className="h-3.5 w-3.5" style={{ color: 'var(--theme-accent)' }} />
            <span className="hidden sm:inline">Search</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-[12px] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-transform hover:scale-[1.02]"
            style={{
              backgroundColor: 'var(--theme-accent)',
              color: '#FFFFFF',
            }}
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Cart</span>
            <span className="font-editorial-mono rounded-full bg-black/20 px-1.5 py-0.5 text-[11px] leading-none">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden"
            style={{
              borderColor: 'var(--theme-border)',
              color: 'var(--theme-ink)',
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          className="border-t px-4 py-4 lg:hidden"
          style={{
            backgroundColor: 'var(--theme-bg)',
            borderColor: 'var(--theme-border)',
          }}
        >
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className="rounded-lg border px-3 py-2.5 text-left text-[13px] font-semibold tracking-[0.06em] uppercase"
                  style={{
                    borderColor: isActive ? 'var(--theme-accent)' : 'var(--theme-border)',
                    backgroundColor: isActive ? 'var(--theme-surface)' : 'transparent',
                    color: isActive ? 'var(--theme-accent)' : 'var(--theme-ink)',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
