import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Check, ArrowRight } from 'lucide-react';
import { playSparkleSound } from '../../utils/soundEffects';
import { fireRosePetals } from '../../utils/confetti';

interface Chapter03Props {
  onUnlockNext: () => void;
}

const WORDS = ['Beautiful', 'Special', 'Irreplaceable'];

interface FloatingHeartItem {
  id: number;
  initialX: number;
  initialY: number;
  size: number;
  color: string;
}

export const Chapter03UniverseMiniGame: React.FC<Chapter03Props> = ({ onUnlockNext }) => {
  const [collectedCount, setCollectedCount] = useState(0);
  const [poppedIds, setPoppedIds] = useState<number[]>([]);

  // 6 floating hearts distributed on screen
  const floatingHearts: FloatingHeartItem[] = [
    { id: 1, initialX: 15, initialY: 35, size: 48, color: '#f43f75' },
    { id: 2, initialX: 75, initialY: 25, size: 52, color: '#fb7199' },
    { id: 3, initialX: 30, initialY: 65, size: 44, color: '#e11d59' },
    { id: 4, initialX: 70, initialY: 70, size: 50, color: '#f472b6' },
    { id: 5, initialX: 50, initialY: 45, size: 46, color: '#be1245' },
    { id: 6, initialX: 85, initialY: 50, size: 42, color: '#ec4899' },
  ];

  const handleHeartClick = (id: number) => {
    if (poppedIds.includes(id) || collectedCount >= 3) return;

    playSparkleSound();
    setPoppedIds((prev) => [...prev, id]);
    const newCount = collectedCount + 1;
    setCollectedCount(newCount);

    if (newCount === 3) {
      fireRosePetals();
    }
  };

  const handleProceed = () => {
    playSparkleSound();
    onUnlockNext();
  };

  const isCompleted = collectedCount >= 3;

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] w-full flex flex-col items-center justify-center px-4 py-8 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/3 w-[450px] h-[450px] bg-rosePink-200/40 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-20 max-w-3xl w-full text-center flex flex-col items-center">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-rosePink-300 bg-white/80 backdrop-blur-md text-xs tracking-[0.25em] uppercase text-rosePink-700 font-serif mb-4"
        >
          <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
          <span>Chapter 03 • A Little Universe Called Aditi</span>
        </motion.div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-mauve-950 mb-3">
          Do You Know How Special You Are?
        </h1>

        <p className="font-serif italic text-base sm:text-lg text-mauve-800 leading-relaxed max-w-xl mx-auto mb-6">
          "Aditi, I don't think you realize how beautiful your presence is. Sometimes, even the smallest moments become special just because you are a part of them."
        </p>

        {/* Mini-Game Floating Hearts Area */}
        <div className="relative w-full max-w-md h-[240px] sm:h-[260px] glass-pink-card rounded-3xl p-4 my-2 overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between z-20 text-xs font-serif text-rosePink-700">
            <span>Tap 3 floating hearts:</span>
            <span className="font-mono font-bold bg-rosePink-100 px-2.5 py-0.5 rounded-full">
              {collectedCount} / 3 collected
            </span>
          </div>

          {/* Interactive Floating Hearts */}
          <div className="absolute inset-0">
            {floatingHearts.map((h, idx) => {
              const isPopped = poppedIds.includes(h.id);
              if (isPopped) return null;

              return (
                <motion.button
                  key={h.id}
                  onClick={() => handleHeartClick(h.id)}
                  style={{
                    position: 'absolute',
                    left: `${h.initialX}%`,
                    top: `${h.initialY}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  animate={{
                    y: [0, -12, 0],
                    x: [0, (idx % 2 === 0 ? 6 : -6), 0],
                    rotate: [0, (idx % 2 === 0 ? 8 : -8), 0],
                  }}
                  transition={{
                    duration: 3 + (idx % 3),
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  whileHover={{ scale: 1.25 }}
                  whileTap={{ scale: 0.85 }}
                  className="group cursor-pointer select-none outline-none"
                  aria-label="Collect heart"
                >
                  <div
                    className="rounded-full p-2.5 shadow-md flex items-center justify-center transition-transform"
                    style={{ backgroundColor: h.color }}
                  >
                    <Heart className="w-5 h-5 text-white fill-current group-hover:scale-110 transition-transform" />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Words Revealed Row */}
          <div className="z-20 flex items-center justify-center gap-2 pt-2">
            {WORDS.map((w, index) => {
              const isUnlocked = collectedCount > index;
              return (
                <motion.div
                  key={w}
                  animate={isUnlocked ? { scale: [0.8, 1.1, 1], opacity: 1 } : { opacity: 0.35 }}
                  className={`px-3 py-1 rounded-full text-xs font-serif italic font-semibold border ${
                    isUnlocked
                      ? 'bg-rosePink-500 text-white border-rosePink-600 shadow-sm'
                      : 'bg-white/60 text-mauve-400 border-rosePink-200'
                  }`}
                >
                  {isUnlocked ? (
                    <span className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-white" />
                      <span>{w}</span>
                    </span>
                  ) : (
                    <span>Heart 0{index + 1}</span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Completion Message & Next Chapter Button */}
        <AnimatePresence>
          {isCompleted && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-6 flex flex-col items-center gap-4"
            >
              <div className="glass-pink-glow px-6 py-3 rounded-2xl max-w-md">
                <p className="font-serif italic text-base sm:text-lg text-rosePink-900 font-medium">
                  "See? Even these little hearts know how special you are."
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleProceed}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-sm tracking-widest uppercase shadow-glow-pink hover:shadow-lg transition-all flex items-center gap-2"
              >
                <span>DISCOVER SOMETHING ELSE ♡</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
