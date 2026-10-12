export type ProjectType =
  | 'apartment'
  | 'villa'
  | 'plot'
  | 'commercial'
  | 'mixed';

export type ProjectStatus =
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'approved'
  | 'live'
  | 'on_hold'
  | 'completed'
  | 'sold_out'
  | 'rejected'
  | 'archived';

export type ProjectVerificationStatus =
  | 'submitted'
  | 'under_review'
  | 'verified'
  | 'rejected';

export type ProjectMarketingStatus =
  | 'draft'
  | 'pending'
  | 'live'
  | 'paused'
  | 'archived';

export interface Project {
  id: string;
  builderId: string;
  projectName: string;
  projectSlug: string;
  projectType: ProjectType;
  city: string;
  locality: string;
  microMarket?: string;
  fullAddress?: string; // Private / Internal only
  latitude?: number;
  longitude?: number;
  description: string;
  developerName: string;
  projectStatus: ProjectStatus;
  verificationStatus: ProjectVerificationStatus;
  marketingStatus: ProjectMarketingStatus;
  reraNumber?: string;
  reraState?: string;
  possessionDate?: string; // e.g. "Dec 2026"
  possessionTimeline?: 'Ready to Move' | 'Within 6 Months' | 'Within 1 Year' | '1-2 Years' | '2+ Years';
  totalLandArea?: string; // e.g. "10.5 Acres"
  totalUnits?: number;
  numberOfTowers?: number;
  amenities: string[];
  highlights: string[];
  images: string[];
  brochureUrl?: string;
  websiteUrl?: string;

  // Pricing & Configurations overview
  minPrice?: number;
  maxPrice?: number;
  priceRangeDisplay?: string;
  availableConfigurations?: string[]; // e.g. ['2 BHK', '3 BHK', '4 BHK']

  // Auditing & Review
  createdAt: string;
  updatedAt: string;
  approvedAt?: string;
  approvedBy?: string;
  publishedAt?: string;
  verificationNotes?: string;
  rejectionReason?: string;
}

/**
 * Sanitized public representation for discovery cards.
 * Strictly omits builder phone, email, private address, and internal review notes.
 */
export interface PublicProjectCard {
  id: string;
  projectName: string;
  projectSlug: string;
  projectType: ProjectType;
  city: string;
  locality: string;
  developerName: string;
  reraNumber?: string;
  possessionDate?: string;
  images: string[];
  priceRangeDisplay?: string;
  availableConfigurations?: string[];
  highlights: string[];
  amenities: string[];
}

/**
 * Sanitized public representation for project detail view.
 */
export interface PublicProjectDetail extends PublicProjectCard {
  description: string;
  totalLandArea?: string;
  totalUnits?: number;
  numberOfTowers?: number;
  brochureUrl?: string;
  websiteUrl?: string;
  possessionTimeline?: string;
}
