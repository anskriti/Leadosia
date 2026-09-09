export interface IndustryDetail {
  id: string;
  slug: string;
  title: string;
  headline: string;
  subheadline: string;
  badge: string;
  icon: string;
  journey: string[];
  challenges: { problem: string; impact: string }[];
  tailoredApproach: { title: string; description: string }[];
  channelsUsed: { name: string; share: string; role: string }[];
  resultsSnapshot: { metric: string; label: string; desc: string }[];
  testimonial: {
    quote: string;
    clientName: string;
    title: string;
    company: string;
  };
  formConfig: {
    headline: string;
    subheadline: string;
    ctaButton: string;
  };
}

export const industriesData: Record<string, IndustryDetail> = {
  'real-estate': {
    id: 'real-estate',
    slug: 'real-estate',
    title: 'Real Estate & Property Developers',
    headline: 'Acquire High-Net-Worth Buyers with Verified Purchasing Power',
    subheadline: 'End the frustration of hundreds of fake enquiries. We generate pre-qualified property buyers with validated budgets, clear timelines, and booked site visits.',
    badge: 'High-Ticket Acquisition',
    icon: 'Building2',
    journey: [
      'Targeted Property Ad',
      'Location & Project Interest',
      'Dynamic Requirement Form',
      'Budget & Timeline Qualification',
      'Scheduled Site Visit',
      'Final Unit Booking',
    ],
    challenges: [
      {
        problem: 'High volume of unqualified tyre-kickers',
        impact: 'Sales teams spend 80% of their day calling fake phone numbers and students without buying capacity.',
      },
      {
        problem: 'High cost per confirmed site visit',
        impact: 'Low visit conversion leads to inflated customer acquisition costs and unsold inventory carrying charges.',
      },
      {
        problem: 'Unclear marketing attribution',
        impact: 'Builders cannot identify which campaign, ad angle, or billboard drives actual deed registrations.',
      },
    ],
    tailoredApproach: [
      {
        title: 'Micro-Location & High-Income Audience Segmentation',
        description: 'Targeting specific residential catchments, luxury car owners, and corporate executives using first-party financial and behavioural signals.',
      },
      {
        title: 'Interactive Floorplan & Price Matrix Funnels',
        description: 'Educating buyers upfront with starting prices and layout options before asking for contact info, ensuring only serious prospects convert.',
      },
      {
        title: '0–100 Real Estate Qualification Engine',
        description: 'Algorithmic scoring that requires explicit budget bracket, target unit type (2/3/4 BHK or Penthouse), and intended move-in date.',
      },
      {
        title: 'Automated Site Visit Scheduling',
        description: 'Direct calendar integration where buyers pick a weekend slot and receive WhatsApp location pins and reminder sequences.',
      },
    ],
    channelsUsed: [
      { name: 'Meta Ads (Instagram / FB)', share: '45%', role: 'Visual project lifestyle reels, aerial footage, and carousel tours' },
      { name: 'Google Search & Maps', share: '35%', role: 'Capturing buyers searching "[Location] luxury 3 BHK flats for sale"' },
      { name: 'YouTube Video Ads', share: '20%', role: 'Immersive 4K walkthroughs with founder and architect interviews' },
    ],
    resultsSnapshot: [
      { metric: '₹62 Cr+', label: 'Attributed Inventory Sold', desc: 'Across luxury and premium residential projects' },
      { metric: '74%', label: 'Confirmed Site Visit Show Rate', desc: 'With automated WhatsApp confirmation sequences' },
      { metric: '₹1.2Cr+', label: 'Avg Qualified Buyer Budget', desc: 'Pre-screened before sales hand-off' },
    ],
    testimonial: {
      quote: 'Leadoosia changed our entire sales operations. Instead of handing our team 500 junk leads, they delivered 60 high-intent buyers with verified budgets. We closed 18 units in 45 days.',
      clientName: 'Sanjay Mukherjee',
      title: 'Managing Director',
      company: 'Heritage Realty Developers',
    },
    formConfig: {
      headline: 'Find Your Next Premium Property Opportunity',
      subheadline: 'Tell us your preferred location, unit configuration, and investment horizon.',
      ctaButton: 'Get Curated Properties & Price Sheet',
    },
  },
  'healthcare': {
    id: 'healthcare',
    slug: 'healthcare',
    title: 'Healthcare & Specialized Clinics',
    headline: 'Attract High-Value Patients for Elective & Specialized Care',
    subheadline: 'Ethical, patient-centric performance acquisition for dental implants, cosmetic surgeries, orthopedic procedures, and specialized medical clinics.',
    badge: 'Elective & Clinical Care',
    icon: 'Stethoscope',
    journey: [
      'Treatment Need Search or Reel',
      'Clinical Credibility Landing Page',
      'Symptom & Treatment Selection',
      'Urgency & Insurance Pre-Screening',
      'Doctor Consultation Booked',
      'Clinical Procedure & Treatment Plan',
    ],
    challenges: [
      {
        problem: 'Sky-high clinic no-show rates',
        impact: 'Patients book casual appointments and fail to show up, wasting expensive specialist chair time.',
      },
      {
        problem: 'Strict healthcare ad policies and compliance',
        impact: 'Ad accounts frequently get banned on Meta and Google for non-compliant claims or sensitive health terms.',
      },
      {
        problem: 'High competition for procedure keywords',
        impact: 'Inflated cost-per-click on terms like "dental implants" or "rhinoplasty" without guaranteed patient arrival.',
      },
    ],
    tailoredApproach: [
      {
        title: 'Doctor-Led Educational Creative & Trust Signals',
        description: 'Video explanations addressing patient anxieties, before-and-after results (policy-compliant), and credential breakdowns.',
      },
      {
        title: 'Symptom-to-Solution Consultation Funnels',
        description: 'Interactive symptom quizzes that educate prospective patients on available advanced clinical treatment options.',
      },
      {
        title: 'Automated Multi-Channel Patient Confirmation',
        description: 'Instant WhatsApp message with clinic directions, specialist bio, preparation instructions, and 24-hour appointment reminder.',
      },
      {
        title: 'Offline Patient-to-Revenue Feedback Loop',
        description: 'Feeding completed treatment revenue back to Meta CAPI and Google Ads to train algorithms on high-value surgical procedures.',
      },
    ],
    channelsUsed: [
      { name: 'Google Search & Local', share: '50%', role: 'Capturing urgent patient searches with high treatment intent' },
      { name: 'Meta Ads (FB & IG)', share: '35%', role: 'Educational treatment videos and smile transformation cases' },
      { name: 'YouTube Ads', share: '15%', role: 'Surgeon interviews and patient testimonial documentaries' },
    ],
    resultsSnapshot: [
      { metric: '1,280+', label: 'Surgical Consultations Booked', desc: 'Across partner dental and orthopedic clinics' },
      { metric: '89%', label: 'Consultation Attendance Rate', desc: 'Reduced no-show rate to under 11%' },
      { metric: '4.8x', label: 'Average Practice ROAS', desc: 'Based on verified treatment revenue' },
    ],
    testimonial: {
      quote: 'Before working with Leadoosia, half our implant consultation slots went unfilled due to no-shows. Now our calendar is booked 3 weeks in advance with patients who have already researched the procedure and are ready to proceed.',
      clientName: 'Dr. Arindam Bose, MDS',
      title: 'Clinical Director',
      company: 'Apex Advanced Dental & Implant Centers',
    },
    formConfig: {
      headline: 'Book Your Confidential Specialist Consultation',
      subheadline: 'Select your required treatment and preferred clinic location for priority scheduling.',
      ctaButton: 'Check Available Specialist Slots',
    },
  },
  'b2b': {
    id: 'b2b',
    slug: 'b2b',
    title: 'B2B & Enterprise Services',
    headline: 'Fill Your Sales Pipeline with Verified Enterprise Decision-Makers',
    subheadline: 'Account-based acquisition and demand generation for B2B SaaS, professional services, consulting firms, and industrial suppliers.',
    badge: 'Enterprise Pipeline Engine',
    icon: 'Network',
    journey: [
      'Executive Problem Trigger',
      'Thought Leadership Offer',
      'Decision-Maker Form Submission',
      'MQL to SQL Scoring Matrix',
      'Enterprise Discovery Call Booked',
      'Closed Contract / Revenue Pipeline',
    ],
    challenges: [
      {
        problem: 'Leads from students or junior staff with zero budget',
        impact: 'AEs waste valuable selling hours speaking to non-decision-makers who cannot sign purchase orders.',
      },
      {
        problem: 'Long sales cycles with high drop-off',
        impact: 'Prospects go dark between initial demo and formal vendor approval.',
      },
      {
        problem: 'Low ROI from generic corporate marketing',
        impact: 'Large budgets spent on awareness campaigns that generate no pipeline or enterprise contract opportunities.',
      },
    ],
    tailoredApproach: [
      {
        title: 'Account-Based Intent Targeting (ABM)',
        description: 'Targeting specific company sizes (50–5,000 employees), verified job titles (C-Suite, VP, Director), and software stack footprints.',
      },
      {
        title: 'Proprietary Research & Benchmark Reports',
        description: 'High-value data assets that attract executives looking for strategic industry intelligence rather than cheap sales pitches.',
      },
      {
        title: 'Two-Way CRM Enrichment & Routing',
        description: 'Instant corporate domain lookups and lead routing into HubSpot/Salesforce within 60 seconds.',
      },
      {
        title: 'Continuous Pipeline Velocity Nurturing',
        description: 'Multi-touch retargeting of entire buying committees during active procurement cycles with case studies and ROI calculations.',
      },
    ],
    channelsUsed: [
      { name: 'LinkedIn Ads', share: '50%', role: 'Account list targeting and executive Sponsored Content' },
      { name: 'Google Search Ads', share: '30%', role: 'Enterprise solution and software category intent terms' },
      { name: 'Meta Retargeting', share: '20%', role: 'Social proof and customer video case studies for buying committees' },
    ],
    resultsSnapshot: [
      { metric: '$18.4M', label: 'Verified Pipeline Value', desc: 'Generated across enterprise B2B clients' },
      { metric: '94%', label: 'Director & VP Level Lead Rate', desc: 'Pre-qualified executive authority' },
      { metric: '34%', label: 'Meeting-to-Opportunity Win Rate', desc: 'High-intent sales ready prospects' },
    ],
    testimonial: {
      quote: 'Leadoosia understands the complexity of enterprise B2B sales. They helped us target 250 named enterprise accounts and generated 42 qualified CISO meetings that converted into $1.4M in closed ARR.',
      clientName: 'Vikramaditya Sengupta',
      title: 'VP of Global Sales',
      company: 'CyberShield Cloud Infrastructure',
    },
    formConfig: {
      headline: 'Scale Your B2B Customer Pipeline',
      subheadline: 'Enter your company parameters to review our account-based acquisition blueprint.',
      ctaButton: 'Request Enterprise Growth Session',
    },
  },
};
