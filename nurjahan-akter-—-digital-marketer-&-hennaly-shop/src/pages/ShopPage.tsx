import { useState } from 'react';
import { Check, Plus, ShoppingBag } from 'lucide-react';
import { SHOP_PRODUCTS, ShopProduct, SITE_INFO } from '../data/siteData';

const SHOP_CATEGORIES = ['All', 'Henna Cones', 'Bridal Packages', 'Aftercare', 'Digital Kits'] as const;

interface ShopPageProps {
  onAddToCart: (product: ShopProduct) => void;
  onOpenCart: () => void;
}

export function ShopPage({ onAddToCart, onOpenCart }: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof SHOP_CATEGORIES)[number]>('All');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts =
    selectedCategory === 'All'
      ? SHOP_PRODUCTS
      : SHOP_PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleAdd = (product: ShopProduct) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    window.setTimeout(() => setJustAddedId((curr) => (curr === product.id ? null : curr)), 1200);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      {/* Hennaly Bridal Shop Brand Header */}
      <div
        className="flex flex-col justify-between gap-8 rounded-3xl border p-6 sm:p-10 lg:flex-row lg:items-center"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
        }}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div
            className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border bg-white p-2 shadow-sm"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            <img
              src={SITE_INFO.shopLogo}
              alt="Hennaly Bridal Henna Art Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <p
              className="font-editorial-mono text-xs font-semibold tracking-[0.18em] uppercase"
              style={{ color: 'var(--theme-accent)' }}
            >
              Official Storefront · By Nurjahan Akter
            </p>
            <h1 className="font-editorial-display mt-1 text-3xl font-black tracking-tight sm:text-4xl">
              Hennaly — Bridal Henna Art
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--theme-muted)' }}>
              Organic fresh-mixed bridal henna cones, aftercare oil kits, bespoke Khulna mehndi bookings, and curated branding templates.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase"
          style={{ backgroundColor: 'var(--theme-accent)' }}
        >
          <ShoppingBag className="h-4 w-4" />
          <span>View Cart &amp; Checkout</span>
        </button>
      </div>

      {/* Category Filter */}
      <div className="mt-10 flex flex-wrap gap-2">
        {SHOP_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className="rounded-full border px-4 py-2 text-xs font-semibold transition-colors"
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

      {/* Product Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => {
          const added = justAddedId === product.id;
          return (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border"
              style={{
                backgroundColor: 'var(--theme-card)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <div className="relative aspect-4/3 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                {product.badge && (
                  <span
                    className="font-editorial-mono absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase"
                    style={{ backgroundColor: '#1B2B2D' }}
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className="font-editorial-mono font-semibold uppercase"
                      style={{ color: 'var(--theme-accent)' }}
                    >
                      {product.category}
                    </span>
                    <span style={{ color: 'var(--theme-muted)' }}>{product.unit}</span>
                  </div>
                  <h2 className="font-editorial-display mt-2 text-lg font-bold">{product.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--theme-muted)' }}>
                    {product.description}
                  </p>
                </div>

                <div
                  className="mt-5 flex items-center justify-between border-t pt-4"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <span className="font-editorial-mono text-lg font-extrabold">
                    ৳{product.price.toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAdd(product)}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition-transform active:scale-95"
                    style={{ backgroundColor: added ? '#3F5B47' : 'var(--theme-accent)' }}
                  >
                    {added ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
