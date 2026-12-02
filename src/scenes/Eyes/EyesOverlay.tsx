import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';

interface EyesOverlayProps {
  clickedActions: string[];
  isHeartFormed: boolean;
  onAction: (key: string) => void;
  onNextScene: () => void;
}

export const EyesOverlay: React.FC<EyesOverlayProps> = ({
  clickedActions,
  isHeartFormed,
  onAction,
  onNextScene,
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
          <span>Scene 03 • The Eyes of Magic 🧿</span>
        </div>
      </motion.div>

      {/* Center Poetry Display */}
      <div className="text-center max-w-xl mx-auto my-auto space-y-3 pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-pink-glow p-5 sm:p-7 rounded-3xl border-2 border-white shadow-xl"
        >
          <p className="font-serif italic text-xs sm:text-sm text-mauve-800 mb-2">
            "Some eyes are beautiful... Some eyes are unforgettable. Aditi, yours make me forget everything else."
          </p>

          <div className="space-y-2 py-2 border-y border-rosePink-200">
            <p className="font-serif text-lg sm:text-xl text-mauve-950 font-bold leading-relaxed">
              "Aditi, tumhari aankhon se thoda darr lagta hai mujhe, <br />
              <span className="rose-gradient-title">Ek nazar jo dekh loon, toh khud par kabu nahi rehta."</span>
            </p>
            <p className="font-serif text-sm sm:text-base text-rosePink-900 italic">
              "Teri aankhon se bachne ki koshish toh bahut karta hoon, <br />
              Par teri ek nazar ke liye hi toh pagal rehta hoon."
            </p>
          </div>

          {/* 3 Interactive Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            {[
              { key: 'closer', label: 'LOOK CLOSER' },
              { key: 'magic', label: 'FEEL THE MAGIC' },
              { key: 'oneMore', label: 'ONE MORE LOOK' },
            ].map((btn) => (
              <button
                key={btn.key}
                onClick={() => onAction(btn.key)}
                className={`px-4 py-2 rounded-full text-xs font-serif font-bold transition-all shadow-sm ${
                  clickedActions.includes(btn.key)
                    ? 'bg-rosePink-500 text-white shadow-glow-pink scale-105'
                    : 'bg-white text-rosePink-800 border border-rosePink-300 hover:bg-rosePink-50'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Gate to Next World */}
      <div className="text-center mx-auto pointer-events-auto">
        <AnimatePresence>
          {isHeartFormed && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/90 text-rosePink-800 text-xs font-serif italic shadow-sm border border-rosePink-200">
                <Heart className="w-3.5 h-3.5 text-rosePink-500 fill-current" />
                <span>The optical sculpture unlocked a portal to her garden!</span>
              </div>
              <button
                onClick={onNextScene}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-xs sm:text-sm tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2 border-2 border-white/80 animate-pulse"
              >
                <span>STEP INTO THE GARDEN</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
