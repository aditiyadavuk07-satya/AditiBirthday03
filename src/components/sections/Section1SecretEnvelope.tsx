import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, ArrowDown } from 'lucide-react';
import { playEnvelopeOpenSound, playSparkleSound } from '../../utils/soundEffects';
import { fireRosePetals } from '../../utils/confetti';

interface Section1SecretEnvelopeProps {
  onUnlock: () => void;
  isUnlocked: boolean;
}

export const Section1SecretEnvelope: React.FC<Section1SecretEnvelopeProps> = ({
  onUnlock,
  isUnlocked,
}) => {
  const [isOpen, setIsOpen] = useState(isUnlocked);
  const [isLetterVisible, setIsLetterVisible] = useState(isUnlocked);

  const handleOpenEnvelope = () => {
    if (isOpen) return;
    setIsOpen(true);
    playEnvelopeOpenSound();
    fireRosePetals();

    setTimeout(() => {
      setIsLetterVisible(true);
      playSparkleSound();
    }, 900);
  };

  const handleEnterWorld = () => {
    onUnlock();
    // Scroll smoothly to hero section
    setTimeout(() => {
      const heroEl = document.getElementById('hero');
      if (heroEl) {
        heroEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <section
      id="envelope"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-12 overflow-hidden bg-gradient-to-b from-burgundy-950 via-burgundy-900 to-midnight-950"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-dustyRose-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-gold-400/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Decorative Top Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-center z-20 mb-8 max-w-md"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-400/30 bg-burgundy-950/60 backdrop-blur-md text-xs tracking-[0.3em] uppercase text-gold-300 font-serif mb-4">
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span>A Surprise By Satyam</span>
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-cream-50 italic tracking-wide">
          "Someone special deserves something extraordinary..."
        </h1>
      </motion.div>

      {/* The 3D Animated Envelope Container */}
      <div className="relative z-20 w-full max-w-[340px] sm:max-w-[440px] h-[280px] sm:h-[320px] flex items-center justify-center my-4">
        {/* Envelope Body */}
        <div className="relative w-full h-[220px] sm:h-[260px] bg-gradient-to-b from-burgundy-850 to-burgundy-950 rounded-2xl border border-gold-400/30 shadow-[0_30px_70px_rgba(0,0,0,0.8)] overflow-visible">
          {/* Envelope Pocket Shading & Inner Fold Lines */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-burgundy-900/40 via-transparent to-gold-400/5 pointer-events-none" />
          
          {/* Triangular Front Fold Overlays */}
          <div
            className="absolute inset-0 z-20 pointer-events-none rounded-2xl overflow-hidden"
            style={{
              clipPath: 'polygon(0% 100%, 50% 50%, 100% 100%)',
              background: 'linear-gradient(180deg, #280714 0%, #15030a 100%)',
              borderTop: '1px solid rgba(223, 180, 94, 0.25)',
            }}
          />
          <div
            className="absolute inset-0 z-20 pointer-events-none rounded-2xl overflow-hidden"
            style={{
              clipPath: 'polygon(0% 0%, 50% 50%, 0% 100%)',
              background: 'linear-gradient(90deg, #1f050f 0%, #2a0715 100%)',
              borderRight: '1px solid rgba(223, 180, 94, 0.15)',
            }}
          />
          <div
            className="absolute inset-0 z-20 pointer-events-none rounded-2xl overflow-hidden"
            style={{
              clipPath: 'polygon(100% 0%, 50% 50%, 100% 100%)',
              background: 'linear-gradient(-90deg, #1f050f 0%, #2a0715 100%)',
              borderLeft: '1px solid rgba(223, 180, 94, 0.15)',
            }}
          />

          {/* Top Flap with 3D Flip */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-1/2 origin-top z-30 rounded-t-2xl"
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
              background: 'linear-gradient(180deg, #380a1c 0%, #250613 100%)',
              borderBottom: '1px solid rgba(223, 180, 94, 0.35)',
            }}
            animate={
              isOpen
                ? { rotateX: 180, zIndex: 5, filter: 'brightness(0.7)' }
                : { rotateX: 0, zIndex: 30 }
            }
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          />

          {/* Wax-Sealed Heart Center */}
          <AnimatePresence>
            {!isOpen && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0, transition: { duration: 0.4 } }}
                className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 cursor-pointer"
                onClick={handleOpenEnvelope}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                title="Tap to break wax seal"
              >
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full wax-seal flex items-center justify-center border-2 border-gold-400/40 shadow-glow-rose">
                  <div className="absolute inset-1 rounded-full border border-gold-300/30 border-dashed animate-[spin_20s_linear_infinite]" />
                  <Heart className="w-6 h-6 sm:w-7 sm:h-7 text-gold-300 fill-current drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* The Letter that slides up out of the envelope */}
          <motion.div
            className="absolute inset-x-4 bottom-2 bg-gradient-to-b from-[#fbf5eb] via-[#f5e9d5] to-[#ebd8be] rounded-xl text-burgundy-950 p-4 sm:p-6 shadow-2xl z-10 flex flex-col justify-between"
            initial={{ y: 0, scale: 0.92, opacity: 0 }}
            animate={
              isLetterVisible
                ? { y: -130, scale: 1, opacity: 1 }
                : isOpen
                ? { y: -40, scale: 0.96, opacity: 0.7 }
                : { y: 0, scale: 0.92, opacity: 0 }
            }
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            {/* Parchment border ornament */}
            <div className="absolute inset-2 border border-burgundy-900/15 rounded-lg pointer-events-none" />

            <div>
              <div className="flex items-center justify-between text-[11px] font-serif uppercase tracking-widest text-burgundy-800/70 border-b border-burgundy-900/15 pb-1 mb-2">
                <span>To Aditi</span>
                <span className="font-mono">03.12</span>
              </div>
              <p className="font-handwritten text-xl sm:text-2xl text-burgundy-950 font-bold leading-tight">
                "Welcome to your little universe..."
              </p>
              <p className="font-serif italic text-xs sm:text-sm text-burgundy-900/90 mt-2 leading-relaxed">
                Every corner of this space was crafted with immense love, just to bring a smile to your face on your special day.
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-burgundy-900/15 text-xs font-handwritten text-burgundy-800">
              <span>Always, Satyam ❤️</span>
              <span className="text-[10px] font-sans tracking-wide">Scroll down ↓</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Action Buttons Below Envelope */}
      <div className="relative z-20 mt-8 flex flex-col items-center gap-3">
        {!isOpen ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleOpenEnvelope}
            className="group relative px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-400 via-dustyRose-400 to-gold-500 text-burgundy-950 font-serif font-bold text-sm tracking-wider uppercase shadow-[0_10px_30px_rgba(223,180,94,0.35)] hover:shadow-glow-gold transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              <span>OPEN YOUR SURPRISE</span>
              <span className="text-burgundy-900 text-base group-hover:scale-125 transition-transform">♡</span>
            </span>
            <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>
        ) : (
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleEnterWorld}
            className="px-8 py-3.5 rounded-full border border-gold-400/60 bg-burgundy-900/90 hover:bg-gold-400 hover:text-burgundy-950 text-gold-200 font-serif font-semibold text-sm tracking-widest uppercase shadow-glow-gold transition-all duration-300 flex items-center gap-2"
          >
            <span>ENTER YOUR WORLD</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </motion.button>
        )}

        <p className="text-xs text-dustyRose-300/60 font-serif italic tracking-wide">
          {isOpen ? 'Tap above or scroll to explore every section' : 'Click the button or tap the wax heart to reveal'}
        </p>
      </div>
    </section>
  );
};
