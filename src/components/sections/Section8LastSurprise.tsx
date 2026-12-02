import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Sparkles, RefreshCw } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { fireRosePetals, fireHeartExplosion } from '../../utils/confetti';
import { playSparkleSound } from '../../utils/soundEffects';

export const Section8LastSurprise: React.FC = () => {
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
    <section
      id="surprise"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-24 bg-gradient-to-b from-midnight-950 via-[#18040f] to-midnight-950 overflow-hidden"
    >
      {/* Dreamy Ambient Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-burgundy-600/20 via-dustyRose-500/15 to-gold-400/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-20 max-w-4xl w-full mx-auto text-center flex flex-col items-center">
        <SectionHeader
          number="SECTION 08"
          badge="One Last Surprise 🎁"
          title="Before You Go..."
          subtitle="There is one final wish, held quietly until the very end."
        />

        {/* Lead-in Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif italic text-xl sm:text-2xl text-cream-100 max-w-2xl mx-auto leading-relaxed font-light mb-10"
        >
          "Among all the beautiful things this world has to offer, you will always remain one of my favourites."
        </motion.p>

        {/* Trigger Button or Revealed Surprise Card */}
        <AnimatePresence mode="wait">
          {!isRevealed ? (
            <motion.div
              key="surprise-button-box"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.4 } }}
              className="flex flex-col items-center gap-4"
            >
              {/* Gift Icon Box */}
              <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-tr from-burgundy-900 to-rose-700/60 border border-gold-400/40 flex items-center justify-center shadow-glow-rose mb-2 animate-bounce">
                <Gift className="w-10 h-10 text-gold-300" />
              </div>

              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleOpenSurprise}
                className="group relative px-10 py-4 rounded-full bg-gradient-to-r from-gold-400 via-dustyRose-400 to-gold-500 text-burgundy-950 font-serif font-bold text-sm sm:text-base tracking-widest uppercase shadow-[0_15px_35px_rgba(223,180,94,0.4)] hover:shadow-glow-gold transition-all duration-300 flex items-center gap-2.5"
              >
                <span>OPEN YOUR LAST SURPRISE</span>
                <Heart className="w-4 h-4 text-burgundy-900 fill-current group-hover:scale-125 transition-transform" />
              </motion.button>
              <span className="text-xs text-dustyRose-300/60 font-serif italic">
                Tap to unlock the final blessing
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="surprise-revealed"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="w-full max-w-2xl glass-panel-glow p-8 sm:p-14 rounded-3xl border border-gold-400/50 shadow-luxury relative overflow-hidden"
            >
              {/* Corner Filigrees */}
              <span className="absolute top-4 left-4 text-gold-400/60 text-sm">✦</span>
              <span className="absolute top-4 right-4 text-gold-400/60 text-sm">✦</span>
              <span className="absolute bottom-4 left-4 text-gold-400/60 text-sm">✦</span>
              <span className="absolute bottom-4 right-4 text-gold-400/60 text-sm">✦</span>

              <div className="w-12 h-12 rounded-full bg-gold-400/15 border border-gold-400/40 flex items-center justify-center mx-auto mb-6 text-gold-300">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>

              {/* Exact Final Message */}
              <div className="space-y-4 sm:space-y-5 text-center font-serif">
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-cream-50 font-bold gold-rose-text">
                  Happy Birthday, Aditi.
                </h3>

                <p className="text-base sm:text-xl text-cream-100 font-light leading-relaxed">
                  May you always smile, shine, and find happiness in everything you do.
                </p>

                <p className="text-base sm:text-xl text-cream-100 font-light leading-relaxed">
                  You deserve all the beautiful things this world has to offer.
                </p>

                <p className="text-base sm:text-xl text-dustyRose-200 font-medium italic leading-relaxed">
                  Stay blessed, stay beautiful, and never lose that special sparkle in your eyes.
                </p>

                <div className="h-[1px] w-28 mx-auto my-6 bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />

                <p className="text-lg sm:text-2xl font-serif font-semibold text-gold-200">
                  Always with love, <br />
                  <span className="text-xl sm:text-3xl font-serif italic text-cream-50">
                    Satyam 🧿❤️
                  </span>
                </p>
              </div>

              {/* Replay Confetti Button */}
              <div className="mt-8 pt-6 border-t border-gold-400/15 flex justify-center">
                <button
                  onClick={handleReplay}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-burgundy-950/80 border border-gold-400/30 text-gold-300 hover:text-gold-200 text-xs font-serif tracking-widest uppercase hover:bg-gold-400/10 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Shower more petals</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
