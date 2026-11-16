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
  | 'user';

export type AccountType = 'buyer' | 'seller';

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

export interface OnboardingProgress {
  buyerCompleted?: boolean;
  sellerCompleted?: boolean;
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
  emailVerified?: boolean;
  authProvider?: 'password' | 'google.com' | string;
  clientId?: string; // Associated client document ID if role === 'client'
  partnerId?: string; // Associated partner ID if role === 'partner'
  companyName?: string;
  status?: 'active' | 'inactive' | 'suspended';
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
