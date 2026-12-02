import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

interface VideoLoaderProps {
  sceneNumber: string;
  sceneTitle: string;
}

export const VideoLoader: React.FC<VideoLoaderProps> = ({ sceneNumber, sceneTitle }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-gradient-to-b from-[#3d1122]/85 via-[#5c1632]/80 to-[#2b0b18]/90 backdrop-blur-md text-white pointer-events-none select-none px-4"
    >
      {/* Blooming Flower Petal Halo Animation */}
      <div className="relative w-24 h-24 mb-5 flex items-center justify-center">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <motion.div
            key={angle}
            animate={{
              rotate: [angle, angle + 360],
              scale: [0.95, 1.12, 0.95],
            }}
            transition={{
              rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
              scale: { duration: 2.2, repeat: Infinity, delay: i * 0.14 },
            }}
            className="absolute w-6 h-12 rounded-full bg-gradient-to-t from-rosePink-500/80 via-rosePink-300/75 to-white/60 origin-bottom blur-[0.5px]"
            style={{ transformOrigin: '50% 100%' }}
          />
        ))}

        {/* Golden Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-1 rounded-full border border-roseGold-300/70"
        />

        {/* Central Glowing Heart */}
        <div className="relative z-10 w-10 h-10 rounded-full bg-gradient-to-tr from-rosePink-500 to-roseGold-300 flex items-center justify-center shadow-[0_0_25px_rgba(244,63,117,0.75)]">
          <Heart className="w-5 h-5 text-white fill-current animate-pulse" />
        </div>
      </div>

      {/* Caption */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-[0.25em] uppercase text-roseGold-200">
          <Sparkles className="w-3.5 h-3.5 text-rosePink-300" />
          <span>Scene {sceneNumber}</span>
        </div>
        <h3 className="font-serif italic text-lg sm:text-xl text-white/95 drop-shadow">
          {sceneTitle}
        </h3>
        <p className="text-xs font-serif text-rosePink-200/90">
          Unfolding this moment for Aditi...
        </p>
      </div>
    </motion.div>
  );
};
