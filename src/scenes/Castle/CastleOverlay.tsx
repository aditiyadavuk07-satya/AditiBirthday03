import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Mail, ArrowRight } from 'lucide-react';

interface CastleOverlayProps {
  isDoorUnlocked: boolean;
  isLetterOpen: boolean;
  onUnlockCastle: () => void;
  onOpenLetter: () => void;
  onNextScene: () => void;
}

export const CastleOverlay: React.FC<CastleOverlayProps> = ({
  isDoorUnlocked,
  isLetterOpen,
  onUnlockCastle,
  onOpenLetter,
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
          <span>Scene 05 • The Castle of Feelings 🏰</span>
        </div>
      </motion.div>

      {/* Interactive Prompt before Door Open */}
      {!isDoorUnlocked && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mx-auto my-auto pointer-events-auto"
        >
          <button
            onClick={onUnlockCastle}
            className="group px-9 py-4 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-xs sm:text-sm tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2 border-2 border-white/80 animate-pulse"
          >
            <Heart className="w-4 h-4 fill-current animate-pulse" />
            <span>TAP THE GLOWING HEART LOCK</span>
          </button>
          <p className="text-xs font-serif italic text-white drop-shadow-md mt-2 font-semibold">
            Unlock the castle doors to find what lies within
          </p>
        </motion.div>
      )}

      {/* Sealed Envelope Prompt Inside Hall */}
      {isDoorUnlocked && !isLetterOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mx-auto my-auto pointer-events-auto"
        >
          <button
            onClick={onOpenLetter}
            className="group px-9 py-4 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-xs sm:text-sm tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2 border-2 border-white/80 animate-pulse"
          >
            <Mail className="w-4 h-4" />
            <span>UNSEAL THE 3D LOVE LETTER</span>
          </button>
        </motion.div>
      )}

      {/* Fullscreen Readable Letter Modal */}
      <AnimatePresence>
        {isLetterOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="pointer-events-auto max-w-xl mx-auto my-auto glass-cream-letter p-6 sm:p-9 rounded-3xl border-2 border-roseGold-300 shadow-2xl text-left max-h-[75vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-rosePink-200 pb-2 mb-4">
              <span className="text-[10px] font-cinzel uppercase tracking-[0.2em] text-rosePink-700 font-bold">
                A Letter by Satyam
              </span>
              <span className="text-xs font-serif italic text-mauve-600">
                03 December 2026
              </span>
            </div>

            <div className="space-y-3 font-serif text-sm sm:text-base text-mauve-950 leading-relaxed font-light">
              <p className="font-handwritten text-2xl sm:text-3xl text-rosePink-800 font-bold">
                Dear Aditi,
              </p>
              <p>
                I don't really know where to begin, because sometimes words are simply not enough to describe how special someone is.
              </p>
              <p className="font-medium text-rosePink-900">
                But today, I want to tell you something.
              </p>
              <p>
                There is something about you that makes ordinary moments feel extraordinary. Your smile, your presence, and especially your eyes... I don't know how you do it, but one glance from you is enough to make me forget everything else.
              </p>
              <p>
                Sometimes I wonder how someone can become so special without even realizing it.
              </p>
              <p>
                I may not always find the perfect words to express what I feel, but I hope you always know that you are incredibly special.
              </p>
              <p>
                On your birthday, I wish you endless happiness, countless reasons to smile, dreams that come true, and a life as beautiful as your heart.
              </p>
              <p className="italic">
                Never stop being the person you are.
              </p>
              <p className="text-rosePink-800 font-bold">
                Happy Birthday, Aditi.
              </p>
              <p className="text-right font-handwritten text-2xl text-rosePink-800 font-bold pt-2">
                With love, <br />
                Satyam ❤️
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-rosePink-200 flex justify-end">
              <button
                onClick={onNextScene}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-xs tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-1.5"
              >
                <span>FOLLOW THE BUTTERFLY</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
