export interface ServiceData {
  id: string;
  slug: string;
  title: string;
  headline: string;
  subheadline: string;
  icon: string;
  summary: string;
  badge?: string;
  pillar?: 'ai-search' | 'performance' | 'whatsapp' | 'vertical' | 'legacy';
  funnelSteps?: string[];
  ctaLabel?: string;
  secondaryCtaLabel?: string;
  whatsIncluded: { title: string; description: string }[];
  process: { step: number; title: string; description: string }[];
  kpis: { label: string; value: string; desc: string }[];
  coreMetric: { label: string; value: string };
  oneTimeServices?: { title: string; description: string }[];
  recurringServices?: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export const servicesData: Record<string, ServiceData> = {
  // =========================================================================
  // PILLAR 01: AI SEARCH & GEO
  // =========================================================================
  'ai-search-geo': {
    id: 'ai-search-geo',
    slug: 'ai-search-geo',
    title: 'AI Search & GEO',
    headline: 'Build a Website That AI Search Can Understand.',
    subheadline: 'Leadosia builds technically strong, conversion-focused websites structured for modern search — including traditional search engines and emerging AI-powered discovery experiences.',
    icon: 'Cpu',
    summary: 'Generative Engine Optimization (GEO) & AI-Search-Ready Websites. We engineer machine-readable content entities, schema markups, and sub-second architecture for modern search engines and AI discovery.',
    badge: 'Pillar 01 — AI Search & GEO',
    pillar: 'ai-search',
    ctaLabel: 'Build My AI-Ready Website',
    secondaryCtaLabel: 'Explore AI Search & GEO',
    whatsIncluded: [
      { title: 'Technical SEO Foundations', description: 'Clean semantic DOM, sub-second Core Web Vitals, optimal server-side rendering, and flawless crawl budget architecture.' },
      { title: 'Search-Friendly Website Architecture', description: 'Logical URL taxonomy, siloed topic clusters, and clear navigational hierarchies that search bots and AI crawlers can parse with zero ambiguity.' },
      { title: 'Structured Content & Entity Modeling', description: 'Explicit entity mapping connecting your brand, leadership, products, and locations directly to recognized knowledge graphs.' },
      { title: 'Schema & JSON-LD Structured Data', description: 'Comprehensive schema implementations including Organization, Service, LocalBusiness, FAQPage, and custom structured microdata.' },
      { title: 'Service & Location Authority Pages', description: 'Deep, authoritative landing pages engineered to answer high-intent commercial and geographical queries with citation-grade clarity.' },
      { title: 'Machine-Readable Copywriting', description: 'Dual-optimized content written for human persuasion and structured with clear headers, tabular data, and direct factual answers for machine parsing.' },
      { title: 'Conversion-Focused Landing Pages', description: 'Distraction-free page layouts, rapid form micro-commitments, and dynamic qualification funnels engineered to convert discovery into inquiries.' },
      { title: 'Analytics, CAPI & Measurement Tracking', description: 'Server-side event streaming, organic query monitoring, and closed-loop conversion attribution to verify discovery performance.' },
    ],
    process: [
      { step: 1, title: 'Entity & Technical Crawl Audit', description: 'We evaluate your site architecture, schema completeness, semantic markup, and crawl indexability.' },
      { step: 2, title: 'Structured Knowledge Architecture', description: 'We map out core business entities, topic clusters, and service authority hierarchies.' },
      { step: 3, title: 'AI-Search-Ready Web Deployment', description: 'We construct high-speed Next.js web pages with rich JSON-LD schema, sub-second LCP, and clear semantic layout.' },
      { step: 4, title: 'Discovery Tracking & Optimization', description: 'We monitor traditional search positions, machine ingestion signals, and lead conversion rates to continuously refine content authority.' },
    ],
    kpis: [
      { label: 'Crawl & Schema Health', value: '100%', desc: 'Valid JSON-LD schema & zero crawl bottlenecks' },
      { label: 'Core Web Vitals Speed', value: '< 0.8s', desc: 'Sub-second LCP on both mobile and desktop' },
      { label: 'Semantic Architecture', value: 'Complete', desc: 'Entity mapping and structured topic authority' },
    ],
    coreMetric: {
      label: 'Outcome Focus',
      value: 'Discoverability & Conversions',
    },
    faqs: [
      { question: 'Do you guarantee ChatGPT ranking or Google AI citations?', answer: 'No. We do not make unsupported or unethical claims such as guaranteed AI search positions or citations. What we do provide is the technical and content foundation — technical SEO, search-friendly architecture, structured content, schema data, entity pages, and machine-readable copy — that makes your website easily discoverable and accurately cited by modern search and AI engines.' },
      { question: 'What is Generative Engine Optimization (GEO)?', answer: 'Generative Engine Optimization (GEO) is the practice of designing website architecture, structured data, content entities, and technical foundations so AI-driven search models (such as Google AI Overviews, Perplexity, and conversational engines) can reliably extract, understand, and reference your business information.' },
      { question: 'Will an AI-ready website still perform well on regular Google Search?', answer: 'Yes, exceptionally well. The foundational principles required for AI search — structured schema, clean semantic HTML5, sub-second load times, and entity-rich topic authority — are the exact same best practices that drive high rankings in traditional search algorithms.' },
    ],
  },

  // Alias for ai-search
  'ai-search': {
    id: 'ai-search-geo',
    slug: 'ai-search',
    title: 'AI Search & GEO',
    headline: 'Build a Website That AI Search Can Understand.',
    subheadline: 'Leadosia builds technically strong, conversion-focused websites structured for modern search — including traditional search engines and emerging AI-powered discovery experiences.',
    icon: 'Cpu',
    summary: 'Generative Engine Optimization (GEO) & AI-Search-Ready Websites. We engineer machine-readable content entities, schema markups, and sub-second architecture for modern search engines and AI discovery.',
    badge: 'Pillar 01 — AI Search & GEO',
    pillar: 'ai-search',
    ctaLabel: 'Build My AI-Ready Website',
    secondaryCtaLabel: 'Explore AI Search & GEO',
    whatsIncluded: [
      { title: 'Technical SEO Foundations', description: 'Clean semantic DOM, sub-second Core Web Vitals, optimal server-side rendering, and flawless crawl budget architecture.' },
      { title: 'Search-Friendly Website Architecture', description: 'Logical URL taxonomy, siloed topic clusters, and clear navigational hierarchies that search bots and AI crawlers can parse with zero ambiguity.' },
      { title: 'Structured Content & Entity Modeling', description: 'Explicit entity mapping connecting your brand, leadership, products, and locations directly to recognized knowledge graphs.' },
      { title: 'Schema & JSON-LD Structured Data', description: 'Comprehensive schema implementations including Organization, Service, LocalBusiness, FAQPage, and custom structured microdata.' },
      { title: 'Service & Location Authority Pages', description: 'Deep, authoritative landing pages engineered to answer high-intent commercial and geographical queries with citation-grade clarity.' },
      { title: 'Machine-Readable Copywriting', description: 'Dual-optimized content written for human persuasion and structured with clear headers, tabular data, and direct factual answers for machine parsing.' },
      { title: 'Conversion-Focused Landing Pages', description: 'Distraction-free page layouts, rapid form micro-commitments, and dynamic qualification funnels engineered to convert discovery into inquiries.' },
      { title: 'Analytics, CAPI & Measurement Tracking', description: 'Server-side event streaming, organic query monitoring, and closed-loop conversion attribution to verify discovery performance.' },
    ],
    process: [
      { step: 1, title: 'Entity & Technical Crawl Audit', description: 'We evaluate your site architecture, schema completeness, semantic markup, and crawl indexability.' },
      { step: 2, title: 'Structured Knowledge Architecture', description: 'We map out core business entities, topic clusters, and service authority hierarchies.' },
      { step: 3, title: 'AI-Search-Ready Web Deployment', description: 'We construct high-speed Next.js web pages with rich JSON-LD schema, sub-second LCP, and clear semantic layout.' },
      { step: 4, title: 'Discovery Tracking & Optimization', description: 'We monitor traditional search positions, machine ingestion signals, and lead conversion rates to continuously refine content authority.' },
    ],
    kpis: [
      { label: 'Crawl & Schema Health', value: '100%', desc: 'Valid JSON-LD schema & zero crawl bottlenecks' },
      { label: 'Core Web Vitals Speed', value: '< 0.8s', desc: 'Sub-second LCP on both mobile and desktop' },
      { label: 'Semantic Architecture', value: 'Complete', desc: 'Entity mapping and structured topic authority' },
    ],
    coreMetric: {
      label: 'Outcome Focus',
      value: 'Discoverability & Conversions',
    },
    faqs: [
      { question: 'Do you guarantee ChatGPT ranking or Google AI citations?', answer: 'No. We do not make unsupported or unethical claims such as guaranteed AI search positions or citations. What we do provide is the technical and content foundation — technical SEO, search-friendly architecture, structured content, schema data, entity pages, and machine-readable copy — that makes your website easily discoverable and accurately cited by modern search and AI engines.' },
      { question: 'What is Generative Engine Optimization (GEO)?', answer: 'Generative Engine Optimization (GEO) is the practice of designing website architecture, structured data, content entities, and technical foundations so AI-driven search models (such as Google AI Overviews, Perplexity, and conversational engines) can reliably extract, understand, and reference your business information.' },
    ],
  },

  // =========================================================================
  // PILLAR 02: PERFORMANCE ACQUISITION
  // =========================================================================
  'performance-acquisition': {
    id: 'performance-acquisition',
    slug: 'performance-acquisition',
    title: 'Performance Acquisition',
    headline: 'Turn Ad Spend Into Qualified Customer Opportunities.',
    subheadline: 'We build customer acquisition systems connecting discovery, qualification, conversation and conversion across search, social, and display at predictable unit economics.',
    icon: 'Target',
    summary: 'Specialized customer acquisition engineered around unit economics, high-converting creative, multi-channel media buying, and algorithmic 0–100 lead qualification.',
    badge: 'Pillar 02 — Performance Acquisition',
    pillar: 'performance',
    ctaLabel: 'Launch Acquisition Sprint',
    secondaryCtaLabel: 'Explore Acquisition Verticals',
    funnelSteps: [
      'Paid Traffic',
      'Landing Experience',
      'Lead Capture',
      'Qualification',
      'Lead Score',
      'Sales/Client Delivery',
      'Conversion Tracking',
    ],
    whatsIncluded: [
      { title: 'Multi-Channel Media Buying', description: 'Precision campaigns across Google Search, Performance Max, Meta Ads, and LinkedIn targeting verified commercial intent.' },
      { title: 'Sub-Second Conversion Funnels', description: 'Custom Next.js landing experiences built for high mobile speed, clear value propositions, and maximum conversion rates.' },
      { title: 'Multi-Step Qualification Intake', description: 'Dynamic conditional question funnels screening buyer budget, timeline, and purchase readiness upfront.' },
      { title: '0–100 Algorithmic Lead Scoring', description: 'Server-side evaluation filtering out junk leads, bots, and unqualified browsers before sales handoff.' },
      { title: 'Server-Side Conversion Tracking (CAPI)', description: 'Meta CAPI and Google Offline Conversion imports syncing closed deal value back to the ad algorithm.' },
      { title: 'Rapid Creative Testing Matrix', description: 'Weekly iterations of direct-response hooks, video angles, and high-converting visual assets.' },
    ],
    process: [
      { step: 1, title: 'Unit Economics & Margin Audit', description: 'We analyze your CAC targets, margins, historical conversion data, and customer lifetime value.' },
      { step: 2, title: 'Offer Angles & Custom Funnels', description: 'We craft direct-response copy, build high-speed conversion funnels, and configure multi-step qualification.' },
      { step: 3, title: 'Campaign Launch & CAPI Integration', description: 'We deploy campaigns with server-side event tracking and automated budget optimization rules.' },
      { step: 4, title: 'Systematic Scaling & Feedback Loop', description: 'We scale winning creative angles and feed qualified lead and closed sale data back into the bidding algorithms.' },
    ],
    kpis: [
      { label: 'Tracking Architecture', value: 'Server-Side CAPI', desc: 'Direct conversion postback for accurate event delivery' },
      { label: 'Lead Routing Speed', value: '< 60s', desc: 'Instant WhatsApp and CRM dispatch to sales teams' },
      { label: 'Qualification Enforced', value: '0–100 Scoring', desc: 'Budget, location, and requirement validation' },
    ],
    coreMetric: {
      label: 'Outcome Focus',
      value: 'ROAS & Qualified Pipeline',
    },
    faqs: [
      { question: 'How does Performance Acquisition differ from generic ad management?', answer: 'Generic agencies optimize for cheap clicks and vanity impressions, handing your sales team hundreds of cold, unqualified contacts. Leadosia engineers an end-to-end acquisition system: Paid Traffic → Landing Experience → Lead Capture → Qualification → Lead Score → Sales/Client Delivery → Conversion Tracking.' },
      { question: 'What minimum budget is recommended?', answer: 'We typically recommend a minimum monthly media budget of $3,000–$5,000 (or ₹2.5L–₹5L) to give algorithmic learning sufficient statistical data to optimize conversion costs efficiently.' },
      { question: 'How does the 0–100 lead score work?', answer: 'Our server-side scoring evaluates explicit parameters: budget threshold, purchase timeframe, geographic catchment, and contact validity. Only leads that meet your qualification criteria are delivered to your sales reps.' },
    ],
  },

  // =========================================================================
  // VERTICAL A: RESALE PROPERTY ACQUISITION
  // =========================================================================
  'resale-property': {
    id: 'resale-property',
    slug: 'resale-property',
    title: 'Resale Property Acquisition',
    headline: 'Turn Ad Spend Into Verified Resale Property Buyers.',
    subheadline: 'Specialized property buyer acquisition with buyer-intent campaigns, micro-location radius targeting, budget qualification, and automated site-visit booking.',
    icon: 'Building2',
    summary: 'Full-funnel property acquisition system engineered to generate pre-screened property buyers with verified budgets, clear move-in timelines, and confirmed site visits.',
    badge: 'Vertical — Real Estate',
    pillar: 'vertical',
    ctaLabel: 'Generate Property Buyers',
    secondaryCtaLabel: 'View Property Funnel',
    funnelSteps: [
      'Property Ad',
      'Property Landing Page',
      'Buyer Qualification',
      'Lead Score',
      'WhatsApp / Call',
      'Site Visit',
      'Conversion',
    ],
    whatsIncluded: [
      { title: 'Buyer-Intent Property Campaigns', description: 'Targeting micro-catchments, high-net-worth professionals, and active property searchers.' },
      { title: 'Interactive Floorplan & Price Matrix Funnels', description: 'Educating buyers upfront with layout options, starting price brackets, and amenities before form submission.' },
      { title: 'Budget & Move-in Timeline Qualification', description: 'Screening for explicit budget brackets, unit configuration (2/3/4 BHK), and move-in timeline.' },
      { title: '0–100 Real Estate Intent Scoring', description: 'Algorithmic point allocation that validates budget match, proximity, and self-funded vs loan-approved status.' },
      { title: 'WhatsApp & Call Conversion Hand-Off', description: 'Instant lead delivery to sales reps with full buyer dossier via WhatsApp within 60 seconds.' },
      { title: 'Site-Visit Generation & Reminders', description: 'Automated calendar hold with WhatsApp location pins and reminder sequences to maximize weekend show-up rates.' },
      { title: 'Retargeting & Campaign Analytics', description: 'Continuous retargeting of engaged property viewers with walkthrough reels, construction updates, and buyer proof.' },
    ],
    process: [
      { step: 1, title: 'Project Positioning & Catchment Mapping', description: 'We identify property USPs, target buyer income brackets, and high-affinity residential catchments.' },
      { step: 2, title: 'Direct-Response Creative & Funnel Build', description: 'We shoot walkthrough reels, render lifestyle cards, and build an interactive property landing experience.' },
      { step: 3, title: 'Targeted Traffic & 0–100 Scoring', description: 'We deploy hyper-local Meta & Google Ads wired to multi-step qualification questions.' },
      { step: 4, title: 'Instant Sales Hand-Off & Site Visits', description: 'Qualified buyers are routed to your sales team on WhatsApp with automated location pins and visit reminders.' },
    ],
    kpis: [
      { label: 'Intake Method', value: 'Multi-Step', desc: 'Pre-screens budget, location, and move-in timeline' },
      { label: 'Visit Confirmation', value: 'Automated', desc: 'WhatsApp directions, confirmation slots, and reminder workflows' },
      { label: 'Lead Dispatch', value: '< 60s', desc: 'Instant WhatsApp routing to property sales executives' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Confirmed Site Visits',
    },
    faqs: [
      { question: 'How do you stop fake phone numbers and casual tyre-kickers?', answer: 'We implement multi-step dynamic questions requiring specific budget brackets and move-in timelines, coupled with mobile number syntax validation and optional OTP verification.' },
      { question: 'Can our sales team receive leads directly on WhatsApp?', answer: 'Yes. Every qualified buyer dossier is pushed to your designated sales executive on WhatsApp within 60 seconds with name, budget, preferred configuration, and visit slot.' },
    ],
  },

  // =========================================================================
  // VERTICAL B: IVF & FERTILITY CLINICS
  // =========================================================================
  'ivf-fertility': {
    id: 'ivf-fertility',
    slug: 'ivf-fertility',
    title: 'IVF & Fertility Patient Acquisition',
    headline: 'Turn Search & Social Into Qualified Fertility Consultations.',
    subheadline: 'Ethical, high-intent patient acquisition funnels connecting prospective parents with senior fertility specialists while strictly adhering to medical advertising guidelines.',
    icon: 'Stethoscope',
    summary: 'High-intent search and clinical credibility campaigns with multi-step qualification, priority consultation booking, and high show-up rates for fertility clinics.',
    badge: 'Vertical — Healthcare',
    pillar: 'vertical',
    ctaLabel: 'Build a Patient Acquisition Funnel',
    secondaryCtaLabel: 'Review Clinic Funnel',
    funnelSteps: [
      'Search/Social',
      'Clinic Landing Page',
      'Enquiry',
      'Qualification',
      'Consultation Booking',
      'Follow-up',
      'Conversion',
    ],
    whatsIncluded: [
      { title: 'High-Intent Search & Social Campaigns', description: 'Capturing urgent patient searches on IVF treatments, fertility assessments, and second opinions.' },
      { title: 'Clinical Credibility Landing Experiences', description: 'Senior doctor credentials, embryology lab infrastructure, success protocols, and patient care philosophies.' },
      { title: 'Empathetic Multi-Step Intake', description: 'Respectful symptom and consultation-type selection ensuring patients receive the right specialist care.' },
      { title: 'Priority Consultation Booking', description: 'Streamlined scheduling for initial fertility consultations and second-opinion doctor reviews.' },
      { title: 'Automated Multi-Touch Follow-up Workflows', description: 'WhatsApp appointment confirmations, clinic Google Maps directions, and 24-hour reminders.' },
      { title: 'Policy-Compliant Campaign Attribution', description: 'Strict compliance with healthcare advertising regulations on Meta and Google without sensitive policy violations.' },
    ],
    process: [
      { step: 1, title: 'Ethical Compliance & Treatment Mapping', description: 'We review clinical service offerings, senior doctor profiles, and establish strict compliance boundaries.' },
      { step: 2, title: 'Educational Content & Funnel Development', description: 'We develop patient-centric video explanations and high-trust clinic landing funnels.' },
      { step: 3, title: 'Targeted Search & Community Campaigns', description: 'We launch intent-driven Google Search campaigns and educational social media awareness.' },
      { step: 4, title: 'Patient Coordination & Show-Up Optimization', description: 'Automated WhatsApp reminders guide patients with clinic directions and preparation protocols.' },
    ],
    kpis: [
      { label: 'Patient Pre-Screening', value: 'Multi-Step', desc: 'Captures treatment requirement and clinical urgency' },
      { label: 'Coordinator Dispatch', value: '< 90s', desc: 'Direct routing to clinic consultation coordinators' },
      { label: 'Reminders Workflow', value: 'WhatsApp API', desc: 'Automated 24h reminders, clinic maps, and specialist bios' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Attended Consultations',
    },
    faqs: [
      { question: 'Do you make medical claims or outcome promises?', answer: 'No. We strictly adhere to healthcare advertising standards. We never make clinical guarantees, treatment outcome promises, or misleading medical claims. Our focus is connecting patients with certified medical specialists for informed, in-person clinical consultations.' },
      { question: 'How do you reduce clinic appointment no-shows?', answer: 'We deploy an automated WhatsApp confirmation workflow that delivers clinic directions, specialist bios, and a 24-hour reminder with 1-click rescheduling options.' },
    ],
  },

  // =========================================================================
  // VERTICAL C: STUDY ABROAD
  // =========================================================================
  'study-abroad': {
    id: 'study-abroad',
    slug: 'study-abroad',
    title: 'Study Abroad Lead Acquisition',
    headline: 'Acquire High-Intent Students for Overseas Admissions.',
    subheadline: 'Country-specific and course-intent acquisition funnels qualifying student academic readiness, budget bands, intake seasons, and counselling bookings.',
    icon: 'Briefcase',
    summary: 'High-intent student acquisition for overseas education consultants and universities, capturing verified destination, course, and budget requirements.',
    badge: 'Vertical — Education',
    pillar: 'vertical',
    ctaLabel: 'Generate Qualified Student Leads',
    secondaryCtaLabel: 'View Student Funnel',
    funnelSteps: [
      'Search/Social',
      'Course/Country Landing Page',
      'Student Qualification',
      'Lead Score',
      'Counselling',
      'Application Journey',
    ],
    whatsIncluded: [
      { title: 'Country & Course Intent Campaigns', description: 'Targeting students searching for specific destinations (UK, USA, Canada, Germany, Australia) and degree programs.' },
      { title: 'Country-Specific Landing Pages', description: 'Dynamic pages detailing intake seasons, tuition benchmarks, visa prerequisites, and scholarship guidance.' },
      { title: 'Student Readiness Qualification', description: 'Multi-step screening capturing current academic scores, English test status (IELTS/TOEFL/PTE), and intake timelines.' },
      { title: 'Budget & Funding Validation', description: 'Screening financial capability upfront to ensure student leads align with institutional tuition fees.' },
      { title: 'Direct Counselling Appointment Booking', description: 'Direct calendar scheduling with overseas education advisors and instant WhatsApp confirmation.' },
      { title: 'Lead Scoring & CRM Synchronization', description: 'Routing qualified student dossiers with complete academic profiles straight into your counselling CRM.' },
    ],
    process: [
      { step: 1, title: 'Intake Cycle & Destination Planning', description: 'We align campaigns with upcoming Fall and Spring university application deadlines and target destination countries.' },
      { step: 2, title: 'Destination Landing Page Architecture', description: 'We build specialized country/course landing pages with visa requirements and scholarship calculators.' },
      { step: 3, title: 'Paid Search & Social Deployment', description: 'We capture students actively planning their overseas applications via Google Search, Instagram, and YouTube.' },
      { step: 4, title: 'Counsellor Routing & Enrollment Tracking', description: 'Pre-qualified students are booked directly into your counsellors calendars with full academic dossiers.' },
    ],
    kpis: [
      { label: 'Intake Readiness', value: 'Pre-Screened', desc: 'Validates destination, academic background, and budget band' },
      { label: 'Counsellor Calendar', value: 'Direct Sync', desc: '1-click appointment booking with automatic slot reservation' },
      { label: 'Lead Intelligence', value: 'Complete Dossier', desc: 'Full profile forwarded to counsellors prior to session' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Attended Counselling Sessions',
    },
    faqs: [
      { question: 'How do you filter out students who cannot afford overseas tuition?', answer: 'Our dynamic intake forms require students to select their verified funding source (self-funded, family savings, education loan approved) and expected annual tuition budget before proceeding to booking.' },
      { question: 'Can we run campaigns for specific university partner intakes?', answer: 'Yes. We build bespoke landing funnels tailored for specific university partner institutions, program disciplines, and upcoming intake deadlines.' },
    ],
  },

  // =========================================================================
  // VERTICAL D: CORPORATE EVENTS
  // =========================================================================
  'corporate-events': {
    id: 'corporate-events',
    slug: 'corporate-events',
    title: 'Corporate Event Lead Acquisition',
    headline: 'High-Value Corporate Event & Conference Lead Acquisition.',
    subheadline: 'Target corporate event planners, HR heads, and enterprise procurement teams with budget qualification, date verification, and rapid proposal hand-off.',
    icon: 'Network',
    summary: 'B2B event and MICE lead generation targeting corporate decision-makers planning offsites, annual conferences, trade expos, and gala dinners.',
    badge: 'Vertical — Corporate Events',
    pillar: 'vertical',
    ctaLabel: 'Generate Event Enquiries',
    secondaryCtaLabel: 'View Corporate Funnel',
    funnelSteps: [
      'Campaign',
      'Event Enquiry',
      'Requirement Qualification',
      'Sales Consultation',
      'Proposal',
      'Booking',
    ],
    whatsIncluded: [
      { title: 'B2B Intent & Account-Based Media Buying', description: 'Targeting HR leaders, administrative heads, and marketing directors on LinkedIn and Google Search.' },
      { title: 'Interactive Event Requirement Funnels', description: 'Capturing event format (annual offsite, product launch, conference, banquet), guest headcount, and venue preferences.' },
      { title: 'Budget & Date Qualification Matrix', description: 'Evaluating date flexibility, budget per pax, and catering/AV production requirements upfront.' },
      { title: 'Instant Sales Consultation Routing', description: 'Alerting your corporate sales directors within 60 seconds with verified organizer contact details.' },
      { title: 'Custom Proposal Generation Handoff', description: 'Standardized requirement briefs that allow your sales team to dispatch accurate quotes within 4 hours.' },
      { title: 'Continuous Corporate Pipeline Nurturing', description: 'Retargeting corporate accounts through multi-touch case studies of past successful executive conferences.' },
    ],
    process: [
      { step: 1, title: 'Event Category & ICP Mapping', description: 'We identify your most profitable corporate event formats (conferences, executive retreats, gala dinners) and corporate buyer profiles.' },
      { step: 2, title: 'B2B Landing Experience Deployment', description: 'We deploy high-credibility event capability pages featuring past venue setups, client logos, and capacity specs.' },
      { step: 3, title: 'Intent Search & LinkedIn ABM', description: 'We target corporate decision-makers actively searching for corporate event venues and planning offsites.' },
      { step: 4, title: 'Rapid Proposal Handoff', description: 'Organizers receive instant confirmation and your sales reps receive structured event specs for immediate quotation.' },
    ],
    kpis: [
      { label: 'Domain Verification', value: 'Corporate Email', desc: 'Filters out casual personal inquiries from enterprise RFPs' },
      { label: 'Event Scoping', value: 'Pax & Date Range', desc: 'Pre-screens headcount, venue format, and budget parameter' },
      { label: 'Speed to Lead', value: '< 60s', desc: 'Direct routing to corporate sales desk' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Qualified RFP Submissions',
    },
    faqs: [
      { question: 'Do you verify that inquiries come from legitimate businesses?', answer: 'Yes. Our intake process requires corporate email addresses, company name, guest headcount, and event date range, filtering out private personal parties.' },
      { question: 'Can you handle urgent seasonal event campaigns?', answer: 'Yes. We routinely deploy rapid seasonal acquisition funnels for Q4 annual retreats, corporate celebrations, and Q1 annual kickoff conferences.' },
    ],
  },

  // =========================================================================
  // PILLAR 03: WHATSAPP COMMERCE
  // =========================================================================
  'whatsapp-commerce': {
    id: 'whatsapp-commerce',
    slug: 'whatsapp-commerce',
    title: 'WhatsApp Commerce',
    headline: 'Turn Website Visitors Into WhatsApp Conversations.',
    subheadline: 'Website + WhatsApp Commerce Infrastructure connecting website discovery, instant qualification, catalogue browsing, and automated conversation funnels.',
    icon: 'Zap',
    summary: 'End-to-end Website + WhatsApp Commerce Infrastructure. We transform passive website traffic into qualified, conversational sales opportunities.',
    badge: 'Pillar 03 — WhatsApp Commerce',
    pillar: 'whatsapp',
    ctaLabel: 'Set Up WhatsApp Commerce',
    secondaryCtaLabel: 'Manage My WhatsApp Growth',
    funnelSteps: [
      'Website',
      'WhatsApp',
      'Qualification',
      'Follow-up',
      'Conversion',
    ],
    oneTimeServices: [
      { title: 'WhatsApp Commerce Setup', description: 'Official WhatsApp Business API setup and configuration with verified profile display.' },
      { title: 'WhatsApp Business Integration', description: 'Seamless connection to your domain, communication workflows, and team inboxes.' },
      { title: 'Website-to-WhatsApp Funnel', description: 'High-converting click-to-WhatsApp landing experiences and contextual floating widgets.' },
      { title: 'Click-to-WhatsApp Landing Experiences', description: 'Landing pages engineered to pass visitor context directly into the opening chat message.' },
      { title: 'Product & Service Catalogue Structure', description: 'Interactive in-chat product/service catalogues allowing prospects to browse offerings.' },
      { title: 'Lead Capture & Qualification Flows', description: 'Interactive automated questionnaire flows capturing buyer criteria and intent.' },
      { title: 'Initial Automation Setup', description: 'Automated greeting messages, working-hours routing, and standard response logic.' },
      { title: 'Tracking Setup & Attribution', description: 'UTM parameter passing from web pages into WhatsApp and conversion event triggers.' },
      { title: 'CRM & Firebase Integration', description: 'Direct synchronization with your existing CRM or Firebase backend database.' },
    ],
    recurringServices: [
      { title: 'WhatsApp Campaign Management', description: 'Targeted broadcast campaigns to segmented opt-in audiences with direct-response copywriting.' },
      { title: 'Lead Follow-up Workflows', description: 'Automated multi-step reminder and nurture sequences that re-engage stalled prospects.' },
      { title: 'Retargeting Sequences', description: 'Conversational retargeting for prospects who initiated inquiries but did not complete booking.' },
      { title: 'Campaign Optimization', description: 'Continuous testing of broadcast timing, offers, conversational openers, and CTA buttons.' },
      { title: 'Conversation Performance Analysis', description: 'In-depth reporting on response times, message read rates, and chat-to-meeting conversions.' },
      { title: 'Funnel Optimization', description: 'Continuous refinement of chat qualifying logic to improve sales rep productivity.' },
      { title: 'Performance Marketing Integration', description: 'Managing click-to-WhatsApp paid ads on Meta to steadily feed new conversations.' },
      { title: 'Ongoing Acquisition Management', description: 'End-to-end management of conversational pipeline, lead volume, and unit economics.' },
    ],
    whatsIncluded: [
      { title: 'Official WhatsApp Business API Integration', description: 'Official API integration with verified sender profile, interactive buttons, and CRM routing.' },
      { title: 'Website-to-WhatsApp Conversion Funnel', description: 'Contextual click-to-chat triggers passing website intent data directly into the initial conversation.' },
      { title: 'Interactive Product & Service Catalogues', description: 'Browsing, specification review, and service enquiry handled natively inside WhatsApp.' },
      { title: 'Automated 0–100 Qualification Bots', description: 'Intelligent multi-question screening before human sales team escalation.' },
      { title: 'Multi-Touch Nurture & Broadcast Sequences', description: 'Segmented messaging workflows delivering timely reminders, offers, and educational content.' },
      { title: 'CRM & Closed-Loop Attribution Sync', description: 'Real-time sync connecting chat conversations to closed commercial outcomes.' },
    ],
    process: [
      { step: 1, title: 'Commerce Strategy & Workflow Mapping', description: 'We design your conversational sales flow from website click to qualification and human sales handoff.' },
      { step: 2, title: 'API Setup & Catalogue Configuration', description: 'We connect the WhatsApp Business API, upload your service catalogue, and configure interactive menus.' },
      { step: 3, title: 'Website Integration & Click-to-Chat Funnels', description: 'We deploy dynamic floating triggers, contextual page buttons, and multi-step pre-chat qualifiers.' },
      { step: 4, title: 'Automated Nurture & Conversion Scaling', description: 'We run ongoing broadcast sequences, automated follow-ups, and optimize chat response velocity.' },
    ],
    kpis: [
      { label: 'Integration Type', value: 'Official API', desc: 'Direct WhatsApp Cloud API integration with verified brand profile' },
      { label: 'Speed to First Response', value: '< 15s', desc: 'Automated instant qualification touchpoint' },
      { label: 'Catalogue Support', value: 'Native In-Chat', desc: 'Interactive service & product browsing inside WhatsApp' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Conversation Conversion Rate',
    },
    faqs: [
      { question: 'Is this just sending bulk WhatsApp messages?', answer: 'No. We do not do spam marketing. We build Website + WhatsApp Commerce Infrastructure. This means visitors to your website or paid ads initiate opted-in conversations where they are immediately qualified, guided through interactive catalogues, and handed off to your sales team with complete context.' },
      { question: 'Can we integrate WhatsApp with our existing CRM?', answer: 'Yes. We connect the WhatsApp API to your CRM (HubSpot, Salesforce, Zoho, LeadSquared, or custom endpoints) so every conversation and contact detail is recorded in real time.' },
      { question: 'What is the difference between One-Time and Recurring services?', answer: 'Our One-Time setup services get your entire WhatsApp Commerce infrastructure live: API setup, website funnels, catalogue, automated qualification bots, and CRM sync. Our Recurring services provide ongoing campaign management, broadcast copywriting, lead follow-up nurture flows, and continuous conversion optimization.' },
    ],
  },

  // =========================================================================
  // EXISTING LEGACY CHANNELS (KEPT FOR ROUTE BACKWARD-COMPATIBILITY)
  // =========================================================================
  'performance-marketing': {
    id: 'performance-marketing',
    slug: 'performance-marketing',
    title: 'Performance Marketing',
    headline: 'Multi-Channel Customer Acquisition Engineered for Measurable Return',
    subheadline: 'We build and scale paid media systems across search, social, and display that reliably acquire qualified buyers at predictable unit economics.',
    icon: 'Target',
    summary: 'Full-funnel customer acquisition across Google, Meta, and programmatic networks driven by real commercial outcomes, not vanity impressions.',
    pillar: 'legacy',
    whatsIncluded: [
      { title: 'Full Funnel Paid Media Architecture', description: 'Custom multi-touch attribution campaigns engineered around your unit economics and buyer journey.' },
      { title: 'Dynamic Budget Optimization', description: 'Real-time capital reallocation to top-performing audience cohorts and ad combinations.' },
      { title: 'Conversion Tracking & Offline Sync', description: 'Server-side Meta CAPI and Google Offline Conversion Tracking wired to your CRM.' },
      { title: 'Weekly Growth Sprints & Reporting', description: 'Transparent reporting dashboards with deep insights into qualified pipeline value.' },
    ],
    process: [
      { step: 1, title: 'Deep Audit & Unit Economics', description: 'We analyze your CAC targets, margins, past ad account data, and market competitive landscape.' },
      { step: 2, title: 'Growth Model & Channel Strategy', description: 'We map out target customer personas, offer angles, and select the highest-leverage acquisition channels.' },
      { step: 3, title: 'Creative & Landing Page Deployment', description: 'We launch bespoke performance creative, custom conversion funnels, and tracking pipelines.' },
      { step: 4, title: 'Systematic Testing & Scaling', description: 'Weekly A/B test iterations on hooks, copy, audiences, and landing pages to scale spend efficiently.' },
    ],
    kpis: [
      { label: 'Tracking Architecture', value: 'Server-Side CAPI', desc: 'Direct conversion postback for accurate event delivery' },
      { label: 'Lead Routing Speed', value: '< 60s', desc: 'Instant WhatsApp and CRM dispatch to sales teams' },
      { label: 'Qualification Enforced', value: '0–100 Scoring', desc: 'Budget, location, and requirement validation' },
    ],
    coreMetric: {
      label: 'Outcome Focus',
      value: 'ROAS & CAC',
    },
    faqs: [
      { question: 'How quickly can we see acquisition results?', answer: 'Initial campaign learnings and qualified lead volume typically begin within the first 10 to 14 days of launch, with optimal unit economics stabilizing around weeks 4 to 6.' },
      { question: 'What minimum ad spend is recommended?', answer: 'We typically recommend a minimum monthly media budget of $3,000–$5,000 (or ₹2.5L–₹5L) to allow statistical significance in algorithmic learning and creative testing.' },
      { question: 'How do you prevent junk leads?', answer: 'We use dynamic multi-step qualifying questions, server-side validation, and algorithmic lead scoring to filter unqualified respondents before delivery.' },
    ],
  },
  'google-ads': {
    id: 'google-ads',
    slug: 'google-ads',
    title: 'Google Ads (Search & PMax)',
    headline: 'Capture High-Intent Buyers at the Exact Moment They Search',
    subheadline: 'Eliminate wasted budget on negative keywords and unqualified clicks with precision Google Search, Performance Max, and Display funnels.',
    icon: 'Search',
    summary: 'Capture ready-to-buy demand with meticulously segmented Google Search and AI-driven Performance Max campaigns.',
    pillar: 'legacy',
    whatsIncluded: [
      { title: 'High-Intent Search Architecture', description: 'Single-theme ad groups with rigorous exact and phrase match intent filtering.' },
      { title: 'Performance Max Asset Groups', description: 'Full asset group development with lifestyle creative, responsive copy, and custom signals.' },
      { title: 'Negative Keyword Shielding', description: 'Continuous negative keyword mining to protect budget from irrelevant queries.' },
      { title: 'Google Offline Conversion Imports', description: 'Feedback loop that trains Google smart bidding on converted deals rather than raw clicks.' },
    ],
    process: [
      { step: 1, title: 'Intent Keyword Mapping', description: 'Identifying commercial search intent queries with proven purchasing power.' },
      { step: 2, title: 'Targeted Ad Copywriting', description: 'High CTR dynamic responsive search ads highlighting distinct value propositions.' },
      { step: 3, title: 'PMax Strategy & First-Party Audiences', description: 'Uploading customer lists to steer Google AI towards your ideal customer profile.' },
      { step: 4, title: 'Bid Strategy Maturation', description: 'Transitioning from Target CPA to Target ROAS bidding once conversion volume stabilizes.' },
    ],
    kpis: [
      { label: 'Match Precision', value: 'Exact & Phrase', desc: 'Single-theme ad groups with negative keyword shielding' },
      { label: 'Audience Strategy', value: 'Custom Signals', desc: 'Performance Max steered by first-party customer cohorts' },
      { label: 'Conversion Tracking', value: 'Offline Sync', desc: 'Imports closed sales data back into smart bidding algorithms' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Conversion Rate',
    },
    faqs: [
      { question: 'What is the difference between Search and Performance Max?', answer: 'Search specifically targets users typing explicit keywords into Google. Performance Max uses machine learning across YouTube, Display, Search, Discover, and Gmail using audience signals.' },
      { question: 'Do you manage negative keywords ongoingly?', answer: 'Yes, our team reviews search query reports weekly to eliminate irrelevant queries and budget waste.' },
    ],
  },
  'meta-ads': {
    id: 'meta-ads',
    slug: 'meta-ads',
    title: 'Meta Ads (Facebook & Instagram)',
    headline: 'Stop the Scroll and Generate High-Quality Leads at Scale',
    subheadline: 'Engage targeted demographics with compelling visual storytelling, native lead instant experiences, and high-converting landing pages.',
    icon: 'Share2',
    summary: 'Scalable lead generation across Facebook and Instagram combining rapid creative testing with server-side CAPI tracking.',
    pillar: 'legacy',
    whatsIncluded: [
      { title: 'Full Funnel Visual Creative', description: 'Direct-response video hooks, carousel cards, and high-contrast static assets.' },
      { title: 'Meta Conversions API (CAPI)', description: 'Server-side event streaming that recovers 20–30% of signals lost to browser ad-blockers.' },
      { title: 'Multi-Step Instant Experience & Web Funnels', description: 'Deep qualification forms that ask targeted questions to weed out accidental clicks.' },
      { title: 'Creative Fatigue Prevention', description: 'Weekly creative drops that prevent ad fatigue and keep acquisition costs stable.' },
    ],
    process: [
      { step: 1, title: 'Audience & Persona Architecture', description: 'Building broad targeting cohorts, custom lookalikes, and industry engagement pools.' },
      { step: 2, title: 'Creative Matrix Creation', description: 'Producing 10+ ad creative variants spanning pain-point, social-proof, and offer angles.' },
      { step: 3, title: 'Conversion API Integration', description: 'Deploying server-side CAPI to guarantee 95%+ event match quality score.' },
      { step: 4, title: 'Scaling Profitable Angles', description: 'Systematically ramping daily budget on winning creative sets with automated budget rules.' },
    ],
    kpis: [
      { label: 'Tracking Protocol', value: 'Meta CAPI', desc: 'Server-side event streaming recovering browser-blocked signals' },
      { label: 'Intake Method', value: 'Multi-Step', desc: 'Interactive screening funnels weeding out accidental clicks' },
      { label: 'Creative Cadence', value: 'Continuous', desc: 'Regular modular asset refreshes preventing creative fatigue' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Qualified Leads',
    },
    faqs: [
      { question: 'How do you handle iOS 14+ tracking issues?', answer: 'We implement Meta Conversions API (CAPI) on our Next.js backend, sending server-to-server hashed events directly to Meta.' },
      { question: 'Do you create the ad images and videos?', answer: 'Yes, our performance creative team crafts bespoke videos, motion graphics, and banners tailored for direct response.' },
    ],
  },
  'linkedin-ads': {
    id: 'linkedin-ads',
    slug: 'linkedin-ads',
    title: 'LinkedIn Ads (B2B Lead Gen)',
    headline: 'Direct Access to Executive Decision-Makers and Buying Committees',
    subheadline: 'Target accounts by company size, job title, seniority, and industry to drive enterprise pipeline.',
    icon: 'Briefcase',
    summary: 'Precision account-based marketing (ABM) and lead generation targeting C-suite, VP, and Director-level buyers.',
    pillar: 'legacy',
    whatsIncluded: [
      { title: 'Account-Based Marketing (ABM) Lists', description: 'Targeting specific high-value account lists and buying committees.' },
      { title: 'LinkedIn Native Lead Gen Forms', description: 'Forms pre-filled with verified LinkedIn profile data plus custom qualifying queries.' },
      { title: 'Thought Leadership Sponsored Content', description: 'Promoting founder perspectives and data-backed whitepapers to build executive trust.' },
      { title: 'CRM Integration & Instant Routing', description: 'Pushes verified executive leads to your sales reps within seconds.' },
    ],
    process: [
      { step: 1, title: 'ICP & Account Definition', description: 'Mapping job titles, company sizes, revenue bands, and target account lists.' },
      { step: 2, title: 'Executive Offer Crafting', description: 'Designing high-value lead magnets, benchmark reports, and executive briefings.' },
      { step: 3, title: 'Campaign Setup & Bidding', description: 'Deploying Sponsored Content, Message Ads, and Document Ads with target cost bidding.' },
      { step: 4, title: 'Sales SDR Alignment', description: 'Setting up instant notification workflows to ensure SDRs follow up within 15 minutes.' },
    ],
    kpis: [
      { label: 'Targeting Precision', value: 'Decision-Makers', desc: 'Verified C-Suite, VP, and Director-level account lists' },
      { label: 'Intake Method', value: 'Lead Gen Forms', desc: 'Native in-app completion with custom qualifying queries' },
      { label: 'CRM Synchronization', value: 'Direct Webhook', desc: 'Pushes verified executive leads to sales reps in real time' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Lead Quality',
    },
    faqs: [
      { question: 'Isn’t LinkedIn advertising expensive?', answer: 'While cost-per-click is higher, the cost-per-qualified-enterprise-opportunity is often significantly lower because 100% of clicks reach verified decision-makers.' },
      { question: 'Can we upload our target account list?', answer: 'Yes, we match your target account CSV list directly with LinkedIn matched audiences.' },
    ],
  },
  'youtube-ads': {
    id: 'youtube-ads',
    slug: 'youtube-ads',
    title: 'YouTube Ads',
    headline: 'High-Converting Video Funnels That Educate, Persuade, and Convert',
    subheadline: 'Leverage the persuasive power of video to build emotional trust and scale customer acquisition.',
    icon: 'Video',
    summary: 'Direct response video advertising that engages high-intent prospects across desktop, mobile, and Connected TV.',
    pillar: 'legacy',
    whatsIncluded: [
      { title: 'Direct Response Video Scripting', description: 'Proven 5-part script formulas: Hook, Problem, Unique Mechanism, Proof, and CTA.' },
      { title: 'Custom Intent & In-Market Audiences', description: 'Targeting users who searched specific high-intent terms on Google in the past 48 hours.' },
      { title: 'TrueView for Action & Demand Gen', description: 'Campaign setups optimized strictly for website leads and calendar bookings.' },
      { title: 'Placement Audits & Brand Safety', description: 'Strict negative channel lists to keep ads off low-quality channels.' },
    ],
    process: [
      { step: 1, title: 'Customer Psychology & Scripting', description: 'Drafting 3 distinct hook variations targeting acute buyer pain points.' },
      { step: 2, title: 'Production & Video Editing', description: 'Fast-paced kinetic typography, dynamic B-roll, and crisp audio engineering.' },
      { step: 3, title: 'Search-Intent Audience Mapping', description: 'Linking Google Search behavior to YouTube ad delivery for hyper-relevance.' },
      { step: 4, title: 'Optimization on 5-Second Drop-off', description: 'Iterating on the opening 5 seconds to maximize view rate and lower acquisition cost.' },
    ],
    kpis: [
      { label: 'Script Architecture', value: '5-Part Structure', desc: 'Hook, Problem, Unique Mechanism, Proof, and Call to Action' },
      { label: 'Audience Mapping', value: 'Search-Intent', desc: 'Linking Google Search queries to high-relevance video delivery' },
      { label: 'Placement Quality', value: 'Brand-Safe', desc: 'Strict negative channel lists protecting client advertising budget' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'View-to-Conversion',
    },
    faqs: [
      { question: 'What video length works best?', answer: 'For direct response, 60–90 seconds is the sweet spot, with the core hook delivered within the first 5 seconds before the skip button.' },
      { question: 'Do you produce the videos?', answer: 'Yes, we provide full scriptwriting, motion graphics, video editing, voiceover casting, and formatting.' },
    ],
  },
  'performance-creative': {
    id: 'performance-creative',
    slug: 'performance-creative',
    title: 'Performance Creative',
    headline: 'Creative Built for the Algorithm. Designed to Convert.',
    subheadline: 'The number one lever for paid media performance today is creative. We produce high-velocity visual assets engineered for direct response.',
    icon: 'Palette',
    summary: 'Direct response copy, high-impact video hooks, static ad cards, and landing page assets that drive conversions.',
    pillar: 'legacy',
    whatsIncluded: [
      { title: 'Rapid Creative Testing Framework', description: 'Systematic production of 15–20 modular variations (hooks, bodies, CTAs) per month.' },
      { title: 'Direct-Response Copywriting', description: 'High-converting headline formulas, customer objection handling, and persuasive benefit bulleting.' },
      { title: 'Native UGC & Motion Graphics', description: 'Authentic user perspective videos and sleek geometric motion animations.' },
      { title: 'Creative Performance Analytics', description: 'Frame-by-frame retention analysis and hook-rate scorecards.' },
    ],
    process: [
      { step: 1, title: 'Angle Ideation & Research', description: 'Mining competitor ad libraries, customer reviews, and sales call recordings.' },
      { step: 2, title: 'Scripting & Storyboarding', description: 'Producing hook variations, proof mechanisms, and clear calls to action.' },
      { step: 3, title: 'High-Volume Production', description: 'Editing multi-aspect ratio assets for Stories, Reels, Feeds, and Display banners.' },
      { step: 4, title: 'Iterative Refinement', description: 'Doubling down on winning visual tropes and retiring underperforming angles.' },
    ],
    kpis: [
      { label: 'Testing Framework', value: 'Modular Angles', desc: 'Systematic testing of visual hooks, bodies, and calls to action' },
      { label: 'Asset Ratios', value: '9:16 & 1:1', desc: 'High-contrast creative designed for mobile Reels, Stories, and Feeds' },
      { label: 'Iteration Cadence', value: 'Continuous', desc: 'Continuous optimization guided by frame-by-frame engagement analytics' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Creative Conversion Rate',
    },
    faqs: [
      { question: 'Why does performance creative matter so much now?', answer: 'Modern ad algorithms handle audience targeting automatically; the creative itself is now the primary targeting and qualification mechanism.' },
      { question: 'How often do you refresh creative?', answer: 'We deliver fresh creative assets every 7 to 14 days to continually feed algorithmic testing and prevent ad fatigue.' },
    ],
  },
  cro: {
    id: 'cro',
    slug: 'cro',
    title: 'Landing Pages & CRO',
    headline: 'Turn More Traffic into Qualified Revenue Without Buying More Ads',
    subheadline: 'Double your conversion rate to effectively halve your customer acquisition cost. We design high-speed, persuasive landing pages that convert.',
    icon: 'Sliders',
    summary: 'High-speed custom landing pages, multi-step qualification funnels, and continuous A/B split testing.',
    pillar: 'legacy',
    whatsIncluded: [
      { title: 'Bespoke Conversion Landing Pages', description: 'Built with Next.js for sub-second load times and zero render-blocking JavaScript.' },
      { title: 'Multi-Step Qualification Funnels', description: 'Segmented micro-commitments that boost form completion rates by 35–50%.' },
      { title: 'A/B & Multivariate Testing', description: 'Testing value propositions, social proof placement, form lengths, and CTAs.' },
      { title: 'Heatmap & Session Recording Audits', description: 'Observing real user drop-offs to eliminate friction and confusion points.' },
    ],
    process: [
      { step: 1, title: 'Heuristic & Drop-off Audit', description: 'Analyzing existing user journeys, bounce rates, and form abandonment points.' },
      { step: 2, title: 'Wireframing & Conversion Copy', description: 'Structuring the narrative arc to build desire and remove objections.' },
      { step: 3, title: 'High-Speed Page Build', description: 'Handcrafted Next.js and Tailwind layouts with sub-second LCP scores.' },
      { step: 4, title: 'Continuous Split Testing', description: 'Running statistical split tests to drive steady month-over-month conversion gains.' },
    ],
    kpis: [
      { label: 'Page Speed Target', value: '< 0.8s LCP', desc: 'Handcrafted Next.js layouts with zero render-blocking scripts' },
      { label: 'Intake Architecture', value: 'Multi-Step', desc: 'Micro-commitment question flows reducing cognitive fatigue' },
      { label: 'Testing Rigor', value: '95% Confidence', desc: 'Controlled split testing validating genuine conversion improvements' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Conversion Rate',
    },
    faqs: [
      { question: 'Do you build on WordPress or custom code?', answer: 'We build custom, lightning-fast landing pages in Next.js and React that outperform bloated CMS pages on speed, security, and conversion.' },
      { question: 'How do you measure A/B test significance?', answer: 'We require a minimum 95% statistical confidence interval before declaring a winning variation.' },
    ],
  },
  'lead-generation': {
    id: 'lead-generation',
    slug: 'lead-generation',
    title: 'Lead Generation & Qualification',
    headline: 'Stop Chasing Unqualified Leads. Start Closing Ready Buyers.',
    subheadline: 'Our proprietary Lead Intelligence Engine qualifies, scores from 0 to 100, and filters prospects before they ever reach your sales team.',
    icon: 'CheckCircle',
    summary: 'Proprietary qualification and algorithmic scoring engine that matches high-intent buyers with your exact business criteria.',
    pillar: 'legacy',
    whatsIncluded: [
      { title: '0–100 Algorithmic Lead Scoring', description: 'Evaluates budget match, geographic proximity, buying timeframe, and intent indicators.' },
      { title: 'Duplicate & Fraud Protection', description: 'Phone number validation, disposable email filters, and bot prevention.' },
      { title: 'Transparent Score Breakdown', description: 'Every lead displays exact mathematical points: Budget Match (+25), Timeline (+20), etc.' },
      { title: 'Automatic Client Match Routing', description: 'Connects qualified opportunities instantly to the best-suited service provider or sales rep.' },
    ],
    process: [
      { step: 1, title: 'Qualification Criteria Definition', description: 'Establishing strict criteria: minimum budget, location, and purchase timeline.' },
      { step: 2, title: 'Dynamic Form Deployment', description: 'Capturing intent data natively on campaign pages and public properties.' },
      { step: 3, title: 'Server-Side Rule Evaluation', description: 'Executing TypeScript business rules in Firebase Cloud Functions / API.' },
      { step: 4, title: 'Warm Routing & Hand-off', description: 'Delivering enriched lead cards with verified contact data and score explanations.' },
    ],
    kpis: [
      { label: 'Speed to Lead', value: '< 60s', desc: 'Instant automated lead routing' },
      { label: 'Form Qualification', value: 'Multi-Step', desc: 'Budget & requirement screening' },
      { label: 'Score Engine', value: '0–100 Algorithm', desc: 'Multi-parameter qualification breakdown' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Lead Quality Score',
    },
    faqs: [
      { question: 'What is your definition of a qualified lead?', answer: 'A prospect who has provided verified contact info, stated a budget that meets your minimum threshold, has a purchase timeline within 90 days, and explicitly requested consultation.' },
      { question: 'Can clients give feedback on lead quality?', answer: 'Yes! Our Client Dashboard allows 1-click feedback (Relevant, Duplicate, Wrong Requirement) which trains our scoring algorithm.' },
    ],
  },
  'marketing-automation': {
    id: 'marketing-automation',
    slug: 'marketing-automation',
    title: 'Marketing Automation & CRM',
    headline: 'Zero Lead Leakage with Instant Routing and Automated Nurture',
    subheadline: 'Connect your marketing directly into your sales workflow. Instant WhatsApp alerts, SMS reminders, and multi-channel drip nurture.',
    icon: 'Zap',
    summary: 'End-to-end integration between lead generation, CRM pipelines, calendar scheduling, and automated nurturing.',
    pillar: 'legacy',
    whatsIncluded: [
      { title: 'Instant Lead Notification Workflows', description: 'Direct WhatsApp, SMS, and email alerts sent to sales reps within 30 seconds of lead capture.' },
      { title: 'Automated Calendar Hold & Reminders', description: 'Self-serve booking flows with automatic calendar invites and reminder sequences.' },
      { title: 'CRM Two-Way Synchronization', description: 'Seamless real-time sync with HubSpot, Salesforce, Zoho, or our built-in Firebase CRM.' },
      { title: 'Re-Engagement Drip Sequences', description: 'Automated direct-response nurture sequences that re-activate stalled prospects.' },
    ],
    process: [
      { step: 1, title: 'Sales Workflow Mapping', description: 'Diagramming your lead intake, assignment rules, and SLA response targets.' },
      { step: 2, title: 'Webhook & API Configuration', description: 'Connecting our Firestore lead engine to your CRM and notification channels.' },
      { step: 3, title: 'Nurture Campaign Build', description: 'Drafting direct-response copy tailored to buyer hesitation points.' },
      { step: 4, title: 'Speed-to-Lead Optimization', description: 'Monitoring sales team response times and auto-reassigning uncalled leads.' },
    ],
    kpis: [
      { label: 'Speed-to-Lead Response', value: '< 60s', desc: 'Automated notification dispatch to sales floor' },
      { label: 'Messaging Infrastructure', value: 'WhatsApp API', desc: 'Verified opt-in notifications and automated calendar holds' },
      { label: 'CRM Integration', value: 'Two-Way Sync', desc: 'Seamless real-time synchronization with client pipeline tools' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Lead Response Time',
    },
    faqs: [
      { question: 'Can you integrate with our existing CRM?', answer: 'Yes, we integrate seamlessly with HubSpot, Salesforce, Zoho CRM, LeadSquared, Pipedrive, and custom webhook endpoints.' },
      { question: 'Can leads receive instant WhatsApp messages?', answer: 'Yes, we integrate with official WhatsApp Business API providers to send instant verified opt-in confirmations.' },
    ],
  },
};
