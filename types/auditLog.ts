export type AuditAction =
  | 'lead_assigned'
  | 'lead_reassigned'
  | 'lead_escalated'
  | 'first_response_recorded'
  | 'sla_policy_created'
  | 'sla_policy_updated'
  | 'sla_breached'
  | 'dispute_created'
  | 'dispute_status_changed'
  | 'dispute_resolved'
  | 'dispute_rejected'
  | 'visit_rescheduled'
  | 'visit_cancelled'
  | 'visit_completed'
  | 'visit_no_show'
  | 'consultation_rescheduled'
  | 'consultation_cancelled'
  | 'consultation_completed'
  | 'consultation_no_show'
  | 'partner_status_changed'
  | 'provider_status_changed'
  | 'export_performed';

export type AuditEntityType =
  | 'lead'
  | 'sla_policy'
  | 'dispute'
  | 'site_visit'
  | 'consultation'
  | 'partner'
  | 'export'
  | 'system';

export interface AuditLogEntry {
  id: string;
  actorId: string;
  actorRole: string;
  action: AuditAction;
  entityType: AuditEntityType;
  entityId: string;
  timestamp: string;
  metadata?: Record<string, any>;
}
