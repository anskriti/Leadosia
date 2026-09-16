'use client';

import React from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

interface BackgroundConfig {
  id: string;
  imageSrc: string;
  veilColor: string;
  gradientFade: string;
  ambientGlowPrimary: string;
  ambientGlowSecondary: string;
  accentGlow?: string;
  badge?: string;
}

export default function PageBackground() {
  const pathname = usePathname() || '/';

  // Determine classy photographic architectural backdrop and mood based on route
  const getConfig = (): BackgroundConfig => {
    // 1. Home (Hero has its own embedded skyline, but we provide ambient coverage for the rest of page)
    if (pathname === '/') {
      return {
        id: 'home',
        imageSrc: '/images/hero-skyline.jpg',
        veilColor: 'bg-white/55 backdrop-blur-[0.5px]',
        gradientFade: 'from-white/40 via-white/20 to-white/95',
        ambientGlowPrimary: 'bg-blue-600/12 top-0 left-1/4 w-[800px] h-[550px]',
        ambientGlowSecondary: 'bg-cyan-400/10 top-1/2 right-10 w-[650px] h-[500px]',
      };
    }

    // 2. Services (/services, /services/*)
    if (pathname.startsWith('/services')) {
      return {
        id: 'services',
        imageSrc: '/images/bg-corporate-towers.jpg',
        veilColor: 'bg-white/62 backdrop-blur-[0.8px]',
        gradientFade: 'from-white/50 via-white/25 to-white/95',
        ambientGlowPrimary: 'bg-blue-600/15 -top-10 left-10 w-[850px] h-[600px]',
        ambientGlowSecondary: 'bg-indigo-600/12 top-1/2 right-5 w-[700px] h-[550px]',
        accentGlow: 'bg-cyan-500/10 bottom-10 left-1/3 w-[600px] h-[450px]',
        badge: 'ENGINEERING & CRO ARCHITECTURE',
      };
    }

    // 3. Industries & Verticals
    if (pathname.startsWith('/industries')) {
      if (pathname.includes('real-estate')) {
        return {
          id: 'industries-real-estate',
          imageSrc: '/images/bg-real-estate.jpg',
          veilColor: 'bg-white/60 backdrop-blur-[0.8px]',
          gradientFade: 'from-white/45 via-white/25 to-white/95',
          ambientGlowPrimary: 'bg-amber-500/15 -top-10 right-10 w-[850px] h-[600px]',
          ambientGlowSecondary: 'bg-blue-600/10 top-1/3 left-5 w-[700px] h-[500px]',
          accentGlow: 'bg-yellow-500/10 bottom-20 right-10 w-[550px] h-[450px]',
          badge: 'LUXURY PROPERTY ACQUISITION',
        };
      }
      if (pathname.includes('healthcare')) {
        return {
          id: 'industries-healthcare',
          imageSrc: '/images/bg-corporate-towers.jpg',
          veilColor: 'bg-white/62 backdrop-blur-[0.8px]',
          gradientFade: 'from-white/45 via-white/25 to-white/95',
          ambientGlowPrimary: 'bg-emerald-600/14 -top-10 left-10 w-[850px] h-[550px]',
          ambientGlowSecondary: 'bg-teal-500/12 top-1/3 right-5 w-[700px] h-[500px]',
          badge: 'CLINICAL PATIENT ACQUISITION',
        };
      }
      if (pathname.includes('b2b')) {
        return {
          id: 'industries-b2b',
          imageSrc: '/images/bg-corporate-towers.jpg',
          veilColor: 'bg-white/62 backdrop-blur-[0.8px]',
          gradientFade: 'from-white/45 via-white/25 to-white/95',
          ambientGlowPrimary: 'bg-purple-600/14 -top-10 right-10 w-[850px] h-[550px]',
          ambientGlowSecondary: 'bg-indigo-600/12 top-1/3 left-5 w-[700px] h-[500px]',
          badge: 'ENTERPRISE B2B DEMAND ENGINE',
        };
      }
      // General Industries Hub
      return {
        id: 'industries-hub',
        imageSrc: '/images/hero-skyline.jpg',
        veilColor: 'bg-white/60 backdrop-blur-[0.8px]',
        gradientFade: 'from-white/45 via-white/25 to-white/95',
        ambientGlowPrimary: 'bg-blue-600/14 -top-10 left-10 w-[850px] h-[550px]',
        ambientGlowSecondary: 'bg-cyan-500/12 top-1/3 right-10 w-[700px] h-[500px]',
        badge: 'SPECIALIZED INDUSTRY VERTICALS',
      };
    }

    // 4. Results
    if (pathname.startsWith('/results')) {
      return {
        id: 'results',
        imageSrc: '/images/hero-skyline.jpg',
        veilColor: 'bg-white/60 backdrop-blur-[0.8px]',
        gradientFade: 'from-white/45 via-white/25 to-white/95',
        ambientGlowPrimary: 'bg-emerald-600/15 -top-10 left-1/3 w-[850px] h-[550px]',
        ambientGlowSecondary: 'bg-blue-600/12 top-1/2 right-10 w-[700px] h-[500px]',
        badge: 'DELIVERY STANDARDS & BENCHMARKS',
      };
    }

    // 5. Process
    if (pathname.startsWith('/process')) {
      return {
        id: 'process',
        imageSrc: '/images/bg-corporate-towers.jpg',
        veilColor: 'bg-white/62 backdrop-blur-[0.8px]',
        gradientFade: 'from-white/45 via-white/25 to-white/95',
        ambientGlowPrimary: 'bg-cyan-600/14 -top-10 right-10 w-[850px] h-[550px]',
        ambientGlowSecondary: 'bg-blue-600/12 top-1/3 left-10 w-[700px] h-[500px]',
        badge: '6-STEP ACQUISITION ARCHITECTURE',
      };
    }

    // 6. About
    if (pathname.startsWith('/about')) {
      return {
        id: 'about',
        imageSrc: '/images/hero-skyline.jpg',
        veilColor: 'bg-white/60 backdrop-blur-[0.8px]',
        gradientFade: 'from-white/45 via-white/25 to-white/95',
        ambientGlowPrimary: 'bg-blue-700/14 -top-10 left-10 w-[850px] h-[550px]',
        ambientGlowSecondary: 'bg-slate-500/12 top-1/3 right-10 w-[700px] h-[500px]',
        badge: 'LEADOSIA GROWTH ARCHITECTS',
      };
    }

    // 7. Contact
    if (pathname.startsWith('/contact')) {
      return {
        id: 'contact',
        imageSrc: '/images/hero-skyline.jpg',
        veilColor: 'bg-white/60 backdrop-blur-[0.8px]',
        gradientFade: 'from-white/45 via-white/25 to-white/95',
        ambientGlowPrimary: 'bg-sky-600/15 -top-10 right-1/4 w-[850px] h-[600px]',
        ambientGlowSecondary: 'bg-blue-600/12 top-1/2 left-5 w-[700px] h-[500px]',
        badge: 'KOLKATA HQ // +91 90517 07811',
      };
    }

    // 8. Book a Call
    if (pathname.startsWith('/book-a-call')) {
      return {
        id: 'book-a-call',
        imageSrc: '/images/bg-corporate-towers.jpg',
        veilColor: 'bg-white/62 backdrop-blur-[0.8px]',
        gradientFade: 'from-white/45 via-white/25 to-white/95',
        ambientGlowPrimary: 'bg-blue-600/15 -top-10 left-1/2 -translate-x-1/2 w-[900px] h-[600px]',
        ambientGlowSecondary: 'bg-indigo-600/12 top-1/2 left-5 w-[650px] h-[500px]',
        badge: 'EXECUTIVE STRATEGY SESSION',
      };
    }

    // 9. Pricing & Growth Audit
    if (pathname.startsWith('/pricing') || pathname.startsWith('/growth-audit')) {
      return {
        id: 'commercial',
        imageSrc: '/images/bg-corporate-towers.jpg',
        veilColor: 'bg-white/62 backdrop-blur-[0.8px]',
        gradientFade: 'from-white/45 via-white/25 to-white/95',
        ambientGlowPrimary: 'bg-purple-600/14 -top-10 left-10 w-[850px] h-[550px]',
        ambientGlowSecondary: 'bg-blue-600/12 top-1/3 right-10 w-[700px] h-[500px]',
        badge: 'COMMERCIAL HYBRID ENGAGEMENT',
      };
    }

    // Default Fallback
    return {
      id: 'default',
      imageSrc: '/images/hero-skyline.jpg',
      veilColor: 'bg-white/60 backdrop-blur-[0.8px]',
      gradientFade: 'from-white/45 via-white/25 to-white/95',
      ambientGlowPrimary: 'bg-blue-600/12 -top-10 left-1/3 w-[800px] h-[500px]',
      ambientGlowSecondary: 'bg-indigo-600/10 top-1/2 right-10 w-[650px] h-[450px]',
    };
  };

  const config = getConfig();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* 1. Classy Photographic Architectural Skyline Image (Matching the Hero Section) */}
      <div className="absolute inset-0 transition-opacity duration-700">
        <Image
          src={config.imageSrc}
          alt="Modern Corporate Architectural Skyline"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* 2. Light Luxury Protective Veil: Keeps the beautiful architectural glass visible while maintaining 100% crisp text contrast */}
        <div className={`absolute inset-0 ${config.veilColor} transition-all duration-700`} />

        {/* 3. Smooth Depth Gradient Fade */}
        <div
          className={`absolute inset-0 bg-gradient-to-b ${config.gradientFade} transition-all duration-700`}
        />
      </div>

      {/* 4. Elegant Subtle Dot Matrix (Exact same as hero section for cohesive corporate feel) */}
      <div className="absolute inset-0 bg-[radial-gradient(#1E4FD8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.035] pointer-events-none" />

      {/* 5. Ambient Architectural Lighting (Soft, Executive Atmosphere) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute rounded-full blur-3xl pointer-events-none transition-all duration-1000 ${config.ambientGlowPrimary}`}
        />
        <div
          className={`absolute rounded-full blur-3xl pointer-events-none transition-all duration-1000 ${config.ambientGlowSecondary}`}
        />
        {config.accentGlow && (
          <div
            className={`absolute rounded-full blur-3xl pointer-events-none transition-all duration-1000 ${config.accentGlow}`}
          />
        )}
      </div>

      {/* 6. Subtle Modernist Architectural Label (Upper Right, Discreete) */}
      {config.badge && (
        <div className="hidden lg:block absolute top-24 right-10 pointer-events-none select-none">
          <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.25em] text-slate-500/60 bg-white/70 border border-slate-200/60 px-3.5 py-1 rounded-full backdrop-blur-sm shadow-soft-xs">
            {config.badge}
          </span>
        </div>
      )}

      {/* 7. Header Clearance Vignette */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white/90 via-white/40 to-transparent pointer-events-none" />

      {/* 8. Footer Transition Vignette */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/60 to-transparent pointer-events-none" />
    </div>
  );
}
