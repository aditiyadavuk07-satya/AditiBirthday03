import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Sparkles, Heart, ArrowRight } from 'lucide-react';
import { playSparkleSound, playEnvelopeOpenSound } from '../../utils/soundEffects';

interface Chapter06Props {
  onUnlockNext: () => void;
}

export const Chapter06LetterFromHeart: React.FC<Chapter06Props> = ({ onUnlockNext }) => {
  const [isOpen, setIsOpen] = useState(false);

  const letterParagraphs = [
    "Dear Aditi,",
    "I don't really know where to begin because sometimes words are simply not enough to describe how special someone is.",
    "But today, I want to tell you something.",
    "There is something about you that makes ordinary moments feel extraordinary. Your smile, your presence, and especially your eyes... I don't know how you do it, but one glance from you is enough to make me forget everything else.",
    "Sometimes I wonder how someone can become so special without even realizing it.",
    "I may not always find the perfect words to express what I feel, but I hope you always know that you are someone incredibly special.",
    "On your birthday, I wish you endless happiness, countless reasons to smile, dreams that come true, and a life as beautiful as your heart.",
    "Never stop being the person you are.",
    "Happy Birthday, Aditi.",
    "With love,\nSatyam ❤️"
  ];

  const handleOpenLetter = () => {
    setIsOpen(true);
    playEnvelopeOpenSound();
  };

  const handleProceed = () => {
    playSparkleSound();
    onUnlockNext();
  };

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] w-full flex flex-col items-center justify-center px-4 py-8 overflow-hidden">
      {/* Background warm cream & blush lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rosePink-200/35 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-20 max-w-2xl w-full mx-auto flex flex-col items-center">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-rosePink-300 bg-white/80 backdrop-blur-md text-xs tracking-[0.25em] uppercase text-rosePink-700 font-serif mb-3"
        >
          <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
          <span>Chapter 06 • A Letter From My Heart 💌</span>
        </motion.div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-mauve-950 text-center mb-6">
          Something I've Always Wanted to Tell You...
        </h1>

        {/* Sealed Envelope vs Revealed Handwritten Letter */}
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.4 } }}
              className="w-full max-w-md text-center"
            >
              <div
                onClick={handleOpenLetter}
                className="group cursor-pointer glass-cream-letter p-8 rounded-3xl border-2 border-rosePink-200 shadow-romantic-card hover:border-rosePink-400 transition-all"
              >
                <div className="w-16 h-16 rounded-full wax-seal-pink flex items-center justify-center mx-auto mb-5 shadow-glow-pink group-hover:scale-110 transition-transform">
                  <Mail className="w-7 h-7 text-white" />
                </div>

                <span className="text-[10px] uppercase tracking-[0.25em] text-rosePink-700 font-mono">
                  Personal & Sealed
                </span>

                <h3 className="text-xl sm:text-2xl font-serif text-mauve-900 font-bold mt-1 mb-2">
                  To Aditi, With Love
                </h3>

                <p className="text-xs text-mauve-700 font-serif italic max-w-xs mx-auto mb-6">
                  A handwritten confession of thoughts, waiting for your touch to unseal.
                </p>

                <button
                  type="button"
                  className="px-8 py-3 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-xs tracking-widest uppercase shadow-glow-pink group-hover:scale-105 transition-transform inline-flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>OPEN MY HEART</span>
                  <Heart className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="opened"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="w-full glass-cream-letter rounded-3xl p-6 sm:p-10 shadow-2xl relative border-2 border-roseGold-300"
            >
              {/* Top Letter Stamp */}
              <div className="flex items-center justify-between border-b border-rosePink-200/60 pb-3 mb-6">
                <div>
                  <span className="text-[10px] font-cinzel uppercase tracking-[0.2em] text-rosePink-700 font-bold block">
                    Special Birthday Edition
                  </span>
                  <span className="font-serif italic text-xs text-mauve-600">
                    03 December 2026
                  </span>
                </div>
                <div className="w-7 h-7 rounded-full wax-seal-pink flex items-center justify-center shadow-sm">
                  <Heart className="w-3.5 h-3.5 text-white fill-current" />
                </div>
              </div>

              {/* Progressively Revealed Handwritten Paragraphs */}
              <div className="space-y-4 font-handwritten text-xl sm:text-2xl text-mauve-950 leading-relaxed font-semibold">
                {letterParagraphs.map((para, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: idx * 0.15 }}
                  >
                    {idx === 0 ? (
                      <p className="text-3xl sm:text-4xl text-rosePink-800 font-bold mb-1">
                        {para}
                      </p>
                    ) : idx === letterParagraphs.length - 1 ? (
                      <div className="pt-4 mt-6 border-t border-rosePink-200/60 flex flex-col items-end">
                        <p className="text-right text-2xl sm:text-3xl text-rosePink-800 font-bold whitespace-pre-line">
                          {para}
                        </p>
                      </div>
                    ) : (
                      <p className="tracking-wide text-mauve-900">
                        {para}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Next Chapter Button revealed after reading */}
              <div className="mt-8 pt-6 border-t border-rosePink-200/60 flex flex-col items-center gap-3">
                <p className="font-serif italic text-xs sm:text-sm text-mauve-800">
                  "I HAVE SOMETHING MORE FOR YOU."
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleProceed}
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-sm tracking-widest uppercase shadow-glow-pink hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <span>SHOW ME ♡</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
