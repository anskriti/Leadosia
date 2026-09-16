export interface ServiceData {
  id: string;
  slug: string;
  title: string;
  headline: string;
  subheadline: string;
  icon: string;
  summary: string;
  whatsIncluded: { title: string; description: string }[];
  process: { step: number; title: string; description: string }[];
  kpis: { label: string; value: string; desc: string }[];
  coreMetric: { label: string; value: string };
  caseSnippet: {
    client: string;
    industry: string;
    result: string;
    detail: string;
  };
  faqs: { question: string; answer: string }[];
}

export const servicesData: Record<string, ServiceData> = {
  'performance-marketing': {
    id: 'performance-marketing',
    slug: 'performance-marketing',
    title: 'Performance Marketing',
    headline: 'Multi-Channel Customer Acquisition Engineered for Measurable Return',
    subheadline: 'We build and scale paid media systems across search, social, and display that reliably acquire qualified buyers at predictable unit economics.',
    icon: 'Target',
    summary: 'Full-funnel customer acquisition across Google, Meta, and programmatic networks driven by real commercial outcomes, not vanity impressions.',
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
      { label: 'Qualified Pipeline Growth', value: '3.4x', desc: 'Average increase across 90-day sprints' },
      { label: 'CAC Reduction', value: '-38%', desc: 'Through server-side tracking and creative testing' },
      { label: 'Attributed Return on Ad Spend', value: '4.2x', desc: 'Verified client average' },
    ],
    coreMetric: {
      label: 'Outcome Focus',
      value: 'ROAS & CAC',
    },
    caseSnippet: {
      client: 'Marina Bay Realty Group',
      industry: 'Luxury Real Estate',
      result: '₹14.2 Cr in Confirmed Bookings',
      detail: 'Generated 420+ pre-screened property buyers with verified budgets exceeding ₹1.5 Cr in 4 months.',
    },
    faqs: [
      { question: 'How quickly can we see acquisition results?', answer: 'Initial campaign learnings and qualified lead volume typically begin within the first 10 to 14 days of launch, with optimal unit economics stabilizing around weeks 4 to 6.' },
      { question: 'What minimum ad spend is recommended?', answer: 'We typically recommend a minimum monthly media budget of $3,000–$5,000 (or ₹2.5L–₹5L) to allow statistical significance in algorithmic learning and creative testing.' },
      { question: 'How do you prevent junk leads?', answer: 'We use dynamic multi-step qualifying questions, Zod server-side validation, and algorithmic lead scoring to filter unqualified respondents before delivery.' },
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
    whatsIncluded: [
      { title: 'High-Intent Search Architecture', description: 'Single-theme ad groups with rigorous exact and phrase match intent filtering.' },
      { title: 'Performance Max Asset Groups', description: 'Full asset group development with lifestyle creative, responsive copy, and custom signals.' },
      { title: 'Negative Keyword Shielding', description: 'Continuous negative keyword mining to protect budget from irrelevant student, job, or competitor queries.' },
      { title: 'Google Offline Conversion Imports', description: 'Feedback loop that trains Google smart bidding on converted deals rather than raw clicks.' },
    ],
    process: [
      { step: 1, title: 'Intent Keyword Mapping', description: 'Identifying commercial search intent queries with proven purchasing power.' },
      { step: 2, title: 'Targeted Ad Copywriting', description: 'High CTR dynamic responsive search ads highlighting distinct value propositions.' },
      { step: 3, title: 'PMax Strategy & First-Party Audiences', description: 'Uploading customer lists to steer Google AI towards your ideal customer profile.' },
      { step: 4, title: 'Bid Strategy Maturation', description: 'Transitioning from Target CPA to Target ROAS bidding once conversion volume stabilizes.' },
    ],
    kpis: [
      { label: 'Search Impression Share', value: '78%', desc: 'On tier-1 high-intent keywords' },
      { label: 'Cost Per Qualified Lead', value: '-42%', desc: 'Through negative keyword pruning' },
      { label: 'Lead-to-Opportunity Rate', value: '31%', desc: 'Compared to industry standard of 14%' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Conversion Rate',
    },
    caseSnippet: {
      client: 'Apex Specialty Clinics',
      industry: 'Elective Healthcare',
      result: '185 New Surgery Consultations',
      detail: 'Reduced cost per scheduled surgical appointment from ₹4,200 to ₹2,100 within 60 days.',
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
    whatsIncluded: [
      { title: 'Full Funnel Visual Creative', description: 'Direct-response video hooks, carousel carousels, and high-contrast static cards.' },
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
      { label: 'Event Match Quality', value: '9.4/10', desc: 'On Meta CAPI server-side integration' },
      { label: 'Click-Through Rate', value: '2.8%', desc: 'Above industry average of 1.1%' },
      { label: 'Monthly Lead Scale', value: '1,500+', desc: 'Consistent volume per high-growth partner' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Qualified Leads',
    },
    caseSnippet: {
      client: 'Vanguard B2B Software',
      industry: 'Enterprise SaaS',
      result: '340 Demo Requests Booked',
      detail: 'Generated high-intent trial signups from Director & VP-level decision makers at an average CPL of $48.',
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
    whatsIncluded: [
      { title: 'Account-Based Marketing (ABM) Lists', description: 'Targeting specific high-value account lists and buying committees.' },
      { title: 'LinkedIn Native Lead Gen Forms', description: 'Frictionless forms pre-filled with verified LinkedIn profile data plus custom qualifying queries.' },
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
      { label: 'Verified Decision Maker Rate', value: '94%', desc: 'VP & Director level or above' },
      { label: 'Lead Gen Form Completion', value: '18.2%', desc: 'Native in-app completion rate' },
      { label: 'Opportunity Pipeline', value: '$2.8M', desc: 'Generated across enterprise B2B clients' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Lead Quality',
    },
    caseSnippet: {
      client: 'CloudSync Enterprise',
      industry: 'B2B Cloud Security',
      result: '68 Enterprise Demos',
      detail: 'Generated sales conversations with Fortune 1000 CISOs at 45% lower cost per meeting than industry benchmarks.',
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
    whatsIncluded: [
      { title: 'Direct Response Video Scripting', description: 'Proven 5-part script formulas: Hook, Problem, Unique Mechanism, Proof, and CTA.' },
      { title: 'Custom Intent & In-Market Audiences', description: 'Targeting users who searched specific high-intent terms on Google in the past 48 hours.' },
      { title: 'TrueView for Action & Demand Gen', description: 'Campaign setups optimized strictly for website leads and calendar bookings.' },
      { title: 'Placement Audits & Brand Safety', description: 'Strict negative channel lists to keep ads off kids content and spam channels.' },
    ],
    process: [
      { step: 1, title: 'Customer Psychology & Scripting', description: 'Drafting 3 distinct hook variations targeting acute buyer pain points.' },
      { step: 2, title: 'Production & Video Editing', description: 'Fast-paced kinetic typography, dynamic B-roll, and crisp audio engineering.' },
      { step: 3, title: 'Search-Intent Audience Mapping', description: 'Linking Google Search behavior to YouTube ad delivery for hyper-relevance.' },
      { step: 4, title: 'Optimization on 5-Second Drop-off', description: 'Iterating on the opening 5 seconds to maximize view rate and lower acquisition cost.' },
    ],
    kpis: [
      { label: 'View-Through Rate', value: '41%', desc: 'Engaged video views past 30 seconds' },
      { label: 'Post-View Conversions', value: '+35%', desc: 'Lift in organic and direct brand searches' },
      { label: 'Cost Per Video View', value: '$0.03', desc: 'Highly cost-effective brand immersion' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'View-to-Conversion',
    },
    caseSnippet: {
      client: 'Nirvana Wellness Resorts',
      industry: 'Hospitality & Real Estate',
      result: '520 High-Value Inquiries',
      detail: 'Generated luxury weekend retreat bookings with video walkthroughs delivering a 5.6x ROAS.',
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
      { label: 'Average Hook Rate', value: '38%', desc: 'Users watching past the first 3 seconds' },
      { label: 'Hold Rate', value: '22%', desc: 'Users watching past the midway point' },
      { label: 'Click-Through Rate Lift', value: '+65%', desc: 'Compared to generic agency creative' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Creative Conversion Rate',
    },
    caseSnippet: {
      client: 'Zenith Orthopedic Care',
      industry: 'Specialized Healthcare',
      result: '3.1x CTR Improvement',
      detail: 'Produced animated anatomical problem/solution videos that reduced cost per booked consultation by 48%.',
    },
    faqs: [
      { question: 'Why does performance creative matter so much now?', answer: 'Ad algorithms (Meta Advantage+, Google PMax) handle audience targeting automatically; the creative itself is now the primary targeting mechanism.' },
      { question: 'How often do you refresh creative?', answer: 'We deliver fresh creative assets every 7 to 14 days to continually feed the algorithm and prevent ad fatigue.' },
    ],
  },
  'cro': {
    id: 'cro',
    slug: 'cro',
    title: 'Landing Pages & CRO',
    headline: 'Turn More Traffic into Qualified Revenue Without Buying More Ads',
    subheadline: 'Double your conversion rate to effectively halve your customer acquisition cost. We design high-speed, persuasive landing pages that convert.',
    icon: 'Sliders',
    summary: 'High-speed custom landing pages, multi-step qualification funnels, and continuous A/B split testing.',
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
      { label: 'Average Conversion Lift', value: '+47%', desc: 'On re-engineered landing pages' },
      { label: 'Page Load Speed', value: '< 0.8s', desc: 'Optimized for high mobile Core Web Vitals' },
      { label: 'Form Completion Rate', value: '14.8%', desc: 'On multi-step qualification flows' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Conversion Rate',
    },
    caseSnippet: {
      client: 'Kolkata Prime Properties',
      industry: 'Real Estate Developer',
      result: '6.4% Overall Conversion Rate',
      detail: 'Redesigned the project landing page with an interactive floorplan and budget matcher, lifting conversions from 2.1% to 6.4%.',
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
      { label: 'Average Intent Score', value: '84/100', desc: 'Across qualified client opportunities' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Lead Quality Score',
    },
    caseSnippet: {
      client: 'Greenfield Industrial Park',
      industry: 'Commercial Real Estate',
      result: '₹48 Cr Transaction Pipeline',
      detail: 'Delivered 38 verified manufacturing company leads looking for 50,000+ sq.ft industrial plots within 6 months.',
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
    whatsIncluded: [
      { title: 'Instant Lead Notification Workflows', description: 'Direct WhatsApp, SMS, and email alerts sent to sales reps within 30 seconds of lead capture.' },
      { title: 'Automated Calendar Hold & Reminders', description: 'Self-serve booking flows with automatic calendar invites and SMS reminder sequences.' },
      { title: 'CRM Two-Way Synchronization', description: 'Seamless real-time sync with HubSpot, Salesforce, Zoho, or our built-in Firebase CRM.' },
      { title: 'Re-Engagement Drip Sequences', description: 'Automated email nurture sequences that re-activate stalled prospects.' },
    ],
    process: [
      { step: 1, title: 'Sales Workflow Mapping', description: 'Diagramming your lead intake, assignment rules, and SLA response targets.' },
      { step: 2, title: 'Webhook & API Configuration', description: 'Connecting our Firestore lead engine to your CRM and notification channels.' },
      { step: 3, title: 'Nurture Campaign Build', description: 'Drafting direct-response email and WhatsApp copy tailored to buyer hesitation points.' },
      { step: 4, title: 'Speed-to-Lead Optimization', description: 'Monitoring sales team response times and auto-reassigning uncalled leads.' },
    ],
    kpis: [
      { label: 'Speed-to-Lead Response', value: '< 2 min', desc: 'Average time from submission to sales notification' },
      { label: 'Appointment Show-Up Rate', value: '86%', desc: 'Achieved through automated WhatsApp/SMS reminders' },
      { label: 'Pipeline Leakage', value: '0%', desc: 'Every prospect tracked through closed outcome' },
    ],
    coreMetric: {
      label: 'Core Metric',
      value: 'Lead Response Time',
    },
    caseSnippet: {
      client: 'Aura Aesthetic Institute',
      industry: 'Medical Aesthetics',
      result: '89% Consultation Attendance',
      detail: 'Automated WhatsApp confirmation and 24-hour reminder sequence reduced clinic no-shows from 34% to 11%.',
    },
    faqs: [
      { question: 'Can you integrate with our existing CRM?', answer: 'Yes, we integrate seamlessly with HubSpot, Salesforce, Zoho CRM, LeadSquared, Pipedrive, and custom webhook endpoints.' },
      { question: 'Can leads receive instant WhatsApp messages?', answer: 'Yes, we integrate with official WhatsApp Business API providers to send instant verified opt-in confirmations.' },
    ],
  },
};
