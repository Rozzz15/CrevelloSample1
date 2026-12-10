/**
 * Centralized, verified static content extracted directly from:
 * https://crevello.my.canva.site/
 *
 * Every heading, paragraph, founder quote, service description, document,
 * project category, photograph, campaign video, and contact detail originates
 * from the approved source website.
 */

export interface MediaAsset {
  src: string;
  avif?: string;
  fallback: string;
  width: number;
  height: number;
  alt: string;
}

export interface LightboxItem {
  id: string;
  title: string;
  category: string;
  subtitle?: string;
  type: 'image' | 'video';
  src: string;
  avif?: string;
  fallback: string;
  videoUrl?: string;
  duration?: string;
  width: number;
  height: number;
  alt: string;
  externalUrl?: string;
  externalLabel?: string;
}

export interface ServiceItem {
  id: string;
  anchor: string;
  number: string;
  title: string;
  indexTitle: string;
  tagline: string;
  summary: string;
  fullParagraphs: string[];
  previewImage: MediaAsset;
  previewLabel: string;
}

export type WorkCategoryKey =
  | 'All'
  | 'Commercial Projects and Ad Campaigns'
  | 'Campaign Strategy'
  | 'Infographics'
  | 'Photography';

export interface GalleryPlate {
  id: string;
  plateNumber: string;
  category: Exclude<WorkCategoryKey, 'All'>;
  shortCategory: string;
  title: string;
  italicAccent?: string;
  caption: string;
  layout:
    | 'cinema-wide'
    | 'reel-triptych'
    | 'editorial-diptych'
    | 'strategy-spread'
    | 'infographic-series'
    | 'photo-landscape'
    | 'photo-collage';
  desktopWidthClass: string;
  items: LightboxItem[];
}

const CANVA_BASE = 'https://crevello.my.canva.site/';

export const BRAND = {
  name: 'Crevello',
  descriptor: 'Integrated Marketing Firm',
  headline: 'The Crevello Advantage',
  introHeading: 'What we could build together?',
  metaDescription:
    'Discover how Crevello partners with business owners to build momentum through advisory, digital solutions, and marketing. Let’s bring your vision to life.',
  websiteDisplay: 'www.crevello.ca',
  websiteUrl: 'https://www.crevello.ca',
  phoneDisplay: '(289) 387 0368',
  phoneHref: 'tel:+12893870368',
  email: 'crevello.ca@gmail.com',
  emailHref: 'mailto:crevello.ca@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Crevello',
  location: 'Greater Toronto Area',
  locationFull: 'Greater Toronto Area, Canada',
  logos: {
    light: {
      src: './media/logo-light.webp',
      fallback: `${CANVA_BASE}_assets/media/e3b17d3aa5a72d8b4298e32fd80438f8.png`,
      width: 900,
      height: 220,
      alt: 'Crevello — Integrated Marketing Firm',
    },
    dark: {
      src: './media/logo-dark.webp',
      fallback: `${CANVA_BASE}_assets/media/e6ad22e7bc382820bb9b65230d86c54c.png`,
      width: 900,
      height: 220,
      alt: 'Crevello — Integrated Marketing Firm',
    },
  },
} as const;

export const NAV_ITEMS = [
  {
    number: '01',
    label: 'Why Crevello',
    href: '#why-crevello',
    subtitle: 'Louie & Eric — Founder Story',
    preview: {
      src: './media/founders-louie-eric.webp',
      avif: './media/founders-louie-eric.avif',
      fallback: `${CANVA_BASE}_assets/media/71c762fae7e0da413e806ff2ae061c8d.png`,
      width: 1122,
      height: 1402,
      alt: 'Louie and Eric, Founders of Crevello',
    },
  },
  {
    number: '02',
    label: 'Expertise',
    href: '#expertise',
    subtitle: 'How we can help?',
    preview: {
      src: './media/advisory-document-scene.webp',
      fallback: `${CANVA_BASE}_assets/media/b7d058ebae23ad2122cccc19d9ddfa43.png`,
      width: 1400,
      height: 1050,
      alt: 'Crevello Strategic Growth Assessment sample document',
    },
  },
  {
    number: '03',
    label: 'Approach',
    href: '#approach',
    subtitle: 'Advisory → Digital → Marketing',
    preview: {
      src: './media/digital-teamfinancials-full.webp',
      fallback: `${CANVA_BASE}_assets/media/0538a81c4b601841bcb8e57c39ea5558.png`,
      width: 1440,
      height: 1800,
      alt: 'Team Financials 7-page website portfolio showcase',
    },
  },
  {
    number: '04',
    label: 'Selected Work',
    href: '#selected-work',
    subtitle: 'Campaigns, Strategy, Infographics & Photography',
    preview: {
      src: './media/photo-01-coast.webp',
      avif: './media/photo-01-coast.avif',
      fallback: `${CANVA_BASE}_assets/media/2ce114cc49547ef8ca9cf9ccb35807db.jpg`,
      width: 1600,
      height: 900,
      alt: 'Crevello coastal editorial portrait photography',
    },
  },
  {
    number: '05',
    label: 'Contact',
    href: '#contact',
    subtitle: 'Let’s build what’s next.',
    preview: {
      src: './media/campaign-chess-king.webp',
      avif: './media/campaign-chess-king.avif',
      fallback: `${CANVA_BASE}_assets/media/4751b1769b9ccb9ebfceb347afc949ca.png`,
      width: 1080,
      height: 1350,
      alt: 'Crevello strategic campaign artwork featuring a gold chess king',
    },
  },
] as const;

export const HERO_MEDIA = {
  poster: {
    src: './media/hero-momentum-poster.webp',
    avif: './media/hero-momentum-poster.avif',
    fallback: `${CANVA_BASE}_assets/video/deb114dfd0020f8e55c40475ed153493.jpg`,
    width: 1280,
    height: 720,
    alt: 'Aerial overhead film frame of a vehicle moving along a dark highway bordered by evergreen forest, symbolizing momentum and direction',
  },
  videoUrl: `${CANVA_BASE}_assets/video/3bc750b7c1158020e906697f6d9cd534.mp4`,
  secondaryPlate: {
    src: './media/photo-06-watch.webp',
    avif: './media/photo-06-watch.avif',
    fallback: `${CANVA_BASE}_assets/media/56df27435d3882591bad5b6736d74eb8.jpg`,
    width: 1600,
    height: 900,
    alt: 'Close-up editorial photograph of a timepiece produced by Crevello',
  },
};

export const FOUNDER_STORY = {
  headingLine1: 'Why',
  headingLine2: 'Crevello?',
  paragraphs: [
    'We built Crevello because we know what it feels like to carry the weight of the business on your own. The ideas, the pressure, the decisions, the uncertainty, and having a bold vision can be ambitiously heavy.',
    'Crevello was created to be the partner, we believe every business owner deserves: someone to think with you, build with you, and help turn your vision into real momentum.',
  ],
  pullQuote: 'You may own the vision, but you should never have to build it alone.',
  founders: 'Louie & Eric',
  foundersRole: 'The Founders of Crevello',
  portrait: {
    src: './media/founders-louie-eric.webp',
    avif: './media/founders-louie-eric.avif',
    fallback: `${CANVA_BASE}_assets/media/71c762fae7e0da413e806ff2ae061c8d.png`,
    width: 1122,
    height: 1402,
    alt: 'Studio portrait of Louie and Eric, the founders of Crevello, with the message: We built Crevello so you never have to build alone.',
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'advisory',
    anchor: '#service-advisory',
    number: '01',
    title: 'Business Advisory',
    indexTitle: 'Business Advisory',
    tagline: 'We identify what your business needs to grow.',
    summary:
      'We help you step back, see what is holding your business back, and decide what to do next. Together, we turn your goals into a clear plan you can act on.',
    fullParagraphs: [
      'This is the front door to Crevello. We meet with the client. Understand the business and it’s pain points, identify where the stronger opportunities may exist, and recommend practical next steps. The objective is to advise before prescribing marketing services.',
    ],
    previewImage: {
      src: './media/advisory-document-scene.webp',
      fallback: `${CANVA_BASE}_assets/media/b7d058ebae23ad2122cccc19d9ddfa43.png`,
      width: 1400,
      height: 1050,
      alt: 'Crevello Business Advisory Strategic Growth Assessment sample document',
    },
    previewLabel: 'Sample Document — Strategic Growth Assessment',
  },
  {
    id: 'digital',
    anchor: '#service-digital',
    number: '02',
    title: 'Digital Solutions',
    indexTitle: 'Digital Solutions',
    tagline: 'We build the tools your business needs.',
    summary:
      'We build the digital tools your business needs, from a stronger website to a smoother customer experience. The goal is to make it easier for people to find you, understand what you offer, and take the next step.',
    fullParagraphs: [
      'After Business Advisory, we know where the gaps are. This is the stage where we realign your digital presence with your business goals and build what is needed to close those gaps.',
      'We create a functional website with clear messaging, an easy customer journey, and simple ways for visitors to inquire or book. We can also connect the tools needed to capture and follow up with leads, so your website supports the way your business grows.',
    ],
    previewImage: {
      src: './media/digital-teamfinancials-full.webp',
      fallback: `${CANVA_BASE}_assets/media/0538a81c4b601841bcb8e57c39ea5558.png`,
      width: 1440,
      height: 1800,
      alt: 'Team Financials website portfolio displaying 7 public pages at teamfinancials.ca',
    },
    previewLabel: 'Sample Website — teamfinancials.ca',
  },
  {
    id: 'marketing',
    anchor: '#service-marketing',
    number: '03',
    title: 'Marketing & Lead Generation',
    indexTitle: 'Marketing and Lead Generation',
    tagline: 'We promote your business and help generate opportunities.',
    summary:
      'We help you get in front of the right people with clear messaging, thoughtful content, and campaigns designed to bring in leads. Then we help you turn that interest into real conversations.',
    fullParagraphs: [
      'Once we have a clear strategy and a website built to support it, we focus on bringing the right people to your business.',
      'Crevello creates marketing that makes your services easier to discover and understand. Through content, campaigns, and lead generation, we turn attention into inquiries and help you follow up with potential clients. The goal is a steady flow of meaningful opportunities for your business.',
      'This is Crevello’s primary ongoing service. It includes social media management, remote and/or on-site content creation, advertising, campaigns and lead generation activity.',
    ],
    previewImage: {
      src: './media/campaign-chess-king.webp',
      avif: './media/campaign-chess-king.avif',
      fallback: `${CANVA_BASE}_assets/media/4751b1769b9ccb9ebfceb347afc949ca.png`,
      width: 1080,
      height: 1350,
      alt: 'Crevello campaign visual titled Built Around a Different Idea featuring a gold chess king',
    },
    previewLabel: 'Ongoing Service — Content, Campaigns & Leads',
  },
];

export const SERVICES_OVERVIEW_SHEET: LightboxItem = {
  id: 'services-overview-sheet',
  title: '3 Ways Crevello Helps You Grow',
  category: 'How we can help? — Overview Graphic',
  subtitle: 'Strategy · Systems · Growth',
  type: 'image',
  src: './media/services-overview.webp',
  fallback: `${CANVA_BASE}_assets/media/2c40001312bfc889d4ebbb0991409276.png`,
  width: 960,
  height: 1200,
  alt: 'Crevello overview graphic titled 3 Ways Crevello Helps You Grow: Business Advisory, Digital Solutions, and Marketing and Lead Generation',
};

export const ADVISORY_DOCUMENTS: LightboxItem[] = [
  {
    id: 'adv-doc-scene',
    title: 'Strategic Growth Assessment — A Clearer Path to Growth',
    category: 'Business Advisory — Sample Document',
    subtitle: '01 Gap Analysis · 02 Growth Opportunities · 03 Recommendation (90-Day Plan)',
    type: 'image',
    src: './media/advisory-document-scene.webp',
    fallback: `${CANVA_BASE}_assets/media/bb109e0c415b917e9ff4dc2992fc6aab.png`,
    width: 1400,
    height: 1050,
    alt: 'Crevello sample advisory document titled A clearer path to growth covering Gap Analysis, Growth Opportunities, and Recommendation',
  },
  {
    id: 'adv-framework',
    title: 'From Ambition to a Clear Way Forward',
    category: 'Business Advisory — Framework',
    subtitle: '01 Audience · 02 Process · 03 Result · 04 Benefits',
    type: 'image',
    src: './media/advisory-framework.webp',
    fallback: `${CANVA_BASE}_assets/media/bd509ffb845374b5ad58f0467ae65c0a.png`,
    width: 1500,
    height: 938,
    alt: 'Crevello Business Advisory framework outlining Audience, Process, Result, and Benefits',
  },
  {
    id: 'adv-doc-page',
    title: 'Strategic Growth Assessment — Full Page View',
    category: 'Business Advisory — Sample Document',
    subtitle: 'Prepared by Crevello',
    type: 'image',
    src: './media/advisory-document-page.webp',
    fallback: `${CANVA_BASE}_assets/media/5b16b98ec133dfdeefd837b2d9b3b56e.png`,
    width: 882,
    height: 1090,
    alt: 'Direct full-page view of the Crevello Strategic Growth Assessment sample advisory document',
  },
];

export const ADVISORY_ANNOTATIONS = [
  { code: '01', label: 'Gap Analysis', note: 'Where the business stands today' },
  { code: '02', label: 'Growth Opportunities', note: 'Where the next gains can come from' },
  { code: '03', label: 'Recommendation', note: 'A focused plan for the next 90 days' },
] as const;

export const DIGITAL_SHOWCASE = {
  label: 'Sample Website',
  clientTitle: 'Team Financials',
  domain: 'teamfinancials.ca',
  url: 'https://teamfinancials.ca/',
  sheetHeading: 'Digital experience, page by page.',
  sheetMeta: 'Website Portfolio / 7 Public Pages',
  heroScreen: {
    src: './media/digital-teamfinancials-hero.webp',
    fallback: `${CANVA_BASE}_assets/media/016d81ca21fd5b8cce4aef9e12e76af3.png`,
    width: 1640,
    height: 542,
    alt: 'Desktop screenshot of teamfinancials.ca home page featuring Eric Dominguez Life and Legacy header and Protect the people hero',
  },
  fullSheet: {
    src: './media/digital-teamfinancials-full.webp',
    fallback: `${CANVA_BASE}_assets/media/016d81ca21fd5b8cce4aef9e12e76af3.png`,
    width: 1440,
    height: 1800,
    alt: 'Full 7-page architecture showcase of teamfinancials.ca including Home, About, Services, Discovery, Wins, Social, and Contact',
  },
  pages: [
    {
      id: 'tf-01',
      code: '01',
      name: 'Home',
      path: 'teamfinancials.ca',
      headline: 'Protect the people',
      src: './media/digital-teamfinancials-hero.webp',
      width: 1640,
      height: 542,
    },
    {
      id: 'tf-02',
      code: '02',
      name: 'About',
      path: 'teamfinancials.ca/about',
      headline: 'An independent voice in a noisy industry.',
      src: './media/digital-tf-about.webp',
      width: 788,
      height: 302,
    },
    {
      id: 'tf-03',
      code: '03',
      name: 'Services',
      path: 'teamfinancials.ca/services',
      headline: 'Ten disciplines. One coordinated plan.',
      src: './media/digital-tf-services.webp',
      width: 788,
      height: 302,
    },
    {
      id: 'tf-04',
      code: '04',
      name: 'Discovery',
      path: 'teamfinancials.ca/discovery',
      headline: 'Your Spending Plan, in your own hands.',
      src: './media/digital-tf-discovery.webp',
      width: 788,
      height: 302,
    },
    {
      id: 'tf-05',
      code: '05',
      name: 'Wins',
      path: 'teamfinancials.ca/wins',
      headline: 'Stories from the families I serve',
      src: './media/digital-tf-wins.webp',
      width: 788,
      height: 302,
    },
    {
      id: 'tf-06',
      code: '06',
      name: 'Social',
      path: 'teamfinancials.ca/social',
      headline: 'Educational Library — Social',
      src: './media/digital-tf-social.webp',
      width: 788,
      height: 302,
    },
    {
      id: 'tf-07',
      code: '07',
      name: 'Contact',
      path: 'teamfinancials.ca/contact',
      headline: 'Let’s begin with a conversation.',
      src: './media/digital-tf-contact.webp',
      width: 788,
      height: 302,
    },
  ],
};

export const MARKETING_PLATES: LightboxItem[] = [
  {
    id: 'mkt-chess',
    title: 'Built Around a Different Idea',
    category: 'Campaign Direction & Brand Visuals',
    subtitle: 'Strategic campaign creative by Crevello',
    type: 'image',
    src: './media/campaign-chess-king.webp',
    avif: './media/campaign-chess-king.avif',
    fallback: `${CANVA_BASE}_assets/media/4751b1769b9ccb9ebfceb347afc949ca.png`,
    width: 1080,
    height: 1350,
    alt: 'Crevello campaign poster featuring a gold chess king titled Built Around a Different Idea',
  },
  {
    id: 'mkt-system',
    title: 'Make Your Business Seen. Turn Interest Into Opportunity.',
    category: 'Marketing & Lead Generation Framework',
    subtitle: '01 Attract · 02 Convert · 03 Optimize',
    type: 'image',
    src: './media/marketing-system.webp',
    fallback: `${CANVA_BASE}_assets/media/0ddb2800b71153a1b17d4c591394b79c.png`,
    width: 1120,
    height: 1400,
    alt: 'Crevello Marketing and Lead Generation system overview showing Attract, Convert, and Optimize stages',
  },
  {
    id: 'mkt-coffee',
    title: 'Editorial Lifestyle & Content Creation',
    category: 'On-Site & Remote Content Creation',
    subtitle: 'Commercial portrait from Crevello campaign archive',
    type: 'image',
    src: './media/campaign-editorial-coffee.webp',
    fallback: `${CANVA_BASE}_assets/media/0742a45ae815011b91c031f9be29e73b.jpg`,
    width: 1120,
    height: 1399,
    alt: 'Editorial portrait photograph of a man in a tailored dark suit holding a coffee cup',
  },
  {
    id: 'mkt-trends',
    title: 'New Century Marketing Trends',
    category: 'Social Media & Thought Leadership',
    subtitle: 'Editorial social campaign graphic',
    type: 'image',
    src: './media/campaign-marketing-trends.webp',
    fallback: `${CANVA_BASE}_assets/media/81eb70dd2a1a3198afd206e70da7cc71.png`,
    width: 1080,
    height: 1350,
    alt: 'Monochrome social media editorial poster titled New Century Marketing Trends by Crevello',
  },
];

export const APPROACH_STAGES = [
  {
    step: '01',
    title: 'Business Advisory',
    italicWord: 'Advisory',
    lead: 'We identify what your business needs to grow.',
    description:
      'We help you step back, see what is holding your business back, and decide what to do next. Together, we turn your goals into a clear plan you can act on.',
    image: {
      src: './media/advisory-framework.webp',
      fallback: `${CANVA_BASE}_assets/media/14e5ceaa857b6dca58a2423c8082153f.png`,
      width: 1500,
      height: 938,
      alt: 'Crevello Business Advisory framework diagram',
    },
    caption: 'Stage 01 — Advise before prescribing marketing services',
    target: '#service-advisory',
  },
  {
    step: '02',
    title: 'Digital Solutions',
    italicWord: 'Solutions',
    lead: 'We build the tools your business needs.',
    description:
      'After Business Advisory, we know where the gaps are. This is the stage where we realign your digital presence with your business goals and build what is needed to close those gaps.',
    image: {
      src: './media/digital-teamfinancials-full.webp',
      fallback: `${CANVA_BASE}_assets/media/0538a81c4b601841bcb8e57c39ea5558.png`,
      width: 1440,
      height: 1800,
      alt: 'Team Financials digital experience website portfolio showcase',
    },
    caption: 'Stage 02 — Realign digital presence with business goals',
    target: '#service-digital',
  },
  {
    step: '03',
    title: 'Marketing & Lead Generation',
    italicWord: 'Generation',
    lead: 'We promote your business and help generate opportunities.',
    description:
      'Once we have a clear strategy and a website built to support it, we focus on bringing the right people to your business.',
    image: {
      src: './media/marketing-system.webp',
      fallback: `${CANVA_BASE}_assets/media/eaa83e348961d4aa5e65ac50fb352b48.png`,
      width: 1120,
      height: 1400,
      alt: 'Crevello Marketing and Lead Generation system overview',
    },
    caption: 'Stage 03 — Turn attention into meaningful opportunities',
    target: '#service-marketing',
  },
] as const;

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'plate-commercial-film',
    plateNumber: '01',
    category: 'Commercial Projects and Ad Campaigns',
    shortCategory: 'Commercial & Ads',
    title: 'Commercial Film',
    italicAccent: 'Aerial Production',
    caption: 'Widescreen 16:9 commercial video campaign from the Crevello production archive (0:52).',
    layout: 'cinema-wide',
    desktopWidthClass: 'w-[72vw] max-w-[1120px]',
    items: [
      {
        id: 'vid-aerial-road',
        title: 'Commercial Aerial Film',
        category: 'Commercial Projects and Ad Campaigns',
        subtitle: '16:9 Widescreen Commercial Video · 0:52',
        type: 'video',
        src: './media/hero-momentum-poster.webp',
        avif: './media/hero-momentum-poster.avif',
        fallback: `${CANVA_BASE}_assets/video/deb114dfd0020f8e55c40475ed153493.jpg`,
        videoUrl: `${CANVA_BASE}_assets/video/3bc750b7c1158020e906697f6d9cd534.mp4`,
        duration: '0:52',
        width: 1280,
        height: 720,
        alt: 'Overhead drone shot of a car driving along a forest highway',
      },
    ],
  },
  {
    id: 'plate-commercial-reels',
    plateNumber: '02',
    category: 'Commercial Projects and Ad Campaigns',
    shortCategory: 'Commercial & Ads',
    title: 'Ad Campaigns',
    italicAccent: 'Short-Form Cinema',
    caption: 'Five vertical commercial productions & social ad reels — click any frame to watch the full cut.',
    layout: 'reel-triptych',
    desktopWidthClass: 'w-[76vw] max-w-[1180px]',
    items: [
      {
        id: 'vid-aetheria',
        title: 'Aetheria — Commercial Spot',
        category: 'Commercial Projects and Ad Campaigns',
        subtitle: 'Vertical Narrative Film · 0:40',
        type: 'video',
        src: './media/work-vid-aetheria.webp',
        fallback: `${CANVA_BASE}_assets/video/f79b1dba4f7145b2fb004c02013aac9d.jpg`,
        videoUrl: `${CANVA_BASE}_assets/video/0cb88962dbabb73b114d70ac4db4e4d7.mp4`,
        duration: '0:40',
        width: 676,
        height: 1280,
        alt: 'Aetheria vertical commercial film still of a man seated by a sunlit window',
      },
      {
        id: 'vid-motovsn',
        title: 'MOTO VSN — Brand Reel',
        category: 'Commercial Projects and Ad Campaigns',
        subtitle: 'Vertical Ad Campaign · 0:10',
        type: 'video',
        src: './media/work-vid-motovsn.webp',
        fallback: `${CANVA_BASE}_assets/video/2bb7e992b63c5c73ffd5f539b22c942c.jpg`,
        videoUrl: `${CANVA_BASE}_assets/video/f49119683ba77b7d7e59d3c06e629e21.mp4`,
        duration: '0:10',
        width: 720,
        height: 1280,
        alt: 'MOTO VSN vertical commercial campaign still featuring a rider in dark streetwear',
      },
      {
        id: 'vid-spire',
        title: 'Architectural Aerial Reel',
        category: 'Commercial Projects and Ad Campaigns',
        subtitle: 'Vertical Drone Production · 1:14',
        type: 'video',
        src: './media/work-vid-spire-aerial.webp',
        fallback: `${CANVA_BASE}_assets/video/14b69e1794071f1ad6dff39819d21d66.jpg`,
        videoUrl: `${CANVA_BASE}_assets/video/743908159abc79ba49027c0d3645e3aa.mp4`,
        duration: '1:14',
        width: 720,
        height: 1280,
        alt: 'Aerial vertical video frame showcasing a historic brick church spire and town',
      },
      {
        id: 'vid-street',
        title: 'Streetwear Editorial Reel',
        category: 'Commercial Projects and Ad Campaigns',
        subtitle: 'Vertical Lifestyle Campaign · 0:30',
        type: 'video',
        src: './media/work-vid-street-fashion.webp',
        fallback: `${CANVA_BASE}_assets/video/86852e2adcc83ed90d91d46184d1b836.jpg`,
        videoUrl: `${CANVA_BASE}_assets/video/d48999558ee99e3b65af5d66e5541fc0.mp4`,
        duration: '0:30',
        width: 720,
        height: 1280,
        alt: 'Vertical editorial fashion film still beside an illuminated red storefront',
      },
      {
        id: 'vid-bright-home',
        title: 'Bright Home Renovation — Ad Spot',
        category: 'Commercial Projects and Ad Campaigns',
        subtitle: 'Vertical Social Ad · 0:15',
        type: 'video',
        src: './media/work-vid-bright-home.webp',
        fallback: `${CANVA_BASE}_assets/video/8a34e775ac0a1a91c3aef20b2f2f0015.jpg`,
        videoUrl: `${CANVA_BASE}_assets/video/b850c6ca50f8de5432ad2dc0ee413a94.mp4`,
        duration: '0:15',
        width: 720,
        height: 1280,
        alt: 'Bright Home Renovation vertical ad campaign still',
      },
    ],
  },
  {
    id: 'plate-campaign-artwork',
    plateNumber: '03',
    category: 'Commercial Projects and Ad Campaigns',
    shortCategory: 'Commercial & Ads',
    title: 'Editorial',
    italicAccent: 'Campaign Artwork',
    caption: 'Social and commercial campaign visuals crafted for distinction and clarity.',
    layout: 'editorial-diptych',
    desktopWidthClass: 'w-[68vw] max-w-[1040px]',
    items: [
      {
        id: 'art-chess',
        title: 'Built Around a Different Idea',
        category: 'Commercial Projects and Ad Campaigns',
        subtitle: 'Crevello Brand Campaign Visual',
        type: 'image',
        src: './media/campaign-chess-king.webp',
        avif: './media/campaign-chess-king.avif',
        fallback: `${CANVA_BASE}_assets/media/4751b1769b9ccb9ebfceb347afc949ca.png`,
        width: 1080,
        height: 1350,
        alt: 'Gold chess king brand campaign visual by Crevello',
      },
      {
        id: 'art-trends',
        title: 'New Century Marketing Trends',
        category: 'Commercial Projects and Ad Campaigns',
        subtitle: 'Editorial Social Artwork',
        type: 'image',
        src: './media/campaign-marketing-trends.webp',
        fallback: `${CANVA_BASE}_assets/media/81eb70dd2a1a3198afd206e70da7cc71.png`,
        width: 1080,
        height: 1350,
        alt: 'New Century Marketing Trends monochrome editorial poster',
      },
      {
        id: 'art-coffee',
        title: 'Commercial Lifestyle Portrait',
        category: 'Commercial Projects and Ad Campaigns',
        subtitle: 'Editorial Still',
        type: 'image',
        src: './media/campaign-editorial-coffee.webp',
        fallback: `${CANVA_BASE}_assets/media/0742a45ae815011b91c031f9be29e73b.jpg`,
        width: 1120,
        height: 1399,
        alt: 'Moody commercial portrait of a man in a suit holding a cup of coffee',
      },
    ],
  },
  {
    id: 'plate-campaign-strategy',
    plateNumber: '04',
    category: 'Campaign Strategy',
    shortCategory: 'Campaign Strategy',
    title: 'Campaign',
    italicAccent: 'Strategy',
    caption: 'Sample Document campaign brief paired with MOTO VSN vertical visuals and motion creative.',
    layout: 'strategy-spread',
    desktopWidthClass: 'w-[74vw] max-w-[1140px]',
    items: [
      {
        id: 'strat-brief',
        title: 'Campaign Strategy — Sample Brief (Atelier North)',
        category: 'Campaign Strategy',
        subtitle: 'Sample Document · Wear the everyday well.',
        type: 'image',
        src: './media/strategy-sample-brief.webp',
        fallback: `${CANVA_BASE}_assets/media/7ec728ca689933b8a04990d46b802a88.png`,
        width: 1120,
        height: 1400,
        alt: 'Crevello Campaign Strategy Sample Document titled Atelier North — Wear the everyday well.',
      },
      {
        id: 'strat-red',
        title: 'MOTO VSN — Campaign Visual (Color)',
        category: 'Campaign Strategy',
        subtitle: 'Vertical Campaign Creative · motovsn.ca',
        type: 'image',
        src: './media/strategy-motovsn-red.webp',
        fallback: `${CANVA_BASE}_assets/media/520cc0c588ea88671d911272a41af933.png`,
        width: 900,
        height: 1600,
        alt: 'MOTO VSN vertical campaign poster in crimson and black',
      },
      {
        id: 'strat-mono',
        title: 'MOTO VSN — Campaign Visual (Monochrome)',
        category: 'Campaign Strategy',
        subtitle: 'Vertical Campaign Creative · motovsn.ca',
        type: 'image',
        src: './media/strategy-motovsn-mono.webp',
        fallback: `${CANVA_BASE}_assets/media/45795f47da227ca36a9de59e2ad91a02.png`,
        width: 900,
        height: 1600,
        alt: 'MOTO VSN monochrome vertical campaign poster',
      },
      {
        id: 'strat-vid',
        title: 'Apparel Drop — Campaign Motion Reel',
        category: 'Campaign Strategy',
        subtitle: 'Vertical Motion Asset · 0:16',
        type: 'video',
        src: './media/strategy-vid-apparel.webp',
        fallback: `${CANVA_BASE}_assets/video/42754b73c8ec3208b4bf4820eef4ff9d.jpg`,
        videoUrl: `${CANVA_BASE}_assets/video/3489428256b59f6ba908267a74bb7e04.mp4`,
        duration: '0:16',
        width: 720,
        height: 1280,
        alt: 'Vertical motion reel showcasing a black graphic hoodie against glowing artwork',
      },
    ],
  },
  {
    id: 'plate-infographics',
    plateNumber: '05',
    category: 'Infographics',
    shortCategory: 'Infographics',
    title: 'Editorial',
    italicAccent: 'Infographics',
    caption: 'Complete 9-slide visual deck on brand positioning and modern lead generation. Open to browse all slides.',
    layout: 'infographic-series',
    desktopWidthClass: 'w-[76vw] max-w-[1180px]',
    items: [
      {
        id: 'info-01',
        title: 'Your brand isn’t invisible. It’s just positioned wrong.',
        category: 'Infographics',
        subtitle: 'Slide 01 / 09 · Brand, Strategy, Clarity',
        type: 'image',
        src: './media/info-01-positioned.webp',
        fallback: `${CANVA_BASE}_assets/media/3d3bd24bc4871d4667c32ac7e7fbb48a.png`,
        width: 960,
        height: 1200,
        alt: 'Infographic showing a gold crown among silver crowns titled Your brand isn’t invisible. It’s just positioned wrong.',
      },
      {
        id: 'info-02',
        title: 'lost in the crowd.',
        category: 'Infographics',
        subtitle: 'Slide 02 / 09 · The Problem',
        type: 'image',
        src: './media/info-02-lost-crowd.webp',
        fallback: `${CANVA_BASE}_assets/media/026501bf412f12fd65194f4e742b0c8d.png`,
        width: 960,
        height: 1200,
        alt: 'Crevello positioning infographic titled lost in the crowd — the problem',
      },
      {
        id: 'info-03',
        title: 'the cost of being unclear.',
        category: 'Infographics',
        subtitle: 'Slide 03 / 09 · The Consequence',
        type: 'image',
        src: './media/info-03-cost-unclear.webp',
        fallback: `${CANVA_BASE}_assets/media/21828f4e994a3a52bda89a62e374d61b.png`,
        width: 960,
        height: 1200,
        alt: 'Crevello positioning infographic titled the cost of being unclear — the consequence',
      },
      {
        id: 'info-04',
        title: 'the turning point.',
        category: 'Infographics',
        subtitle: 'Slide 04 / 09 · Stop trying to appeal to everyone',
        type: 'image',
        src: './media/info-04-turning-point.webp',
        fallback: `${CANVA_BASE}_assets/media/1169c4d8b9bd9e3742cea7568bbef45c.png`,
        width: 960,
        height: 1200,
        alt: 'Crevello positioning infographic titled the turning point with spotlight visual',
      },
      {
        id: 'info-05',
        title: 'The sharper promise.',
        category: 'Infographics',
        subtitle: 'Slide 05 / 09 · Distinct Positioning',
        type: 'image',
        src: './media/info-05-sharper-promise.webp',
        fallback: `${CANVA_BASE}_assets/media/ac6f7901bacbbe1490a7d18663016412.png`,
        width: 960,
        height: 1200,
        alt: 'Crevello infographic titled The sharper promise',
      },
      {
        id: 'info-06',
        title: 'one story. everywhere.',
        category: 'Infographics',
        subtitle: 'Slide 06 / 09 · The Transformation',
        type: 'image',
        src: './media/info-06-one-story.webp',
        fallback: `${CANVA_BASE}_assets/media/fbf43cc9c08799f02791124c4d86bc26.png`,
        width: 960,
        height: 1200,
        alt: 'Crevello infographic titled one story. everywhere.',
      },
      {
        id: 'info-07',
        title: 'the result spoke for itself.',
        category: 'Infographics',
        subtitle: 'Slide 07 / 09 · Value Made Visible',
        type: 'image',
        src: './media/info-07-result.webp',
        fallback: `${CANVA_BASE}_assets/media/704c7d1aab998d9f7a423adbed28c0bd.png`,
        width: 960,
        height: 1200,
        alt: 'Crevello infographic titled the result spoke for itself.',
      },
      {
        id: 'info-08',
        title: 'don’t just market. position to lead.',
        category: 'Infographics',
        subtitle: 'Slide 08 / 09 · Built for Brands Ready to Grow',
        type: 'image',
        src: './media/info-08-position-lead.webp',
        fallback: `${CANVA_BASE}_assets/media/ff3f93450a20f4f2c9f36f8dc58def2b.png`,
        width: 960,
        height: 1200,
        alt: 'Crevello infographic titled don’t just market. position to lead.',
      },
      {
        id: 'info-09',
        title: 'Meta Leads Enter the AI Era',
        category: 'Infographics',
        subtitle: 'Slide 09 / 09 · Crevello Business Wire',
        type: 'image',
        src: './media/info-meta-ai.webp',
        fallback: `${CANVA_BASE}_assets/media/c505bc037f8e8725d92199393fd3df85.png`,
        width: 960,
        height: 1200,
        alt: 'Crevello Business Wire infographic titled Meta Leads Enter the AI Era',
      },
    ],
  },
  {
    id: 'plate-photo-landscape',
    plateNumber: '06',
    category: 'Photography',
    shortCategory: 'Photography',
    title: 'Editorial',
    italicAccent: 'Photography I',
    caption: 'Coastal portraiture and macro product photography captured with cinematic natural lighting.',
    layout: 'photo-landscape',
    desktopWidthClass: 'w-[74vw] max-w-[1160px]',
    items: [
      {
        id: 'photo-01',
        title: 'Coastal Editorial Portrait',
        category: 'Photography',
        subtitle: 'On-Location Landscape Still · 16:9',
        type: 'image',
        src: './media/photo-01-coast.webp',
        avif: './media/photo-01-coast.avif',
        fallback: `${CANVA_BASE}_assets/media/4ab68f96798067ff784e407bf14280c1.jpg`,
        width: 1600,
        height: 900,
        alt: 'Dramatic coastal portrait of a man in a dark shirt against ocean water and rocks',
      },
      {
        id: 'photo-06',
        title: 'Timepiece Lifestyle Study',
        category: 'Photography',
        subtitle: 'Product & Detail Photography · 16:9',
        type: 'image',
        src: './media/photo-06-watch.webp',
        avif: './media/photo-06-watch.avif',
        fallback: `${CANVA_BASE}_assets/media/a2112f50d6064bcd6744140111c9c2d7.jpg`,
        width: 1600,
        height: 900,
        alt: 'Macro lifestyle photograph of a slate-dial wristwatch with leather strap',
      },
    ],
  },
  {
    id: 'plate-photo-collage',
    plateNumber: '07',
    category: 'Photography',
    shortCategory: 'Photography',
    title: 'Brand & Fashion',
    italicAccent: 'Photography II',
    caption: 'On-location apparel and portrait photography across architectural environments.',
    layout: 'photo-collage',
    desktopWidthClass: 'w-[74vw] max-w-[1160px]',
    items: [
      {
        id: 'photo-05',
        title: 'Dusk Architectural Duo',
        category: 'Photography',
        subtitle: 'Editorial Series · Frame 01',
        type: 'image',
        src: './media/photo-05-dusk-duo.webp',
        fallback: `${CANVA_BASE}_assets/media/79e97fc15c1b1bdaa426f9bbc92ca2e9.jpg`,
        width: 1600,
        height: 1035,
        alt: 'Editorial dusk portrait of two men in graphic tees standing near dark stone architecture',
      },
      {
        id: 'photo-04',
        title: 'Stone Columns Portrait',
        category: 'Photography',
        subtitle: 'Editorial Series · Frame 02',
        type: 'image',
        src: './media/photo-04-columns.webp',
        fallback: `${CANVA_BASE}_assets/media/86d5fb9d1f8988b7d1cd3643fec1bf7f.jpg`,
        width: 1120,
        height: 1449,
        alt: 'Vertical menswear editorial portrait framed by classic stone columns',
      },
      {
        id: 'photo-02',
        title: 'Stone Facade Duo — High Angle',
        category: 'Photography',
        subtitle: 'Editorial Series · Frame 03',
        type: 'image',
        src: './media/photo-02-duo-stone.webp',
        fallback: `${CANVA_BASE}_assets/media/8d7658c02d303c67efc6574673567334.jpg`,
        width: 1600,
        height: 1035,
        alt: 'Fashion editorial photograph of two models leaning against a textured stone wall',
      },
      {
        id: 'photo-03',
        title: 'Stone Facade Duo — Seated',
        category: 'Photography',
        subtitle: 'Editorial Series · Frame 04',
        type: 'image',
        src: './media/photo-03-duo-seated.webp',
        fallback: `${CANVA_BASE}_assets/media/63bb160c84509622dc63c4854cc8f112.jpg`,
        width: 1600,
        height: 1035,
        alt: 'Seated outdoor fashion editorial photograph of two men in front of carved stone',
      },
    ],
  },
];

export const WORK_CATEGORIES: WorkCategoryKey[] = [
  'All',
  'Commercial Projects and Ad Campaigns',
  'Campaign Strategy',
  'Infographics',
  'Photography',
];

export const CONTACT_CONTENT = {
  headingLine1: 'Let’s build',
  headingLine2: 'what’s next.',
  subtitle: 'Bring your vision we’ll help you move it forward to become a reality.',
  ctaPrimary: 'Email Crevello',
  ctaSecondary: 'Call (289) 387 0368',
  servicesFlow: [
    { label: 'Business Advisory', href: '#service-advisory' },
    { label: 'Digital Solutions', href: '#service-digital' },
    { label: 'Marketing & Lead Generation', href: '#service-marketing' },
  ],
};
