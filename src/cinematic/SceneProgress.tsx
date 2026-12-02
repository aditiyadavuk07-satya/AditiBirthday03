import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CinematicSceneConfig } from './types';

interface SceneProgressProps {
  scenes: CinematicSceneConfig[];
  activeIndex: number;
  visitedIndices: number[];
  isIdleDimmed: boolean;
  onSelectScene: (index: number) => void;
  onSwitchClassicMode?: () => void;
}

export const SceneProgress: React.FC<SceneProgressProps> = ({
  scenes,
  activeIndex,
  visitedIndices,
  isIdleDimmed,
  onSelectScene,
  onSwitchClassicMode,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const activeScene = scenes[activeIndex] || scenes[0];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 pointer-events-none select-none px-4 sm:px-8 pt-4 transition-opacity duration-700 ${
        isIdleDimmed ? 'opacity-35 hover:opacity-100' : 'opacity-100'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        {/* Left Delicate Title Whisper */}
        <div className="hidden md:flex items-center gap-2.5 text-[#F9E8EF]/80">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E7BD83] shadow-[0_0_8px_#E7BD83]" />
          <span className="font-cinzel text-[10px] tracking-[0.28em] uppercase">
            Aditi • 03 Dec
          </span>
        </div>

        {/* Central Constellation Dots */}
        <nav
          aria-label="Chapter Progress"
          className="pointer-events-auto relative mx-auto md:mx-0 flex items-center gap-2 sm:gap-3.5 px-4 py-1.5 rounded-full bg-[#190C20]/55 backdrop-blur-xl border border-[#E7BD83]/25 shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
        >
          <div className="hidden sm:block absolute inset-x-6 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#E7BD83]/35 to-transparent pointer-events-none" />

          {scenes.map((scene, idx) => {
            const isCurrent = idx === activeIndex;
            const isVisited = visitedIndices.includes(idx);

            return (
              <div key={scene.id} className="relative flex items-center justify-center">
                <button
                  onClick={() => onSelectScene(idx)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  aria-label={`Scene ${scene.numberStr}: ${scene.title}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className="relative p-1.5 focus:outline-none cursor-pointer group"
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="luxConstellationActive"
                      className="absolute inset-0 rounded-full bg-[#F27BA5]/30 blur-[5px]"
                      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    />
                  )}

                  <span
                    className={`relative z-10 block rounded-full transition-all duration-300 ${
                      isCurrent
                        ? 'w-3 h-3 bg-gradient-to-tr from-[#F27BA5] to-[#E7BD83] ring-2 ring-[#F9E8EF]/80 scale-110 shadow-[0_0_12px_rgba(242,123,165,0.85)]'
                        : isVisited
                        ? 'w-2 h-2 bg-[#E7BD83]/85 group-hover:scale-125 group-hover:bg-[#F9E8EF]'
                        : 'w-1.5 h-1.5 bg-[#F9E8EF]/35 group-hover:scale-125 group-hover:bg-[#F27BA5]'
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {hoveredIdx === idx && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.95 }}
                      className="hidden sm:block absolute top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-[#190C20]/95 text-[#F9E8EF] text-[10px] font-serif tracking-wide border border-[#E7BD83]/30 shadow-2xl pointer-events-none z-50"
                    >
                      <span className="text-[#E7BD83] font-cinzel mr-1.5">
                        {scene.romanNumeral}.
                      </span>
                      <span>{scene.title}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Subtle Secondary Classic Mode Toggle */}
        {onSwitchClassicMode ? (
          <button
            onClick={onSwitchClassicMode}
            className="pointer-events-auto hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-[#190C20]/50 hover:bg-[#48172F]/70 text-[#F9E8EF]/80 hover:text-[#F9E8EF] border border-[#E7BD83]/20 text-[10px] font-serif tracking-wider transition-all backdrop-blur-md"
          >
            Classic Worlds ✦
          </button>
        ) : (
          <div className="hidden md:block w-24" />
        )}
      </div>

      {/* Whispering Chapter Subtitle */}
      <motion.div
        key={activeScene.id}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="mt-2 text-center"
      >
        <span className="text-[11px] sm:text-xs font-serif italic tracking-wider text-[#F9E8EF]/85 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
          <span className="text-[#E7BD83] not-italic font-cinzel text-[10px] mr-1.5">
            {activeScene.romanNumeral}
          </span>
          {activeScene.title}
        </span>
      </motion.div>
    </header>
  );
};
