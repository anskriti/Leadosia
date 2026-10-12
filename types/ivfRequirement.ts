import { ConsultationMode, SupportedLanguage } from './ivfProvider';

export type IvfRequirementStatus =
  | 'submitted'
  | 'under-review'
  | 'active'
  | 'matched'
  | 'consultation-scheduled'
  | 'closed';

/**
 * Confidential patient requirement record.
 * Contains only stated preferences and non-medical logistical criteria.
 * Detailed diagnostic and intimate clinical history is strictly excluded.
 */
export interface IvfRequirement {
  id: string;
  leadId?: string;
  patientReference: string; // Anonymous patient reference code (e.g. "PT-9421")
  patientName: string; // Confidential
  phone: string; // Confidential, masked by default
  email: string; // Confidential, masked by default
  cityPreference: string;
  preferredLocations?: string[];
  serviceInterest: string; // from IVF_SERVICES or stated interest
  treatmentInterest?: string;
  consultationMode: ConsultationMode;
  preferredLanguage: SupportedLanguage | string;
  budgetRange?: string;
  timeline?: 'Immediate' | 'Within 1-3 Months' | '3-6 Months' | 'Exploring';
  ageRangeOptional?: string;
  donorProgramInterestOptional?: boolean;
  insuranceInterestOptional?: boolean;
  additionalPreferences?: string;
  status: IvfRequirementStatus;
  createdAt: string;
  updatedAt: string;
}
