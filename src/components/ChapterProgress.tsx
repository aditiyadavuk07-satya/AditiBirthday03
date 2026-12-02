import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExperience } from '../app/ExperienceContext';
import { SCENES_DATA } from '../data/scenes';
import { SceneId } from '../types';

export const ChapterProgress: React.FC = () => {
  const { currentScene, unlockedScenes, goToScene } = useExperience();
  const [hoveredScene, setHoveredScene] = useState<SceneId | null>(null);

  const currentIndex = SCENES_DATA.findIndex((s) => s.id === currentScene);
  const activeMeta = SCENES_DATA[currentIndex] || SCENES_DATA[0];

  return (
    <nav aria-label="3D World Progress" className="fixed top-5 inset-x-0 z-40 flex flex-col items-center pointer-events-none select-none">
      {/* Delicate Curved Constellation Line Container */}
      <div className="relative pointer-events-auto flex items-center justify-center gap-2 sm:gap-4 px-4 sm:px-6 py-2 rounded-full bg-rosePink-950/20 backdrop-blur-md border border-white/20 shadow-lg">
        {/* SVG Connecting Curved Thread */}
        <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-rosePink-300/60 to-transparent pointer-events-none" />

        {SCENES_DATA.map((scene) => {
          const isCurrent = scene.id === currentScene;
          const isUnlocked = unlockedScenes.includes(scene.id);

          return (
            <div key={scene.id} className="relative flex items-center justify-center">
              <button
                disabled={!isUnlocked}
                onClick={() => goToScene(scene.id)}
                onMouseEnter={() => setHoveredScene(scene.id)}
                onMouseLeave={() => setHoveredScene(null)}
                aria-label={`Go to ${scene.name}`}
                className={`relative group p-1 transition-all outline-none ${
                  isUnlocked ? 'cursor-pointer' : 'cursor-not-allowed opacity-40'
                }`}
              >
                {/* Outer Glow Halo for Active Point */}
                {isCurrent && (
                  <motion.div
                    layoutId="activeGlow"
                    className="absolute inset-0 rounded-full bg-rosePink-500/40 blur-md animate-ping"
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}

                {/* Point Node */}
                <div
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border transition-all flex items-center justify-center ${
                    isCurrent
                      ? 'border-white bg-gradient-to-tr from-rosePink-500 to-roseGold-400 scale-125 shadow-glow-pink'
                      : isUnlocked
                      ? 'border-rosePink-300 bg-white/80 hover:bg-rosePink-300 hover:scale-110'
                      : 'border-white/30 bg-mauve-900/40'
                  }`}
                >
                  {isCurrent && (
                    <div className="w-1.5 h-1.5 rounded-full bg-white shadow-sm" />
                  )}
                </div>
              </button>

              {/* Hover Tooltip */}
              <AnimatePresence>
                {hoveredScene === scene.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-xl bg-mauve-950/80 text-white text-[10px] font-serif border border-white/20 shadow-xl backdrop-blur-md pointer-events-none z-50"
                  >
                    <span className="text-rosePink-300 font-mono mr-1">{scene.numberStr}</span>
                    <span>{scene.name}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* World Subtitle Banner */}
      <motion.div
        key={currentScene}
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-2 text-center"
      >
        <span className="text-[11px] sm:text-xs font-serif italic text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
          World 0{activeMeta.index} • {activeMeta.name}
        </span>
      </motion.div>
    </nav>
  );
};
