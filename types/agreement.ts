export type AgreementType =
  | 'exclusive-marketing-resale'
  | 'builder-developer-terms'
  | 'ivf-partner-commercials'
  | 'provider-terms';

export type AgreementPartyType = 'seller' | 'builder' | 'ivf-clinic' | 'provider';

export type AgreementStatus = 'draft' | 'pending_signature' | 'active' | 'expired' | 'terminated';

export interface LegalAgreementRecord {
  id: string;
  agreementType: AgreementType;
  partyType: AgreementPartyType;
  partyId: string; // sellerId or partnerId
  partyName: string;
  partyEmail: string;
  partyPhone: string;
  propertyOrProjectId?: string; // Associated property ID or builder project if applicable

  // Terms definition
  termsVersion: string; // e.g. "v1.2-2026"
  termsTitle: string; // e.g. "Exclusive Marketing and Lead Facilitation Agreement"
  durationMonths?: number;
  startDate?: string;
  endDate?: string;

  // Lifecycle & Technical Audit
  status: AgreementStatus;
  acceptedAt?: string;
  acceptedByIp?: string;
  documentStorageUrl?: string; // Storage path to signed/generated PDF copy
  notes?: string;

  createdAt: string;
  updatedAt: string;
}
