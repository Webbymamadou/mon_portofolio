import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previousOverflow || '';
    };
  }, []);

  useEffect(() => {
    if (!isVisible) {
      document.body.style.overflow = '';
    }
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="splash-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
          aria-hidden="true"
        >
          <div className="splash-content">
            {/* Logo circulaire animé avec anneau rotatif */}
            <motion.div
              className="splash-logo-wrap"
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <div className="splash-logo-ring" />
              <div className="splash-logo-inner">
                <svg viewBox="0 0 80 80" className="splash-logo-svg" aria-hidden="true">
                  <defs>
                    <linearGradient id="msLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="55%" stopColor="#93c5fd" />
                      <stop offset="100%" stopColor="#b1b493" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M16 56 V24 L29 42 L42 24 V56"
                    fill="none"
                    stroke="url(#msLogoGrad)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M64 27 C64 23 50 22 49 30 C48 38 65 37 64 47 C63 56 48 56 47 51"
                    fill="none"
                    stroke="url(#msLogoGrad)"
                    strokeWidth="5.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Nom */}
            <motion.h1
              className="splash-title"
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45, ease: 'easeOut' }}
            >
              Mamadou Seck
            </motion.h1>

            {/* Sous-titre */}
            <motion.p
              className="splash-subtitle"
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.85, ease: 'easeOut' }}
            >
              DÉVELOPPEUR BACKEND PYTHON &amp; DEVOPS
            </motion.p>
          </div>

          {/* Barre de progression en bas */}
          <div className="splash-progress-track">
            <motion.div
              className="splash-progress-fill"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 3.1, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
