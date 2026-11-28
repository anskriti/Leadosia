'use client';

import React from 'react';
import { ShieldCheck, FileCheck2, CheckCircle2 } from 'lucide-react';

export interface TieredBadgeProps {
  tier?: 'tier-1' | 'tier-2' | 'tier-3' | string | null;
  size?: 'sm' | 'md';
  className?: string;
}

export default function TieredBadge({ tier, size = 'sm', className = '' }: TieredBadgeProps) {
  // Only render if a real tier data field is present; never render mock/fabricated badges
  if (!tier) {
    return null;
  }

  const normalized = tier.toLowerCase();

  if (normalized === 'tier-1' || normalized === 'title-deeds-checked') {
    return (
      <span
        title="Title deeds and primary conveyance documents have been reviewed."
        className={`inline-flex items-center gap-1 font-semibold rounded-full border bg-emerald-50 text-emerald-800 border-emerald-200 shadow-soft-xs ${
          size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
        } ${className}`}
      >
        <ShieldCheck className={size === 'sm' ? 'w-3 h-3 text-emerald-600' : 'w-3.5 h-3.5 text-emerald-600'} />
        <span>Title Deeds Checked</span>
      </span>
    );
  }

  if (normalized === 'tier-2' || normalized === 'ownership-checked') {
    return (
      <span
        title="Basic ownership records and identity details have been inspected."
        className={`inline-flex items-center gap-1 font-semibold rounded-full border bg-blue-50 text-blue-800 border-blue-200 shadow-soft-xs ${
          size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
        } ${className}`}
      >
        <FileCheck2 className={size === 'sm' ? 'w-3 h-3 text-blue-600' : 'w-3.5 h-3.5 text-blue-600'} />
        <span>Ownership Checked</span>
      </span>
    );
  }

  if (normalized === 'tier-3' || normalized === 'seller-confirmed') {
    return (
      <span
        title="Property availability and core details confirmed directly with the seller."
        className={`inline-flex items-center gap-1 font-semibold rounded-full border bg-indigo-50 text-indigo-800 border-indigo-200 shadow-soft-xs ${
          size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
        } ${className}`}
      >
        <CheckCircle2 className={size === 'sm' ? 'w-3 h-3 text-indigo-600' : 'w-3.5 h-3.5 text-indigo-600'} />
        <span>Seller Confirmed</span>
      </span>
    );
  }

  return null;
}
