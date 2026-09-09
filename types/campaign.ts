import { IndustryType } from './lead';

export interface Campaign {
  id: string;
  name: string;
  industry: IndustryType;
  platform: 'Google Ads' | 'Meta Ads' | 'LinkedIn Ads' | 'YouTube Ads' | 'Omni-channel';
  clientId?: string;
  clientName?: string;
  landingPageUrl: string;
  budgetMonthly: number;
  spendToDate: number;
  impressions: number;
  clicks: number;
  leadsGenerated: number;
  qualifiedLeads: number;
  appointments: number;
  conversions: number;
  status: 'active' | 'learning' | 'paused' | 'completed';
  startDate: string;
  endDate?: string;
}
