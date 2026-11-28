/**
 * Leadoosia Central Site Configuration
 * Single source of truth for contact details, operational hours, and social channels.
 * Note: Brand spelling "Leadoosia" with double "o" is intentional.
 */

export interface SocialLink {
  label: string;
  url: string;
  platform: 'linkedin' | 'twitter' | 'instagram' | 'facebook';
}

export interface FounderPlaceholder {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string; // Placeholder slot for real image
}

export interface SiteConfig {
  name: string;
  legalEntity: string;
  tagline: string;
  description: string;
  url: string;
  contact: {
    primaryPhone: string;
    primaryPhoneDisplay: string;
    secondaryPhone: string;
    secondaryPhoneDisplay: string;
    email: string;
    address: string;
    city: string;
    state: string;
    country: string;
    workingHours: string;
  };
  whatsapp: {
    number: string;
    defaultMessage: string;
  };
  socialLinks: SocialLink[];
  founders: FounderPlaceholder[];
  companyRegistration: {
    registrationLine: string; // Placeholder line
    cinOrGstinPlaceholder: string;
  };
}

export const siteConfig: SiteConfig = {
  name: 'Leadoosia',
  legalEntity: 'Leadoosia Technologies & Property Services',
  tagline: 'Resale flats in Kolkata, matched to your requirements.',
  description:
    'Resale flats in Kolkata, matched to your requirements. Tell us what you need and our team will get back to you quickly.',
  url: process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL || 'https://leadosia.com',
  contact: {
    primaryPhone: '919051707811',
    primaryPhoneDisplay: '+91 90517 07811',
    secondaryPhone: '918250341835',
    secondaryPhoneDisplay: '+91 82503 41835',
    email: 'leadosia5@gmail.com',
    address: 'Kolkata, West Bengal, India',
    city: 'Kolkata',
    state: 'West Bengal',
    country: 'India',
    workingHours: 'Monday – Saturday: 10:00 AM – 7:30 PM IST',
  },
  whatsapp: {
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919051707811',
    defaultMessage: "Hi, I'm looking for a flat in Kolkata.",
  },
  socialLinks: [
    {
      label: 'LinkedIn',
      url: 'https://linkedin.com/company/leadosia',
      platform: 'linkedin',
    },
    {
      label: 'Twitter',
      url: '', // Empty: will be automatically hidden from UI
      platform: 'twitter',
    },
    {
      label: 'Instagram',
      url: '', // Empty: will be automatically hidden from UI
      platform: 'instagram',
    },
  ],
  founders: [
    {
      id: 'founder-1',
      name: 'Co-Founder & Property Operations Lead',
      role: 'Property Verification & Broker Network',
      bio: 'Oversees Kolkata on-ground property confirmations, title document collection, and partner broker relationships.',
      image: '/images/founders/placeholder-1.jpg',
    },
    {
      id: 'founder-2',
      name: 'Co-Founder & Product Lead',
      role: 'Platform & Buyer Matchmaking',
      bio: 'Architects the structured buyer intake, requirement matching, and masked privacy routing systems.',
      image: '/images/founders/placeholder-2.jpg',
    },
    {
      id: 'founder-3',
      name: 'Co-Founder & Technology Lead',
      role: 'Engineering & Data Security',
      bio: 'Leads full-stack Next.js architecture, real-time database integrity, and data sovereignty compliance.',
      image: '/images/founders/placeholder-3.jpg',
    },
    {
      id: 'founder-4',
      name: 'Co-Founder & Customer Experience Lead',
      role: 'Buyer Support & Closing Assistance',
      bio: 'Coordinates NRI/interstate buyer requirements, physical site visits, and closing document support.',
      image: '/images/founders/placeholder-4.jpg',
    },
  ],
  companyRegistration: {
    registrationLine: 'Registered Entity: Leadoosia (Registration details pending final regulatory filing)',
    cinOrGstinPlaceholder: 'Registration / GSTIN: Under Process',
  },
};

/**
 * Helper to build pre-filled WhatsApp click-to-chat URL
 */
export function getWhatsAppUrl(customMessage?: string): string {
  const cleanNumber = siteConfig.whatsapp.number.replace(/[^0-9]/g, '');
  const msg = encodeURIComponent(customMessage || siteConfig.whatsapp.defaultMessage);
  return `https://wa.me/${cleanNumber}?text=${msg}`;
}
