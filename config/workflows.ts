export interface AcquisitionWorkflow {
  id: string;
  slug: string;
  title: string;
  category: string;
  industry: string;
  services: string[];
  heroImage: string;
  summary: string;
  challenge: string;
  strategy: string;
  execution: string;
  pipelineSteps: string[];
  standards: { label: string; value: string; desc: string }[];
  keySafeguards: { title: string; description: string }[];
}

export const illustrativeWorkflows: AcquisitionWorkflow[] = [
  {
    id: 'wf-real-estate',
    slug: 'property-buyer-journey',
    title: 'Built Around the Property Buyer Journey',
    category: 'Acquisition Architecture Blueprint',
    industry: 'High-Ticket Real Estate',
    services: [
      'Performance Acquisition',
      'Landing Experiences & CRO',
      '0–100 Lead Qualification',
      'WhatsApp Follow-Up',
    ],
    heroImage:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&auto=format&fit=crop&q=80',
    summary:
      'From property discovery to buyer conversation: how Leadosia connects paid search and social campaigns, interactive landing experiences, parameter screening, and instant sales follow-up into one measurable system.',
    challenge:
      'Property marketing frequently suffers from high volumes of casual, untargeted ad clicks. Sales desks spend significant operational time filtering invalid contact numbers, unverified purchasing power, and prospects outside the project catchment.',
    strategy:
      'We replace untargeted lead forms with an interactive, intent-driven landing experience. Prospective buyers review floorplan concepts, starting price tiers, and project amenities before entering a multi-step qualification questionnaire.',
    execution:
      'Targeted search and visual social campaigns direct high-affinity prospects into custom Next.js landing experiences. Algorithmic 0–100 scoring evaluates budget alignment, move-in horizon, and location proximity before dispatching the buyer dossier to sales representatives on WhatsApp with automated visit scheduling.',
    pipelineSteps: [
      'Buyer Intent Media Buying',
      'Interactive Property Landing Experience',
      'Multi-Step Budget & Timeline Intake',
      '0–100 Algorithmic Intent Scoring',
      'WhatsApp Calendar Hold & Location Dispatch',
      'Closed-Loop CRM Attribution Sync',
    ],
    standards: [
      {
        label: 'Speed to Lead',
        value: '< 60s',
        desc: 'Instant WhatsApp routing to property sales executives',
      },
      {
        label: 'Intake Method',
        value: 'Multi-Step',
        desc: 'Pre-screens budget, location, and move-in timeline',
      },
      {
        label: 'Tracking Architecture',
        value: 'Server-Side CAPI',
        desc: 'Direct conversion postback for accurate event delivery',
      },
    ],
    keySafeguards: [
      {
        title: 'Budget & Purchasing Verification',
        description:
          'Explicit budget brackets and financing status are captured upfront to ensure alignment with project unit pricing.',
      },
      {
        title: 'Automated Visit Confirmation',
        description:
          'Weekend calendar scheduling with automated WhatsApp location pins and reminder sequences to maximize attendance.',
      },
      {
        title: 'Data Privacy & First-Party Ownership',
        description:
          'All buyer dossiers, contact records, and advertising data remain 100% under client ownership.',
      },
    ],
  },
  {
    id: 'wf-healthcare',
    slug: 'healthcare-patient-journey',
    title: 'Built Around the Patient Consultation Journey',
    category: 'Acquisition Architecture Blueprint',
    industry: 'Healthcare & Specialized Clinics',
    services: [
      'Intent Search & PMax',
      'Clinical Credibility Funnels',
      'Patient Intake Screening',
      'WhatsApp Confirmation Workflows',
    ],
    heroImage:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&auto=format&fit=crop&q=80',
    summary:
      'From clinical discovery to doctor consultation: how Leadosia designs ethical, compliance-focused patient acquisition funnels connecting patients with specialized medical care while reducing clinic no-show rates.',
    challenge:
      'Healthcare acquisition requires strict regulatory compliance and high patient trust. Clinics often face high advertising costs alongside substantial consultation no-show rates that waste specialized medical appointment slots.',
    strategy:
      'We replace aggressive promotional claims with clinician-led educational content and clear treatment guidance. Patients are guided through an empathetic, informative intake process that clarifies procedure requirements and scheduling preferences.',
    execution:
      'Intent-driven search campaigns capture active treatment queries and direct patients to structured clinical landing pages. Automated WhatsApp confirmation workflows deliver clinic Google Maps directions, specialist credentials, and 24-hour reminders with easy rescheduling options.',
    pipelineSteps: [
      'Clinical Search Intent Capture',
      'Doctor Credibility & Protocol Landing Page',
      'Empathetic Symptom & Urgency Questionnaire',
      'Priority Doctor Consultation Booking',
      'Automated WhatsApp Directions & Reminders',
      'Clinic Coordinator Real-Time Sync',
    ],
    standards: [
      {
        label: 'Patient Coordinator Routing',
        value: '< 90s',
        desc: 'Direct dispatch to clinic appointment coordinators',
      },
      {
        label: 'Confirmation Protocol',
        value: 'WhatsApp API',
        desc: 'Automated appointment reminders, clinic maps, and specialist bios',
      },
      {
        label: 'Compliance Standard',
        value: 'Strictly Ethical',
        desc: 'Adheres to healthcare advertising regulations with zero clinical guarantees',
      },
    ],
    keySafeguards: [
      {
        title: 'Ethical Advertising Compliance',
        description:
          'We never make clinical outcome guarantees or misleading medical claims, focusing strictly on informed doctor consultations.',
      },
      {
        title: 'No-Show Reduction Protocols',
        description:
          'Automated 24-hour reminder workflows provide clinic directions and seamless rescheduling options to protect specialist time.',
      },
      {
        title: 'Patient Data Confidentiality',
        description:
          'Patient inquiry details are securely transmitted directly to clinic intake coordinators with end-to-end encryption.',
      },
    ],
  },
];
