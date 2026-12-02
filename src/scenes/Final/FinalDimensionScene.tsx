import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Sparkles, RefreshCw } from 'lucide-react';
import { useExperience } from '../../app/ExperienceContext';
import { fireRosePetals, fireHeartExplosion } from '../../utils/confetti';
import { playSparkleSound } from '../../utils/soundEffects';

export const FinalDimensionScene: React.FC = () => {
  const { goToScene } = useExperience();
  const [isBoxOpen, setIsBoxOpen] = useState(false);

  const boxRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (boxRef.current) {
      boxRef.current.rotation.y = time * 0.2;
    }
    if (lidRef.current && isBoxOpen) {
      lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, 2.5, 0.05);
      lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, 0.4, 0.05);
    }
  });

  const handleOpenGift = () => {
    if (isBoxOpen) return;
    setIsBoxOpen(true);
    playSparkleSound();
    fireRosePetals();
    fireHeartExplosion();
  };

  const handleReplay = () => {
    playSparkleSound();
    goToScene('ROSE_UNIVERSE');
  };

  return (
    <>
      <ambientLight intensity={0.9} color="#ffe0ea" />
      <directionalLight position={[8, 12, 8]} intensity={2.2} color="#fff" />
      <pointLight position={[0, 1, 0]} intensity={isBoxOpen ? 4.5 : 2} color="#f43f75" />

      {/* 3D Giant Luxury Gift Box */}
      <group ref={boxRef} position={[0, -0.2, 0]}>
        {/* Box Base */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.2, 1.8, 2.2]} />
          <meshStandardMaterial
            color="#f9c4d5"
            roughness={0.25}
            metalness={0.3}
          />
        </mesh>

        {/* Box Lid with Satiny Ribbon */}
        <mesh
          ref={lidRef}
          position={[0, 1.0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            handleOpenGift();
          }}
          onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { document.body.style.cursor = 'auto'; }}
        >
          <boxGeometry args={[2.35, 0.35, 2.35]} />
          <meshStandardMaterial
            color="#f43f75"
            roughness={0.2}
            metalness={0.4}
          />
        </mesh>

        {/* Satin Cross Ribbon */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.25, 1.85, 0.35]} />
          <meshStandardMaterial color="#dfa58f" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.35, 1.85, 2.25]} />
          <meshStandardMaterial color="#dfa58f" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* 3D Floating Typography when box is opened */}
      {isBoxOpen && (
        <group position={[0, 2.6, -1]}>
          <Text
            fontSize={0.65}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            HAPPY 19TH BIRTHDAY ADITI
            <meshStandardMaterial color="#fff" emissive="#f43f75" emissiveIntensity={0.8} />
          </Text>
        </group>
      )}

      {/* 2D Overlay Celebration & Final Blessing */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 sm:p-10 z-20 select-none">
        {/* Top Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-rosePink-300 shadow-sm text-xs font-serif uppercase tracking-[0.25em] text-rosePink-800">
            <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
            <span>Scene 07 • The Final Dimension 🎁</span>
          </div>
        </motion.div>

        {/* Center Revealed Message Card */}
        <div className="pointer-events-auto max-w-xl mx-auto my-auto text-center">
          <AnimatePresence>
            {!isBoxOpen ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3"
              >
                <button
                  onClick={handleOpenGift}
                  className="px-10 py-4 rounded-full bg-gradient-to-r from-rosePink-500 via-rosePink-600 to-roseGold-500 text-white font-serif font-bold text-sm sm:text-base tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2.5 animate-bounce"
                >
                  <Gift className="w-5 h-5" />
                  <span>OPEN YOUR LAST SURPRISE ❤️</span>
                </button>
                <span className="text-xs font-serif italic text-white drop-shadow-md">
                  Tap the button or the 3D gift box to open
                </span>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="glass-pink-glow p-6 sm:p-10 rounded-3xl border-2 border-white shadow-2xl"
              >
                <div className="space-y-3 font-serif">
                  <h2 className="text-2xl sm:text-4xl font-bold rose-gradient-title">
                    Happy Birthday, Aditi.
                  </h2>
                  <p className="text-base sm:text-lg text-mauve-950 font-light leading-relaxed">
                    "In a universe full of billions of stars, you will always be my favourite one."
                  </p>
                  <p className="text-base sm:text-lg text-mauve-950 font-light leading-relaxed">
                    May every beautiful dream of yours come true.
                  </p>
                  <p className="text-base sm:text-lg text-rosePink-900 font-medium italic">
                    Stay blessed, stay beautiful, and never lose that special sparkle in your eyes.
                  </p>
                  <div className="h-[1px] w-24 mx-auto my-3 bg-rosePink-300" />
                  <p className="text-base sm:text-xl font-bold text-rosePink-800">
                    Always with love, <br />
                    <span className="text-xl sm:text-2xl font-serif italic text-mauve-950">
                      Satyam ❤️🧿
                    </span>
                  </p>
                </div>

                <div className="mt-5 flex justify-center">
                  <button
                    onClick={handleReplay}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rosePink-50 border border-rosePink-300 text-rosePink-800 text-xs font-serif font-bold tracking-widest uppercase hover:bg-rosePink-100 transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Replay The 3D Journey</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Master Footer with Exact Signature */}
        <footer className="text-center pt-4 pb-2 select-none pointer-events-auto">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <Heart className="w-3.5 h-3.5 text-rosePink-500 fill-current animate-pulse" />
          </div>
          <p className="font-serif italic text-xs sm:text-sm text-rosePink-900 font-semibold drop-shadow-sm">
            "Some websites are built with code. This one was built with feelings. — Satyam ❤️"
          </p>
        </footer>
      </div>
    </>
  );
};
