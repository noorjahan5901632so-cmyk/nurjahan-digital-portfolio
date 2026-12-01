export type PageId =
  | 'home'
  | 'about'
  | 'portfolio'
  | 'education'
  | 'blog'
  | 'shop'
  | 'contact';

export interface ThemePreset {
  id: string;
  name: string;
  subtitle: string;
  bg: string;
  surface: string;
  card: string;
  ink: string;
  muted: string;
  accent: string;
  accent2: string;
  border: string;
  isDark?: boolean;
}

export interface ColorSwatchOption {
  id: string;
  label: string;
  hex: string;
  recommendedText: string;
  recommendedMuted: string;
  recommendedSurface: string;
  recommendedCard: string;
  recommendedBorder: string;
  isDark: boolean;
}

export interface HeroSwatchOption {
  id: string;
  label: string;
  page: string;
  paper: string;
  ink: string;
  muted: string;
  accent: string;
  splashBg: string;
  isDark: boolean;
}

export const SITE_INFO = {
  name: 'Nurjahan Akter',
  firstName: 'Nurjahan',
  lastName: 'Akter',
  roleLine: 'Digital Marketer · Graphic Designer · Hennaly Founder',
  email: 'aktertanianurnaharnusrat@gmail.com',
  location: 'Sonadanga, Khulna, Bangladesh',
  coordinates: { lat: 22.8165, lng: 89.5464 },
  brandLogo: '/assets/aistudio/nurjahan-akter-logo-v2_6f068237.svg',
  shopLogo: '/assets/aistudio/hennaly-bridal-logo_190a32c9.svg',
  heroPortrait: '/assets/aistudio/download__8__7e3c5c51.png',
  servicesPortrait: '/assets/aistudio/Confident_Woman_with_Laptop_Cutout_e138868d.png',
  aboutPortrait: '/assets/aistudio/Elegant_Teal_Hijab_Portrait_Cutout_41a303f0.png',
  paletteImages: {
    plum: '/assets/aistudio/8fb1872018f8decd573fd13561d64a18_0cd9c461.jpg',
    teal: '/assets/aistudio/images__11__e24e4479.jpg',
    sunsetHero: '/assets/aistudio/images__10__768d737c.jpg',
  },
};

export const HERO_PALETTE_SWATCHES: HeroSwatchOption[] = [
  {
    id: 'hero-plum',
    label: 'Royal Plum',
    page: '#5B2D5E',
    paper: '#461F49',
    ink: '#FFF8FB',
    muted: '#FBC5AE',
    accent: '#F2B6D9',
    splashBg: '#120B1E',
    isDark: true,
  },
  {
    id: 'hero-obsidian',
    label: 'Midnight Obsidian',
    page: '#120B1E',
    paper: '#241438',
    ink: '#FFF8FB',
    muted: '#FBC5AE',
    accent: '#F2B6D9',
    splashBg: '#090512',
    isDark: true,
  },
  {
    id: 'hero-ocean',
    label: 'Ocean Cyan',
    page: '#0A5F8A',
    paper: '#07496B',
    ink: '#FFF8FB',
    muted: '#FBC5AE',
    accent: '#F2B6D9',
    splashBg: '#120B1E',
    isDark: true,
  },
  {
    id: 'hero-rose',
    label: 'Pastel Rose',
    page: '#F2B6D9',
    paper: '#E6A0C4',
    ink: '#120B1E',
    muted: '#5B2D5E',
    accent: '#0A5F8A',
    splashBg: '#120B1E',
    isDark: false,
  },
  {
    id: 'hero-peach',
    label: 'Warm Peach Blush',
    page: '#FBC5AE',
    paper: '#F2B095',
    ink: '#120B1E',
    muted: '#5B2D5E',
    accent: '#5B2D5E',
    splashBg: '#120B1E',
    isDark: false,
  },
];

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'editorial-ivory',
    name: 'Editorial Ivory & Maroon',
    subtitle: 'Signature Light Paper',
    bg: '#F6F4F0',
    surface: '#EFE9DF',
    card: '#FBF9F5',
    ink: '#171412',
    muted: '#68605C',
    accent: '#7B466A',
    accent2: '#0A5F8A',
    border: 'rgba(23, 20, 18, 0.14)',
    isDark: false,
  },
  {
    id: 'plum-velvet',
    name: 'Plum & Mauve Nocturne',
    subtitle: 'Palette 01 · Deep Velvet',
    bg: '#0C0420',
    surface: '#2A163D',
    card: '#1B0E2E',
    ink: '#FBF5F9',
    muted: '#D391B0',
    accent: '#D391B0',
    accent2: '#BA6E8F',
    border: 'rgba(211, 145, 176, 0.24)',
    isDark: true,
  },
  {
    id: 'plum-soft',
    name: 'Mauve Rose Atelier',
    subtitle: 'Palette 01 · Soft Plum',
    bg: '#5D3C64',
    surface: '#7B466A',
    card: '#4E3155',
    ink: '#FFF9FC',
    muted: '#E8BFD3',
    accent: '#F2B6D9',
    accent2: '#FBC5AE',
    border: 'rgba(242, 182, 217, 0.25)',
    isDark: true,
  },
  {
    id: 'teal-botanical',
    name: 'Hennaly Teal & Sage',
    subtitle: 'Palette 02 · Botanical Studio',
    bg: '#EEF0F2',
    surface: '#BBD9D8',
    card: '#FFFFFF',
    ink: '#1B2B2D',
    muted: '#3A5A5E',
    accent: '#3F5B47',
    accent2: '#7BA9A8',
    border: 'rgba(27, 43, 45, 0.16)',
    isDark: false,
  },
  {
    id: 'forest-henna',
    name: 'Deep Forest Slate',
    subtitle: 'Palette 02 · Dark Slate',
    bg: '#1B2B2D',
    surface: '#294043',
    card: '#223537',
    ink: '#EEF0F2',
    muted: '#BBD9D8',
    accent: '#7BA9A8',
    accent2: '#BBD9D8',
    border: 'rgba(187, 217, 216, 0.22)',
    isDark: true,
  },
];

export const BACKGROUND_SLIDE_SWATCHES: ColorSwatchOption[] = [
  {
    id: 'bg-ivory',
    label: 'Warm Ivory',
    hex: '#F6F4F0',
    recommendedText: '#171412',
    recommendedMuted: '#68605C',
    recommendedSurface: '#EFE9DF',
    recommendedCard: '#FBF9F5',
    recommendedBorder: 'rgba(23, 20, 18, 0.14)',
    isDark: false,
  },
  {
    id: 'bg-mist',
    label: 'Soft Mist',
    hex: '#EEF0F2',
    recommendedText: '#1B2B2D',
    recommendedMuted: '#3A5A5E',
    recommendedSurface: '#BBD9D8',
    recommendedCard: '#FFFFFF',
    recommendedBorder: 'rgba(27, 43, 45, 0.16)',
    isDark: false,
  },
  {
    id: 'bg-sage',
    label: 'Seafoam Sage',
    hex: '#BBD9D8',
    recommendedText: '#1B2B2D',
    recommendedMuted: '#3A5A5E',
    recommendedSurface: '#A4CAC9',
    recommendedCard: '#EEF0F2',
    recommendedBorder: 'rgba(27, 43, 45, 0.2)',
    isDark: false,
  },
  {
    id: 'bg-plum',
    label: 'Dusky Plum',
    hex: '#5D3C64',
    recommendedText: '#FFF8FB',
    recommendedMuted: '#E9C5D7',
    recommendedSurface: '#7B466A',
    recommendedCard: '#4B2F52',
    recommendedBorder: 'rgba(242, 182, 217, 0.24)',
    isDark: true,
  },
  {
    id: 'bg-night',
    label: 'Midnight Plum',
    hex: '#0C0420',
    recommendedText: '#FBF5F9',
    recommendedMuted: '#D391B0',
    recommendedSurface: '#241238',
    recommendedCard: '#170A29',
    recommendedBorder: 'rgba(211, 145, 176, 0.24)',
    isDark: true,
  },
  {
    id: 'bg-forest',
    label: 'Forest Ink',
    hex: '#1B2B2D',
    recommendedText: '#EEF0F2',
    recommendedMuted: '#BBD9D8',
    recommendedSurface: '#2A4144',
    recommendedCard: '#223538',
    recommendedBorder: 'rgba(187, 217, 216, 0.22)',
    isDark: true,
  },
];

export const TEXT_COLOR_SLIDE_SWATCHES = [
  { id: 'txt-espresso', label: 'Espresso Ink', hex: '#171412', muted: '#68605C' },
  { id: 'txt-forest', label: 'Deep Slate', hex: '#1B2B2D', muted: '#3A5A5E' },
  { id: 'txt-plum', label: 'Royal Plum', hex: '#5D3C64', muted: '#7B466A' },
  { id: 'txt-ivory', label: 'Soft Cream', hex: '#F6F4F0', muted: '#D391B0' },
  { id: 'txt-blush', label: 'Blush Rose', hex: '#F2B6D9', muted: '#D391B0' },
  { id: 'txt-aqua', label: 'Pale Teal', hex: '#BBD9D8', muted: '#7BA9A8' },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  niche: string;
  description: string;
  deliverables: string[];
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'smm',
    number: '01',
    title: 'Social Media Marketing',
    niche: 'Primary Niche · Organic & Paid Growth',
    description:
      'Full-funnel social strategy across Facebook, Instagram, and TikTok designed to convert scrolls into qualified leads and loyal brand communities.',
    deliverables: ['Content Calendars', 'Reels & Short Video Strategy', 'Meta Ads & Audience Funneling'],
  },
  {
    id: 'graphic-design',
    number: '02',
    title: 'Graphic Design & Brand Systems',
    niche: 'CSS Certified · Visual Storytelling',
    description:
      'Cohesive visual identities, bridal packaging, social carousels, and campaign posters crafted with deliberate typography and color harmony.',
    deliverables: ['Logo & Brand Guidelines', 'Social Media Creative Kits', 'Print & Packaging Layouts'],
  },
  {
    id: 'performance-analytics',
    number: '03',
    title: 'Campaign Budgeting & ROI Analytics',
    niche: 'BBA & MBA Accounting Edge',
    description:
      'Marketing backed by financial discipline—tracking cost-per-acquisition, ad spend efficiency, and revenue attribution with spreadsheet clarity.',
    deliverables: ['Ad Budget Allocation', 'ROAS & Conversion Audits', 'Monthly Growth Reports'],
  },
  {
    id: 'bridal-brand-growth',
    number: '04',
    title: 'Boutique & Bridal Brand Consulting',
    niche: 'Founder of Hennaly Bridal',
    description:
      'Real-world e-commerce & local service marketing honed through growing Hennaly Bridal Henna Art in Khulna into a recognizable aesthetic brand.',
    deliverables: ['Local Discovery Optimization', 'Product Photography Direction', 'WhatsApp & Messenger Conversion'],
  },
];

export interface PortfolioVideoSlide {
  id: string;
  slideNumber: string;
  title: string;
  client: string;
  niche: string;
  duration: string;
  poster: string;
  accentHex: string;
  summary: string;
  metrics: { label: string; value: string }[];
  storyboardBeats: string[];
}

export const PORTFOLIO_VIDEO_SLIDES: PortfolioVideoSlide[] = [
  {
    id: 'vid-01',
    slideNumber: '01 / 03',
    title: 'Hennaly Bridal Season Launch — Reels Campaign',
    client: 'Hennaly Bridal Henna Art',
    niche: 'Social Media Marketing',
    duration: '0:42',
    poster: '/src/assets/images/bridal_mehndi_art_1796034690017.jpg',
    accentHex: '#7B466A',
    summary:
      'A 3-part short-form vertical reel series pairing intricate bridal mehndi reveal transitions with localized Meta lead ads across Khulna Division.',
    metrics: [
      { label: 'Organic Reach', value: '148K+' },
      { label: 'Booking Inquiries', value: '3.4×' },
      { label: 'Cost Per Lead', value: '৳28' },
    ],
    storyboardBeats: [
      '00:00 — Macro stain-reveal hook & botanical cone craftsmanship',
      '00:14 — Bride transformation cut synced to ambient acoustic beat',
      '00:30 — Clear Sonadanga studio booking CTA & WhatsApp funnel',
    ],
  },
  {
    id: 'vid-02',
    slideNumber: '02 / 03',
    title: 'Color-System Brand Identity & Creative Deck',
    client: 'Boutique Fashion & Beauty Showcase',
    niche: 'Graphic Design & SMM',
    duration: '0:55',
    poster: '/src/assets/images/smm_campaign_studio_1796034689438.jpg',
    accentHex: '#3F5B47',
    summary:
      'Motion-driven brand guidelines video highlighting Plum Velvet and Botanical Teal palette systems translated across Instagram carousels and packaging.',
    metrics: [
      { label: 'Profile Click Rate', value: '6.8%' },
      { label: 'Save-to-Share Ratio', value: '42%' },
      { label: 'Ad ROAS', value: '4.6×' },
    ],
    storyboardBeats: [
      '00:00 — Typography grid & Plum/Sage palette calibration',
      '00:18 — Carousel template system for seasonal product drops',
      '00:40 — Packaging mockups & cohesive feed architecture',
    ],
  },
  {
    id: 'vid-03',
    slideNumber: '03 / 03',
    title: 'Organic Cones Product Story & Funnel Ad',
    client: 'Hennaly Craft Collection',
    niche: 'E-Commerce Video Marketing',
    duration: '0:38',
    poster: '/src/assets/images/bridal_henna_cones_1796034688324.jpg',
    accentHex: '#0A5F8A',
    summary:
      'Stop-motion and studio product film showcasing chemical-free Rajasthani henna cones, essential oil infusion, and protective packaging for nationwide delivery.',
    metrics: [
      { label: 'Video Completion', value: '74%' },
      { label: 'Add-to-Cart Lift', value: '+68%' },
      { label: 'Repeat Orders', value: '51%' },
    ],
    storyboardBeats: [
      '00:00 — Fresh henna leaves & eucalyptus dropper close-up',
      '00:12 — Hand-rolled cone texture test & fine-tip swirl',
      '00:26 — Boxed set unboxing & Shop checkout callout',
    ],
  },
];

export interface CaseStudyItem {
  id: string;
  title: string;
  category: 'Social Media Marketing' | 'Graphic Design' | 'Brand Strategy';
  year: string;
  image: string;
  summary: string;
  outcome: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-1',
    title: 'Hennaly Bridal Seasonal Funnel',
    category: 'Social Media Marketing',
    year: '2026',
    image: '/src/assets/images/bridal_mehndi_art_1796034690017.jpg',
    summary: 'Built a full Meta carousel + Reels awareness funnel targeting brides-to-be in Khulna & Dhaka.',
    outcome: '3.4× increase in seasonal bridal bookings within 8 weeks.',
  },
  {
    id: 'cs-2',
    title: 'Nurjahan Dual-Palette Identity System',
    category: 'Graphic Design',
    year: '2025',
    image: '/src/assets/images/smm_campaign_studio_1796034689438.jpg',
    summary: 'Developed custom monogram logo marks, mauve/teal color systems, and modular pitch templates.',
    outcome: 'Adopted across 12+ client campaign decks and social kits.',
  },
  {
    id: 'cs-3',
    title: 'Botanical Henna Aftercare Packaging',
    category: 'Brand Strategy',
    year: '2026',
    image: '/src/assets/images/henna_oil_kit_1796034691013.jpg',
    summary: 'Positioned organic essential oil & aftercare kits as premium bridal self-care bundles.',
    outcome: 'Increased average order value by 44% on launch month.',
  },
  {
    id: 'cs-4',
    title: 'Artisanal Cone Trio Visual Campaign',
    category: 'Social Media Marketing',
    year: '2026',
    image: '/src/assets/images/bridal_henna_cones_1796034688324.jpg',
    summary: 'High-contrast product photography & UGC script framework for festive Eid & wedding drops.',
    outcome: '68% lift in cart additions from Instagram Stories.',
  },
];

export interface EducationEntry {
  id: string;
  period: string;
  type: 'Academic Degree' | 'Professional Training';
  title: string;
  institution: string;
  focus: string;
  highlights: string[];
}

export const EDUCATION_HISTORY: EducationEntry[] = [
  {
    id: 'edu-mba',
    period: 'Postgraduate',
    type: 'Academic Degree',
    title: 'MBA — Accounting Department',
    institution: 'Master of Business Administration',
    focus: 'Strategic Cost Management, Financial Reporting & Marketing ROI Analysis',
    highlights: [
      'Applied managerial accounting principles to digital campaign budgeting and unit economics.',
      'Developed structured KPI frameworks for e-commerce profitability and pricing.',
    ],
  },
  {
    id: 'edu-bba',
    period: 'Undergraduate',
    type: 'Academic Degree',
    title: 'BBA — Accounting Department',
    institution: 'Bachelor of Business Administration',
    focus: 'Business Administration, Financial Accounting & Organizational Communication',
    highlights: [
      'Built strong analytical rigor in balance sheets, market feasibility, and business operations.',
      'Combined numerical discipline with creative brand entrepreneurship.',
    ],
  },
  {
    id: 'edu-dm',
    period: '2026',
    type: 'Professional Training',
    title: 'Digital Marketing',
    institution: 'E-Learning & Earning (2026)',
    focus: 'Social Media Marketing, Meta Ads Manager, Content Strategy & SEO',
    highlights: [
      'Completed intensive hands-on training in audience targeting, funnel architecture, and analytics.',
      'Executed real-world Social Media Marketing sprints with measurable lead-generation KPIs.',
    ],
  },
  {
    id: 'edu-gd',
    period: '2025',
    type: 'Professional Training',
    title: 'Graphic Designer',
    institution: 'CSS (2025)',
    focus: 'Brand Identity, Typography, Color Systems & Campaign Visuals',
    highlights: [
      'Mastered visual hierarchy, logo architecture, and digital/print campaign production.',
      'Designed bespoke brand assets including the Nurjahan Akter & Hennaly Bridal identities.',
    ],
  },
  {
    id: 'edu-ntc',
    period: '2023',
    type: 'Professional Training',
    title: 'Computer Official Application',
    institution: 'NTC (2023)',
    focus: 'Office Productivity, Spreadsheet Modeling & Professional Documentation',
    highlights: [
      'Certified proficiency in structured reporting, spreadsheet formulas, and presentation decks.',
      'Laid the technical foundation for organized client reporting and digital workflows.',
    ],
  },
];

export interface BlogPost {
  id: string;
  title: string;
  category: 'Social Media' | 'Design & Color' | 'Analytics' | 'Bridal Business';
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Why Accounting Discipline Makes Better Social Media Marketing',
    category: 'Analytics',
    date: 'Nov 2026',
    readTime: '4 min read',
    image: '/src/assets/images/smm_campaign_studio_1796034689438.jpg',
    excerpt:
      'Creative visuals earn attention, but BBA & MBA financial clarity turns social campaigns into predictable revenue engines.',
    content: [
      'Many brands treat Social Media Marketing purely as an aesthetic exercise—posting reels without measuring contribution margin, cost per qualified inquiry, or customer lifetime value.',
      'Coming from an Accounting background (BBA & MBA), I treat every campaign calendar like a balanced ledger: creative experiments must tie back to measurable reach, retention, and return on ad spend.',
      'When you pair thumb-stopping graphic design with disciplined budget allocation, even boutique businesses in Khulna can compete effortlessly with national brands.',
    ],
  },
  {
    id: 'blog-2',
    title: 'Color Psychology in Boutique Branding: Plum Velvet vs. Botanical Teal',
    category: 'Design & Color',
    date: 'Oct 2026',
    readTime: '5 min read',
    image: '/src/assets/images/bridal_mehndi_art_1796034690017.jpg',
    excerpt:
      'How switching intentionally between deep mauve plum (#5D3C64) and calming sage teal (#3A5A5E) shapes brand trust.',
    content: [
      'Color is the fastest emotional shortcut on a crowded feed. Deep plum and dusty mauve communicate luxury, warmth, and feminine confidence—ideal for personal branding and evening bridal showcases.',
      'Botanical sage and emerald teal anchor organic authenticity and calm craftsmanship, which is why Hennaly Bridal Henna Art pairs forest green notes with warm ivory backgrounds.',
      'Giving visitors control over background and font color tones makes digital storytelling tactile and memorable.',
    ],
  },
  {
    id: 'blog-3',
    title: '3 Video Hooks That Lift Bridal & Craft Reel Watch Time',
    category: 'Social Media',
    date: 'Sep 2026',
    readTime: '3 min read',
    image: '/src/assets/images/bridal_henna_cones_1796034688324.jpg',
    excerpt:
      'Lessons from producing 3 portfolio video reels for organic henna products and service bookings.',
    content: [
      'The first 1.8 seconds decide whether a viewer watches your craft or keeps scrolling. Starting with an atmospheric macro texture—like hand-rolled henna cones or a finished dark mehndi stain—beats talking-head intros by 2.5×.',
      'Pair visual pacing with concise on-screen promises, and close with a single unmistakable action such as booking a studio visit in Sonadanga, Khulna or ordering a sample box.',
    ],
  },
  {
    id: 'blog-4',
    title: 'Building Hennaly Bridal Henna Art From Scratch in Khulna',
    category: 'Bridal Business',
    date: 'Aug 2026',
    readTime: '6 min read',
    image: '/src/assets/images/henna_oil_kit_1796034691013.jpg',
    excerpt:
      'Turning hand-crafted organic mehndi cones and bridal artistry into a recognizable local-to-digital shop.',
    content: [
      'Hennaly started with one rule: beauty in every detail, zero harsh chemicals. Every cone is mixed fresh with triple-sifted henna and pure essential oils.',
      'By documenting our preparation process through Graphic Design (CSS 2025) and Digital Marketing frameworks (2026), Hennaly grew from local word-of-mouth in Khulna into a thriving curated shop.',
    ],
  },
];

export interface ShopProduct {
  id: string;
  name: string;
  category: 'Henna Cones' | 'Bridal Packages' | 'Aftercare' | 'Digital Kits';
  price: number;
  unit: string;
  image: string;
  badge?: string;
  description: string;
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'prod-1',
    name: 'Hennaly Organic Bridal Cones (Box of 6)',
    category: 'Henna Cones',
    price: 850,
    unit: '6 × 25g Fresh Cones',
    image: '/src/assets/images/bridal_henna_cones_1796034688324.jpg',
    badge: 'Best Seller',
    description:
      'Hand-rolled, triple-sifted organic Rajasthani henna infused with pure eucalyptus & lavender oils for a rich mahogany bridal stain.',
  },
  {
    id: 'prod-2',
    name: 'Royal Bridal Mehndi Booking (Khulna)',
    category: 'Bridal Packages',
    price: 6500,
    unit: 'Full Arms & Feet Session',
    image: '/src/assets/images/bridal_mehndi_art_1796034690017.jpg',
    badge: 'Signature Service',
    description:
      'Bespoke intricate bridal mehndi artistry featuring custom floral, portrait, or geometric motifs—available in Sonadanga & Khulna City.',
  },
  {
    id: 'prod-3',
    name: 'Dark Stain Essential Oil & Aftercare Kit',
    category: 'Aftercare',
    price: 1200,
    unit: 'Oil Dropper + Balm + Powder',
    image: '/src/assets/images/henna_oil_kit_1796034691013.jpg',
    description:
      'Complete stain-deepening ritual kit with amber glass cajeput-clove oil dropper, soothing aftercare balm, and organic powder sample.',
  },
  {
    id: 'prod-4',
    name: 'Festive & Eid Precision Henna Trio',
    category: 'Henna Cones',
    price: 450,
    unit: '3 × Fine-Tip Cones',
    image: '/src/assets/images/bridal_henna_cones_1796034688324.jpg',
    description:
      'Ultra-fine 0.35mm pin-tip cones calibrated for delicate mandala work, festive gatherings, and quick-dry floral cuffs.',
  },
  {
    id: 'prod-5',
    name: 'Bridal & Beauty Social Media Template Pack',
    category: 'Digital Kits',
    price: 1450,
    unit: '40+ Editable Canva & Reel Covers',
    image: '/src/assets/images/smm_campaign_studio_1796034689438.jpg',
    description:
      'Curated Plum & Teal editorial social media kit crafted by Nurjahan Akter for boutique sellers, salons, and henna artists.',
  },
  {
    id: 'prod-6',
    name: 'Semi-Bridal & Sangeet Group Package',
    category: 'Bridal Packages',
    price: 3800,
    unit: 'Bride + 2 Guests Coverage',
    image: '/src/assets/images/bridal_mehndi_art_1796034690017.jpg',
    description:
      'Mid-arm floral & paisley bridal artistry paired with matching minimal wrist motifs for close family members.',
  },
];
