import React from 'react';
import Image from 'next/image';

interface BrandLogoProps {
  variant?: 'full' | 'stacked' | 'horizontal' | 'mark';
  theme?: 'light' | 'dark';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function BrandLogo({
  variant = 'full',
  theme = 'light',
  className = '',
  size = 'md',
}: BrandLogoProps) {
  // Dimensions for Stacked Logo (Aspect Ratio: 880 / 590 ~= 1.492)
  const stackedH =
    size === 'sm' ? 42 : size === 'lg' ? 70 : size === 'xl' ? 96 : 52;
  const stackedW = Math.round(stackedH * (880 / 590));

  // Dimensions for Horizontal Lockup (Aspect Ratio: 935 / 160 ~= 5.84)
  const horizH =
    size === 'sm' ? 32 : size === 'lg' ? 46 : size === 'xl' ? 56 : 38;
  const horizW = Math.round(horizH * (935 / 160));

  // Mark square size
  const markSize =
    size === 'sm' ? 32 : size === 'lg' ? 44 : size === 'xl' ? 56 : 38;

  // Mark variant (just the top LA monogram)
  if (variant === 'mark') {
    return (
      <div
        className={`relative inline-flex items-center justify-center rounded-xl overflow-hidden flex-shrink-0 transition-transform duration-200 group-hover:scale-105 ${
          theme === 'dark'
            ? 'bg-white shadow-soft-sm p-1'
            : 'bg-white shadow-soft-xs border border-slate-100 p-1'
        } ${className}`}
        style={{ width: markSize + 6, height: markSize + 6 }}
      >
        <Image
          src="/images/logo-mark.png"
          alt="Leadoosia mark"
          width={markSize}
          height={markSize}
          className="object-contain"
          priority
        />
      </div>
    );
  }

  // Horizontal variant (if explicitly requested)
  if (variant === 'horizontal') {
    return (
      <div
        className={`relative inline-flex items-center group transition-transform duration-200 group-hover:scale-[1.02] ${
          theme === 'dark'
            ? 'bg-white rounded-xl px-2.5 py-1.5 shadow-soft-sm'
            : ''
        } ${className}`}
      >
        <Image
          src="/images/logo-horizontal.png"
          alt="Leadoosia"
          width={horizW}
          height={horizH}
          className="object-contain"
          priority
        />
      </div>
    );
  }

  // Default / Stacked Variant: LA Monogram with name written below
  return (
    <div
      className={`relative inline-flex items-center justify-center group transition-transform duration-200 group-hover:scale-[1.02] ${
        theme === 'dark'
          ? 'bg-white rounded-2xl p-2.5 shadow-soft-sm'
          : ''
      } ${className}`}
    >
      <Image
        src="/images/logo-full-transparent.png"
        alt="Leadoosia - Lead Today. Grow Tomorrow."
        width={stackedW}
        height={stackedH}
        className="object-contain"
        priority
      />
    </div>
  );
}
