import React from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { SceneStagePhase } from './types';

interface SceneNavigationProps {
  activeIndex: number;
  totalScenes: number;
  ctaLabel: string;
  phase: SceneStagePhase;
  isIdleDimmed: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSkipIntro: () => void;
  onReplayIntro: () => void;
  onReplayJourney: () => void;
}

export const SceneNavigation: React.FC<SceneNavigationProps> = ({
  activeIndex,
  totalScenes,
  ctaLabel,
  phase,
  isIdleDimmed,
  onPrev,
  onNext,
  onSkipIntro,
  onReplayIntro,
  onReplayJourney,
}) => {
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === totalScenes - 1;

  if (phase === 'intro') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="pointer-events-auto flex items-center gap-2"
      >
        <button
          onClick={onSkipIntro}
          className="px-4 py-1.5 rounded-full bg-[#190C20]/60 hover:bg-[#48172F]/80 text-[#F9E8EF]/90 hover:text-white border border-[#E7BD83]/35 backdrop-blur-md text-[11px] font-serif italic tracking-wider transition-all hover:scale-105 flex items-center gap-1.5 shadow-lg"
        >
          <span>Skip Intro</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#E7BD83]" />
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: isIdleDimmed ? 0.28 : 1, y: 0 }}
      whileHover={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="pointer-events-auto inline-flex items-center gap-1.5 sm:gap-2 px-2 py-1.5 rounded-full bg-[#190C20]/65 backdrop-blur-xl border border-[#E7BD83]/28 shadow-[0_10px_35px_rgba(0,0,0,0.5)]"
    >
      {/* Subtle Previous Chevron */}
      <motion.button
        whileHover={!isFirst ? { x: -2 } : undefined}
        whileTap={!isFirst ? { scale: 0.92 } : undefined}
        onClick={onPrev}
        disabled={isFirst}
        aria-label="Previous Chapter"
        title="Previous Chapter"
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
          isFirst
            ? 'opacity-30 cursor-not-allowed text-[#F9E8EF]/40'
            : 'text-[#F9E8EF]/85 hover:text-white hover:bg-[#48172F]/70 cursor-pointer'
        }`}
      >
        <ChevronLeft className="w-4 h-4" />
      </motion.button>

      {/* Discreet Replay Intro Icon */}
      <motion.button
        whileHover={{ rotate: -45 }}
        whileTap={{ scale: 0.9 }}
        onClick={onReplayIntro}
        aria-label="Replay cinematic intro"
        title="Replay cinematic intro"
        className="w-8 h-8 rounded-full flex items-center justify-center text-[#E7BD83]/80 hover:text-[#E7BD83] hover:bg-[#48172F]/60 transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </motion.button>

      <div className="w-[1px] h-4 bg-[#E7BD83]/25" />

      {/* Bespoke Champagne-Rose Continue / CTA Pill */}
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={isLast ? onReplayJourney : onNext}
        className="group relative overflow-hidden px-5 sm:px-6 py-2 rounded-full bg-gradient-to-r from-[#48172F] via-[#7a244c] to-[#48172F] text-[#F9E8EF] font-serif text-xs sm:text-[13px] tracking-widest uppercase border border-[#E7BD83]/45 hover:border-[#E7BD83]/85 shadow-[0_0_20px_rgba(242,123,165,0.22)] transition-all flex items-center gap-2 cursor-pointer"
      >
        <span className="relative z-10">{ctaLabel}</span>
        {isLast ? (
          <RotateCcw className="relative z-10 w-3.5 h-3.5 text-[#E7BD83]" />
        ) : (
          <ChevronRight className="relative z-10 w-3.5 h-3.5 text-[#E7BD83] group-hover:translate-x-0.5 transition-transform" />
        )}
      </motion.button>
    </motion.div>
  );
};
