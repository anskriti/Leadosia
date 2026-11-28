'use client';

import React from 'react';
import { ShieldCheck, FileCheck2, CheckCircle2 } from 'lucide-react';

export interface TieredBadgeProps {
  sellerConfirmed?: boolean | null;
  documentsSeen?: boolean | null;
  visitedByLeadoosia?: boolean | null;
  tier?: string | null;
  size?: 'sm' | 'md';
  className?: string;
}

export default function TieredBadge({
  sellerConfirmed,
  documentsSeen,
  visitedByLeadoosia,
  tier,
  size = 'sm',
  className = '',
}: TieredBadgeProps) {
  const badges: React.ReactNode[] = [];
  const normalizedTier = tier?.toLowerCase();

  // 1. Seller Confirmed
  if (
    sellerConfirmed === true ||
    normalizedTier === 'seller-confirmed' ||
    normalizedTier === 'tier-3'
  ) {
    badges.push(
      <span
        key="seller-confirmed"
        title="Availability and price confirmed directly with the seller."
        className={`inline-flex items-center gap-1 font-semibold rounded-full border bg-blue-50 text-blue-800 border-blue-200 shadow-soft-xs ${
          size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
        } ${className}`}
      >
        <CheckCircle2 className={size === 'sm' ? 'w-3 h-3 text-blue-600' : 'w-3.5 h-3.5 text-blue-600'} />
        <span>Seller Confirmed</span>
      </span>
    );
  }

  // 2. Documents Seen
  if (
    documentsSeen === true ||
    normalizedTier === 'documents-seen' ||
    normalizedTier === 'tier-2'
  ) {
    badges.push(
      <span
        key="documents-seen"
        title="Key property documents inspected by our verification desk."
        className={`inline-flex items-center gap-1 font-semibold rounded-full border bg-emerald-50 text-emerald-800 border-emerald-200 shadow-soft-xs ${
          size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
        } ${className}`}
      >
        <FileCheck2 className={size === 'sm' ? 'w-3 h-3 text-emerald-600' : 'w-3.5 h-3.5 text-emerald-600'} />
        <span>Documents Seen</span>
      </span>
    );
  }

  // 3. Visited by Leadoosia
  if (
    visitedByLeadoosia === true ||
    normalizedTier === 'visited-by-leadoosia' ||
    normalizedTier === 'tier-1'
  ) {
    badges.push(
      <span
        key="visited-by-leadoosia"
        title="Property premises visited by a Leadoosia representative."
        className={`inline-flex items-center gap-1 font-semibold rounded-full border bg-purple-50 text-purple-800 border-purple-200 shadow-soft-xs ${
          size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
        } ${className}`}
      >
        <ShieldCheck className={size === 'sm' ? 'w-3 h-3 text-purple-600' : 'w-3.5 h-3.5 text-purple-600'} />
        <span>Visited by Leadoosia</span>
      </span>
    );
  }

  if (badges.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {badges}
    </div>
  );
}
