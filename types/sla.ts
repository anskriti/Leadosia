import { LeadPriority } from './lead';

export type SlaVertical = 'real-estate' | 'ivf' | 'all';

export type SlaStatus = 'on_track' | 'due_soon' | 'breached' | 'completed' | 'paused';

export interface SlaPolicy {
  id: string;
  name: string;
  vertical: SlaVertical;
  leadType?: string;
  priority: LeadPriority | 'low' | 'medium' | 'high' | 'urgent';
  firstResponseMinutes: number; // e.g. 30, 120, 480
  followUpHours: number; // e.g. 24
  visitResponseHours?: number; // e.g. 12
  consultationResponseHours?: number; // e.g. 12
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LeadSlaEvaluation {
  leadId: string;
  policyId?: string;
  policyName: string;
  slaStatus: SlaStatus;
  slaDueAt: string;
  firstResponseAt?: string | null;
  isBreached: boolean;
  isDueSoon: boolean;
  remainingMinutes: number;
}

export const DEFAULT_SLA_POLICIES: SlaPolicy[] = [
  {
    id: 'sla-policy-high',
    name: 'High Priority SLA (30 min)',
    vertical: 'all',
    priority: 'high',
    firstResponseMinutes: 30,
    followUpHours: 12,
    visitResponseHours: 6,
    consultationResponseHours: 6,
    active: true,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'sla-policy-medium',
    name: 'Medium Priority SLA (2 hours)',
    vertical: 'all',
    priority: 'medium',
    firstResponseMinutes: 120,
    followUpHours: 24,
    visitResponseHours: 12,
    consultationResponseHours: 12,
    active: true,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'sla-policy-low',
    name: 'Low Priority SLA (8 hours)',
    vertical: 'all',
    priority: 'low',
    firstResponseMinutes: 480,
    followUpHours: 48,
    visitResponseHours: 24,
    consultationResponseHours: 24,
    active: true,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
];
