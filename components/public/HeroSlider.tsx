'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export type IndustryKey = 'real-estate' | 'healthcare' | 'b2b';

export interface SlideItem {
  id: string;
  industryKey: IndustryKey;
  label: string;
  image: string;
  alt: string;
}

export const SLIDES: SlideItem[] = [
  {
    id: 'slider-1',
    industryKey: 'real-estate',
    label: 'Real Estate',
    image: '/sliders/slider-1.jpg',
    alt: 'Luxury real estate modern villa with swimming pool',
  },
  {
    id: 'slider-2',
    industryKey: 'healthcare',
    label: 'Healthcare',
    image: '/sliders/slider-2.jpg',
    alt: 'Modern specialty healthcare hospital and medical center',
  },
  {
    id: 'slider-3',
    industryKey: 'b2b',
    label: 'B2B Enterprise',
    image: '/sliders/slider-3.jpg',
    alt: 'Modern enterprise executive boardroom overlooking city skyline',
  },
];

interface HeroSliderProps {
  activeIndustry?: IndustryKey;
  onIndustryChange?: (industry: IndustryKey) => void;
  autoPlay?: boolean;
  autoplayDuration?: number;
}

export default function HeroSlider({
  activeIndustry = 'real-estate',
  onIndustryChange,
  autoPlay = false,
  autoplayDuration = 5500,
}: HeroSliderProps) {
  const activeIdx = Math.max(
    0,
    SLIDES.findIndex((s) => s.industryKey === activeIndustry)
  );

  const [currentIndex, setCurrentIndex] = useState<number>(activeIdx);
  const [direction, setDirection] = useState<number>(1);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (activeIdx !== currentIndex) {
      setDirection(activeIdx > currentIndex ? 1 : -1);
      setCurrentIndex(activeIdx);
      setProgress(0);
    }
  }, [activeIndustry, activeIdx]);

  useEffect(() => {
    if (!autoPlay || isPaused) {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      return;
    }

    const stepMs = 50;
    const increment = (stepMs / autoplayDuration) * 100;

    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [currentIndex, isPaused, autoplayDuration, autoPlay]);

  const selectSlide = (index: number) => {
    if (index === currentIndex) return;
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    setProgress(0);
    if (onIndustryChange) {
      onIndustryChange(SLIDES[index].industryKey);
    }
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % SLIDES.length;
    setDirection(1);
    setCurrentIndex(nextIndex);
    setProgress(0);
    if (onIndustryChange) {
      onIndustryChange(SLIDES[nextIndex].industryKey);
    }
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + SLIDES.length) % SLIDES.length;
    setDirection(-1);
    setCurrentIndex(prevIndex);
    setProgress(0);
    if (onIndustryChange) {
      onIndustryChange(SLIDES[prevIndex].industryKey);
    }
  };

  const currentSlide = SLIDES[currentIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring', stiffness: 280, damping: 28 },
        opacity: { duration: 0.35 },
      },
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: {
        x: { type: 'spring', stiffness: 280, damping: 28 },
        opacity: { duration: 0.25 },
      },
    }),
  };

  return (
    <div
      className="relative w-full max-w-xl lg:max-w-none mx-auto select-none group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle Ambient Back-Glow */}
      <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-indigo-500/10 blur-xl opacity-70 pointer-events-none -z-10" />

      {/* Distinct Border Frame around the Slider */}
      <div className="p-2 sm:p-2.5 rounded-3xl bg-white/90 backdrop-blur-md border-2 border-slate-300/90 shadow-soft-xl hover:shadow-soft-2xl transition-all duration-300">
        {/* Main Slider Viewport (16:10 Widescreen) */}
        <div className="relative aspect-[16/10] sm:aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentSlide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={currentSlide.image}
                alt={currentSlide.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
                className="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Minimal Previous Button */}
          <button
            onClick={handlePrev}
            aria-label="Previous Slide"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-slate-800 shadow-sm backdrop-blur-sm flex items-center justify-center transition-all hover:scale-105 active:scale-95 border border-slate-200/80 opacity-0 group-hover:opacity-100 sm:opacity-75 sm:group-hover:opacity-100"
          >
            <ChevronLeft className="w-4 h-4 text-slate-700" />
          </button>

          {/* Minimal Next Button */}
          <button
            onClick={handleNext}
            aria-label="Next Slide"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-slate-800 shadow-sm backdrop-blur-sm flex items-center justify-center transition-all hover:scale-105 active:scale-95 border border-slate-200/80 opacity-0 group-hover:opacity-100 sm:opacity-75 sm:group-hover:opacity-100"
          >
            <ChevronRight className="w-4 h-4 text-slate-700" />
          </button>

          {/* Slim Progress Bar at the bottom of the image (only when autoPlay is enabled) */}
          {autoPlay && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20 overflow-hidden z-20">
              <motion.div
                className="h-full bg-blue-600"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
          )}
        </div>
      </div>


      {/* Slim Dot Pagination Indicators below the slider */}
      <div className="mt-3 flex items-center justify-center gap-2">
        {SLIDES.map((slide, idx) => {
          const isCurrent = idx === currentIndex;
          return (
            <button
              key={slide.id}
              onClick={() => selectSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`transition-all duration-300 rounded-full ${
                isCurrent
                  ? 'w-7 h-1.5 bg-blue-600 shadow-xs'
                  : 'w-2 h-1.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
