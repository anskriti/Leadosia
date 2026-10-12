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

export interface ServiceVerticalItem {
  label: string;
  href: string;
  badge?: string;
  description: string;
  icon: string;
}

export interface ServicePillarNav {
  id: string;
  label: string;
  href: string;
  badge?: string;
  tagline: string;
  description: string;
  icon: string;
  verticals?: ServiceVerticalItem[];
}

export const servicesPillarsNavigation: ServicePillarNav[] = [
  {
    id: 'ai-search-geo',
    label: 'AI Search & GEO',
    href: '/services/ai-search-geo',
    badge: '01 Discovery',
    tagline: 'Build a Website That AI Search Can Understand',
    description: 'Technical SEO, machine-readable structured entities, schema data, and AI-ready website architecture.',
    icon: 'Cpu',
  },
  {
    id: 'performance-acquisition',
    label: 'Performance Acquisition',
    href: '/services/performance-acquisition',
    badge: '02 Acquisition',
    tagline: 'Turn Ad Spend Into Qualified Customer Opportunities',
    description: 'Full-funnel customer acquisition, sub-second conversion funnels, and algorithmic 0–100 lead qualification.',
    icon: 'Target',
    verticals: [
      {
        label: 'Resale Property Acquisition',
        href: '/services/resale-property',
        badge: 'Real Estate',
        description: 'Micro-location buyer intent, budget screening, and confirmed site visits.',
        icon: 'Building2',
      },
      {
        label: 'IVF & Fertility Acquisition',
        href: '/services/ivf-fertility',
        badge: 'Healthcare',
        description: 'Ethical patient acquisition, clinical credibility funnels, and consultation bookings.',
        icon: 'Stethoscope',
      },
      {
        label: 'Study Abroad Acquisition',
        href: '/services/study-abroad',
        badge: 'Education',
        description: 'Country & course-intent funnels, student qualification, and counselling bookings.',
        icon: 'Briefcase',
      },
      {
        label: 'Corporate Events Acquisition',
        href: '/services/corporate-events',
        badge: 'B2B Events',
        description: 'Corporate planner enquiries, headcount/budget screening, and proposal hand-offs.',
        icon: 'Network',
      },
    ],
  },
  {
    id: 'whatsapp-commerce',
    label: 'WhatsApp Commerce',
    href: '/services/whatsapp-commerce',
    badge: '03 Conversation',
    tagline: 'Turn Website Visitors Into WhatsApp Conversations',
    description: 'Website + WhatsApp Commerce Infrastructure, interactive catalogues, and automated conversation funnels.',
    icon: 'Zap',
  },
];

export const servicesNavigation: NavItem[] = [
  {
    label: 'AI Search & GEO',
    href: '/services/ai-search-geo',
    description: 'Build a website that traditional search and modern AI engines can understand.',
    icon: 'Cpu',
    badge: 'Pillar 01',
  },
  {
    label: 'Performance Acquisition',
    href: '/services/performance-acquisition',
    description: 'Turn paid media budget into pre-screened commercial buyer opportunities.',
    icon: 'Target',
    badge: 'Pillar 02',
  },
  {
    label: 'WhatsApp Commerce',
    href: '/services/whatsapp-commerce',
    description: 'Turn website traffic and campaigns into high-converting WhatsApp conversations.',
    icon: 'Zap',
    badge: 'Pillar 03',
  },
  {
    label: 'Resale Property Acquisition',
    href: '/services/resale-property',
    description: 'Buyer-intent campaigns, budget qualification, and confirmed property site visits.',
    icon: 'Building2',
    badge: 'Vertical',
  },
  {
    label: 'IVF & Fertility Acquisition',
    href: '/services/ivf-fertility',
    description: 'Ethical patient acquisition, clinical credibility funnels, and scheduled consultations.',
    icon: 'Stethoscope',
    badge: 'Vertical',
  },
  {
    label: 'Study Abroad Acquisition',
    href: '/services/study-abroad',
    description: 'Country/course intent, student budget screening, and counselling bookings.',
    icon: 'Briefcase',
    badge: 'Vertical',
  },
  {
    label: 'Corporate Events Acquisition',
    href: '/services/corporate-events',
    description: 'B2B event enquiries, headcount/date qualification, and rapid proposal hand-off.',
    icon: 'Network',
    badge: 'Vertical',
  },
  {
    label: 'Landing Pages & CRO',
    href: '/services/cro',
    description: 'High-speed sub-second funnels and dynamic qualification micro-commitments.',
    icon: 'Sliders',
  },
  {
    label: '0–100 Lead Intelligence',
    href: '/services/lead-generation',
    description: 'Algorithmic point evaluation screening out junk leads before sales delivery.',
    icon: 'CheckCircle',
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
    label: 'Performance Delivery Framework',
    href: '/results',
    description: 'Our 4-pillar delivery standards, 0–100 intent scoring, and founding commitment.',
  },
  {
    label: 'Acquisition Architecture & Workflows',
    href: '/case-studies',
    description: 'In-depth capability blueprints showing how our funnels connect traffic to sales handoff.',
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

export const marketplaceSolutionsNavigation = {
  realEstate: {
    title: 'Real Estate Marketplace',
    description: 'Verified resale properties, builder new projects & buyer matchmaking',
    href: '/real-estate',
    items: [
      { label: 'Buy Resale Property', href: '/real-estate/buy', description: 'Submit requirements for title-verified homes' },
      { label: 'Browse Verified Properties', href: '/real-estate/properties', description: 'Search verified resale listings across prime localities' },
      { label: 'Sell Your Property', href: '/real-estate/sell', description: 'List your property for screened buyer matching' },
      { label: 'New Projects', href: '/real-estate/projects', description: 'Explore RERA-verified new developments by top builders' },
      { label: 'Builders & Developers', href: '/partners/builders', description: 'Partner with Leadosia for qualified project buyer leads' },
    ],
  },
  ivf: {
    title: 'IVF & Fertility Marketplace',
    description: 'Find verified fertility clinics tailored to non-medical logistical preferences',
    href: '/ivf',
    items: [
      { label: 'Find a Provider', href: '/ivf/find-provider', description: 'Match with clinics based on city, budget & language' },
      { label: 'Clinic Directory', href: '/ivf/providers', description: 'Browse audited fertility clinics and facilities' },
      { label: 'How IVF Matching Works', href: '/ivf#how-it-works', description: 'Transparent, deterministic preference matching' },
      { label: 'Partner as an IVF Clinic', href: '/partners/ivf', description: 'Receive qualified, coordinated patient consultations' },
    ],
  },
};

export const marketplacePartnersNavigation: NavItem[] = [
  {
    label: 'Sell With Leadosia',
    href: '/real-estate/sell',
    description: 'For property owners looking for verified, screened buyers.',
    icon: 'Building2',
  },
  {
    label: 'Builders & Developers',
    href: '/partners/builders',
    description: 'Onboard new projects, publish verified units, and receive high-intent buyers.',
    icon: 'Building2',
  },
  {
    label: 'IVF Clinics & Specialists',
    href: '/partners/ivf',
    description: 'Join our audited fertility clinic network for structured consultation referrals.',
    icon: 'Stethoscope',
  },
  {
    label: 'Partner Hub Overview',
    href: '/partners',
    description: 'Discover how Leadosia partners with verified supply across all verticals.',
    icon: 'ShieldCheck',
  },
];

