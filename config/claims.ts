/**
 * Leadoosia Approved Public Copy & Claims
 * Defines honest, deliverable promises for Kolkata resale property matchmaking.
 * Jargon and unbacked claims (intent scoring, deterministic matching, instant tracking ID, dispute workflows) are removed.
 */

export const approvedClaims = {
  hero: {
    badge: 'Kolkata Resale Property',
    headline: 'Resale flats in Kolkata, matched to your requirements.',
    subheadline:
      'Tell us what you need and our team will get back to you quickly.',
    findButton: 'Find My Flat',
    sellButton: 'Sell My Property',
    brokerLink: "I'm a broker or promoter",
  },
  privacyGuarantee: {
    headline: 'Your Number Stays Private',
    text: 'Your number stays private until you approve a connection.',
    bullets: [
      'No unsolicited broker calls or spam directory distribution.',
      'We discuss matches with you first before sharing your contact.',
      'One dedicated operational point of contact for your search.',
    ],
  },
  whyLeadoosia: [
    {
      title: 'Listings Show a "Last Confirmed" Date',
      description:
        'Every flat in our network is checked with the owner or broker to ensure it is genuinely available on the market today.',
      icon: 'CalendarCheck',
    },
    {
      title: 'Your Number Stays Private',
      description:
        'Your contact information stays private until you explicitly approve a connection with a verified seller or partner.',
      icon: 'Lock',
    },
    {
      title: 'One Point of Contact',
      description:
        'No endless calls from multiple agents. Our team coordinates site visits and answers questions directly.',
      icon: 'UserCheck',
    },
    {
      title: 'Help From Visit to Closing',
      description:
        'We assist you in locating relevant property documents, coordinating physical visits, and navigating the closing process.',
      icon: 'ShieldCheck',
    },
  ],
  howItWorksSteps: [
    {
      step: '01',
      title: 'Tell Us What You Need',
      description:
        'Share your preferred localities, budget band, and BHK requirements in a quick 60-second intake.',
      badge: '60s Intake',
    },
    {
      step: '02',
      title: 'We Match You with Active Flats',
      description:
        'We compare your budget, area, and BHK to flats that fit from our confirmed resale inventory and partner network.',
      badge: 'Confirmed Supply',
    },
    {
      step: '03',
      title: 'Review Curated Options',
      description:
        'You receive options with verified details, pricing estimates, and available ownership documents.',
      badge: 'Transparent Details',
    },
    {
      step: '04',
      title: 'Approve Contact & Coordinate Visits',
      description:
        'Your phone number is shared only when you agree to visit or speak with the confirmed seller or broker.',
      badge: 'Privacy Protected',
    },
    {
      step: '05',
      title: 'Physical Site Visits',
      description:
        'We help coordinate scheduled visits to inspect the flat in person at your convenience.',
      badge: 'On-Ground Support',
    },
    {
      step: '06',
      title: 'Document & Closing Assistance',
      description:
        'From document review to legal professional coordination, we stay with you through to closing.',
      badge: 'Closing Help',
    },
  ],
  nriSection: {
    headline: 'Buying from abroad or another city?',
    subheadline:
      'Many of our buyers are NRIs or living in other states purchasing a home in Kolkata. Tell us where you are and what you need, and our team will get in touch.',
    cards: [
      {
        title: "Children's Education",
        description:
          'Flats near top schools, engineering and medical colleges in Salt Lake, Newtown, and South Kolkata.',
        icon: 'GraduationCap',
      },
      {
        title: 'Retirement Home',
        description:
          'Peaceful, accessible residential communities with elevators, community clubs, and medical hubs nearby.',
        icon: 'Sunset',
      },
      {
        title: 'Long-Term Investment',
        description:
          'Properties in high-rental corridors with steady capital appreciation and rental yield in Kolkata.',
        icon: 'TrendingUp',
      },
      {
        title: 'Family Home',
        description:
          'Spacious 2 BHK and 3 BHK homes for family visits, festival stays, and future return to the city.',
        icon: 'Home',
      },
    ],
  },
  tieredBadges: {
    sellerConfirmed: {
      label: 'Seller Confirmed',
      tooltip: 'Property details and availability confirmed directly with the seller.',
    },
    documentsSeen: {
      label: 'Documents Seen',
      tooltip: 'Copies of ownership documents or title papers have been inspected by our desk.',
    },
    visitedByLeadoosia: {
      label: 'Visited by Leadoosia',
      tooltip: 'Physical on-ground visit conducted by the Leadoosia operations team.',
    },
  },
};
