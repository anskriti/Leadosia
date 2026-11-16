'use client';

import React from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

interface BackgroundConfig {
  id: string;
  imageSrc: string;
  badge?: string;
  ambientGlowPrimary: string;
  ambientGlowSecondary: string;
  accentGlow?: string;
  veilGradient: string;
  imageOpacity: string;
}

export default function PageBackground() {
  const pathname = usePathname() || '/';

  // Dynamic photographic architectural backdrop & ambient atmosphere based on current route
  const getConfig = (): BackgroundConfig => {
    // 1. Real Estate Vertical & Properties (/real-estate, /real-estate/*)
    if (pathname.startsWith('/real-estate')) {
      return {
        id: 'real-estate',
        imageSrc: '/images/bg-real-estate.jpg',
        badge: 'VERIFIED REAL ESTATE MARKETPLACE',
        ambientGlowPrimary: 'bg-blue-600/12 top-0 left-1/4 w-[850px] h-[550px]',
        ambientGlowSecondary: 'bg-amber-500/10 top-1/2 right-10 w-[700px] h-[500px]',
        accentGlow: 'bg-cyan-500/8 bottom-20 left-10 w-[600px] h-[450px]',
        veilGradient: 'from-white/70 via-white/40 to-white/90',
        imageOpacity: 'opacity-40',
      };
    }

    // 2. IVF & Healthcare Vertical (/ivf, /ivf/*)
    if (pathname.startsWith('/ivf')) {
      return {
        id: 'healthcare',
        imageSrc: '/sliders/37eaf168-f544-4e8f-a460-910a0f9680b8.png',
        badge: 'HEALTHCARE & FERTILITY MATCHMAKING',
        ambientGlowPrimary: 'bg-teal-600/12 -top-10 left-10 w-[850px] h-[550px]',
        ambientGlowSecondary: 'bg-emerald-500/10 top-1/3 right-10 w-[700px] h-[500px]',
        accentGlow: 'bg-blue-600/8 bottom-10 left-1/3 w-[600px] h-[450px]',
        veilGradient: 'from-white/75 via-white/45 to-white/90',
        imageOpacity: 'opacity-35',
      };
    }

    // 3. Customer Acquisition Services & Infrastructure (/services, /services/*)
    if (pathname.startsWith('/services')) {
      return {
        id: 'services',
        imageSrc: '/images/bg-corporate-towers.jpg',
        badge: 'CUSTOMER ACQUISITION ARCHITECTURE',
        ambientGlowPrimary: 'bg-blue-600/14 -top-10 left-10 w-[850px] h-[600px]',
        ambientGlowSecondary: 'bg-indigo-600/10 top-1/2 right-5 w-[700px] h-[550px]',
        accentGlow: 'bg-cyan-400/10 bottom-10 left-1/3 w-[600px] h-[450px]',
        veilGradient: 'from-white/70 via-white/40 to-white/90',
        imageOpacity: 'opacity-40',
      };
    }

    // 4. Supply & Partner Onboarding (/partners, /partner, /partners/*, /partner/*)
    if (pathname.startsWith('/partners') || pathname.startsWith('/partner')) {
      return {
        id: 'partners',
        imageSrc: '/images/bg-corporate-towers.jpg',
        badge: 'VERIFIED SUPPLY & PARTNER NETWORK',
        ambientGlowPrimary: 'bg-emerald-600/12 -top-10 right-10 w-[850px] h-[550px]',
        ambientGlowSecondary: 'bg-blue-600/12 top-1/3 left-10 w-[700px] h-[500px]',
        accentGlow: 'bg-teal-500/8 bottom-20 right-1/4 w-[600px] h-[450px]',
        veilGradient: 'from-white/70 via-white/40 to-white/90',
        imageOpacity: 'opacity-40',
      };
    }

    // 5. Universal Onboarding & Intake (/get-started, /book-a-call)
    if (pathname.startsWith('/get-started') || pathname.startsWith('/book-a-call')) {
      return {
        id: 'intake',
        imageSrc: '/images/hero-skyline.jpg',
        badge: 'MATCHMAKING INTAKE DESK',
        ambientGlowPrimary: 'bg-blue-600/14 -top-10 left-1/2 -translate-x-1/2 w-[900px] h-[600px]',
        ambientGlowSecondary: 'bg-indigo-600/10 top-1/2 left-5 w-[650px] h-[500px]',
        accentGlow: 'bg-cyan-500/10 bottom-20 right-10 w-[550px] h-[450px]',
        veilGradient: 'from-white/70 via-white/40 to-white/90',
        imageOpacity: 'opacity-38',
      };
    }

    // 6. About, Process, Results, Case Studies (/about, /process, /results, /case-studies)
    if (
      pathname.startsWith('/about') ||
      pathname.startsWith('/process') ||
      pathname.startsWith('/results') ||
      pathname.startsWith('/case-studies')
    ) {
      return {
        id: 'company',
        imageSrc: '/images/about-meeting.jpg',
        badge: 'LEADOSIA GROWTH ARCHITECTS',
        ambientGlowPrimary: 'bg-blue-700/12 -top-10 left-10 w-[850px] h-[550px]',
        ambientGlowSecondary: 'bg-indigo-600/10 top-1/3 right-10 w-[700px] h-[500px]',
        accentGlow: 'bg-cyan-600/8 bottom-20 left-1/3 w-[600px] h-[450px]',
        veilGradient: 'from-white/75 via-white/45 to-white/90',
        imageOpacity: 'opacity-35',
      };
    }

    // 7. Commercial Models & Pricing (/pricing, /growth-audit)
    if (pathname.startsWith('/pricing') || pathname.startsWith('/growth-audit')) {
      return {
        id: 'commercial',
        imageSrc: '/images/bg-corporate-towers.jpg',
        badge: 'COMMERCIAL ENGAGEMENT MODELS',
        ambientGlowPrimary: 'bg-purple-600/12 -top-10 left-10 w-[850px] h-[550px]',
        ambientGlowSecondary: 'bg-blue-600/12 top-1/3 right-10 w-[700px] h-[500px]',
        accentGlow: 'bg-indigo-500/8 bottom-10 left-1/3 w-[550px] h-[450px]',
        veilGradient: 'from-white/70 via-white/40 to-white/90',
        imageOpacity: 'opacity-40',
      };
    }

    // 8. Contact & Communications (/contact)
    if (pathname.startsWith('/contact')) {
      return {
        id: 'contact',
        imageSrc: '/images/hero-skyline.jpg',
        badge: 'KOLKATA HQ // +91 90517 07811',
        ambientGlowPrimary: 'bg-sky-600/14 -top-10 right-1/4 w-[850px] h-[600px]',
        ambientGlowSecondary: 'bg-blue-600/12 top-1/2 left-5 w-[700px] h-[500px]',
        accentGlow: 'bg-cyan-400/8 bottom-20 right-10 w-[600px] h-[450px]',
        veilGradient: 'from-white/70 via-white/40 to-white/90',
        imageOpacity: 'opacity-38',
      };
    }

    // 9. Default Global Backdrop (Home, Resources, FAQs, Legal, etc.)
    return {
      id: 'default',
      imageSrc: '/images/hero-skyline.jpg',
      badge: 'TWO-SIDED VERIFIED MARKETPLACE',
      ambientGlowPrimary: 'bg-blue-600/12 -top-10 left-1/4 w-[850px] h-[550px]',
      ambientGlowSecondary: 'bg-cyan-400/10 top-1/2 right-10 w-[700px] h-[500px]',
      accentGlow: 'bg-indigo-500/8 bottom-10 left-1/3 w-[600px] h-[450px]',
      veilGradient: 'from-white/70 via-white/40 to-white/90',
      imageOpacity: 'opacity-38',
    };
  };

  const config = getConfig();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* 1. Photographic Architectural Backdrop with Smooth Route Transition */}
      <div className="absolute inset-0 transition-opacity duration-700">
        <Image
          key={config.id}
          src={config.imageSrc}
          alt="Leadosia Architectural Atmosphere"
          fill
          priority
          sizes="100vw"
          className={`object-cover object-center ${config.imageOpacity} transition-opacity duration-700`}
        />

        {/* 2. Protective Ambient Veil: Maintains 100% crisp text readability while preserving photographic depth */}
        <div
          className={`absolute inset-0 bg-gradient-to-b ${config.veilGradient} backdrop-blur-[0.5px] transition-all duration-700`}
        />
      </div>

      {/* 3. Subtle Modern Architectural Dot-Grid Matrix */}
      <div className="absolute inset-0 bg-[radial-gradient(#1E4FD8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.038] pointer-events-none" />

      {/* 4. Ambient Colored Lighting Orbs (Adds luminous dynamic life & depth across all pages) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute rounded-full blur-3xl pointer-events-none transition-all duration-1000 animate-ambient-orb-1 ${config.ambientGlowPrimary}`}
        />
        <div
          className={`absolute rounded-full blur-3xl pointer-events-none transition-all duration-1000 animate-ambient-orb-2 ${config.ambientGlowSecondary}`}
        />
        {config.accentGlow && (
          <div
            className={`absolute rounded-full blur-3xl pointer-events-none transition-all duration-1000 animate-ambient-orb-3 ${config.accentGlow}`}
          />
        )}

        {/* Ambient Subtle Luminous Floating Particles */}
        <div className="hidden sm:block absolute top-[20%] left-[15%] w-2 h-2 rounded-full bg-blue-500/30 blur-[1px] animate-particle" style={{ animationDuration: '7s' }} />
        <div className="hidden sm:block absolute top-[40%] right-[12%] w-2.5 h-2.5 rounded-full bg-cyan-400/25 blur-[1px] animate-particle" style={{ animationDuration: '9s', animationDelay: '2s' }} />
        <div className="hidden sm:block absolute top-[65%] left-[25%] w-2 h-2 rounded-full bg-teal-400/25 blur-[1px] animate-particle" style={{ animationDuration: '8s', animationDelay: '3.5s' }} />
        <div className="hidden sm:block absolute top-[80%] right-[22%] w-3 h-3 rounded-full bg-indigo-400/20 blur-[1.5px] animate-particle" style={{ animationDuration: '11s', animationDelay: '1s' }} />
      </div>

      {/* 5. Modernist Architectural Label (Upper Right on Desktop) */}
      {config.badge && (
        <div className="hidden xl:block absolute top-24 right-10 pointer-events-none select-none z-10">
          <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.22em] text-slate-500/70 bg-white/80 border border-slate-200/70 px-3.5 py-1 rounded-full backdrop-blur-md shadow-soft-2xs">
            {config.badge}
          </span>
        </div>
      )}

      {/* 6. Header Clearance Vignette */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white/85 via-white/35 to-transparent pointer-events-none" />

      {/* 7. Footer Clearance Vignette */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/60 to-transparent pointer-events-none" />
    </div>
  );
}
