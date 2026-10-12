import { AuditAction, AuditEntityType, AuditLogEntry } from '@/types/auditLog';
import { DataService } from '@/lib/firebase/firestore';

/**
 * Centralized audit logging helper for operations layer.
 */
export async function recordAuditEvent(entry: {
  actorId: string;
  actorRole: string;
  action: AuditAction;
  entityType: AuditEntityType;
  entityId: string;
  metadata?: Record<string, any>;
}): Promise<AuditLogEntry> {
  return DataService.createAuditLog(entry);
}
