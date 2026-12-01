import { useState } from 'react';
import { ChevronLeft, ChevronRight, Palette, RotateCcw, Type } from 'lucide-react';
import {
  BACKGROUND_SLIDE_SWATCHES,
  ColorSwatchOption,
  HERO_PALETTE_SWATCHES,
  HeroSwatchOption,
  SITE_INFO,
  TEXT_COLOR_SLIDE_SWATCHES,
  THEME_PRESETS,
  ThemePreset,
} from '../data/siteData';

export interface ActiveThemeState {
  presetId: string;
  bg: string;
  surface: string;
  card: string;
  ink: string;
  muted: string;
  accent: string;
  accent2: string;
  border: string;
  fontStyle: 'sans' | 'serif';
}

interface ColorSlideBarProps {
  theme: ActiveThemeState;
  heroTheme: HeroSwatchOption;
  onSelectHeroSwatch: (swatch: HeroSwatchOption) => void;
  onSelectPreset: (preset: ThemePreset) => void;
  onSelectBgSwatch: (swatch: ColorSwatchOption) => void;
  onSelectTextSwatch: (hex: string, muted: string) => void;
  onToggleFontStyle: (style: 'sans' | 'serif') => void;
  onReset: () => void;
}

export function ColorSlideBar({
  theme,
  heroTheme,
  onSelectHeroSwatch,
  onSelectPreset,
  onSelectBgSwatch,
  onSelectTextSwatch,
  onToggleFontStyle,
  onReset,
}: ColorSlideBarProps) {
  const [showPalettesRef, setShowPalettesRef] = useState(false);

  const currentPresetIndex = Math.max(
    0,
    THEME_PRESETS.findIndex((p) => p.id === theme.presetId)
  );

  const stepPreset = (dir: -1 | 1) => {
    const nextIdx = (currentPresetIndex + dir + THEME_PRESETS.length) % THEME_PRESETS.length;
    onSelectPreset(THEME_PRESETS[nextIdx]);
  };

  return (
    <section
      aria-label="Background and Text Font Color Slide"
      className="border-y py-5 transition-colors duration-300"
      style={{
        backgroundColor: 'var(--theme-surface)',
        borderColor: 'var(--theme-border)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Preset Slide Switcher */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4" style={{ color: 'var(--theme-accent)' }} />
              <span
                className="font-editorial-mono text-[11px] font-medium tracking-[0.14em] uppercase"
                style={{ color: 'var(--theme-muted)' }}
              >
                Color Slide
              </span>
            </div>

            <div
              className="inline-flex items-center gap-1 rounded-full border p-1"
              style={{
                backgroundColor: 'var(--theme-card)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <button
                type="button"
                onClick={() => stepPreset(-1)}
                className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-black/5"
                style={{ color: 'var(--theme-ink)' }}
                aria-label="Previous theme slide"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span
                className="min-w-[168px] px-2 text-center text-[12px] font-semibold"
                style={{ color: 'var(--theme-ink)' }}
              >
                {THEME_PRESETS[currentPresetIndex]?.name ?? 'Custom Palette'}
              </span>
              <button
                type="button"
                onClick={() => stepPreset(1)}
                className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-black/5"
                style={{ color: 'var(--theme-ink)' }}
                aria-label="Next theme slide"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Background & Hero Swatch Slide */}
          <div className="flex flex-wrap items-center gap-5">
            {/* Hero-Only 5-Color Sunset & Ocean Slide */}
            <div className="flex items-center gap-2.5">
              <span
                className="font-editorial-mono text-[11px] font-semibold tracking-[0.12em] uppercase"
                style={{ color: 'var(--theme-accent)' }}
              >
                Hero
              </span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Hero section color slide">
                {HERO_PALETTE_SWATCHES.map((swatch) => {
                  const selected = heroTheme.id === swatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => onSelectHeroSwatch(swatch)}
                      title={`Hero: ${swatch.label} (${swatch.page})`}
                      aria-label={`Set Hero background ${swatch.label}`}
                      className="h-7 w-7 rounded-full border-2 transition-transform hover:scale-110"
                      style={{
                        backgroundColor: swatch.page,
                        borderColor: selected ? 'var(--theme-accent)' : 'rgba(128,128,128,0.35)',
                        boxShadow: selected ? '0 0 0 2px var(--theme-card)' : undefined,
                        transform: selected ? 'scale(1.12)' : undefined,
                      }}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span
                className="font-editorial-mono text-[11px] tracking-[0.12em] uppercase"
                style={{ color: 'var(--theme-muted)' }}
              >
                Page BG
              </span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Background color slide">
                {BACKGROUND_SLIDE_SWATCHES.map((swatch) => {
                  const selected = theme.bg.toLowerCase() === swatch.hex.toLowerCase();
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => onSelectBgSwatch(swatch)}
                      title={`${swatch.label} (${swatch.hex})`}
                      aria-label={`Set background ${swatch.label}`}
                      className="h-7 w-7 rounded-full border-2 transition-transform hover:scale-110"
                      style={{
                        backgroundColor: swatch.hex,
                        borderColor: selected ? 'var(--theme-accent)' : 'rgba(128,128,128,0.35)',
                        transform: selected ? 'scale(1.12)' : undefined,
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Text Font Color Slide */}
            <div className="flex items-center gap-2.5">
              <span
                className="font-editorial-mono text-[11px] tracking-[0.12em] uppercase"
                style={{ color: 'var(--theme-muted)' }}
              >
                Text
              </span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Text font color slide">
                {TEXT_COLOR_SLIDE_SWATCHES.map((swatch) => {
                  const selected = theme.ink.toLowerCase() === swatch.hex.toLowerCase();
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => onSelectTextSwatch(swatch.hex, swatch.muted)}
                      title={`${swatch.label} (${swatch.hex})`}
                      aria-label={`Set text color ${swatch.label}`}
                      className="flex h-7 w-7 items-center justify-center rounded-full border-2 text-[10px] font-bold transition-transform hover:scale-110"
                      style={{
                        backgroundColor: swatch.hex,
                        color: swatch.hex.startsWith('#F') || swatch.hex === '#BBD9D8' ? '#171412' : '#FFFFFF',
                        borderColor: selected ? 'var(--theme-accent)' : 'rgba(128,128,128,0.35)',
                        transform: selected ? 'scale(1.12)' : undefined,
                      }}
                    >
                      A
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Font Family & Reference Toggle */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleFontStyle(theme.fontStyle === 'sans' ? 'serif' : 'sans')}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[11px] font-semibold uppercase"
                style={{
                  borderColor: 'var(--theme-border)',
                  backgroundColor: 'var(--theme-card)',
                  color: 'var(--theme-ink)',
                }}
              >
                <Type className="h-3.5 w-3.5" style={{ color: 'var(--theme-accent)' }} />
                <span>{theme.fontStyle === 'sans' ? 'Sans Font' : 'Serif Font'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowPalettesRef((prev) => !prev)}
                className="inline-flex h-8 items-center rounded-full border px-3 text-[11px] font-semibold uppercase"
                style={{
                  borderColor: 'var(--theme-border)',
                  backgroundColor: showPalettesRef ? 'var(--theme-accent)' : 'var(--theme-card)',
                  color: showPalettesRef ? '#FFFFFF' : 'var(--theme-ink)',
                }}
              >
                {showPalettesRef ? 'Hide Swatches' : 'My Palettes'}
              </button>

              <button
                type="button"
                onClick={onReset}
                title="Reset to default theme"
                aria-label="Reset colors to default"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition-opacity hover:opacity-80"
                style={{
                  borderColor: 'var(--theme-border)',
                  backgroundColor: 'var(--theme-card)',
                  color: 'var(--theme-ink)',
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Optional Reference Drawer showing Nurjahan's 3 Uploaded Brand Palettes */}
        {showPalettesRef && (
          <div
            className="mt-4 grid gap-4 border-t pt-4 md:grid-cols-3"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            <div
              className="flex items-center gap-4 rounded-xl border p-3"
              style={{
                backgroundColor: 'var(--theme-card)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <img
                src={SITE_INFO.paletteImages.sunsetHero}
                alt="Sunset Plum and Ocean Cyan Hero Color Palette"
                className="h-24 w-20 shrink-0 rounded-lg object-cover"
              />
              <div>
                <p className="text-[13px] font-bold" style={{ color: 'var(--theme-ink)' }}>
                  Hero Palette — Sunset Plum &amp; Ocean
                </p>
                <p className="mt-1 text-[11px]" style={{ color: 'var(--theme-muted)' }}>
                  #120B1E · #5B2D5E · #F2B6D9 · #FBC5AE · #0A5F8A
                </p>
                <button
                  type="button"
                  onClick={() => onSelectHeroSwatch(HERO_PALETTE_SWATCHES[0])}
                  className="mt-2 text-[11px] font-semibold tracking-wider uppercase underline"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  Apply to Hero
                </button>
              </div>
            </div>

            <div
              className="flex items-center gap-4 rounded-xl border p-3"
              style={{
                backgroundColor: 'var(--theme-card)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <img
                src={SITE_INFO.paletteImages.plum}
                alt="Plum and Mauve Color Palette Reference"
                className="h-24 w-20 shrink-0 rounded-lg object-cover"
              />
              <div>
                <p className="text-[13px] font-bold" style={{ color: 'var(--theme-ink)' }}>
                  Signature Palette 01 — Plum &amp; Mauve
                </p>
                <p className="mt-1 text-[11px]" style={{ color: 'var(--theme-muted)' }}>
                  #0C0420 · #5D3C64 · #7B466A · #9F6496 · #D391B0 · #BA6E8F
                </p>
                <button
                  type="button"
                  onClick={() => onSelectPreset(THEME_PRESETS[1])}
                  className="mt-2 text-[11px] font-semibold tracking-wider uppercase underline"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  Apply Plum Nocturne
                </button>
              </div>
            </div>

            <div
              className="flex items-center gap-4 rounded-xl border p-3"
              style={{
                backgroundColor: 'var(--theme-card)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <img
                src={SITE_INFO.paletteImages.teal}
                alt="Hennaly Teal and Sage Color Palette Reference"
                className="h-24 w-20 shrink-0 rounded-lg object-cover"
              />
              <div>
                <p className="text-[13px] font-bold" style={{ color: 'var(--theme-ink)' }}>
                  Signature Palette 02 — Botanical Teal &amp; Sage
                </p>
                <p className="mt-1 text-[11px]" style={{ color: 'var(--theme-muted)' }}>
                  #EEF0F2 · #BBD9D8 · #7BA9A8 · #3A5A5E · #1B2B2D · #3F5B47
                </p>
                <button
                  type="button"
                  onClick={() => onSelectPreset(THEME_PRESETS[3])}
                  className="mt-2 text-[11px] font-semibold tracking-wider uppercase underline"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  Apply Hennaly Teal
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
