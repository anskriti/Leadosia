export type PropertyCategory = 'resale' | 'builder-project';

export type PropertyType =
  | 'Apartment'
  | 'Independent House'
  | 'Individual Flat'
  | 'Villa'
  | 'Penthouse'
  | 'Plot'
  | 'Commercial';

export type FurnishingStatus = 'Furnished' | 'Semi-Furnished' | 'Unfurnished';

export type ParkingStatus = 'Covered' | 'Open' | 'None' | 'Multiple';

export type PossessionStatus = 'Under Construction' | 'Ready to Move' | 'Tenant Occupied';

export type OwnershipType = 'Freehold' | 'Leasehold' | 'POA' | 'Other';

export type LoanStatus =
  | 'No Active Loan'
  | 'Active Loan'
  | 'Loan Closing/Being Closed'
  | 'Loan Fully Repaid'
  | 'Other';

export type PropertyVerificationStatus =
  | 'submitted'
  | 'pending-review'
  | 'under-review'
  | 'documents-pending'
  | 'verification-in-progress'
  | 'verified'
  | 'approved-for-marketing'
  | 'live'
  | 'matched'
  | 'site-visit'
  | 'negotiation'
  | 'sold'
  | 'rejected'
  | 'expired';

export type LegalReviewStatus = 'pending' | 'in_review' | 'cleared' | 'issues_identified';

export type DocumentType =
  | 'title_deed'
  | 'previous_title_deed'
  | 'mutation_certificate'
  | 'tax_receipts'
  | 'encumbrance_certificate'
  | 'sanctioned_plan'
  | 'completion_certificate'
  | 'occupancy_certificate'
  | 'society_noc'
  | 'possession_letter'
  | 'other';

export interface PropertyDocumentItem {
  id: string;
  docType: DocumentType;
  label: string;
  status: 'available' | 'pending' | 'verified' | 'rejected';
  fileUrl?: string; // Reference to Firebase Storage object path (restricted access)
  verifiedAt?: string;
  verifiedBy?: string;
  notes?: string;
}

export type ExclusivityOption = 'Yes' | 'I want to discuss the terms' | 'No';
export type ExclusivityDurationOption =
  | '30 days'
  | '60 days'
  | '90 days'
  | '6 months'
  | 'Custom / Discuss with Leadosia';

export interface PropertyExclusivityAgreement {
  isExclusive: boolean;
  preference?: ExclusivityOption;
  proposedDuration?: ExclusivityDurationOption;
  startDate?: string;
  endDate?: string;
  durationMonths?: number;
  agreementStatus: 'not_requested' | 'drafted' | 'sent' | 'accepted' | 'declined' | 'expired';
  agreementDocRef?: string; // Reference to agreements collection ID
  acceptedAt?: string;
  acknowledgementAccepted?: boolean;
  acknowledgementTimestamp?: string;
}

export interface PropertyAddress {
  locality: string; // Publicly visible (e.g., "New Town Action Area II")
  city: string; // Publicly visible (e.g., "Kolkata")
  state: string; // Publicly visible (e.g., "West Bengal")
  pincode: string; // Publicly visible
  projectSociety?: string; // Publicly visible if permitted
  landmark?: string; // Publicly visible
  fullAddress: string; // Private / Internal only — never displayed publicly
}

export interface Property {
  id: string;
  category: PropertyCategory;
  
  // Relations: Never store seller phone/email in property record
  sellerId?: string; // References /sellers/{sellerId} for resale
  partnerId?: string; // References /partners/{partnerId} for builder developments
  brokerId?: string; // References /users/{uid} for broker listings
  agreementAccepted?: boolean;
  agreementAcceptedAt?: string;
  
  // Overview
  title: string;
  propertyType: PropertyType;
  address: PropertyAddress;
  bhk: string; // '1 BHK' | '2 BHK' | '3 BHK' | '4 BHK' | '5+ BHK' etc.
  areaSqFt: number;
  floor: string;
  totalFloors?: string;
  propertyAgeYears: number;
  furnishing: FurnishingStatus;
  parkingStatus: ParkingStatus;
  
  // Sale & Pricing
  expectedPrice: number;
  pricePerSqFt?: number;
  reasonForSelling?: string;
  expectedSellingTime: 'Within 6 Months' | '6 Months+';
  possession: PossessionStatus;
  monthlyRentIfTenantOccupied?: number;
  ownership: OwnershipType;
  loanStatus: LoanStatus;
  
  // Verification & Legal
  verificationStatus: PropertyVerificationStatus;
  verificationNotes?: string; // Private admin remarks
  verifiedAt?: string;
  verifiedBy?: string;
  legalReviewStatus: LegalReviewStatus;
  legalNotes?: string; // Private legal review remarks
  documents: PropertyDocumentItem[];
  missingDocuments: string[];
  
  // Exclusivity
  exclusivity: PropertyExclusivityAgreement;
  
  // Media & Public Visibility
  photos: string[];
  videoUrl?: string;
  isPubliclyListed: boolean; // True only when verificationStatus is 'approved-for-marketing' or 'live'
  
  // Metrics
  matchedBuyersCount: number;
  siteVisitsCount: number;

  // Real Badges (Staff-Controlled) & Last Confirmed Verification Date
  sellerConfirmed?: boolean;
  documentsSeen?: boolean;
  visitedByLeadoosia?: boolean;
  verificationTier?: 'tier-1' | 'tier-2' | 'tier-3';
  lastConfirmedAt?: string | null;
  
  consent?: boolean;
  botField?: string;
  userId?: string;
  requestFreeValuation?: boolean;
  
  createdAt: string;
  updatedAt: string;
}

/**
 * Sanitized Property representation for public discovery.
 * Strictly guarantees no private administrative, seller or exact address data leaks.
 */
export type PublicPropertyCard = Pick<
  Property,
  | 'id'
  | 'category'
  | 'title'
  | 'propertyType'
  | 'bhk'
  | 'areaSqFt'
  | 'floor'
  | 'propertyAgeYears'
  | 'furnishing'
  | 'parkingStatus'
  | 'expectedPrice'
  | 'pricePerSqFt'
  | 'possession'
  | 'verificationStatus'
  | 'sellerConfirmed'
  | 'documentsSeen'
  | 'visitedByLeadoosia'
  | 'verificationTier'
  | 'lastConfirmedAt'
  | 'photos'
  | 'videoUrl'
  | 'createdAt'
> & {
  locationDisplay: {
    locality: string;
    city: string;
    projectSociety?: string;
  };
  isVerified: boolean;
};

/**
 * Sanitized Property representation for individual public detail view.
 * Strictly guarantees no seller identity, no private address, and no internal legal notes.
 */
export interface PublicPropertyDetail extends PublicPropertyCard {
  state?: string;
  pincode?: string;
  landmark?: string;
  totalFloors?: string;
  ownership?: OwnershipType;
  loanStatus?: LoanStatus;
}
