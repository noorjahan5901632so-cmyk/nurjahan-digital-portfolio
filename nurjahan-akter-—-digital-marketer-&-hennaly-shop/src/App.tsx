import { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import {
  ColorSwatchOption,
  HERO_PALETTE_SWATCHES,
  HeroSwatchOption,
  PageId,
  SHOP_PRODUCTS,
  ShopProduct,
  THEME_PRESETS,
  ThemePreset,
} from './data/siteData';
import { Header } from './components/Header';
import { ActiveThemeState, ColorSlideBar } from './components/ColorSlideBar';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { EducationPage } from './pages/EducationPage';
import { BlogPage } from './pages/BlogPage';
import { ShopPage } from './pages/ShopPage';
import { ContactPage } from './pages/ContactPage';

const DEFAULT_PRESET = THEME_PRESETS[0];

const INITIAL_THEME: ActiveThemeState = {
  presetId: DEFAULT_PRESET.id,
  bg: DEFAULT_PRESET.bg,
  surface: DEFAULT_PRESET.surface,
  card: DEFAULT_PRESET.card,
  ink: DEFAULT_PRESET.ink,
  muted: DEFAULT_PRESET.muted,
  accent: DEFAULT_PRESET.accent,
  accent2: DEFAULT_PRESET.accent2,
  border: DEFAULT_PRESET.border,
  fontStyle: 'sans',
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [theme, setTheme] = useState<ActiveThemeState>(INITIAL_THEME);
  const [heroTheme, setHeroTheme] = useState<HeroSwatchOption>(HERO_PALETTE_SWATCHES[0]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [gmpQuotaWarning, setGmpQuotaWarning] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: SHOP_PRODUCTS[0], quantity: 1 },
  ]);

  // Tier-2 Google Maps Platform Demo Key Quota Listener
  useEffect(() => {
    const handleQuota = (event: Event) => {
      const detail = (event as CustomEvent<{ reason?: string }>).detail;
      setGmpQuotaWarning(
        detail?.reason ||
          'Google Maps demo key quota or authorization limit reached. Use the direct Google Maps link on the Contact section.'
      );
    };
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  // Apply dynamic background & text font color variables to document root
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-bg', theme.bg);
    root.style.setProperty('--theme-surface', theme.surface);
    root.style.setProperty('--theme-card', theme.card);
    root.style.setProperty('--theme-ink', theme.ink);
    root.style.setProperty('--theme-muted', theme.muted);
    root.style.setProperty('--theme-accent', theme.accent);
    root.style.setProperty('--theme-accent-2', theme.accent2);
    root.style.setProperty('--theme-border', theme.border);
    root.style.setProperty(
      '--theme-font-sans',
      theme.fontStyle === 'serif'
        ? "'Playfair Display', Georgia, serif"
        : "'Figtree', ui-sans-serif, system-ui, sans-serif"
    );
  }, [theme]);

  const handleSelectPreset = (preset: ThemePreset) => {
    setTheme((prev) => ({
      ...prev,
      presetId: preset.id,
      bg: preset.bg,
      surface: preset.surface,
      card: preset.card,
      ink: preset.ink,
      muted: preset.muted,
      accent: preset.accent,
      accent2: preset.accent2,
      border: preset.border,
    }));
  };

  const handleSelectBgSwatch = (swatch: ColorSwatchOption) => {
    setTheme((prev) => ({
      ...prev,
      presetId: 'custom',
      bg: swatch.hex,
      surface: swatch.recommendedSurface,
      card: swatch.recommendedCard,
      ink: swatch.recommendedText,
      muted: swatch.recommendedMuted,
      border: swatch.recommendedBorder,
    }));
  };

  const handleSelectTextSwatch = (hex: string, muted: string) => {
    setTheme((prev) => ({
      ...prev,
      presetId: 'custom',
      ink: hex,
      muted,
    }));
  };

  const handleAddToCart = (product: ShopProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.product.id === productId
            ? { ...i, quantity: Math.max(0, i.quantity + delta) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const colorSlideElement = (
    <ColorSlideBar
      theme={theme}
      heroTheme={heroTheme}
      onSelectHeroSwatch={setHeroTheme}
      onSelectPreset={handleSelectPreset}
      onSelectBgSwatch={handleSelectBgSwatch}
      onSelectTextSwatch={handleSelectTextSwatch}
      onToggleFontStyle={(fontStyle) => setTheme((prev) => ({ ...prev, fontStyle }))}
      onReset={() => {
        setTheme(INITIAL_THEME);
        setHeroTheme(HERO_PALETTE_SWATCHES[0]);
      }}
    />
  );

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: 'var(--theme-bg)',
        color: 'var(--theme-ink)',
        fontFamily: 'var(--theme-font-sans)',
      }}
    >
      {/* Tier-2 Google Maps Platform Demo Key Quota Alert */}
      {gmpQuotaWarning && (
        <div
          role="alert"
          className="sticky top-0 z-50 flex items-center justify-between gap-3 border-b border-amber-300 bg-amber-50 px-4 py-2.5 text-xs text-amber-950 sm:px-6"
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />
            <span>
              <strong>Google Maps Notice:</strong> {gmpQuotaWarning}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setGmpQuotaWarning(null)}
            className="rounded p-1 hover:bg-amber-200/60"
            aria-label="Dismiss map notice"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <Header
        activePage={activePage}
        onNavigate={setActivePage}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {activePage !== 'home' && colorSlideElement}

      <main>
        {activePage === 'home' && (
          <HomePage
            heroTheme={heroTheme}
            onNavigate={setActivePage}
            colorSlideSlot={colorSlideElement}
          />
        )}
        {activePage === 'about' && <AboutPage onNavigate={setActivePage} />}
        {activePage === 'portfolio' && <PortfolioPage />}
        {activePage === 'education' && <EducationPage />}
        {activePage === 'blog' && <BlogPage />}
        {activePage === 'shop' && (
          <ShopPage
            onAddToCart={handleAddToCart}
            onOpenCart={() => setCartOpen(true)}
          />
        )}
        {activePage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={setActivePage} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={setActivePage}
      />
    </div>
  );
}
