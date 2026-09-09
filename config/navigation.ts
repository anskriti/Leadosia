export interface NavItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
  icon?: string;
}

export interface NavGroup {
  label: string;
  href?: string;
  items: NavItem[];
}

export const servicesNavigation: NavItem[] = [
  {
    label: 'Performance Marketing',
    href: '/services/performance-marketing',
    description: 'Cross-channel media buying designed for measurable customer acquisition and high ROAS.',
    icon: 'Target',
  },
  {
    label: 'Google Ads (Search & PMax)',
    href: '/services/google-ads',
    description: 'Capture high-intent searchers at the exact moment they need your product or service.',
    icon: 'Search',
  },
  {
    label: 'Meta Ads (FB & IG)',
    href: '/services/meta-ads',
    description: 'Full-funnel visual advertising that generates qualified leads at scalable unit economics.',
    icon: 'Share2',
  },
  {
    label: 'LinkedIn Ads',
    href: '/services/linkedin-ads',
    description: 'Target B2B executives, procurement heads, and enterprise decision-makers.',
    icon: 'Briefcase',
  },
  {
    label: 'YouTube Ads',
    href: '/services/youtube-ads',
    description: 'High-converting video funnels that drive attention, intent, and customer conversion.',
    icon: 'Video',
  },
  {
    label: 'Performance Creative',
    href: '/services/performance-creative',
    description: 'Data-driven visual assets, direct-response copy, and video hooks engineered for clicks.',
    icon: 'Palette',
  },
  {
    label: 'Landing Pages & CRO',
    href: '/services/cro',
    description: 'High-velocity split testing and UX redesigns that turn traffic into qualified pipeline.',
    icon: 'Sliders',
  },
  {
    label: 'Lead Generation & Qualification',
    href: '/services/lead-generation',
    description: '0–100 algorithmic intent scoring and verified phone/email customer pre-screening.',
    icon: 'CheckCircle',
  },
  {
    label: 'Marketing Automation & CRM',
    href: '/services/marketing-automation',
    description: 'Instant lead-to-client routing, WhatsApp alerts, and automated nurturing cycles.',
    icon: 'Zap',
  },
];

export const industriesNavigation: NavItem[] = [
  {
    label: 'Real Estate & Developers',
    href: '/industries/real-estate',
    description: 'High-ticket residential and commercial property buyers with verified budgets.',
    icon: 'Building2',
  },
  {
    label: 'Healthcare & Specialized Clinics',
    href: '/industries/healthcare',
    description: 'Targeted patient acquisition for dental, cosmetic, and surgical specialties.',
    icon: 'Stethoscope',
  },
  {
    label: 'B2B & Enterprise Services',
    href: '/industries/b2b',
    description: 'MQL to SQL pipeline generation for SaaS, consulting, and professional firms.',
    icon: 'Network',
  },
];

export const resultsNavigation: NavItem[] = [
  {
    label: 'Results & Metrics Hub',
    href: '/results',
    description: 'Transparent aggregate acquisition figures across all client portfolios.',
  },
  {
    label: 'Case Studies Index',
    href: '/case-studies',
    description: 'Detailed breakdowns of challenge, strategy, execution, and verified ROAS.',
  },
];

export const resourcesNavigation: NavItem[] = [
  {
    label: 'Growth Insights & Blog',
    href: '/blog',
    description: 'In-depth performance marketing articles, tactical guides, and benchmark data.',
  },
  {
    label: 'Downloadable Guides',
    href: '/resources/guides',
    description: 'Playbooks on ROAS optimization, landing page CRO, and lead scoring architectures.',
  },
  {
    label: 'Interactive Growth Audit',
    href: '/growth-audit',
    description: 'Self-serve assessment that grades your customer acquisition engine in 3 minutes.',
    badge: 'Popular',
  },
];
