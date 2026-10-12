export type LeadEventType = 'call' | 'whatsapp' | 'email' | 'sms' | 'in_person' | 'other';

export type LeadEventStatus = 'attempted' | 'connected' | 'completed' | 'failed' | 'scheduled';

export interface LeadEvent {
  id: string;
  leadId: string;
  type: LeadEventType;
  status: LeadEventStatus;
  actorId: string;
  actorName?: string;
  actorRole: string;
  notes?: string;
  occurredAt: string;
  createdAt: string;
}
