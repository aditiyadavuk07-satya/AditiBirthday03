import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { Sparkles, Heart, ArrowRight } from 'lucide-react';
import { useExperience } from '../../app/ExperienceContext';
import { POETRY_VERSES } from '../../data/poetry';
import { playSparkleSound } from '../../utils/soundEffects';

export const PoetryScene: React.FC = () => {
  const { nextScene } = useExperience();
  const [discoveredFlowers, setDiscoveredFlowers] = useState<number[]>([1]); // First discovered, 2 & 3 clickable!

  const handleBloomFlower = (id: number) => {
    playSparkleSound();
    if (!discoveredFlowers.includes(id)) {
      setDiscoveredFlowers((prev) => [...prev, id]);
    }
  };

  const isAllDiscovered = discoveredFlowers.length >= 3;

  return (
    <>
      <ambientLight intensity={0.8} color="#ffd6e8" />
      <directionalLight position={[5, 10, 5]} intensity={1.8} color="#ffe5d9" />
      <pointLight position={[0, 2, 0]} intensity={2} color="#f43f75" />

      {/* 3D Sakura & Rose Tree Structure */}
      <SakuraTree3D onFlowerClick={handleBloomFlower} discovered={discoveredFlowers} />

      {/* 2D Overlay with Poetry Cards */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 sm:p-10 z-20 select-none">
        {/* Top Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-rosePink-300 shadow-sm text-xs font-serif uppercase tracking-[0.25em] text-rosePink-800">
            <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
            <span>Scene 06 • The Poetry Garden 🌸</span>
          </div>
        </motion.div>

        {/* Center Poetry Cards Showcase */}
        <div className="pointer-events-auto max-w-lg mx-auto my-auto space-y-3">
          {POETRY_VERSES.slice(0, discoveredFlowers.length).map((verse, idx) => (
            <motion.div
              key={verse.id}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-pink-glow p-4 sm:p-5 rounded-2xl border border-white text-left shadow-lg"
            >
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-rosePink-700 mb-1.5">
                <span>Verse 0{verse.id} • {verse.theme}</span>
                <Heart className="w-3 h-3 text-rosePink-500 fill-current" />
              </div>
              <div className="space-y-1">
                {verse.hindi.map((line, lIdx) => (
                  <p
                    key={lIdx}
                    className={`font-serif text-sm sm:text-base ${
                      lIdx === 0 ? 'text-mauve-950' : 'rose-gradient-title font-bold italic'
                    }`}
                  >
                    "{line}"
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Interactive Prompt / Gate */}
        <div className="text-center mx-auto pointer-events-auto">
          {!isAllDiscovered ? (
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  onClick={() => handleBloomFlower(num)}
                  className={`px-3 py-1.5 rounded-full text-xs font-serif font-bold transition-all shadow-sm ${
                    discoveredFlowers.includes(num)
                      ? 'bg-rosePink-500 text-white shadow-glow-pink'
                      : 'bg-white/90 text-rosePink-700 border border-rosePink-300 hover:bg-rosePink-50 animate-bounce'
                  }`}
                >
                  🌸 Bloom Flower 0{num}
                </button>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-2"
            >
              <p className="text-xs sm:text-sm font-serif italic text-rosePink-950 font-bold bg-white/85 px-4 py-1 rounded-full shadow-sm">
                "Some feelings are too beautiful to be explained in words."
              </p>
              <button
                onClick={nextScene}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-xs sm:text-sm tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2"
              >
                <span>ENTER THE FINAL DIMENSION</span>
                <ArrowRight className="w-4 h-4 animate-pulse" />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

const SakuraTree3D: React.FC<{
  onFlowerClick: (id: number) => void;
  discovered: number[];
}> = ({ onFlowerClick, discovered }) => {
  const treeRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (treeRef.current) {
      treeRef.current.rotation.y = Math.sin(time * 0.2) * 0.05;
    }
  });

  return (
    <group ref={treeRef} position={[0, -1.8, 0]}>
      {/* Trunk */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.3, 0.45, 3.2, 16]} />
        <meshStandardMaterial color="#4a2e2b" roughness={0.7} />
      </mesh>

      {/* Foliage Canopy Cloud */}
      <mesh position={[0, 3.2, 0]}>
        <sphereGeometry args={[2.2, 32, 32]} />
        <meshStandardMaterial
          color="#f9c4d5"
          emissive="#f43f75"
          emissiveIntensity={0.25}
          roughness={0.4}
        />
      </mesh>

      {/* 3 Interactive Glowing Flowers */}
      {[
        { id: 1, pos: [-1.2, 3.5, 1.2] as [number, number, number] },
        { id: 2, pos: [1.3, 3.8, 0.8] as [number, number, number] },
        { id: 3, pos: [0, 4.2, 1.6] as [number, number, number] },
      ].map((fl) => (
        <mesh
          key={fl.id}
          position={fl.pos}
          onClick={(e) => {
            e.stopPropagation();
            onFlowerClick(fl.id);
          }}
          onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { document.body.style.cursor = 'auto'; }}
        >
          <sphereGeometry args={[0.25, 16, 16]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ff1493"
            emissiveIntensity={discovered.includes(fl.id) ? 3 : 1}
          />
        </mesh>
      ))}
    </group>
  );
};
