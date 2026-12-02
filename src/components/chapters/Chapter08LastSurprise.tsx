import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Sparkles, RefreshCw } from 'lucide-react';
import { fireRosePetals, fireHeartExplosion } from '../../utils/confetti';
import { playSparkleSound } from '../../utils/soundEffects';

export const Chapter08LastSurprise: React.FC = () => {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleOpenSurprise = () => {
    setIsRevealed(true);
    playSparkleSound();
    fireRosePetals();
    fireHeartExplosion();
  };

  const handleReplay = () => {
    playSparkleSound();
    fireRosePetals();
    fireHeartExplosion();
  };

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] w-full flex flex-col items-center justify-between px-4 py-8 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-rosePink-200/40 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-20 max-w-3xl w-full text-center flex flex-col items-center my-auto">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-rosePink-300 bg-white/80 backdrop-blur-md text-xs tracking-[0.25em] uppercase text-rosePink-700 font-serif mb-3"
        >
          <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
          <span>Chapter 08 • One Last Surprise 🎁</span>
        </motion.div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-mauve-950 mb-3">
          Before You Go...
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif italic text-base sm:text-xl text-mauve-900 max-w-xl mx-auto leading-relaxed font-light mb-8"
        >
          "Among all the beautiful things this world has to offer, you will always remain one of my favourites."
        </motion.p>

        {/* 3D Gift Box Animation or Final Revealed Message */}
        <AnimatePresence mode="wait">
          {!isRevealed ? (
            <motion.div
              key="box"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.4 } }}
              className="flex flex-col items-center gap-4"
            >
              {/* Animated 3D Gift Box */}
              <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-tr from-rosePink-400 via-rosePink-500 to-roseGold-400 border-2 border-white shadow-glow-pink flex items-center justify-center animate-bounce">
                <Gift className="w-12 h-12 text-white drop-shadow-md" />
              </div>

              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleOpenSurprise}
                className="px-10 py-4 rounded-full bg-gradient-to-r from-rosePink-500 via-rosePink-600 to-roseGold-500 text-white font-serif font-bold text-sm sm:text-base tracking-widest uppercase shadow-glow-pink hover:shadow-xl transition-all flex items-center gap-2.5 mt-2"
              >
                <span>OPEN YOUR LAST SURPRISE ❤️</span>
              </motion.button>

              <span className="text-xs text-rosePink-600 font-serif italic">
                Tap the button to unlock the final birthday blessing
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, scale: 0.92, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="w-full max-w-xl glass-pink-glow p-8 sm:p-12 rounded-3xl border-2 border-rosePink-300 shadow-romantic-card relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-full bg-rosePink-100 border border-rosePink-300 flex items-center justify-center mx-auto mb-5 text-rosePink-600">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>

              {/* Exact Final Message */}
              <div className="space-y-4 text-center font-serif">
                <h3 className="text-3xl sm:text-4xl font-serif text-mauve-950 font-bold rose-gradient-title">
                  Happy Birthday, Aditi.
                </h3>

                <p className="text-base sm:text-lg text-mauve-900 leading-relaxed font-light">
                  May you always smile, shine, and find happiness in everything you do.
                </p>

                <p className="text-base sm:text-lg text-mauve-900 leading-relaxed font-light">
                  You deserve all the beautiful things this world has to offer.
                </p>

                <p className="text-base sm:text-lg text-rosePink-900 font-medium italic leading-relaxed">
                  Stay blessed, stay beautiful, and never lose that special sparkle in your eyes.
                </p>

                <div className="h-[1px] w-24 mx-auto my-5 bg-gradient-to-r from-transparent via-rosePink-400 to-transparent" />

                <p className="text-lg sm:text-2xl font-serif font-semibold text-rosePink-800">
                  Always with love, <br />
                  <span className="text-xl sm:text-3xl font-serif italic text-mauve-950">
                    Satyam 🧿❤️
                  </span>
                </p>
              </div>

              {/* Shower More Petals Replay */}
              <div className="mt-8 pt-5 border-t border-rosePink-200/60 flex justify-center">
                <button
                  onClick={handleReplay}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rosePink-50 border border-rosePink-300 text-rosePink-800 hover:text-rosePink-950 text-xs font-serif tracking-widest uppercase hover:bg-rosePink-100 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Shower more petals 🌸</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FOOTER — EXACT SIGNATURE FROM SPECIFICATION */}
      <footer className="w-full text-center pt-8 pb-4 relative z-20">
        <div className="flex items-center justify-center gap-1.5 mb-2">
          <Heart className="w-4 h-4 text-rosePink-500 fill-current animate-pulse" />
        </div>
        <p className="font-serif italic text-xs sm:text-sm text-rosePink-800 tracking-wide font-medium">
          "Some websites are built with code. This one was built with feelings. — Satyam ❤️"
        </p>
      </footer>
    </div>
  );
};
