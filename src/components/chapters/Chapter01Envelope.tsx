import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { playEnvelopeOpenSound, playSparkleSound } from '../../utils/soundEffects';
import { fireRosePetals } from '../../utils/confetti';

interface Chapter01Props {
  onUnlockNext: () => void;
}

export const Chapter01Envelope: React.FC<Chapter01Props> = ({ onUnlockNext }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLetterVisible, setIsLetterVisible] = useState(false);

  const handleOpenEnvelope = () => {
    if (isOpen) {
      handleBeginStory();
      return;
    }
    setIsOpen(true);
    playEnvelopeOpenSound();
    fireRosePetals();

    setTimeout(() => {
      setIsLetterVisible(true);
      playSparkleSound();
    }, 500);
  };

  const handleBeginStory = () => {
    playSparkleSound();
    onUnlockNext();
  };

  return (
    <div className="relative w-full flex-1 flex flex-col items-center justify-center px-4 py-6 md:py-10">
      {/* Dreamy Rosy Halos */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[500px] h-[340px] sm:h-[500px] bg-rosePink-400/25 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[280px] h-[280px] bg-babyPink-400/30 rounded-full blur-[100px] pointer-events-none" />

      {/* Decorative Ribbon / Tag */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-20 mb-4 max-w-xl"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-rosePink-300 bg-white/90 backdrop-blur-md text-xs tracking-[0.25em] uppercase text-rosePink-800 font-serif mb-3 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-rosePink-600" />
          <span>A Story For Aditi • By Satyam</span>
          <Sparkles className="w-3.5 h-3.5 text-rosePink-600" />
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-mauve-950 font-medium italic tracking-wide leading-snug">
          "Someone special deserves something extraordinary..."
        </h1>
      </motion.div>

      {/* Envelope & Letter Container */}
      <div className="relative z-20 w-full max-w-[340px] sm:max-w-[420px] h-[270px] sm:h-[300px] flex items-center justify-center my-2">
        {/* Envelope Body */}
        <div
          onClick={isOpen ? handleBeginStory : handleOpenEnvelope}
          className={`relative w-full h-[200px] sm:h-[230px] bg-gradient-to-b from-[#ffdbe6] via-[#ffc7d9] to-[#ffb1c8] rounded-3xl border-2 border-white shadow-romantic-elevated transition-transform cursor-pointer ${
            isOpen ? 'hover:scale-[1.02]' : ''
          }`}
          title={isOpen ? 'Click to open Chapter 02' : 'Click to open envelope'}
        >
          {/* Inner Fold Shadows */}
          <div
            className="absolute inset-0 z-20 pointer-events-none rounded-3xl overflow-hidden"
            style={{
              clipPath: 'polygon(0% 100%, 50% 50%, 100% 100%)',
              background: 'linear-gradient(180deg, #ffb5cc 0%, #ff8fb2 100%)',
              borderTop: '1px solid rgba(255, 255, 255, 0.8)',
            }}
          />
          <div
            className="absolute inset-0 z-20 pointer-events-none rounded-3xl overflow-hidden"
            style={{
              clipPath: 'polygon(0% 0%, 50% 50%, 0% 100%)',
              background: 'linear-gradient(90deg, #ffd0df 0%, #ffb5cc 100%)',
              borderRight: '1px solid rgba(255, 255, 255, 0.6)',
            }}
          />
          <div
            className="absolute inset-0 z-20 pointer-events-none rounded-3xl overflow-hidden"
            style={{
              clipPath: 'polygon(100% 0%, 50% 50%, 100% 100%)',
              background: 'linear-gradient(-90deg, #ffd0df 0%, #ffb5cc 100%)',
              borderLeft: '1px solid rgba(255, 255, 255, 0.6)',
            }}
          />

          {/* Top Flap with 3D Rotate */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-1/2 origin-top z-30 rounded-t-3xl"
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
              background: 'linear-gradient(180deg, #fb608d 0%, #f43f75 100%)',
              borderBottom: '2px solid rgba(255, 255, 255, 0.9)',
            }}
            animate={
              isOpen
                ? { rotateX: 180, zIndex: 5, filter: 'brightness(0.92)' }
                : { rotateX: 0, zIndex: 30 }
            }
            transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
          />

          {/* Wax-Sealed Heart Center */}
          <AnimatePresence>
            {!isOpen && (
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0, transition: { duration: 0.3 } }}
                className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 cursor-pointer"
                onClick={handleOpenEnvelope}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.92 }}
                title="Tap to open your surprise"
              >
                <div className="relative w-15 h-15 sm:w-16 sm:h-16 rounded-full wax-seal-pink flex items-center justify-center border-2 border-white shadow-glow-pink">
                  <Heart className="w-7 h-7 text-white fill-current drop-shadow-md animate-pulse" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* The Letter that slides up out of the envelope */}
          <motion.div
            className="absolute inset-x-2.5 bottom-2 bg-gradient-to-b from-[#fffefc] via-[#fff8f2] to-[#ffedf5] rounded-2xl text-mauve-900 p-4 sm:p-5 shadow-2xl z-10 flex flex-col justify-between border-2 border-roseGold-300 cursor-pointer"
            initial={{ y: 0, scale: 0.92, opacity: 0 }}
            animate={
              isLetterVisible
                ? { y: -105, scale: 1, opacity: 1 }
                : isOpen
                ? { y: -30, scale: 0.96, opacity: 0.7 }
                : { y: 0, scale: 0.92, opacity: 0 }
            }
            transition={{ duration: 0.8, ease: 'easeOut' }}
            onClick={handleBeginStory}
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-serif uppercase tracking-widest text-rosePink-800 border-b border-rosePink-200 pb-1 mb-2">
                <span>To Aditi</span>
                <span className="font-mono font-bold text-rosePink-600">Chapter 01</span>
              </div>
              <p className="font-handwritten text-2xl sm:text-3xl text-rosePink-800 font-bold leading-tight">
                "Welcome to your little universe..."
              </p>
              <p className="font-serif italic text-xs sm:text-sm text-mauve-800 mt-1.5 leading-relaxed">
                This is an interactive journey through every thought, poem, and feeling written just for you.
              </p>
            </div>

            {/* Direct Clickable Button Inside the Letter itself */}
            <div className="mt-3 pt-2 border-t border-rosePink-200/80 flex items-center justify-between">
              <span className="text-xs font-handwritten font-bold text-rosePink-700">
                Satyam ❤️
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-serif font-bold text-white bg-rosePink-500 hover:bg-rosePink-600 px-3 py-1 rounded-full shadow-sm animate-pulse">
                <span>Open Chapter 02</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Prominent Action Button Below Envelope */}
      <div className="relative z-30 mt-5 flex flex-col items-center gap-2.5">
        {!isOpen ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenEnvelope}
            className="group px-9 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 via-rosePink-600 to-roseGold-500 text-white font-serif font-bold text-sm sm:text-base tracking-wider uppercase shadow-glow-pink hover:shadow-xl transition-all"
          >
            <span className="flex items-center gap-2">
              <span>OPEN YOUR SURPRISE</span>
              <span className="text-white text-base group-hover:scale-125 transition-transform">♡</span>
            </span>
          </motion.button>
        ) : (
          <motion.button
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBeginStory}
            className="px-9 py-4 rounded-full bg-gradient-to-r from-rosePink-600 via-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-sm sm:text-base tracking-widest uppercase shadow-[0_0_25px_rgba(244,63,117,0.6)] hover:shadow-2xl transition-all flex items-center gap-2.5 border-2 border-white/80 animate-pulse"
          >
            <span>LET'S BEGIN OUR STORY ♡</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        )}

        <p className="text-xs font-serif font-medium text-rosePink-900 bg-white/70 px-4 py-1 rounded-full border border-rosePink-200 shadow-sm">
          {isOpen
            ? '👉 Tap the button above or tap the letter to open Chapter 02!'
            : 'Click the button or wax seal to open your surprise'}
        </p>
      </div>
    </div>
  );
};
