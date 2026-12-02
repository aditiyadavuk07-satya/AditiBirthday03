import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

interface LoadingScreenProps {
  onLoaded: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onLoaded, 500);
          }, 300);
          return 100;
        }
        const increment = Math.floor(Math.random() * 15) + 8;
        return Math.min(100, prev + increment);
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onLoaded]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#ffd3df] via-[#ffbed1] to-[#ffadc3] text-mauve-950 select-none p-4"
        >
          {/* Rotating 3D/CSS Pink Flower */}
          <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
            {/* Animated Petals */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <motion.div
                key={angle}
                animate={{
                  rotate: [angle, angle + 360],
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  rotate: { duration: 12, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 2, repeat: Infinity, delay: i * 0.15 },
                }}
                className="absolute w-8 h-14 rounded-full bg-gradient-to-t from-rosePink-500 via-rosePink-400 to-rosePink-200 opacity-80 shadow-md origin-bottom"
                style={{
                  transformOrigin: '50% 100%',
                }}
              />
            ))}

            {/* Glowing Center Core */}
            <div className="relative z-10 w-9 h-9 rounded-full bg-gradient-to-tr from-roseGold-400 to-white flex items-center justify-center shadow-glow-pink">
              <Heart className="w-4 h-4 text-rosePink-600 fill-current animate-pulse" />
            </div>
          </div>

          {/* Cinematic Title & Progress Text */}
          <div className="text-center max-w-sm">
            <h2 className="font-serif italic text-2xl sm:text-3xl font-bold text-rosePink-950 mb-2">
              ADITI
            </h2>
            <p className="text-xs sm:text-sm font-serif italic text-rosePink-900 mb-6 flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-rosePink-600" />
              <span>Preparing a little world for Aditi...</span>
            </p>

            {/* Progress Bar */}
            <div className="w-56 h-1.5 bg-white/50 rounded-full mx-auto overflow-hidden p-[1px] border border-rosePink-300">
              <motion.div
                className="h-full bg-gradient-to-r from-rosePink-500 to-roseGold-400 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="block mt-2 font-mono text-xs font-bold text-rosePink-800">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
