export type SellerRelationship =
  | 'Owner'
  | 'POA'
  | 'Family Member'
  | 'Other Authorized Representative';

export type SellerVerificationStatus =
  | 'unverified'
  | 'phone_verified'
  | 'kyc_pending'
  | 'verified'
  | 'flagged';

export type SellerAccountStatus = 'active' | 'inactive' | 'archived';

export interface Seller {
  id: string;
  name: string;
  phone: string; // Strictly private - never exposed on public listing pages
  email: string; // Strictly private - never exposed on public listing pages
  otpVerified?: boolean;
  otpTimestamp?: string;
  relationshipToProperty: SellerRelationship;
  relationshipExplanation?: string; // Explanation when Other Authorized Representative is selected
  verificationStatus: SellerVerificationStatus;
  workingWithOtherBroker: boolean;
  otherBrokerReason?: string; // Reason for changing or adding Leadosia
  status: SellerAccountStatus;
  propertyIds: string[]; // Supports multiple properties per seller
  notes?: string; // Private internal notes
  consent?: boolean;
  botField?: string;
  userId?: string;
  createdAt: string;
  updatedAt: string;
}
