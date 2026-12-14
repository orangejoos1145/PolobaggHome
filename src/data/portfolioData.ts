export interface CommercialProject {
  id: 'kkdl' | 'powerun' | 'apex';
  index: string;
  year: string;
  name: string;
  location: string;
  sector: string;
  url: string;
  displayUrl: string;
  editorialImageUrl: string;
  rawScreenshotUrl: string;
  imageAlt: string;
  summary: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
}

export type LabCategory = 'All' | 'Tech & Home' | 'Supermarkets' | 'Health';

export interface LabApp {
  id: 'pbdeals' | 'paknsave' | 'woolies' | 'kmart' | 'briscoes' | 'jbhifi' | 'physio';
  index: string;
  name: string;
  shortTag: string;
  category: Exclude<LabCategory, 'All'>;
  url: string;
  host: string;
  schedule: string;
  headlineStat: string;
  secondaryStat: string;
  previewImageUrl: string;
  rawScreenshotUrl: string;
  secondaryScreenshotUrl?: string;
  secondaryLabel?: string;
  description: string;
  highlights: string[];
}

export interface LightboxItem {
  title: string;
  subtitle: string;
  url: string;
  displayUrl: string;
  primaryImageUrl: string;
  primaryLabel: string;
  secondaryImageUrl?: string;
  secondaryLabel?: string;
  summary: string;
  stats: string[];
}

export const CONTACT_EMAIL = 'polobaggyo@gmail.com';

export const HERO_MEDIA = {
  editorialImageUrl: '/src/assets/images/polo_hero_editorial_1797243405624.jpg',
  alt: 'Minimalist Polo Studio workspace with matte charcoal laptop, warm travertine stone monolith, and terracotta accent in morning daylight',
};

export const LAB_HERO_MEDIA = {
  editorialImageUrl: '/src/assets/images/showcase_polobagg_lab_1797243419306.jpg',
  alt: 'The Polobagg Collective dark studio display presenting automated NZ retail deal engines',
};

export const PRACTICE_CHAPTERS = [
  {
    index: '01',
    tag: 'Polo Studio · Commercial Web',
    title: 'B2B portals & digital flagships engineered for conversion.',
    description:
      'High-volume trade commerce built for New Zealand wholesalers, electrical distributors, and automotive chemical suppliers—combining gated wholesale pricing, rapid quoting, and disciplined interface craft.',
    specs: ['Gated B2B Pricing', 'AS/NZS & HSNO Compliance', 'Auckland Commerce'],
    imageUrl: '/src/assets/images/showcase_kkdl_1797243409040.jpg',
    imageCaption: 'KK Distributors LTD — Onehunga B2B Wholesale Portal',
  },
  {
    index: '02',
    tag: 'The Polobagg Collective · Automation',
    title: 'Midnight scrapers slicing 23,000+ live New Zealand SKUs.',
    description:
      'Scheduled daily crawlers indexing PAK’nSAVE, Woolworths, PB Tech, Kmart, Briscoes, and JB Hi-Fi—stripping away fake RRP clutter and out-of-stock noise to surface genuine markdowns.',
    specs: ['Daily Automated Cron', 'Zero-Noise Deal Filters', '23,000+ Live SKUs'],
    imageUrl: '/src/assets/images/showcase_polobagg_lab_1797243419306.jpg',
    imageCaption: 'Polobagg Collective — Automated NZ Retail Index',
  },
  {
    index: '03',
    tag: 'End-to-End Product Craft',
    title: 'Designed, architected, and shipped under one roof.',
    description:
      'From visual art direction and fast front-end choreography to multi-device Supabase apps like Physio Log, every project balances aesthetic restraint with measurable everyday utility.',
    specs: ['UI/UX Direction', 'Full-Stack TypeScript', 'Mobile-First Delivery'],
    imageUrl: '/src/assets/images/showcase_physio_log_1797243416805.jpg',
    imageCaption: 'Physio Log — Multi-Device Daily Rehab Utility',
  },
];

export const COMMERCIAL_PROJECTS: CommercialProject[] = [
  {
    id: 'kkdl',
    index: '01',
    year: '2026',
    name: 'KK Distributors LTD',
    location: 'Onehunga, Auckland',
    sector: 'Wholesale FMCG & Grocery B2B Portal',
    url: 'https://kkdl.co.nz',
    displayUrl: 'kkdl.co.nz',
    editorialImageUrl: '/src/assets/images/showcase_kkdl_1797243409040.jpg',
    rawScreenshotUrl: '/assets/aistudio/image_9d326fa8.png',
    imageAlt: 'KK Distributors LTD wholesale B2B storefront presented on travertine studio plinth',
    summary:
      'Wholesale snacks, beverages, and grocery ordering portal built for New Zealand dairies, convenience stores, and service stations. Engineered with instant trade-account approval, gated wholesale pricing, and automated $300 + GST free delivery rules.',
    deliverables: [
      'Instant trade-account sign-up & approval workflow',
      'Gated wholesale pricing exclusively for signed-in retailers',
      '8 structured FMCG categories with fast repeat ordering',
      'Automated free delivery logic over $300 + GST',
    ],
    metrics: [
      { label: 'Free Freight', value: '$300 + GST' },
      { label: 'Catalogue', value: '8 Categories' },
      { label: 'Trade Sign-Up', value: 'Instant' },
    ],
  },
  {
    id: 'powerun',
    index: '02',
    year: '2026',
    name: 'PoweRun New Zealand',
    location: 'Mount Wellington, Auckland',
    sector: 'Electrical & Industrial Distributor',
    url: 'https://powerun.co.nz',
    displayUrl: 'powerun.co.nz',
    editorialImageUrl: '/src/assets/images/showcase_powerun_1797243487571.jpg',
    rawScreenshotUrl: '/assets/aistudio/image_4978eee4.png',
    imageAlt: 'PoweRun New Zealand electrical distributor storefront presented on studio display',
    summary:
      'Digital trade flagship for a New Zealand-owned electrical and industrial distributor operating since 2002. Built to organize 1,200+ AS/NZS compliant products across 15 technical divisions with trade credit workflows and fast job quoting.',
    deliverables: [
      '1,200+ AS/NZS compliant electrical & industrial SKUs',
      '15 technical product groups from Lighting to Switchgear',
      'Trade credit onboarding & contractor support routing',
      'Fast NZ-wide commercial fulfilment UX',
    ],
    metrics: [
      { label: 'Compliant Range', value: '1,200+ SKUs' },
      { label: 'Product Groups', value: '15 Divisions' },
      { label: 'NZ Heritage', value: 'Since 2002' },
    ],
  },
  {
    id: 'apex',
    index: '03',
    year: '2026',
    name: 'Apex Chemical Solutions',
    location: 'Auckland · Nationwide NZ',
    sector: 'Automotive & Workshop Chemical Storefront',
    url: 'https://apexchemsolutions.com',
    displayUrl: 'apexchemsolutions.com',
    editorialImageUrl: '/src/assets/images/showcase_apex_1797243429062.jpg',
    rawScreenshotUrl: '/assets/aistudio/image_a0190883.png',
    imageAlt: 'Apex Chemical Solutions automotive storefront displayed on dark basalt studio monitor',
    summary:
      'NZ-owned automotive care and workshop chemical e-commerce storefront designed for clarity around hazardous-substance regulations (HSNO HSR002650), safety handling documentation, and fast nationwide delivery.',
    deliverables: [
      'HSNO compliance integration (HSR002650)',
      'Structured safety handling & SDS visibility per product',
      'High-impact automotive visual identity & direct checkout',
      'Nationwide NZ workshop & retail shipping support',
    ],
    metrics: [
      { label: 'HSNO Code', value: 'HSR002650' },
      { label: 'Fulfilment', value: 'NZ-Wide' },
      { label: 'Sector', value: 'Automotive' },
    ],
  },
];

export const LAB_APPS: LabApp[] = [
  {
    id: 'pbdeals',
    index: '01',
    name: 'PB Deals',
    shortTag: 'PB Tech NZ Clearance Engine',
    category: 'Tech & Home',
    url: 'https://pbscraper.polobagg.xyz',
    host: 'pbscraper.polobagg.xyz',
    schedule: 'Daily 12:07 AM Sync',
    headlineStat: 'Up to 92% Off',
    secondaryStat: '889 accessories auto-hidden',
    previewImageUrl: '/assets/aistudio/image_810df88c.png',
    rawScreenshotUrl: '/assets/aistudio/image_810df88c.png',
    description:
      'Indexes PB Tech NZ specials incl. GST with biggest percentage off sorting, hidden promo codes, CSV export, and a one-switch filter hiding 889+ phone cases, cables, and straps.',
    highlights: ['GST-inclusive live pricing', 'Promo code detection', 'Accessory noise toggle'],
  },
  {
    id: 'paknsave',
    index: '02',
    name: "PAK'nSAVE Price Explorer",
    shortTag: 'Store-Level Grocery Tracker',
    category: 'Supermarkets',
    url: 'https://pns.polobagg.xyz',
    host: 'pns.polobagg.xyz',
    schedule: 'Daily Morning Scrape',
    headlineStat: '7,797 Products',
    secondaryStat: '1,892 on special · 12 depts',
    previewImageUrl: '/assets/aistudio/image_82af3cbf.png',
    rawScreenshotUrl: '/assets/aistudio/image_82af3cbf.png',
    description:
      'Store-level grocery price explorer tracking 7,797 products and 1,892 active specials across 12 supermarket departments, with Specials Only filtering and a low-data text mode.',
    highlights: ['12 department filters', 'Specials-only switch', 'Low-data text-only mode'],
  },
  {
    id: 'woolies',
    index: '03',
    name: 'Woolies Premium Deals',
    shortTag: 'Supermarket Specials Feed',
    category: 'Supermarkets',
    url: 'https://woolies.polobagg.xyz',
    host: 'woolies.polobagg.xyz',
    schedule: 'Nightly 11:44 PM Sync',
    headlineStat: '6,769 Deals',
    secondaryStat: '1,595 Everyday Rewards',
    previewImageUrl: '/assets/aistudio/image_c424a96d.png',
    rawScreenshotUrl: '/assets/aistudio/image_c424a96d.png',
    description:
      'Indexes 6,769 Woolworths NZ discounts with combinable Everyday Rewards and Save $ deal flairs, minimum discount threshold slider, and secondary lowest-price sorting.',
    highlights: ['Combinable deal flairs', 'Minimum % slider', 'Secondary price sorting'],
  },
  {
    id: 'kmart',
    index: '04',
    name: 'Kmart Deals Filterer',
    shortTag: 'High-Speed Clearance Slicer',
    category: 'Tech & Home',
    url: 'https://kmart.polobagg.xyz',
    host: 'kmart.polobagg.xyz',
    schedule: 'Daily 02:54 AM Sweep',
    headlineStat: '4,872 Items',
    secondaryStat: 'Clearance up to 93% off',
    previewImageUrl: '/assets/aistudio/image_b33f59ef.png',
    rawScreenshotUrl: '/assets/aistudio/image_b33f59ef.png',
    description:
      'High-speed catalogue table slicing 4,872 Kmart NZ listings with quick-search tags, Hide 0% Off, and Hide Out-of-Stock toggles for instant clearance hunting.',
    highlights: ['Hide Out-of-Stock toggle', 'Hide 0% Off filter', 'Up to 93% clearance'],
  },
  {
    id: 'briscoes',
    index: '05',
    name: 'Briscoes Deal Finder',
    shortTag: 'Homeware Markdown Engine',
    category: 'Tech & Home',
    url: 'https://briscoes.polobagg.xyz',
    host: 'briscoes.polobagg.xyz',
    schedule: 'Daily 03:43 AM Sweep',
    headlineStat: '2,334 Markdowns',
    secondaryStat: '8 homeware sections',
    previewImageUrl: '/assets/aistudio/image_25321e17.png',
    rawScreenshotUrl: '/assets/aistudio/image_25321e17.png',
    description:
      'Morning price-drop engine across 8 Briscoes homeware, kitchen, and bedding sections with a Hide 0% Off toggle exposing verified markdowns up to 85% off.',
    highlights: ['8 homeware divisions', 'Genuine markdown filter', 'Instant product lookup'],
  },
  {
    id: 'jbhifi',
    index: '06',
    name: 'JB Hi-Fi Deals Filterer',
    shortTag: 'Daily Clearance Scraper',
    category: 'Tech & Home',
    url: 'https://jbscraper.polobagg.xyz',
    host: 'jbscraper.polobagg.xyz',
    schedule: 'Automated Daily Cron',
    headlineStat: '366 Active Drops',
    secondaryStat: 'PS5 · Switch · Audio · Vinyl',
    previewImageUrl: '/assets/aistudio/image_679caa12.png',
    rawScreenshotUrl: '/assets/aistudio/image_679caa12.png',
    description:
      'Automated daily catalogue scraper surfacing verified JB Hi-Fi NZ drops across PS5, Nintendo Switch, audio, smart home, and vinyl with one-tap quick searches.',
    highlights: ['PS5 & Switch quick search', 'Vinyl & Audio filters', 'Direct Google lookup'],
  },
  {
    id: 'physio',
    index: '07',
    name: 'Physio Log',
    shortTag: 'Daily Rehab & Movement App',
    category: 'Health',
    url: 'https://physio.polobagg.xyz',
    host: 'physio.polobagg.xyz',
    schedule: 'Multi-Device Sync',
    headlineStat: '45 Animated Guides',
    secondaryStat: 'Clinician progress reports',
    previewImageUrl: '/src/assets/images/showcase_physio_log_1797243416805.jpg',
    rawScreenshotUrl: '/assets/aistudio/image_2e8c0daf.png',
    secondaryScreenshotUrl: '/assets/aistudio/image_d66c644c.png',
    secondaryLabel: 'Sign-In Screen',
    description:
      'Personal daily rehab web app featuring 45 animated movement guides (Cat-camel, Bird dog, McGill curl-up, Glute bridge), progress logs, and structured reports for physiotherapists.',
    highlights: ['45 animated exercise guides', 'Cross-device Supabase sync', 'Physio report export'],
  },
];

export const MANIFESTO_TEXT =
  'Whether it is a B2B wholesale portal moving pallets in Auckland or a midnight scraper indexing twenty-three thousand retail deals, every product under Polo is built for speed, clarity, and utility.';

export const IMPACT_METRICS = [
  { target: 3, suffix: '', label: 'Commercial Flagships', subtext: 'Production B2B & retail sites built for NZ trade' },
  { target: 7, suffix: '', label: 'Polobagg Utility Apps', subtext: 'Live retail trackers & personal rehab tooling' },
  { target: 23000, suffix: '+', label: 'Daily NZ SKUs Indexed', subtext: 'Tracked automatically across 6 NZ retailers' },
];
