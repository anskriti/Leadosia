export type SiteVisitStatus =
  | 'requested'
  | 'proposed'
  | 'scheduled'
  | 'confirmed'
  | 'rescheduled'
  | 'completed'
  | 'cancelled'
  | 'no_show';

export interface SiteVisit {
  id: string;
  leadId: string;
  matchId?: string;
  buyerRequirementId?: string;
  propertyId: string;
  propertyTitle?: string;
  sellerId?: string;
  sellerName?: string;
  buyerName?: string;
  scheduledAt: string;
  durationMinutes: number;
  status: SiteVisitStatus;
  meetingLocation: string;
  buyerConfirmed: boolean;
  sellerConfirmed: boolean;
  scheduledBy: string;
  rescheduleReason?: string;
  rescheduleHistory?: {
    previousDate: string;
    newDate: string;
    reason?: string;
    rescheduledBy: string;
    rescheduledAt: string;
  }[];
  cancellationReason?: string;
  completionNotes?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
