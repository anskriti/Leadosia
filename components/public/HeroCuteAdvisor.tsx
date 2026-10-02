'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  PhoneCall,
  Sparkles,
  Star,
  CheckCircle2,
  Heart,
  TrendingUp,
  Volume2,
  Building,
  Flame,
} from 'lucide-react';

const CUTE_SPEECHES = [
  { text: 'Filtering unqualified clicks to deliver real buyers! 📞', tag: '✨ High Intent' },
  { text: 'Bot filtering active — protecting your sales team time! 🛡️', tag: '🚫 Zero Spam' },
  { text: 'Lead qualification engine scoring incoming traffic! 🏡', tag: '⭐ Intent Scoring' },
  { text: 'Delivering sales-ready inquiries directly to your CRM! 🎁', tag: '🚀 Sales Ready' },
];

export default function HeroCuteAdvisor() {
  const [speechIndex, setSpeechIndex] = useState(0);
  const [isRinging, setIsRinging] = useState(true);
  const [tapCount, setTapCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSpeechIndex((prev) => (prev + 1) % CUTE_SPEECHES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleTap = () => {
    setTapCount((prev) => prev + 1);
    try {
      confetti({
        particleCount: 35,
        spread: 60,
        origin: { x: 0.35, y: 0.5 },
        colors: ['#3B82F6', '#10B981', '#F59E0B', '#EC4899'],
      });
    } catch (e) {}
  };

  const currentSpeech = CUTE_SPEECHES[speechIndex];

  return (
    <div className="relative w-full max-w-sm sm:max-w-md mx-auto select-none">
      {/* Soft Ambient Pastel Glows */}
      <div className="absolute -top-6 -left-6 w-60 h-60 bg-blue-400/25 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute -bottom-6 -right-6 w-60 h-60 bg-amber-300/25 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-pink-400/15 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Interactive Speech Bubble Above */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-30 mb-3 sm:mb-4 mx-auto max-w-[320px] sm:max-w-[340px]"
      >
        <div className="bg-white/95 backdrop-blur-xl border-2 border-blue-200/80 rounded-2xl p-3 sm:p-3.5 shadow-soft-lg relative">
          {/* Tag pill */}
          <div className="flex items-center justify-between mb-1.5">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
              <Sparkles className="w-3 h-3 text-blue-500" />
              {currentSpeech.tag}
            </span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
          </div>

          {/* Animated Message Text */}
          <AnimatePresence mode="wait">
            <motion.p
              key={currentSpeech.text}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.25 }}
              className="text-xs sm:text-sm font-bold text-slate-800 leading-snug font-heading"
            >
              {currentSpeech.text}
            </motion.p>
          </AnimatePresence>

          {/* Speech bubble pointer */}
          <div className="absolute -bottom-2 left-10 w-4 h-4 bg-white border-r-2 border-b-2 border-blue-200/80 rotate-45" />
        </div>
      </motion.div>

      {/* Main Character Showcase Card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        onClick={handleTap}
        className="relative z-20 rounded-[32px] sm:rounded-[38px] p-2.5 sm:p-3 bg-gradient-to-b from-white via-blue-50/40 to-amber-50/30 border-2 border-white/80 shadow-soft-xl cursor-pointer group backdrop-blur-sm overflow-hidden"
      >
        {/* The 3D Cute Character Image */}
        <div className="relative w-full aspect-square rounded-[24px] sm:rounded-[30px] overflow-hidden shadow-inner bg-gradient-to-b from-blue-100/50 to-amber-100/40">
          <Image
            src="/images/cute-property-advisor.jpg"
            alt="Cute 3D Animated Property Advisor handing verified calls and leads"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 420px"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />

          {/* Sparkle Twinkles */}
          <motion.div
            animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-4 left-4 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md shadow-soft-sm flex items-center justify-center text-amber-400"
          >
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          </motion.div>

          <motion.div
            animate={{ rotate: [0, -20, 20, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute bottom-16 right-4 z-10 w-7 h-7 rounded-full bg-white/90 backdrop-blur-md shadow-soft-sm flex items-center justify-center text-pink-500"
          >
            <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500" />
          </motion.div>

          {/* Interactive "Tap Me!" Ribbon */}
          <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/60 shadow-xs text-[10px] font-extrabold text-blue-600 flex items-center gap-1 group-hover:scale-110 transition-transform">
            <span>✨ Tap to Cheer!</span>
          </div>

          {/* Bottom Card Ribbon: Incoming Verified Call */}
          <div className="absolute bottom-3 inset-x-3 z-10 p-2.5 sm:p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-soft-md flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <motion.div
                animate={{ rotate: [-8, 8, -8] }}
                transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center flex-shrink-0 shadow-sm"
              >
                <PhoneCall className="w-4 h-4" />
              </motion.div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900 font-heading leading-tight truncate">
                  Incoming Buyer Call...
                </div>
                <div className="text-[10px] text-emerald-600 font-semibold truncate">
                  ₹4.5 Cr Pre-Approved • Live
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-700 text-[11px] font-extrabold border border-emerald-200">
              <span>96/100</span>
            </div>
          </div>
        </div>

        {/* Floating Mini Bottom Badge */}
        <div className="mt-2 px-2 flex items-center justify-between text-[11px] font-semibold text-slate-600">
          <span className="flex items-center gap-1 text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Active Property Consultant</span>
          </span>
          <span className="text-blue-600 font-bold flex items-center gap-1">
            <span>Zero Junk SLA</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
          </span>
        </div>
      </motion.div>
    </div>
  );
}
