import { SiteVisit } from './siteVisit';
import { ProviderConsultation } from './providerConsultation';

export type CalendarEventType = 'site_visit' | 'ivf_consultation';

export interface RescheduleHistoryEntry {
  previousDate: string;
  newDate: string;
  reason?: string;
  rescheduledBy: string;
  rescheduledAt: string;
}

export interface OperationsCalendarItem {
  id: string;
  type: CalendarEventType;
  vertical: 'real-estate' | 'ivf';
  title: string;
  leadId: string;
  leadReference?: string;
  partyA: string; // Buyer or Patient Reference
  partyB: string; // Seller/Builder or IVF Clinic
  scheduledAt: string;
  status: string; // 'requested' | 'scheduled' | 'rescheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show'
  locationOrMode: string;
  assignedStaff?: string;
  rescheduleReason?: string;
  rescheduleHistory?: RescheduleHistoryEntry[];
  originalVisit?: SiteVisit;
  originalConsultation?: ProviderConsultation;
}
