export type PartnerVertical =
  | 'real-estate'
  | 'ivf'
  | 'healthcare'
  | 'education'
  | 'b2b'
  | 'other';

export type PartnerType =
  | 'builder-developer'
  | 'builder'
  | 'ivf-clinic'
  | 'hospital'
  | 'channel-partner'
  | 'corporate-services'
  | 'other';

export type CommercialTermsStatus = 'pending' | 'agreed' | 'custom';

export type PartnerStatus = 'pending-review' | 'active' | 'paused' | 'archived';

export type PartnerVerificationStatus =
  | 'submitted'
  | 'under_review'
  | 'verified'
  | 'rejected'
  | 'suspended';

export type PartnershipStatus = 'pending' | 'active' | 'paused' | 'terminated';

export interface Partner {
  id: string;
  organizationName: string;
  companyName?: string; // Brand or legal entity name
  brandName?: string; // Developer brand (e.g. "Ambuja Neotia", "Mani Group")
  vertical: PartnerVertical;
  partnerType: PartnerType;
  registrationNumber?: string;
  registrationDetails?: string;
  contactPerson: string;
  designation?: string;
  email: string;
  businessEmail?: string;
  phone: string;
  businessPhone?: string;
  website?: string;
  city: string;
  serviceLocations: string[];
  operatingMarkets?: string[]; // Regional coverage
  companyDescription?: string;
  yearsInBusiness?: number;

  // Verification & Partnership State (Phase 7 & 8)
  verificationStatus?: PartnerVerificationStatus;
  verificationNotes?: string;
  verifiedAt?: string;
  verifiedBy?: string;
  rejectionReason?: string;
  partnershipStatus?: PartnershipStatus;
  partnershipNotes?: string;
  marketingStatus?: 'draft' | 'pending' | 'live' | 'paused' | 'archived';

  // IVF & Healthcare Provider Fields (Phase 8)
  clinicName?: string;
  slug?: string;
  operatingLocations?: string[];
  description?: string;
  services?: string[];
  facilities?: string[];
  languagesSupported?: string[];
  consultationModes?: ('in_person' | 'video' | 'phone')[];
  operatingHours?: string;
  images?: string[];

  // Commercial & Legal Alignment
  commercialTermsStatus: CommercialTermsStatus;
  agreementRef?: string; // Reference to agreements collection ID
  agreementAcceptedAt?: string;

  // Capacity & Performance Tracking
  monthlyLeadQuota: number;
  leadsDeliveredCount: number;
  leadsConvertedCount: number;
  projectsCount?: number;
  pricingModel?: 'pay_per_lead' | 'retainer' | 'performance_hybrid' | 'revenue_share';
  pricePerLead?: number;

  status: PartnerStatus;
  notes?: string;

  createdAt: string;
  updatedAt: string;
}
