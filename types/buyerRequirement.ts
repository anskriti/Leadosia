import { IntentLevel } from './lead';

export type DemandVertical = 'real-estate' | 'ivf' | 'healthcare' | 'education' | 'b2b' | 'other';

export type DemandCategory = 'resale' | 'new-property' | 'ivf-treatment' | 'general';

export type PurchaseTimeline =
  | 'Immediate'
  | 'Within 30 Days'
  | '1-3 Months'
  | '3-6 Months'
  | 'Exploring';

export type BuyerRequirementStatus =
  | 'submitted'
  | 'under-review'
  | 'qualified'
  | 'active'
  | 'matched'
  | 'site-visit-scheduled'
  | 'deal-closed'
  | 'inactive';

export interface BuyerRequirement {
  id: string;
  vertical: DemandVertical;
  category: DemandCategory;

  // Sensitive Buyer Contact — Strictly private, not accessible without authorization
  buyerName: string;
  phone: string;
  email: string;
  otpVerified?: boolean;
  otpTimestamp?: string;
  preferredContactMethod?: 'Phone' | 'WhatsApp' | 'Email';

  // Location Criteria
  preferredLocation: string;
  targetCities: string[];

  // Financial Criteria
  budgetMin?: number;
  budgetMax?: number;
  budgetRangeDisplay?: string;

  // Real Estate Preferences (when vertical === 'real-estate')
  bhkPreferences: string[];
  propertyTypes: string[];
  preferredProjectSociety?: string;
  preferredFloor?: string;
  furnishingPreference?: string[];
  parkingRequired: boolean;
  minAreaSqFt?: number;
  purchaseTimeline: PurchaseTimeline;

  // Specific Property Enquiry Linkage (when enquiring about a listed property)
  propertyId?: string;
  propertyTitle?: string;

  // IVF / Healthcare Preferences (when vertical === 'ivf' or 'healthcare')
  treatmentType?: string;
  preferredCatchment?: string;

  // Additional details
  notes?: string;
  score: number; // 0 - 100 algorithmic qualification score
  intent: IntentLevel;
  status: BuyerRequirementStatus;

  // Matching linkage (Phase 5)
  assignedPropertyIds?: string[];
  matchedCount: number;

  // Out-of-State & International Buyer Fields (Phase 2)
  countryOfResidence?: string;
  cityOfResidence?: string;
  purchasePurpose?: string;
  financingNeeded?: string;
  preferredContactTime?: string;
  preferredLocalities?: string[];
  consent?: boolean;
  botField?: string;
  userId?: string;

  createdAt: string;
  updatedAt: string;
}
