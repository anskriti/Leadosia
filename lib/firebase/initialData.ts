import { Lead } from '@/types/lead';
import { Client } from '@/types/client';
import { Campaign } from '@/types/campaign';
import { Appointment, GrowthAuditSubmission } from '@/types/appointment';
import { BlogPost, CaseStudy } from '@/types/cms';

export const initialLeads: Lead[] = [
  {
    id: 'lead-re-101',
    leadType: 'specific',
    name: 'Rajesh Mukherjee',
    email: 'rajesh.mukherjee@tcs.com',
    phone: '+91 98301 22891',
    company: 'Tata Consultancy Services',
    industry: 'real-estate',
    industryData: {
      bhk: '3 BHK',
      propertyType: 'Luxury High-Rise',
      purpose: 'Self-Use',
    },
    budget: '₹1.2 Cr - ₹1.8 Cr',
    location: 'New Town Action Area II, Kolkata',
    timeline: 'Within 30 Days (Immediate)',
    notes: 'Buyer has approved pre-sanctioned home loan from HDFC. Highly interested in tower with clubhouse.',
    source: 'Meta Ads (Instagram)',
    campaignId: 'camp-re-kolkata',
    campaignName: 'New Town Luxury Residences Q3',
    landingPage: '/campaigns/real-estate/kolkata',
    attribution: {
      utmSource: 'facebook',
      utmMedium: 'cpc',
      utmCampaign: 'newtown_luxury_reels_aug',
      utmContent: 'aerial_video_hook_2',
      landingPage: '/campaigns/real-estate/kolkata',
      referrer: 'https://instagram.com',
      device: 'mobile',
      timestamp: '2026-09-08T10:14:00Z',
    },
    score: 88,
    intent: 'very-high',
    scoreBreakdown: {
      budgetMatch: 25,
      locationMatch: 20,
      timelineMatch: 20,
      requirementMatch: 15,
      engagementMatch: 8,
      factors: [
        { label: 'Budget Match', points: 25, maxPoints: 25, matched: true, reason: 'High-value property budget matched (₹1Cr+)' },
        { label: 'Location Match', points: 20, maxPoints: 20, matched: true, reason: 'Prime project catchment area (New Town)' },
        { label: 'Purchase Timeline', points: 20, maxPoints: 20, matched: true, reason: 'Ready to purchase within 30 days' },
        { label: 'Unit Configuration', points: 15, maxPoints: 15, matched: true, reason: 'Specific 3 BHK configuration specified' },
        { label: 'Contact Verification', points: 8, maxPoints: 20, matched: true, reason: 'Verified mobile and corporate email' },
      ],
    },
    status: 'delivered',
    assignedClientId: 'client-heritage-realty',
    assignedClientName: 'Heritage Realty Developers',
    deliveredAt: '2026-09-08T11:00:00Z',
    createdAt: '2026-09-08T10:14:00Z',
    updatedAt: '2026-09-08T11:00:00Z',
  },
  {
    id: 'lead-hc-102',
    leadType: 'specific',
    name: 'Ananya Roy',
    email: 'ananya.roy@gmail.com',
    phone: '+91 97482 11904',
    industry: 'healthcare',
    industryData: {
      serviceRequired: 'Full Arch Dental Implants',
      preferredDate: '2026-09-15',
    },
    budget: '₹2.5 Lakhs - ₹4 Lakhs',
    location: 'Salt Lake Sector 1',
    timeline: 'This Week (Urgent)',
    notes: 'Requires consultation with senior maxillofacial surgeon for immediate tooth replacement.',
    source: 'Google Ads (Search)',
    campaignId: 'camp-hc-dental',
    campaignName: 'Apex Dental Precision Implants',
    landingPage: '/campaigns/healthcare/dental',
    attribution: {
      utmSource: 'google',
      utmMedium: 'cpc',
      utmCampaign: 'dental_implant_kolkata_highintent',
      utmTerm: 'best dental implant clinic near me',
      landingPage: '/campaigns/healthcare/dental',
      device: 'mobile',
      timestamp: '2026-09-08T14:32:00Z',
    },
    score: 92,
    intent: 'very-high',
    scoreBreakdown: {
      budgetMatch: 25,
      locationMatch: 20,
      timelineMatch: 20,
      requirementMatch: 15,
      engagementMatch: 12,
      factors: [
        { label: 'Procedure Value', points: 25, maxPoints: 25, matched: true, reason: 'High-ticket surgical implant procedure' },
        { label: 'Location Catchment', points: 20, maxPoints: 20, matched: true, reason: 'Direct 5km clinic radius' },
        { label: 'Urgency', points: 20, maxPoints: 20, matched: true, reason: 'Immediate consultation requested this week' },
        { label: 'Requirement Match', points: 15, maxPoints: 15, matched: true, reason: 'Full arch treatment selected' },
        { label: 'Contact Details', points: 12, maxPoints: 20, matched: true, reason: 'Direct WhatsApp and mobile confirmed' },
      ],
    },
    status: 'appointment',
    assignedClientId: 'client-apex-dental',
    assignedClientName: 'Apex Advanced Dental & Implant Centers',
    deliveredAt: '2026-09-08T14:40:00Z',
    createdAt: '2026-09-08T14:32:00Z',
    updatedAt: '2026-09-08T16:15:00Z',
  },
  {
    id: 'lead-b2b-103',
    leadType: 'business-enquiry',
    name: 'Vikram Mehta',
    email: 'vmehta@zenithlogistics.io',
    phone: '+91 98200 44521',
    company: 'Zenith Supply Chain & Logistics',
    industry: 'b2b',
    industryData: {
      companySize: '250-500 employees',
      jobTitle: 'Chief Operating Officer',
      requirement: 'Enterprise fleet tracking and cloud analytics API integration',
    },
    budget: '$30,000 - $60,000 / year',
    location: 'Bangalore / Remote',
    timeline: 'Next Quarter (Q4)',
    notes: 'Evaluating top 3 enterprise cloud providers. Requested technical architecture call.',
    source: 'LinkedIn Ads',
    campaignId: 'camp-b2b-saas',
    campaignName: 'CloudSync ABM Enterprise CISOs',
    landingPage: '/campaigns/b2b/software',
    attribution: {
      utmSource: 'linkedin',
      utmMedium: 'cpc',
      utmCampaign: 'abm_coo_enterprise_logistics',
      utmContent: 'whitepaper_cloud_security_2026',
      landingPage: '/campaigns/b2b/software',
      device: 'desktop',
      timestamp: '2026-09-07T16:45:00Z',
    },
    score: 84,
    intent: 'very-high',
    scoreBreakdown: {
      budgetMatch: 25,
      locationMatch: 16,
      timelineMatch: 16,
      requirementMatch: 15,
      engagementMatch: 12,
      factors: [
        { label: 'Contract Value', points: 25, maxPoints: 25, matched: true, reason: 'Enterprise contract tier ($30k+)' },
        { label: 'Company Scale', points: 16, maxPoints: 20, matched: true, reason: 'Growth-stage enterprise ICP' },
        { label: 'Procurement Horizon', points: 16, maxPoints: 20, matched: true, reason: 'Evaluation cycle within 90 days' },
        { label: 'Authority', points: 15, maxPoints: 15, matched: true, reason: 'C-Suite executive decision maker' },
        { label: 'Technical Scope', points: 12, maxPoints: 20, matched: true, reason: 'Detailed enterprise API requirements' },
      ],
    },
    status: 'qualified',
    assignedClientId: 'client-cloudsync',
    assignedClientName: 'CloudSync Enterprise',
    deliveredAt: '2026-09-07T17:00:00Z',
    createdAt: '2026-09-07T16:45:00Z',
    updatedAt: '2026-09-08T09:30:00Z',
  },
  {
    id: 'lead-re-104',
    leadType: 'general',
    name: 'Debashis Chatterjee',
    email: 'dchatterjee72@rediffmail.com',
    phone: '+91 98310 98765',
    industry: 'real-estate',
    industryData: {
      bhk: '2 BHK or 3 BHK',
      propertyType: 'Gated Community',
      purpose: 'Investment',
    },
    budget: '₹65 Lakhs - ₹90 Lakhs',
    location: 'Rajarhat Expressway',
    timeline: '3 - 6 Months',
    notes: 'Looking for rental yield and capital appreciation near airport metro link.',
    source: 'Google Ads (Display)',
    campaignId: 'camp-re-kolkata',
    campaignName: 'New Town Luxury Residences Q3',
    landingPage: '/campaigns/real-estate/kolkata',
    attribution: {
      utmSource: 'google',
      utmMedium: 'display',
      utmCampaign: 'kolkata_property_remarketing',
      landingPage: '/campaigns/real-estate/kolkata',
      device: 'mobile',
      timestamp: '2026-09-09T08:12:00Z',
    },
    score: 68,
    intent: 'high',
    scoreBreakdown: {
      budgetMatch: 20,
      locationMatch: 18,
      timelineMatch: 12,
      requirementMatch: 10,
      engagementMatch: 8,
      factors: [
        { label: 'Budget Match', points: 20, maxPoints: 25, matched: true, reason: 'Mid-market investment budget (₹65L–₹90L)' },
        { label: 'Location Match', points: 18, maxPoints: 20, matched: true, reason: 'Rajarhat corridor' },
        { label: 'Purchase Timeline', points: 12, maxPoints: 20, matched: true, reason: '3–6 month investment horizon' },
        { label: 'Configuration', points: 10, maxPoints: 15, matched: true, reason: 'Gated community' },
        { label: 'Contact Verification', points: 8, maxPoints: 20, matched: true, reason: 'Mobile verified' },
      ],
    },
    status: 'new',
    createdAt: '2026-09-09T08:12:00Z',
    updatedAt: '2026-09-09T08:12:00Z',
  },
  {
    id: 'lead-hc-105',
    leadType: 'consultation-call',
    name: 'Priyanka Sen',
    email: 'priyanka.sen@outlook.com',
    phone: '+91 98366 54321',
    industry: 'healthcare',
    industryData: {
      serviceRequired: 'Clear Aligners (Invisalign)',
      preferredDate: '2026-09-12',
    },
    budget: '₹1.5 Lakhs - ₹2.5 Lakhs',
    location: 'Ballygunge, Kolkata',
    timeline: 'Within 2 Weeks',
    notes: 'Working professional seeking discreet teeth alignment consultation.',
    source: 'Meta Ads (Instagram)',
    campaignId: 'camp-hc-dental',
    campaignName: 'Apex Dental Precision Implants',
    landingPage: '/campaigns/healthcare/dental',
    attribution: {
      utmSource: 'instagram',
      utmMedium: 'stories',
      utmCampaign: 'clear_aligner_smile_makeover',
      landingPage: '/campaigns/healthcare/dental',
      device: 'mobile',
      timestamp: '2026-09-09T11:40:00Z',
    },
    score: 86,
    intent: 'very-high',
    scoreBreakdown: {
      budgetMatch: 22,
      locationMatch: 20,
      timelineMatch: 18,
      requirementMatch: 14,
      engagementMatch: 12,
      factors: [
        { label: 'Treatment Tier', points: 22, maxPoints: 25, matched: true, reason: 'Premium cosmetic dentistry service' },
        { label: 'Proximity', points: 20, maxPoints: 20, matched: true, reason: 'South Kolkata catchment zone' },
        { label: 'Urgency', points: 18, maxPoints: 20, matched: true, reason: 'Consultation within 14 days' },
        { label: 'Requirement', points: 14, maxPoints: 15, matched: true, reason: 'Clear aligners identified' },
        { label: 'Contact', points: 12, maxPoints: 20, matched: true, reason: 'Direct contact verified' },
      ],
    },
    status: 'delivered',
    assignedClientId: 'client-apex-dental',
    assignedClientName: 'Apex Advanced Dental & Implant Centers',
    deliveredAt: '2026-09-09T12:00:00Z',
    createdAt: '2026-09-09T11:40:00Z',
    updatedAt: '2026-09-09T12:00:00Z',
  },
];

export const initialClients: Client[] = [
  {
    id: 'client-heritage-realty',
    companyName: 'Heritage Realty Developers',
    industry: 'real-estate',
    contactPerson: 'Sanjay Mukherjee',
    email: 'sanjay@heritagerealty.in',
    phone: '+91 98300 11223',
    location: 'Kolkata, India',
    status: 'active',
    monthlyCapacity: 80,
    leadsDeliveredCount: 46,
    leadsConvertedCount: 9,
    pricingModel: 'pay_per_lead',
    pricePerLead: 1800,
    targetCriteria: {
      minBudget: 8000000, // 80 Lakhs+
      targetLocations: ['New Town', 'Rajarhat', 'Ballygunge', 'Salt Lake', 'Kolkata'],
      propertyTypes: ['3 BHK', '4 BHK', 'Penthouse', 'Luxury Apartment'],
      preferredLeadTypes: ['specific', 'general'],
    },
    notes: 'Premium developer focusing on ₹1.2 Cr+ luxury towers in New Town Action Area II.',
    createdAt: '2026-06-01T00:00:00Z',
    updatedAt: '2026-09-01T00:00:00Z',
  },
  {
    id: 'client-apex-dental',
    companyName: 'Apex Advanced Dental & Implant Centers',
    industry: 'healthcare',
    contactPerson: 'Dr. Arindam Bose, MDS',
    email: 'dr.arindam@apexdental.care',
    phone: '+91 98311 99887',
    location: 'Salt Lake & Ballygunge, Kolkata',
    status: 'active',
    monthlyCapacity: 60,
    leadsDeliveredCount: 38,
    leadsConvertedCount: 14,
    pricingModel: 'performance_hybrid',
    pricePerLead: 1200,
    targetCriteria: {
      healthcareSpecialties: ['Dental Implants', 'Full Arch Rehabilitation', 'Clear Aligners', 'Cosmetic Veneers'],
      targetLocations: ['Salt Lake', 'Ballygunge', 'Alipore', 'Park Street', 'Kolkata'],
      preferredLeadTypes: ['specific', 'consultation-call'],
    },
    notes: 'High-volume clinical implant center with 3 dedicated surgical suites.',
    createdAt: '2026-05-15T00:00:00Z',
    updatedAt: '2026-09-01T00:00:00Z',
  },
  {
    id: 'client-cloudsync',
    companyName: 'CloudSync Enterprise Infrastructure',
    industry: 'b2b',
    contactPerson: 'Vikramaditya Sengupta',
    email: 'vsengupta@cloudsync.io',
    phone: '+1 415 800 2931',
    location: 'San Francisco & Bangalore',
    status: 'active',
    monthlyCapacity: 40,
    leadsDeliveredCount: 22,
    leadsConvertedCount: 5,
    pricingModel: 'retainer',
    pricePerLead: 4500,
    targetCriteria: {
      targetIndustries: ['SaaS', 'Supply Chain', 'Financial Services', 'Healthcare IT'],
      targetLocations: ['United States', 'India', 'Singapore', 'Remote'],
      preferredLeadTypes: ['business-enquiry', 'specific'],
    },
    notes: 'SOC2 compliant multi-cloud infrastructure and zero-trust security.',
    createdAt: '2026-04-10T00:00:00Z',
    updatedAt: '2026-09-01T00:00:00Z',
  },
];

export const initialCampaigns: Campaign[] = [
  {
    id: 'camp-re-kolkata',
    name: 'New Town Luxury Residences Q3',
    industry: 'real-estate',
    platform: 'Meta Ads',
    clientId: 'client-heritage-realty',
    clientName: 'Heritage Realty Developers',
    landingPageUrl: '/campaigns/real-estate/kolkata',
    budgetMonthly: 350000, // ₹3.5L
    spendToDate: 215000,
    impressions: 485000,
    clicks: 14200,
    leadsGenerated: 168,
    qualifiedLeads: 114,
    appointments: 42,
    conversions: 11,
    status: 'active',
    startDate: '2026-08-01',
  },
  {
    id: 'camp-hc-dental',
    name: 'Apex Dental Precision Implants',
    industry: 'healthcare',
    platform: 'Google Ads',
    clientId: 'client-apex-dental',
    clientName: 'Apex Advanced Dental & Implant Centers',
    landingPageUrl: '/campaigns/healthcare/dental',
    budgetMonthly: 200000, // ₹2L
    spendToDate: 142000,
    impressions: 198000,
    clicks: 8600,
    leadsGenerated: 94,
    qualifiedLeads: 72,
    appointments: 51,
    conversions: 24,
    status: 'active',
    startDate: '2026-08-10',
  },
  {
    id: 'camp-b2b-saas',
    name: 'CloudSync ABM Enterprise CISOs',
    industry: 'b2b',
    platform: 'LinkedIn Ads',
    clientId: 'client-cloudsync',
    clientName: 'CloudSync Enterprise',
    landingPageUrl: '/campaigns/b2b/software',
    budgetMonthly: 450000,
    spendToDate: 310000,
    impressions: 122000,
    clicks: 4100,
    leadsGenerated: 48,
    qualifiedLeads: 36,
    appointments: 19,
    conversions: 6,
    status: 'active',
    startDate: '2026-08-15',
  },
];

export const initialAppointments: Appointment[] = [
  {
    id: 'appt-1',
    name: 'Rajesh Mukherjee',
    email: 'rajesh.mukherjee@tcs.com',
    phone: '+91 98301 22891',
    company: 'Tata Consultancy Services',
    monthlyAdSpend: '₹1.5 Cr Real Estate Purchase',
    primaryGoal: 'Site Visit & Floorplan Finalization',
    date: '2026-09-12',
    timeSlot: '11:00 AM - 11:45 AM',
    timezone: 'Asia/Kolkata (IST)',
    status: 'upcoming',
    assignedTo: 'Sanjay Mukherjee (Heritage Realty)',
    createdAt: '2026-09-08T10:14:00Z',
  },
  {
    id: 'appt-2',
    name: 'Ananya Roy',
    email: 'ananya.roy@gmail.com',
    phone: '+91 97482 11904',
    monthlyAdSpend: 'Clinical Surgical Plan',
    primaryGoal: 'Implant 3D CBCT Scan & Consultation',
    date: '2026-09-11',
    timeSlot: '03:30 PM - 04:15 PM',
    timezone: 'Asia/Kolkata (IST)',
    status: 'upcoming',
    assignedTo: 'Dr. Arindam Bose (Apex Dental)',
    createdAt: '2026-09-08T14:32:00Z',
  },
  {
    id: 'appt-3',
    name: 'Vikram Mehta',
    email: 'vmehta@zenithlogistics.io',
    phone: '+91 98200 44521',
    company: 'Zenith Supply Chain & Logistics',
    monthlyAdSpend: '$5,000 - $10,000',
    primaryGoal: 'Enterprise Demo & Cloud Security Review',
    date: '2026-09-14',
    timeSlot: '05:00 PM - 05:45 PM',
    timezone: 'Asia/Kolkata (IST)',
    status: 'upcoming',
    assignedTo: 'Vikramaditya Sengupta (CloudSync)',
    createdAt: '2026-09-07T16:45:00Z',
  },
];

export const initialBlogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'death-of-cpl-why-pipeline-velocity-matters',
    title: 'The Death of Cheap CPL: Why Pipeline Velocity and Intent Scoring Win in 2026',
    excerpt: 'Acquiring $2 leads is easy; closing them is nearly impossible. Here is why the modern performance marketer must abandon raw volume for algorithmic intent qualification.',
    content: `
# The Death of Cheap CPL: Why Pipeline Velocity and Intent Scoring Win in 2026

For the past decade, performance marketing agencies judged their value by a single, deceptively simple metric: **Cost Per Lead (CPL)**.

If an agency generated 1,000 form fills at $3 each, the campaign was deemed an unqualified triumph. But ask the sales floor what happened to those 1,000 leads, and you uncover the dirty secret of modern digital advertising:

- 40% had disconnected or fake phone numbers.
- 30% were students or job seekers who clicked by accident.
- 20% had zero budget or immediate requirement.
- Only 2–5% were genuine commercial prospects.

The result? Sales reps burnt out calling uninterested people, while executive leadership questioned why ad spend was skyrocketing while revenue remained flat.

---

## 1. Why Vanity Lead Volume Destroys Sales Efficiency

Every unqualified lead carries a hidden operational cost:
1. **Sales Rep Latency**: Calling a bad lead takes 5 minutes. 500 bad leads waste 41 hours of high-salary sales rep time per month.
2. **Speed-to-Lead Deterioration**: While your reps are busy leaving voicemails for tyre-kickers, your genuine high-ticket prospects are left waiting—and 78% of customers buy from the company that responds first.
3. **Ad Algorithm Degradation**: Ad networks like Meta Advantage+ and Google Performance Max optimize for whatever conversion signal you send them. If you fire a conversion pixel on a raw form submission, the algorithm learns to find more people who submit forms cheaply—namely, people with excessive free time and zero purchasing intent.

---

## 2. The Solution: The 0–100 Intent Scoring Loop

At Leadoosia, we shifted from raw lead collection to a closed-loop **Lead Intelligence Engine**:

\`\`\`
Traffic → Customer → Lead → Qualification → Lead Intelligence → Client → Outcome
\`\`\`

Instead of pushing raw contact submissions directly to clients, our system executes a server-side scoring engine that evaluates:
- **Budget Match (+25 pts)**: Verified commercial budget aligned with client minimums.
- **Geographic Catchment (+20 pts)**: Proximity to project sites or clinic branches.
- **Procurement / Buying Timeline (+20 pts)**: Explicit intent within 30 to 90 days.
- **Requirement Specificity (+15 pts)**: Precise unit or treatment selected (e.g. 3 BHK vs "general inquiry").
- **Contact Authenticity (+20 pts)**: Verified phone format and corporate email verification.

Only leads achieving **60+ points (High Intent)** or **80+ points (Very High Intent)** are dispatched to sales teams.

---

## 3. Feeding Closed Revenue Back to Ad Platforms

The final frontier of performance marketing is server-to-server offline conversion tracking. By utilizing Meta Conversions API (CAPI) and Google Offline Conversion Imports, we fire post-back events when an appointment is booked or a contract is closed.

This informs Google and Meta to target users who actually buy, lowering your real Cost Per Acquired Customer (CAC) by 35% to 50%.
    `,
    category: 'Strategy & Unit Economics',
    tags: ['Performance Marketing', 'Lead Scoring', 'CPL vs CAC', 'Meta CAPI'],
    author: {
      name: 'Aditya Roy',
      role: 'Head of Growth Architecture',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80',
    readTime: '6 min read',
    status: 'published',
    publishDate: '2026-09-02',
    seo: {
      metaTitle: 'The Death of Cheap CPL: Why Pipeline Velocity Wins | Leadoosia',
      metaDescription: 'Discover why high-volume cheap leads destroy sales productivity and how algorithmic 0-100 lead scoring scales profitable customer acquisition.',
      focusKeyword: 'lead scoring performance marketing',
    },
  },
  {
    id: 'blog-2',
    slug: 'real-estate-performance-funnels-2026',
    title: 'How We Generated ₹62 Cr in Luxury Property Sales Using Micro-Location Funnels',
    excerpt: 'A technical deep-dive into the campaign architecture, interactive floorplan funnels, and WhatsApp automation that drove a 74% site visit show rate for premium Kolkata developments.',
    content: `
# How We Generated ₹62 Cr in Luxury Property Sales Using Micro-Location Funnels

Selling ₹1.5 Cr+ luxury homes through digital marketing is notoriously tricky. Luxury buyers do not fill out cheesy "Get 50% Off Booking" popups. They require architectural prestige, discreet consultation, and friction-free scheduling.

Here is the exact playbook we used to sell ₹62 Cr in inventory across high-rise residential projects in New Town and Ballygunge.

---

## The 4-Pillar Real Estate Engine

### 1. High-Net-Worth Persona Segmentation
We bypassed broad demographic interest buckets and layered:
- First-party postal pin codes representing high-value residential societies.
- Premium device exclusions (targeting latest iPhone and flagship devices).
- Corporate seniority targeting on LinkedIn paired with Meta custom audiences.

### 2. Interactive Floorplan & Budget Selection
Instead of a generic inquiry form, we built a custom Next.js progressive funnel:
- Visitors first select their preferred unit layout (3 BHK Penthouse, Duplex, or 4 BHK).
- Next, they choose their target possession timeframe (Immediate vs Mid-term).
- Only after qualifying their budget bracket are they prompted for contact details.

### 3. Instant WhatsApp Location Pin & Site Visit Booking
Within 30 seconds of completing the funnel, the prospect receives an automated WhatsApp message containing:
- PDF master brochure and virtual 3D tour link.
- Google Maps driving location pin to the experience center.
- Direct 1-tap calendar button to confirm their private Saturday or Sunday site inspection.

### 4. Outcome
- **Lead-to-Visit Rate**: Jumped from 12% to 34%.
- **Confirmed Visit Attendance**: 74%.
- **Total Closed Units**: 18 luxury residences sold in 45 days.
    `,
    category: 'Real Estate Growth',
    tags: ['Real Estate Marketing', 'Kolkata Property', 'Luxury Funnels', 'Meta Ads'],
    author: {
      name: 'Rohan Banerjee',
      role: 'Real Estate Growth Lead',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    },
    featuredImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80',
    readTime: '8 min read',
    status: 'published',
    publishDate: '2026-08-25',
    seo: {
      metaTitle: 'Real Estate Performance Funnels: ₹62 Cr in Sales | Leadoosia',
      metaDescription: 'Learn how micro-location ad targeting and interactive floorplan funnels generated ₹62 Cr in verified property bookings.',
      focusKeyword: 'real estate performance marketing',
    },
  },
];

export const initialCaseStudies: CaseStudy[] = [
  {
    id: 'cs-marina-bay',
    slug: 'marina-bay-luxury-villas',
    clientName: 'Heritage Realty — Marina Bay Towers',
    industry: 'Luxury Real Estate',
    services: ['Performance Marketing', 'Meta Ads', 'Landing Pages & CRO', 'Lead Scoring'],
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&auto=format&fit=crop&q=80',
    snapshot: 'Acquired 420+ pre-screened property buyers with verified budgets exceeding ₹1.5 Cr, generating ₹62 Cr in attributed inventory sales.',
    challenge: 'Heritage Realty was spending ₹4 Lakhs monthly on digital agencies generating hundreds of leads, but their sales center reported an 82% invalid phone number rate and zero closed transactions after 90 days.',
    strategy: 'We completely scrapped their generic static ads and single-field forms. We developed an interactive 4K video walkthrough campaign paired with an interactive floorplan and budget qualification funnel that enforced strict 0–100 scoring.',
    execution: 'Deployed multi-touch Meta Reels showcasing private elevator access and riverfront balconies. Connected the custom Next.js landing page to our Firebase Lead Intelligence engine, instantly routing scored leads (85+) to dedicated relationship managers with automated WhatsApp visit scheduling.',
    metrics: [
      { label: 'Attributed Sales', value: '₹62 Cr+', change: '+310% vs Prior Agency' },
      { label: 'Site Visit Attendance', value: '74%', change: 'Up from 14%' },
      { label: 'Cost Per Qualified Buyer', value: '₹1,420', change: '-52% Reduction' },
    ],
    testimonial: {
      quote: 'Leadoosia transformed our entire commercial pipeline. The buyers walking into our sales lounge have pre-screened budgets, know the floorplans, and are ready to execute agreements.',
      author: 'Sanjay Mukherjee',
      position: 'Managing Director, Heritage Realty',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    },
  },
  {
    id: 'cs-apex-dental',
    slug: 'apex-dental-implants',
    clientName: 'Apex Advanced Dental & Implant Centers',
    industry: 'Healthcare & Specialized Clinics',
    services: ['Google Ads (Search & PMax)', 'Meta Ads', 'Marketing Automation', 'Lead Qualification'],
    heroImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&auto=format&fit=crop&q=80',
    snapshot: 'Scaled full-arch dental implant consultations from 12 per month to 68 per month while reducing patient no-show rate to under 11%.',
    challenge: 'Cost per click on high-intent search terms like "dental implant specialist" exceeded ₹280, and patient no-show rates at the clinic hovered near 40%, leaving senior surgical staff idle.',
    strategy: 'Shifted from aggressive discount offers to high-trust clinical education videos featuring the Chief Surgeon explaining 3D CBCT navigation and painless anesthesia. Implemented 24-hour automated WhatsApp reminder sequences.',
    execution: 'Built custom patient screening funnels asking required clinical queries (missing teeth count, bone density history, insurance/self-pay). Wired Firebase offline booking postbacks to Google PMax smart bidding.',
    metrics: [
      { label: 'Monthly Implant Consults', value: '68 / mo', change: '+460% Growth' },
      { label: 'Patient Attendance Rate', value: '89%', change: 'Up from 58%' },
      { label: 'Verified Practice ROAS', value: '4.8x', change: 'Based on surgical revenue' },
    ],
    testimonial: {
      quote: 'The level of sophistication Leadoosia brings to healthcare acquisition is unprecedented. Every patient who books through their system arrives informed, confident, and ready for treatment.',
      author: 'Dr. Arindam Bose, MDS',
      position: 'Chief Surgeon, Apex Dental',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80',
    },
  },
];
