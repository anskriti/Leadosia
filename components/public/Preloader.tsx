'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

export default function Preloader() {
  const [showPreloader, setShowPreloader] = useState(false);

  useEffect(() => {
    // Only run on initial load per session
    const hasLoaded = sessionStorage.getItem('leadoosia_preloaded');
    if (!hasLoaded) {
      setShowPreloader(true);
      const timer = setTimeout(() => {
        setShowPreloader(false);
        sessionStorage.setItem('leadoosia_preloaded', 'true');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!showPreloader) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy-950 text-white"
      >
        <div className="flex flex-col items-center">
          {/* Logo animation */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-navy-900 via-blue-600 to-blue-400 flex items-center justify-center text-white font-black text-3xl shadow-glow-blue relative mb-4"
          >
            <span>L</span>
            <motion.div
              initial={{ pathLength: 0, opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -top-1.5 -right-2 text-blue-200"
            >
              <TrendingUp className="w-5 h-5" />
            </motion.div>
          </motion.div>

          {/* Wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col items-center text-center"
          >
            <span className="font-heading font-extrabold text-2xl tracking-tight">
              Leadoosia
            </span>
            <span className="text-[11px] uppercase tracking-widest text-blue-400 font-semibold mt-0.5">
              Lead Today. Grow Tomorrow.
            </span>
          </motion.div>

          {/* Loading bar */}
          <div className="w-36 h-1 bg-navy-800 rounded-full overflow-hidden mt-6">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 1, ease: 'easeInOut' }}
              className="w-full h-full bg-blue-500"
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
