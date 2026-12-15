import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface PageLoaderProps {
  onComplete: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(false);
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setIsVisible(false);
    }, 820);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 940);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="crevello-loader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#151515] text-[#F7F7F2] px-6 select-none"
          aria-hidden="true"
        >
          <div className="relative overflow-hidden">
            <motion.div
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-baseline text-5xl sm:text-7xl font-extrabold tracking-[-0.05em] leading-none"
            >
              <span>crevello</span>
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  delay: 0.38,
                  type: 'spring',
                  stiffness: 420,
                  damping: 20,
                }}
                className="inline-block w-[0.22em] h-[0.22em] rounded-full bg-[#FFC400] ml-[0.05em]"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.45 }}
            className="mt-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#929292]"
          >
            <span>Built for what&apos;s next</span>
          </motion.div>

          {/* Hairline progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#252525] overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full bg-[#FFC400] origin-left"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
