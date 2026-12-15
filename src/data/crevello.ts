export const BRAND = {
  name: 'crevello',
  displayName: 'Crevello',
  tagline: "Built for what's next.",
  websiteUrl: 'https://www.crevello.ca/',
  websiteLabel: 'www.crevello.ca',
  location: 'Ajax / Pickering, Ontario · Canada',
  locationShort: 'Ajax / Pickering, ON',
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'work', label: 'Our Work', href: '#work' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export interface ServiceItem {
  id: string;
  number: string;
  category: string;
  title: string;
  summary: string;
  additional: string;
  deliverables: string[];
  ctaLabel: string;
  href: string;
  accentNote: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'advisory',
    number: '01',
    category: 'SERVICE 01',
    title: 'Business Advisory',
    summary:
      'Identify opportunities, clarify priorities and build a practical roadmap for growth.',
    additional:
      'Business discovery, gap analysis, growth opportunities and strategic recommendations.',
    deliverables: [
      'Business discovery',
      'Gap analysis',
      'Growth opportunities',
      'Strategic recommendations',
    ],
    ctaLabel: 'Explore advisory',
    href: '#contact',
    accentNote: 'Direction & Clarity',
  },
  {
    id: 'digital',
    number: '02',
    category: 'SERVICE 02',
    title: 'Digital Solutions',
    summary:
      'Build websites and connected systems that make your business easier to find and run.',
    additional:
      'Website development, booking systems, CRM integration and AI automation.',
    deliverables: [
      'Website development',
      'Booking systems',
      'CRM integration',
      'AI automation',
    ],
    ctaLabel: 'Explore digital',
    href: '#contact',
    accentNote: 'Systems & Technology',
  },
  {
    id: 'marketing',
    number: '03',
    category: 'SERVICE 03',
    title: 'Marketing & Lead Generation',
    summary:
      'Reach the right people and turn attention into real business inquiries.',
    additional:
      'Social media management, content creation, campaign strategy and Meta advertising support.',
    deliverables: [
      'Social media management',
      'Content creation',
      'Campaign strategy',
      'Meta advertising support',
    ],
    ctaLabel: 'Explore marketing',
    href: '#contact',
    accentNote: 'Reach & Inquiries',
  },
];

export interface PortfolioProject {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  placeholderLabel: string;
  disciplines: string[];
  aspectClass: string;
  href?: string;
  linkLabel?: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'bright-home-renovation',
    number: '01',
    title: 'Bright Home Renovation',
    category: 'RENOVATION / WEBSITE',
    description: 'Digital presence and marketing support.',
    image: `${import.meta.env.BASE_URL}images/bright-home.jpg`,
    imageAlt:
      'Architectural visual concept representing Bright Home Renovation — minimalist oak kitchen with honed travertine island and natural daylight',
    placeholderLabel: 'Illustrative concept visual',
    disciplines: ['Digital Presence', 'Website Direction', 'Marketing Support'],
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'chadwick-tours-charters',
    number: '02',
    title: 'Chadwick Tours & Charters',
    category: 'TRANSPORTATION / WEBSITE',
    description: 'Website and service presentation.',
    image: `${import.meta.env.BASE_URL}images/chadwickbanner.png`,
    imageAlt:
      'Chadwick Tours & Charters home page banner — Tours & Charters Ontario & Quebec over a motorcoach, passenger van and sprinter in front of a grand historic hotel',
    placeholderLabel: 'Live site banner',
    disciplines: ['Service Presentation', 'Website Concept', 'Brand Direction'],
    aspectClass: 'aspect-[16/9]',
    href: 'https://www.chadwicktours.ca/',
    linkLabel: 'Visit chadwicktours.ca',
  },
];

export interface ApproachStep {
  number: string;
  phase: string;
  heading: string;
  description: string;
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    phase: 'DISCOVER',
    heading: 'Understand.',
    description: 'We learn about your business, goals and challenges.',
  },
  {
    number: '02',
    phase: 'BUILD',
    heading: 'Create.',
    description: 'We design and implement the right strategy and solutions.',
  },
  {
    number: '03',
    phase: 'GROW',
    heading: 'Improve.',
    description: 'We review performance and refine your approach.',
  },
];

export const MARQUEE_PHRASES = [
  'STRATEGY',
  'DIGITAL SOLUTIONS',
  'MARKETING',
  'AI & AUTOMATION',
] as const;
