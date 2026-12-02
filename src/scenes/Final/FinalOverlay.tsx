import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Sparkles, RefreshCw } from 'lucide-react';

interface FinalOverlayProps {
  isBoxOpen: boolean;
  onOpenGift: () => void;
  onReplay: () => void;
}

export const FinalOverlay: React.FC<FinalOverlayProps> = ({
  isBoxOpen,
  onOpenGift,
  onReplay,
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 sm:p-10 z-20 select-none">
      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-rosePink-300 shadow-sm text-xs font-serif uppercase tracking-[0.25em] text-rosePink-800">
          <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
          <span>Scene 07 • The Final Dimension 🎁</span>
        </div>
      </motion.div>

      {/* Center Revealed Message Card */}
      <div className="pointer-events-auto max-w-xl mx-auto my-auto text-center">
        <AnimatePresence>
          {!isBoxOpen ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3"
            >
              <button
                onClick={onOpenGift}
                className="px-10 py-4 rounded-full bg-gradient-to-r from-rosePink-500 via-rosePink-600 to-roseGold-500 text-white font-serif font-bold text-sm sm:text-base tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2.5 animate-bounce border-2 border-white/80"
              >
                <Gift className="w-5 h-5" />
                <span>OPEN YOUR LAST SURPRISE ❤️</span>
              </button>
              <span className="text-xs font-serif italic text-white drop-shadow-md font-semibold">
                Tap the button or the 3D gift box to open
              </span>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="glass-pink-glow p-6 sm:p-10 rounded-3xl border-2 border-white shadow-2xl"
            >
              <div className="space-y-3 font-serif">
                <h2 className="text-2xl sm:text-4xl font-bold rose-gradient-title">
                  Happy Birthday, Aditi.
                </h2>
                <p className="text-base sm:text-lg text-mauve-950 font-light leading-relaxed">
                  "In a universe full of billions of stars, you will always be my favourite one."
                </p>
                <p className="text-base sm:text-lg text-mauve-950 font-light leading-relaxed">
                  May every beautiful dream of yours come true.
                </p>
                <p className="text-base sm:text-lg text-rosePink-900 font-medium italic">
                  Stay blessed, stay beautiful, and never lose that special sparkle in your eyes.
                </p>
                <div className="h-[1px] w-24 mx-auto my-3 bg-rosePink-300" />
                <p className="text-base sm:text-xl font-bold text-rosePink-800">
                  Always with love, <br />
                  <span className="text-xl sm:text-2xl font-serif italic text-mauve-950">
                    Satyam ❤️🧿
                  </span>
                </p>
              </div>

              <div className="mt-5 flex justify-center">
                <button
                  onClick={onReplay}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rosePink-50 border border-rosePink-300 text-rosePink-800 text-xs font-serif font-bold tracking-widest uppercase hover:bg-rosePink-100 transition-colors shadow-sm"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Replay The 3D Journey</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Master Footer with Exact Signature */}
      <footer className="text-center pt-4 pb-2 select-none pointer-events-auto">
        <div className="flex items-center justify-center gap-1.5 mb-1">
          <Heart className="w-3.5 h-3.5 text-rosePink-500 fill-current animate-pulse" />
        </div>
        <p className="font-serif italic text-xs sm:text-sm text-rosePink-900 font-bold drop-shadow-sm">
          "Some websites are built with code. This one was built with feelings. — Satyam ❤️"
        </p>
      </footer>
    </div>
  );
};
