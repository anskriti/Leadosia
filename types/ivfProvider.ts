export const IVF_SERVICES = [
  'IVF consultation',
  'Fertility consultation',
  'IVF treatment',
  'ICSI',
  'Egg freezing',
  'Embryo freezing',
  'Fertility preservation',
  'Donor program',
  'Male fertility consultation',
  'Female fertility consultation',
  'Other fertility service',
] as const;

export type IvfService = (typeof IVF_SERVICES)[number];

export type ConsultationMode = 'in_person' | 'video' | 'phone';

export const SUPPORTED_LANGUAGES = [
  'English',
  'Hindi',
  'Bengali',
  'Tamil',
  'Telugu',
  'Kannada',
  'Marathi',
  'Gujarati',
  'Other',
] as const;
export type SupportedLanguage = string;

export type ProviderVerificationStatus =
  | 'submitted'
  | 'under_review'
  | 'verified'
  | 'rejected'
  | 'suspended';

export type ProviderPartnershipStatus =
  | 'pending'
  | 'active'
  | 'paused'
  | 'terminated';

export type ProviderMarketingStatus =
  | 'draft'
  | 'pending'
  | 'live'
  | 'paused'
  | 'archived';

/**
 * Sanitized public representation for discovery cards.
 * Strictly omits direct business phone, direct email, and internal verification notes.
 */
export interface PublicIvfProviderCard {
  id: string;
  clinicName: string;
  brandName?: string;
  organizationName?: string;
  slug: string;
  city: string;
  operatingLocations: string[];
  services: string[];
  consultationModes: ConsultationMode[];
  languagesSupported: string[];
  facilities: string[];
  description: string;
  verificationStatus?: ProviderVerificationStatus;
  isVerified: boolean;
  website?: string;
  images: string[];
}

/**
 * Sanitized public representation for provider detail view.
 */
export interface PublicIvfProviderDetail extends PublicIvfProviderCard {
  operatingHours?: string;
  website?: string;
}

export interface IvfProvider {
  id: string;
  partnerType: 'ivf-clinic';
  organizationName: string;
  companyName?: string;
  brandName: string;
  clinicName?: string;
  slug: string;
  contactPerson: string;
  designation?: string;
  businessEmail: string;
  businessPhone: string;
  email: string;
  phone: string;
  website?: string;
  city: string;
  operatingLocations: string[];
  description: string;
  services: string[];
  facilities: string[];
  languagesSupported: string[];
  consultationModes: ConsultationMode[];
  operatingHours?: string;
  images?: string[];
  verificationStatus: ProviderVerificationStatus;
  partnershipStatus: ProviderPartnershipStatus;
  marketingStatus: ProviderMarketingStatus;
  createdAt: string;
  updatedAt: string;
}
