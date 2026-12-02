import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';
import { useExperience } from '../../app/ExperienceContext';
import { playSparkleSound } from '../../utils/soundEffects';

export const EyesScene: React.FC = () => {
  const { nextScene, setCameraPose } = useExperience();
  const [clickedActions, setClickedActions] = useState<string[]>([]);
  const [isHeartFormed, setIsHeartFormed] = useState(false);

  const sculptureRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (sculptureRef.current) {
      sculptureRef.current.rotation.y = Math.sin(time * 0.3) * 0.2;
      sculptureRef.current.rotation.x = Math.cos(time * 0.25) * 0.15;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = time * 0.6;
      ring1Ref.current.rotation.y = time * 0.4;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -time * 0.5;
      ring2Ref.current.rotation.z = time * 0.3;
    }
    if (coreRef.current) {
      const pulse = 1 + Math.sin(time * 4) * 0.1;
      coreRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  const handleAction = (actionKey: string) => {
    playSparkleSound();
    if (!clickedActions.includes(actionKey)) {
      const updated = [...clickedActions, actionKey];
      setClickedActions(updated);

      if (actionKey === 'closer') {
        setCameraPose([0, 0.4, 4.5], [0, 0, 0]);
      } else if (actionKey === 'magic') {
        setCameraPose([1.5, 1.2, 5.5], [0, 0, 0]);
      } else if (actionKey === 'oneMore') {
        setCameraPose([0, 0.5, 7], [0, 0, 0]);
      }

      if (updated.length >= 3) {
        setTimeout(() => {
          setIsHeartFormed(true);
        }, 500);
      }
    }
  };

  return (
    <>
      <ambientLight intensity={0.5} color="#d8b4e2" />
      <directionalLight position={[4, 6, 8]} intensity={1.6} color="#ffe0ea" />
      <pointLight position={[0, 0, 0]} intensity={isHeartFormed ? 3.5 : 1.8} color="#f43f75" />

      {/* 3D Abstract Optical Glass Eye Sculpture */}
      <group ref={sculptureRef} position={[0, 0, 0]}>
        {/* Outer Translucent Glass Sphere */}
        <mesh>
          <sphereGeometry args={[2.2, 48, 48]} />
          <meshPhysicalMaterial
            color="#ffeef6"
            transmission={0.88}
            opacity={1}
            transparent
            roughness={0.08}
            ior={1.45}
            reflectivity={0.6}
            thickness={1.5}
          />
        </mesh>

        {/* Layered Iris Radial Disc */}
        <mesh position={[0, 0, 0.4]}>
          <ringGeometry args={[0.3, 1.6, 64]} />
          <meshStandardMaterial
            color="#be1245"
            emissive="#f43f75"
            emissiveIntensity={1.2}
            side={THREE.DoubleSide}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>

        {/* Central Luminous Sphere / Pupil */}
        <mesh ref={coreRef} position={[0, 0, 0.5]}>
          <sphereGeometry args={[0.42, 32, 32]} />
          <meshStandardMaterial
            color={isHeartFormed ? '#ff1493' : '#1f091c'}
            emissive={isHeartFormed ? '#ff4081' : '#f43f75'}
            emissiveIntensity={isHeartFormed ? 3.5 : 1.5}
            roughness={0.2}
          />
        </mesh>

        {/* Orbiting Gyroscope Reflective Rings */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.6, 0.04, 16, 64]} />
          <meshStandardMaterial color="#dfa58f" metalness={0.9} roughness={0.1} />
        </mesh>

        <mesh ref={ring2Ref}>
          <torusGeometry args={[3.0, 0.035, 16, 64]} />
          <meshStandardMaterial color="#f9c4d5" metalness={0.85} roughness={0.15} />
        </mesh>
      </group>

      {/* 2D Overlay with Shayari & Interactive Triggers */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 sm:p-10 z-20 select-none">
        {/* Top Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-rosePink-300 shadow-sm text-xs font-serif uppercase tracking-[0.25em] text-rosePink-800">
            <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
            <span>Scene 03 • The Eyes of Magic 🧿</span>
          </div>
        </motion.div>

        {/* Center Poetry Display */}
        <div className="text-center max-w-xl mx-auto my-auto space-y-3 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-pink-glow p-5 sm:p-7 rounded-3xl border-2 border-white shadow-xl"
          >
            <p className="font-serif italic text-xs sm:text-sm text-mauve-800 mb-2">
              "Some eyes are beautiful... Some eyes are unforgettable. Aditi, yours make me forget everything else."
            </p>

            <div className="space-y-2 py-2 border-y border-rosePink-200">
              <p className="font-serif text-lg sm:text-xl text-mauve-950 font-bold leading-relaxed">
                "Aditi, tumhari aankhon se thoda darr lagta hai mujhe, <br />
                <span className="rose-gradient-title">Ek nazar jo dekh loon, toh khud par kabu nahi rehta."</span>
              </p>
              <p className="font-serif text-sm sm:text-base text-rosePink-900 italic">
                "Teri aankhon se bachne ki koshish toh bahut karta hoon, <br />
                Par teri ek nazar ke liye hi toh pagal rehta hoon."
              </p>
            </div>

            {/* 3 Interactive Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
              {[
                { key: 'closer', label: 'LOOK CLOSER' },
                { key: 'magic', label: 'FEEL THE MAGIC' },
                { key: 'oneMore', label: 'ONE MORE LOOK' },
              ].map((btn) => (
                <button
                  key={btn.key}
                  onClick={() => handleAction(btn.key)}
                  className={`px-3 py-1.5 rounded-full text-xs font-serif font-bold transition-all shadow-sm ${
                    clickedActions.includes(btn.key)
                      ? 'bg-rosePink-500 text-white shadow-glow-pink scale-105'
                      : 'bg-white/90 text-rosePink-800 border border-rosePink-300 hover:bg-rosePink-50'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Gate to Next World */}
        <div className="text-center mx-auto pointer-events-auto">
          <AnimatePresence>
            {isHeartFormed && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/90 text-rosePink-800 text-xs font-serif italic shadow-sm">
                  <Heart className="w-3.5 h-3.5 text-rosePink-500 fill-current" />
                  <span>The optical sculpture unlocked a portal to her garden!</span>
                </div>
                <button
                  onClick={nextScene}
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-xs sm:text-sm tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2"
                >
                  <span>STEP INTO THE GARDEN</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};
