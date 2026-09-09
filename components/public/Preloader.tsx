'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BrandLogo from './BrandLogo';

export default function Preloader() {
  const [showPreloader, setShowPreloader] = useState(false);

  useEffect(() => {
    // Only run on initial load per session
    const hasLoaded = sessionStorage.getItem('leadosia_preloaded');
    if (!hasLoaded) {
      setShowPreloader(true);
      const timer = setTimeout(() => {
        setShowPreloader(false);
        sessionStorage.setItem('leadosia_preloaded', 'true');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!showPreloader) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.5 } }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy-950 text-white"
      >
        <div className="flex flex-col items-center">
          {/* Stacked Logo with name written below */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col items-center justify-center mb-6"
          >
            <BrandLogo variant="full" theme="dark" size="xl" />
          </motion.div>

          {/* Loading bar */}
          <div className="w-36 h-1 bg-navy-800 rounded-full overflow-hidden mt-2">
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
