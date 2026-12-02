import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { MainRose } from './MainRose';
import { FloatingPetals3D } from './FloatingPetals3D';
import { useExperience } from '../../app/ExperienceContext';
import { playEnvelopeOpenSound, playSparkleSound } from '../../utils/soundEffects';

export const RoseScene: React.FC = () => {
  const { nextScene } = useExperience();
  const [isOpen, setIsOpen] = useState(false);

  const handleHeartClick = () => {
    if (isOpen) return;
    setIsOpen(true);
    playEnvelopeOpenSound();

    setTimeout(() => {
      playSparkleSound();
      nextScene();
    }, 1800);
  };

  return (
    <>
      {/* 3D Scene Elements */}
      <ambientLight intensity={0.7} color="#fff0f5" />
      <directionalLight position={[5, 8, 5]} intensity={1.5} color="#ffd5c2" castShadow />
      <pointLight position={[-4, 3, -3]} intensity={1.2} color="#f28baf" />
      <pointLight position={[0, 1.2, 0]} intensity={isOpen ? 3 : 1} color="#ff4081" />

      {/* Reflective Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#f9c4d5" roughness={0.15} metalness={0.7} />
      </mesh>

      {/* Main 3D Rose */}
      <MainRose isOpen={isOpen} onHeartClick={handleHeartClick} />

      {/* 3D Drifting Rose Petals */}
      <FloatingPetals3D count={140} />

      {/* 2D Cinematic Typography Overlay */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 sm:p-12 z-20 select-none">
        {/* Top Story Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-center mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-rosePink-300 shadow-sm text-xs font-serif uppercase tracking-[0.25em] text-rosePink-800">
            <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
            <span>Scene 01 • The Enchanted Rose Universe</span>
          </div>
        </motion.div>

        {/* Center Cinematic Narrative */}
        <div className="text-center max-w-xl mx-auto my-auto space-y-3">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="font-serif italic text-lg sm:text-2xl text-mauve-900 drop-shadow-sm font-light"
          >
            "Somewhere in this infinite universe..."
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.8 }}
            className="font-serif italic text-xl sm:text-3xl text-rosePink-800 font-medium"
          >
            "Someone deserves a world of her own."
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 2.8 }}
            className="font-serif font-bold text-3xl sm:text-5xl text-mauve-950 tracking-wide rose-gradient-title pt-1"
          >
            A WORLD CREATED FOR ADITI.
          </motion.h1>
        </div>

        {/* Bottom Interactive Prompt & Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.2 }}
          className="text-center mx-auto pointer-events-auto"
        >
          <button
            onClick={handleHeartClick}
            className="group px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 via-rosePink-600 to-roseGold-500 text-white font-serif font-bold text-xs sm:text-sm tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2"
          >
            <span>TAP TO ENTER ADITI'S UNIVERSE</span>
            <Heart className="w-4 h-4 fill-current group-hover:scale-125 transition-transform" />
          </button>
          <span className="block text-[11px] font-serif italic text-rosePink-900 mt-2">
            Click the glowing heart at the center of the rose to begin
          </span>
        </motion.div>
      </div>
    </>
  );
};
