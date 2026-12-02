import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, ArrowRight } from 'lucide-react';
import { POETRY_VERSES } from '../../data/poetry';
import { playSparkleSound } from '../../utils/soundEffects';
import { fireRosePetals } from '../../utils/confetti';

interface Chapter07Props {
  onUnlockNext: () => void;
}

export const Chapter07PoetryPetalGame: React.FC<Chapter07Props> = ({ onUnlockNext }) => {
  // Revealed verses count: starts at 1, tap petals to reveal 2 and 3!
  const [revealedCount, setRevealedCount] = useState(1);

  const handleTapPetal = (nextIndex: number) => {
    if (nextIndex <= revealedCount) return;
    playSparkleSound();
    setRevealedCount(nextIndex);
    if (nextIndex === 3) {
      fireRosePetals();
    }
  };

  const handleProceed = () => {
    playSparkleSound();
    onUnlockNext();
  };

  const isAllRevealed = revealedCount >= 3;

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] w-full flex flex-col items-center justify-center px-4 py-8 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rosePink-200/40 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-20 max-w-3xl w-full text-center flex flex-col items-center">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-rosePink-300 bg-white/80 backdrop-blur-md text-xs tracking-[0.25em] uppercase text-rosePink-700 font-serif mb-3"
        >
          <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
          <span>Chapter 07 • Poetry For You 📜</span>
        </motion.div>

        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-mauve-950 mb-2">
          A Few Words, Just For You.
        </h1>

        <p className="font-serif italic text-xs sm:text-sm text-mauve-700 mb-6">
          Tap each rose petal below to blossom each shayari line.
        </p>

        {/* Petal Tapping Bar */}
        <div className="flex items-center justify-center gap-4 mb-6">
          {[1, 2, 3].map((step) => {
            const isRevealed = revealedCount >= step;

            return (
              <button
                key={step}
                onClick={() => handleTapPetal(step)}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-serif font-semibold transition-all ${
                  isRevealed
                    ? 'bg-rosePink-500 text-white border-rosePink-600 shadow-glow-pink scale-105'
                    : 'bg-white/80 text-rosePink-700 border-rosePink-300 hover:bg-rosePink-50 animate-bounce'
                }`}
              >
                <span>🌸 Petal 0{step}</span>
                {isRevealed && <Heart className="w-3.5 h-3.5 fill-current" />}
              </button>
            );
          })}
        </div>

        {/* Revealed Poetry Cards Stack */}
        <div className="space-y-4 w-full max-w-xl">
          {POETRY_VERSES.slice(0, revealedCount).map((verse, idx) => (
            <motion.div
              key={verse.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-pink-glow p-5 sm:p-7 rounded-3xl border border-rosePink-300 shadow-romantic-card text-left"
            >
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-rosePink-700 mb-3">
                <span className="font-bold">Verse 0{verse.id} • {verse.theme}</span>
                <Heart className="w-3 h-3 text-rosePink-500 fill-current" />
              </div>

              <div className="space-y-2">
                {verse.hindi.map((line, lIdx) => (
                  <p
                    key={lIdx}
                    className={`font-serif text-lg sm:text-xl leading-relaxed ${
                      lIdx === 0
                        ? 'text-mauve-950 font-normal'
                        : 'rose-gradient-title font-bold italic'
                    }`}
                  >
                    "{line}"
                  </p>
                ))}
              </div>

              <div className="mt-3 pt-2 border-t border-rosePink-200/50 flex items-center justify-between text-xs font-serif italic text-rosePink-800">
                <span>{verse.englishEmotion}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Completion Message & Final Chapter Button */}
        <AnimatePresence>
          {isAllRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center gap-3 mt-8"
            >
              <div className="px-6 py-2.5 rounded-full bg-rosePink-100 border border-rosePink-300">
                <p className="font-serif italic font-bold text-xs sm:text-sm text-rosePink-900 tracking-wider">
                  "WORDS MAY END, BUT WHAT I FEEL DOESN'T."
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleProceed}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-sm tracking-widest uppercase shadow-glow-pink hover:shadow-lg transition-all flex items-center gap-2"
              >
                <span>ONE LAST SURPRISE</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
