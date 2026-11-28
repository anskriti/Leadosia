'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Building2,
  HeartHandshake,
  CheckCircle2,
} from 'lucide-react';

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  objectPosition: string;
  category: string;
  categoryIcon: 'building' | 'heart' | 'shield';
  title: string;
  subtitle: string;
  tag: string;
  link: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-villa',
    image: '/sliders/b0e068dc-bf47-4942-88a6-c594926104e2.png',
    alt: 'Luxury verified architectural villa with warm evening illumination and private gate',
    objectPosition: 'center 40%',
    category: 'Kolkata Resale Property',
    categoryIcon: 'building',
    title: 'Find Your Resale Flat in Kolkata',
    subtitle: 'Confirmed Availability & Verified Ownership Details',
    tag: 'Seller Confirmed',
    link: '/real-estate/properties',
  },
  {
    id: 'slide-township',
    image: '/sliders/98f1321b-1bdc-423c-8e59-0499f091a44c.png',
    alt: 'Curated gated residential enclave with landscaped central boulevard and evening sunset',
    objectPosition: 'center 40%',
    category: 'Independent Houses & Apartments',
    categoryIcon: 'building',
    title: 'Homes in Top Kolkata Localities',
    subtitle: 'Salt Lake, Newtown, South Kolkata & Gated Societies',
    tag: 'Documents Checked',
    link: '/real-estate/buy',
  },
  {
    id: 'slide-fertility',
    image: '/sliders/37eaf168-f544-4e8f-a460-910a0f9680b8.png',
    alt: 'Certified fertility specialist doctor consulting with couple in modern clinic center',
    objectPosition: 'center 26%',
    category: 'Healthcare & Fertility',
    categoryIcon: 'heart',
    title: 'Connect With Confidence',
    subtitle: 'Audited IVF Clinics & Specialist Matching',
    tag: 'Credentialed Medical Partner',
    link: '/get-started',
  },
];

interface HeroSliderProps {
  autoPlay?: boolean;
  autoplayDuration?: number;
  className?: string;
}

export default function HeroSlider({
  autoPlay = true,
  autoplayDuration = 4500,
  className = '',
}: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const touchStartXRef = useRef<number | null>(null);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    setProgress(0);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setProgress(0);
  }, []);

  const handleSelect = (idx: number) => {
    if (idx === currentIndex) return;
    setCurrentIndex(idx);
    setProgress(0);
  };

  // Autoplay and progress bar interval
  useEffect(() => {
    if (!autoPlay || isPaused) return;

    const intervalStep = 50; // Update every 50ms for smooth progress animation
    const increment = (intervalStep / autoplayDuration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + increment;
      });
    }, intervalStep);

    return () => clearInterval(timer);
  }, [autoPlay, isPaused, autoplayDuration, handleNext]);

  // Touch swipe support for tablet and mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;

    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartXRef.current = null;
  };

  const currentSlide = HERO_SLIDES[currentIndex];

  return (
    <div
      className={`relative w-full max-w-2xl mx-auto select-none group ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Leadosia Featured Verified Matches"
    >
      {/* 1. Restrained Ambient Blue Glow behind the slider */}
      <div className="absolute -inset-3 sm:-inset-4 rounded-[32px] bg-gradient-to-tr from-blue-600/20 via-indigo-500/15 to-cyan-400/20 blur-2xl opacity-70 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none -z-10" />

      {/* 2. Outer Glass Frame with rounded corners & refined shadows */}
      <div className="relative p-2 sm:p-2.5 rounded-[26px] sm:rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-[0_16px_40px_rgba(15,23,42,0.08),0_4px_16px_rgba(30,79,216,0.06)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.12),0_6px_22px_rgba(30,79,216,0.1)] transition-all duration-500">
        
        {/* 3. Main Slider Viewport (aspect-ratio tailored for photography balance) */}
        <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] xl:aspect-[16/11] w-full rounded-[18px] sm:rounded-2xl overflow-hidden bg-slate-950">
          
          {/* Continuous smooth crossfade & Ken Burns subtle zoom transition */}
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <motion.div
                key={slide.id}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1.05 : 1.0,
                  zIndex: isActive ? 10 : 1,
                }}
                transition={{
                  opacity: { duration: 0.9, ease: 'easeInOut' },
                  scale: { duration: 5.5, ease: 'easeOut' },
                }}
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden={!isActive}
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  className="object-cover"
                  style={{ objectPosition: slide.objectPosition }}
                />

                {/* Tasteful subtle gradient overlays for contrast & photographic richness */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/30 via-transparent to-transparent pointer-events-none" />
              </motion.div>
            );
          })}

          {/* Top-Right Category Pill */}
          <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id + '-cat'}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/70 hover:bg-slate-900/80 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold shadow-md tracking-wide"
              >
                {currentSlide.categoryIcon === 'building' ? (
                  <Building2 className="w-3.5 h-3.5 text-blue-300" />
                ) : (
                  <HeartHandshake className="w-3.5 h-3.5 text-rose-300" />
                )}
                <span>{currentSlide.category}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom-Left Floating Glass Label */}
          <div className="absolute bottom-4 left-4 right-16 sm:bottom-5 sm:left-5 sm:right-20 z-20 pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id + '-label'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="inline-block max-w-full"
              >
                <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-950/70 backdrop-blur-md border border-white/20 shadow-xl space-y-1">
                  {/* Verified Tag */}
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-blue-300 tracking-wide uppercase">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>{currentSlide.tag}</span>
                  </div>

                  {/* Main Title ("Find a Place to Call Home" or "Connect With Confidence") */}
                  <div className="text-xs sm:text-sm font-bold font-heading text-white tracking-tight leading-snug drop-shadow-xs">
                    {currentSlide.title}
                  </div>

                  {/* Subtitle / context description */}
                  <div className="text-[11px] sm:text-xs text-slate-200/90 leading-tight truncate drop-shadow-2xs">
                    {currentSlide.subtitle}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Refined Circular Previous Button */}
          <button
            onClick={handlePrev}
            aria-label="Previous photo slide"
            className="absolute left-2.5 sm:left-3.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/85 hover:bg-white text-slate-800 shadow-[0_4px_14px_rgba(0,0,0,0.18)] backdrop-blur-md border border-white/70 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 group/btn focus:outline-none focus:ring-2 focus:ring-blue-500/60 opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700 group-hover/btn:text-blue-600 transition-colors" />
          </button>

          {/* Refined Circular Next Button */}
          <button
            onClick={handleNext}
            aria-label="Next photo slide"
            className="absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/85 hover:bg-white text-slate-800 shadow-[0_4px_14px_rgba(0,0,0,0.18)] backdrop-blur-md border border-white/70 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 group/btn focus:outline-none focus:ring-2 focus:ring-blue-500/60 opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700 group-hover/btn:text-blue-600 transition-colors" />
          </button>

          {/* Autoplay Hairline Progress Bar */}
          {autoPlay && (
            <div
              className="absolute bottom-0 left-0 right-0 h-1 bg-black/30 backdrop-blur-xs overflow-hidden z-30"
              aria-hidden="true"
            >
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-blue-400 to-indigo-500 transition-all duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
      </div>

      {/* 4. Elegant Slide Indicators below the slider */}
      <div className="mt-3 sm:mt-3.5 flex items-center justify-between px-2">
        {/* Dot / Pill Indicators */}
        <div className="flex items-center gap-2" role="tablist" aria-label="Slider Pagination">
          {HERO_SLIDES.map((slide, idx) => {
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={slide.id}
                onClick={() => handleSelect(idx)}
                role="tab"
                aria-selected={isCurrent}
                aria-label={`View ${slide.title} (${slide.subtitle})`}
                className={`transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500/40 ${
                  isCurrent
                    ? 'w-7 sm:w-8 h-2 bg-blue-600 shadow-[0_2px_8px_rgba(30,79,216,0.35)]'
                    : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            );
          })}
        </div>

        {/* Counter & Pause Hint */}
        <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
          <span className="text-blue-600 font-bold">{currentIndex + 1}</span>
          <span>/</span>
          <span>{HERO_SLIDES.length}</span>
          {isPaused && (
            <span className="ml-1 text-[10px] text-blue-500/80 font-medium px-1.5 py-0.2 rounded bg-blue-50 border border-blue-100">
              Paused
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
