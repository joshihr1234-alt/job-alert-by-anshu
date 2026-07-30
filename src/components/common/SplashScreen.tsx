import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, GraduationCap, Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 400); // Wait for exit animation
    }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4 } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 text-white select-none"
        >
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col items-center text-center p-6"
          >
            {/* App Icon / Logo */}
            <div className="relative mb-6 flex items-center justify-center w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-md border border-amber-400/50 shadow-2xl overflow-hidden p-1">
              <img src="/app-icon.jpg" alt="Job Alert by Anshu Logo" className="w-full h-full object-cover rounded-2xl" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-2 -right-2 p-1 bg-yellow-400 rounded-full text-blue-900 shadow-lg z-10"
              >
                <Sparkles className="w-5 h-5" />
              </motion.div>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-sm mb-2 font-sans">
              Job Alert <span className="text-blue-200">by Anshu</span>
            </h1>

            {/* Subtitle */}
            <p className="text-blue-100/90 text-sm font-medium tracking-wide max-w-xs">
              Agniveer Indian Army, Air Force & Navy Defense Prep Suite
            </p>

            {/* Loader bar */}
            <div className="w-48 h-1.5 bg-blue-900/40 rounded-full mt-8 overflow-hidden relative">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1/2 h-full bg-gradient-to-r from-yellow-300 to-white rounded-full"
              />
            </div>
          </motion.div>

          {/* Footer branding */}
          <div className="absolute bottom-6 flex items-center gap-2 text-blue-200/80 text-xs tracking-wider">
            <BookOpen className="w-4 h-4" /> Clean Architecture & MVVM Powered
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
