import { Lead } from '@/types/lead';
import { SlaPolicy, SlaStatus, LeadSlaEvaluation, DEFAULT_SLA_POLICIES } from '@/types/sla';

/**
 * Finds the most specific applicable SLA policy for a lead.
 */
export function findApplicablePolicy(lead: Lead, policies: SlaPolicy[] = DEFAULT_SLA_POLICIES): SlaPolicy {
  const activePolicies = policies.filter((p) => p.active);
  if (activePolicies.length === 0) {
    return DEFAULT_SLA_POLICIES[1]; // Fallback to medium
  }

  // 1. Match vertical and priority
  const leadVertical = lead.vertical || lead.industry;
  const leadPriority = lead.leadPriority || 'medium';

  const exactMatch = activePolicies.find(
    (p) =>
      (p.vertical === leadVertical || p.vertical === 'all') &&
      p.priority === leadPriority &&
      (!p.leadType || p.leadType === lead.leadType)
  );

  if (exactMatch) return exactMatch;

  // 2. Match priority on 'all' verticals
  const priorityMatch = activePolicies.find((p) => p.priority === leadPriority);
  if (priorityMatch) return priorityMatch;

  // 3. Match vertical fallback
  const verticalMatch = activePolicies.find((p) => p.vertical === leadVertical);
  if (verticalMatch) return verticalMatch;

  return activePolicies[0];
}

/**
 * Calculates deterministic SLA deadline and remaining minutes for a lead.
 */
export function calculateLeadSla(
  lead: Lead,
  policy?: SlaPolicy,
  nowTime: number = Date.now()
): LeadSlaEvaluation {
  const effectivePolicy = policy || findApplicablePolicy(lead);
  const createdTime = lead.createdAt ? new Date(lead.createdAt).getTime() : nowTime;
  const allowedMs = effectivePolicy.firstResponseMinutes * 60 * 1000;
  const dueTime = createdTime + allowedMs;
  const slaDueAt = new Date(dueTime).toISOString();

  const firstResponseAt = lead.firstResponseAt;
  const hasResponded = Boolean(firstResponseAt);

  // If responded, check if responded before due time
  if (hasResponded) {
    const responseTime = new Date(firstResponseAt!).getTime();
    const isCompletedOnTime = responseTime <= dueTime;
    return {
      leadId: lead.id,
      policyId: effectivePolicy.id,
      policyName: effectivePolicy.name,
      slaStatus: isCompletedOnTime ? 'completed' : 'breached',
      slaDueAt,
      firstResponseAt,
      isBreached: !isCompletedOnTime,
      isDueSoon: false,
      remainingMinutes: 0,
    };
  }

  const remainingMs = dueTime - nowTime;
  const remainingMinutes = Math.round(remainingMs / (60 * 1000));
  const isBreached = nowTime > dueTime;

  // "Due soon" condition: remaining is within 25% of total allowance or <= 30 mins, and not yet breached
  const dueSoonThresholdMs = Math.min(allowedMs * 0.25, 30 * 60 * 1000);
  const isDueSoon = !isBreached && remainingMs <= dueSoonThresholdMs;

  let slaStatus: SlaStatus = 'on_track';
  if (isBreached) {
    slaStatus = 'breached';
  } else if (isDueSoon) {
    slaStatus = 'due_soon';
  }

  return {
    leadId: lead.id,
    policyId: effectivePolicy.id,
    policyName: effectivePolicy.name,
    slaStatus,
    slaDueAt,
    firstResponseAt: null,
    isBreached,
    isDueSoon,
    remainingMinutes,
  };
}

/**
 * Returns the current SLA status of a lead.
 */
export function getSlaStatus(lead: Lead, policy?: SlaPolicy, nowTime: number = Date.now()): SlaStatus {
  return calculateLeadSla(lead, policy, nowTime).slaStatus;
}

/**
 * Checks if a lead has breached its SLA.
 */
export function isSlaBreached(lead: Lead, policy?: SlaPolicy, nowTime: number = Date.now()): boolean {
  return calculateLeadSla(lead, policy, nowTime).isBreached;
}

/**
 * Checks if a lead is due soon.
 */
export function isSlaDueSoon(lead: Lead, policy?: SlaPolicy, nowTime: number = Date.now()): boolean {
  return calculateLeadSla(lead, policy, nowTime).isDueSoon;
}

/**
 * Filters a list of leads to those currently overdue/breached.
 */
export function getOverdueLeads(leads: Lead[], policies: SlaPolicy[] = DEFAULT_SLA_POLICIES): Lead[] {
  const now = Date.now();
  return leads.filter((lead) => isSlaBreached(lead, findApplicablePolicy(lead, policies), now));
}

/**
 * Filters a list of leads to those currently due soon.
 */
export function getDueSoonLeads(leads: Lead[], policies: SlaPolicy[] = DEFAULT_SLA_POLICIES): Lead[] {
  const now = Date.now();
  return leads.filter((lead) => isSlaDueSoon(lead, findApplicablePolicy(lead, policies), now));
}

/**
 * Filters a list of leads that require operational attention (breached OR due soon).
 */
export function getDueLeads(leads: Lead[], policies: SlaPolicy[] = DEFAULT_SLA_POLICIES): Lead[] {
  const now = Date.now();
  return leads.filter((lead) => {
    const evaluation = calculateLeadSla(lead, findApplicablePolicy(lead, policies), now);
    return evaluation.isBreached || evaluation.isDueSoon;
  });
}

/**
 * Batch evaluates SLA for a list of leads.
 */
export function evaluateLeadsSla(
  leads: Lead[],
  policies: SlaPolicy[] = DEFAULT_SLA_POLICIES
): Record<string, LeadSlaEvaluation> {
  const now = Date.now();
  const result: Record<string, LeadSlaEvaluation> = {};
  for (const lead of leads) {
    const policy = findApplicablePolicy(lead, policies);
    result[lead.id] = calculateLeadSla(lead, policy, now);
  }
  return result;
}
