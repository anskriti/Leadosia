export type UserRole =
  | 'superAdmin'
  | 'admin'
  | 'marketing'
  | 'sales'
  | 'seo'
  | 'editor'
  | 'analyst'
  | 'client'
  | 'buyer'
  | 'seller'
  | 'broker'
  | 'user';

export type AccountType = 'buyer' | 'seller' | 'broker';

export interface BuyerPreferences {
  propertyTypes: string[];
  assistanceNeeded: string[];
  preferredLocation?: string;
  approximateBudget?: string;
  purchaseTimeline?: string;
  updatedAt?: string;
}

export interface SellerPreferences {
  propertyTypes: string[];
  sellingTimeline: string;
  assistanceNeeded: string[];
  updatedAt?: string;
}

export interface BrokerPreferences {
  agencyName?: string;
  brokerType: 'independent' | 'agency' | 'promoter';
  localities: string[];
  reraNumber?: string;
  experienceYears?: number;
  agreementAccepted: boolean;
  agreementAcceptedAt: string;
  updatedAt?: string;
}

export interface OnboardingProgress {
  buyerCompleted?: boolean;
  sellerCompleted?: boolean;
  brokerCompleted?: boolean;
  step?: number;
  completedAt?: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  name?: string;
  phone?: string;
  role: UserRole;
  primaryAccountType?: AccountType;
  onboarding?: OnboardingProgress;
  buyerPreferences?: BuyerPreferences;
  sellerPreferences?: SellerPreferences;
  brokerPreferences?: BrokerPreferences;
  emailVerified?: boolean;
  authProvider?: 'password' | 'google.com' | string;
  clientId?: string; // Associated client document ID if role === 'client'
  partnerId?: string; // Associated partner ID if role === 'partner'
  companyName?: string;
  status?: 'active' | 'pending' | 'inactive' | 'suspended';
  agreementSignedCopyUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export function isInternalStaffRole(role?: UserRole | string | null): boolean {
  if (!role) return false;
  return ['superAdmin', 'admin', 'marketing', 'sales', 'seo', 'editor', 'analyst'].includes(role);
}

export function isAdminRole(role?: UserRole | string | null): boolean {
  if (!role) return false;
  return ['superAdmin', 'admin'].includes(role);
}

export function isClientRole(role?: UserRole | string | null): boolean {
  return role === 'client';
}

export function isBuyer(profile?: UserProfile | null): boolean {
  return profile?.primaryAccountType === 'buyer' || profile?.role === 'buyer';
}

export function isSeller(profile?: UserProfile | null): boolean {
  return profile?.primaryAccountType === 'seller' || profile?.role === 'seller';
}

export function isBroker(profile?: UserProfile | null): boolean {
  return profile?.primaryAccountType === 'broker' || profile?.role === 'broker';
}
