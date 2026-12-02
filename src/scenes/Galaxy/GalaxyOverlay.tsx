import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import { PlanetInfo } from './GalaxyScene3D';
import { GALAXY_PLANETS } from '../../app/Scene3DManager';

interface GalaxyOverlayProps {
  visitedPlanets: number[];
  activePlanet: PlanetInfo | null;
  onClosePlanet: () => void;
  onNextScene: () => void;
  onSelectPlanet?: (planet: PlanetInfo) => void;
}

export const GalaxyOverlay: React.FC<GalaxyOverlayProps> = ({
  visitedPlanets,
  activePlanet,
  onClosePlanet,
  onNextScene,
  onSelectPlanet,
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 sm:p-10 z-20 select-none">
      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-rosePink-300 shadow-sm text-xs font-serif uppercase tracking-[0.25em] text-rosePink-800">
          <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
          <span>Scene 02 • The Galaxy of Aditi</span>
        </div>
      </motion.div>

      {/* Active Planet Message Modal / Card */}
      <div className="pointer-events-auto max-w-md mx-auto my-auto text-center">
        <AnimatePresence mode="wait">
          {activePlanet && (
            <motion.div
              key={activePlanet.id}
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-pink-glow p-6 sm:p-8 rounded-3xl border-2 border-white shadow-2xl"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rosePink-500 text-white text-[10px] font-serif uppercase tracking-widest mb-3">
                <Check className="w-3 h-3" />
                <span>{activePlanet.tag}</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-mauve-950 font-bold mb-2">
                {activePlanet.name}
              </h3>
              <p className="font-serif italic text-base sm:text-lg text-rosePink-900 leading-relaxed">
                "{activePlanet.message}"
              </p>
              <button
                onClick={onClosePlanet}
                className="mt-4 px-4 py-1.5 rounded-full bg-rosePink-500 text-white text-xs font-serif font-bold shadow-sm hover:bg-rosePink-600 transition-colors"
              >
                Close & Continue Exploring
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Navigation & Unlocked Portal */}
      <div className="text-center mx-auto pointer-events-auto flex flex-col items-center gap-2">
        {/* Interactive Planet Discovery Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {GALAXY_PLANETS.map((planet) => (
            <button
              key={planet.id}
              onClick={() => onSelectPlanet && onSelectPlanet(planet)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-serif font-bold transition-all shadow-sm ${
                visitedPlanets.includes(planet.id)
                  ? 'bg-rosePink-500 text-white shadow-glow-pink'
                  : 'bg-white/90 text-rosePink-800 border border-rosePink-300 hover:bg-rosePink-50'
              }`}
            >
              🪐 {planet.name}
            </button>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-2 mt-1"
        >
          <button
            onClick={onNextScene}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-xs sm:text-sm tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2 border-2 border-white/80 animate-pulse"
          >
            <span>ENTER THE NEXT WORLD</span>
            <ArrowRight className="w-4 h-4 animate-pulse" />
          </button>
        </motion.div>
      </div>
    </div>
  );
};
