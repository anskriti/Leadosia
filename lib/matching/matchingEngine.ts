import { Lead } from '@/types/lead';
import { Client } from '@/types/client';

export interface ClientMatchResult {
  client: Client;
  matchScore: number; // 0 - 100
  reasons: string[];
  capacityAvailable: boolean;
}

export function matchLeadToClients(lead: Lead, clients: Client[]): ClientMatchResult[] {
  const matches: ClientMatchResult[] = [];

  for (const client of clients) {
    if (client.status !== 'active') continue;

    let score = 0;
    const reasons: string[] = [];

    // 1. Industry match (Mandatory 40 points)
    const isIndustryMatch =
      client.industry === lead.industry ||
      (client.industry === 'healthcare' && lead.industry === 'ivf-fertility') ||
      (client.industry === 'b2b' && lead.industry === 'study-abroad-events');

    if (isIndustryMatch) {
      score += 40;
      reasons.push(`Industry aligned: ${lead.industry.toUpperCase()}`);
    } else {
      // Different industry -> skip or very low
      continue;
    }

    // 2. Location match (25 points)
    const leadLoc = (lead.location || '').toLowerCase();
    const clientLoc = (client.location || '').toLowerCase();
    const targetLocs = (client.targetCriteria.targetLocations || []).map((l) => l.toLowerCase());

    if (
      targetLocs.some((tl) => leadLoc.includes(tl) || tl.includes(leadLoc)) ||
      clientLoc.includes(leadLoc) ||
      leadLoc.includes(clientLoc) ||
      !leadLoc
    ) {
      score += 25;
      reasons.push(`Geographic target match (${lead.location || 'Metropolitan'})`);
    } else {
      score += 10;
      reasons.push('Regional proximity match');
    }

    // 3. Lead Type preference (15 points)
    if (
      client.targetCriteria.preferredLeadTypes &&
      client.targetCriteria.preferredLeadTypes.includes(lead.leadType)
    ) {
      score += 15;
      reasons.push(`Preferred channel format: ${lead.leadType}`);
    } else {
      score += 10;
    }

    // 4. Capacity Check (10 points)
    const capacityAvailable = client.leadsDeliveredCount < client.monthlyCapacity;
    if (capacityAvailable) {
      score += 10;
      reasons.push(`Client active capacity available (${client.monthlyCapacity - client.leadsDeliveredCount} slots remaining)`);
    } else {
      reasons.push('Notice: Client nearing monthly target capacity');
    }

    // 5. Lead Quality Factor (10 points)
    if (lead.score >= 75) {
      score += 10;
      reasons.push('High intent lead priority allocation');
    } else {
      score += 5;
    }

    const finalMatchScore = Math.min(100, Math.max(20, score));

    matches.push({
      client,
      matchScore: finalMatchScore,
      reasons,
      capacityAvailable,
    });
  }

  // Sort highest match score first
  return matches.sort((a, b) => b.matchScore - a.matchScore);
}
