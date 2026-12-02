import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExperience } from '../app/ExperienceContext';

export const PortalTransition: React.FC = () => {
  const { isTransitioning } = useExperience();

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden"
        >
          {/* Radiant Portal Light Burst */}
          <motion.div
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: [0.2, 2.5, 4], opacity: [0, 0.95, 1] }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            transition={{ duration: 1.2, ease: 'easeIn' }}
            className="w-[45vw] h-[45vw] rounded-full bg-gradient-to-r from-rosePink-300 via-roseGold-200 to-white blur-[80px]"
          />

          {/* Concentric Energy Rings */}
          <motion.div
            initial={{ scale: 0.5, rotate: 0 }}
            animate={{ scale: 3, rotate: 180 }}
            transition={{ duration: 1.3, ease: 'easeOut' }}
            className="absolute w-[60vw] h-[60vw] rounded-full border-4 border-rosePink-400/50 border-dashed"
          />

          {/* Soft Pearl White Flash */}
          <div className="absolute inset-0 bg-white/40 backdrop-blur-[6px]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
