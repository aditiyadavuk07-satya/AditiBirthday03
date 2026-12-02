import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

interface RoseOverlayProps {
  onHeartClick: () => void;
}

export const RoseOverlay: React.FC<RoseOverlayProps> = ({ onHeartClick }) => {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 sm:p-12 z-20 select-none">
      {/* Top Story Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-center mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-rosePink-300 shadow-sm text-xs font-serif uppercase tracking-[0.25em] text-rosePink-800">
          <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
          <span>Scene 01 • The Enchanted Rose Universe</span>
        </div>
      </motion.div>

      {/* Center Cinematic Narrative */}
      <div className="text-center max-w-xl mx-auto my-auto space-y-3">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif italic text-lg sm:text-2xl text-mauve-900 drop-shadow-sm font-light"
        >
          "Somewhere in this infinite universe..."
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="font-serif italic text-xl sm:text-3xl text-rosePink-800 font-medium"
        >
          "Someone deserves a world of her own."
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="font-serif font-bold text-3xl sm:text-5xl text-mauve-950 tracking-wide rose-gradient-title pt-1"
        >
          A WORLD CREATED FOR ADITI.
        </motion.h1>
      </div>

      {/* Bottom Interactive Prompt & Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.8 }}
        className="text-center mx-auto pointer-events-auto"
      >
        <button
          onClick={onHeartClick}
          className="group px-9 py-4 rounded-full bg-gradient-to-r from-rosePink-500 via-rosePink-600 to-roseGold-500 text-white font-serif font-bold text-xs sm:text-sm tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2 border-2 border-white/80 animate-pulse"
        >
          <span>TAP TO ENTER ADITI'S UNIVERSE</span>
          <Heart className="w-4 h-4 fill-current group-hover:scale-125 transition-transform" />
        </button>
        <span className="block text-xs font-serif italic text-rosePink-950 font-semibold bg-white/70 px-4 py-1 rounded-full mt-2 shadow-sm border border-rosePink-200">
          Tap the button or the glowing 3D heart at the center of the rose to begin
        </span>
      </motion.div>
    </div>
  );
};
