import { ConsultationMode } from './ivfProvider';

export type ConsultationStatus =
  | 'requested'
  | 'proposed'
  | 'scheduled'
  | 'confirmed'
  | 'completed'
  | 'cancelled'
  | 'no_show';

/**
 * Lightweight consultation coordination tracking record (Step 21).
 * Strictly logistical coordination only — no diagnostic or medical notes.
 */
export interface ProviderConsultation {
  id: string;
  leadId: string;
  matchId?: string;
  ivfRequirementId?: string;
  ivfProviderId: string;
  providerName: string;
  patientReference: string;
  scheduledAt: string;
  consultationMode: ConsultationMode;
  status: ConsultationStatus;
  scheduledBy: string; // Staff or system identity
  rescheduleReason?: string;
  cancellationReason?: string;
  rescheduleHistory?: {
    previousDate: string;
    newDate: string;
    reason?: string;
    rescheduledBy: string;
    rescheduledAt: string;
  }[];
  notes?: string; // Strictly non-medical logistical notes
  createdAt: string;
  updatedAt: string;
}
