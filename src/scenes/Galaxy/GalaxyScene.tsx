import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import { useExperience } from '../../app/ExperienceContext';
import { playSparkleSound } from '../../utils/soundEffects';

interface PlanetInfo {
  id: number;
  name: string;
  tag: string;
  message: string;
  color: string;
  emissive: string;
  radius: number;
  orbitRadius: number;
  speed: number;
  hasRing?: boolean;
}

export const GalaxyScene: React.FC = () => {
  const { nextScene } = useExperience();
  const [visitedPlanets, setVisitedPlanets] = useState<number[]>([]);
  const [activePlanet, setActivePlanet] = useState<PlanetInfo | null>(null);

  const planets: PlanetInfo[] = [
    {
      id: 1,
      name: 'Planet of Grace',
      tag: 'Beautiful',
      message: 'You make ordinary moments feel extraordinary.',
      color: '#f43f75',
      emissive: '#fb7199',
      radius: 0.9,
      orbitRadius: 4.5,
      speed: 0.45,
      hasRing: true,
    },
    {
      id: 2,
      name: 'Planet of Radiance',
      tag: 'Special',
      message: 'There is something about you that makes you different from everyone else.',
      color: '#dfa58f',
      emissive: '#ffd5c2',
      radius: 0.75,
      orbitRadius: 7.2,
      speed: 0.3,
    },
    {
      id: 3,
      name: 'Planet of Serenity',
      tag: 'One of a Kind',
      message: 'Some people are simply impossible to replace.',
      color: '#fff8f8',
      emissive: '#fce7f3',
      radius: 0.85,
      orbitRadius: 9.8,
      speed: 0.2,
    },
  ];

  const handlePlanetClick = (p: PlanetInfo) => {
    playSparkleSound();
    setActivePlanet(p);
    if (!visitedPlanets.includes(p.id)) {
      setVisitedPlanets((prev) => [...prev, p.id]);
    }
  };

  const isAllVisited = visitedPlanets.length >= 3;

  return (
    <>
      <ambientLight intensity={0.8} color="#ffe0ea" />
      <directionalLight position={[10, 10, 10]} intensity={1.8} color="#fff" />
      <pointLight position={[0, 0, 0]} intensity={2.5} color="#f43f75" />

      {/* Central 3D Floating Typography: "ADITI" */}
      <group position={[0, 0.4, 0]}>
        <Text
          fontSize={1.4}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          ADITI
          <meshStandardMaterial
            color="#fff8f8"
            emissive="#f43f75"
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.8}
          />
        </Text>
      </group>

      {/* 3 Orbiting Planets */}
      {planets.map((p) => (
        <OrbitingPlanet
          key={p.id}
          planet={p}
          onClick={() => handlePlanetClick(p)}
          isVisited={visitedPlanets.includes(p.id)}
        />
      ))}

      {/* 2D Narrative UI & Message Cards */}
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
                  onClick={() => setActivePlanet(null)}
                  className="mt-4 text-xs font-serif font-bold text-rosePink-700 underline"
                >
                  Close & Explore Next Planet
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Navigation & Unlocked Portal */}
        <div className="text-center mx-auto pointer-events-auto">
          {!isAllVisited ? (
            <div className="bg-white/80 backdrop-blur-md px-5 py-2 rounded-full border border-rosePink-200 text-xs font-serif text-mauve-900 shadow-sm">
              Click all 3 orbiting planets to unlock the heart portal ({visitedPlanets.length}/3 discovered)
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-2"
            >
              <p className="text-xs sm:text-sm font-serif italic text-rosePink-950 font-bold bg-white/85 px-4 py-1 rounded-full shadow-sm">
                "Somewhere beyond these stars, there is something I want to show you."
              </p>
              <button
                onClick={nextScene}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-xs sm:text-sm tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2"
              >
                <span>ENTER THE NEXT WORLD</span>
                <ArrowRight className="w-4 h-4 animate-pulse" />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

const OrbitingPlanet: React.FC<{
  planet: PlanetInfo;
  onClick: () => void;
  isVisited: boolean;
}> = ({ planet, onClick, isVisited }) => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = time * planet.speed;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.8;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Orbit Track Line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[planet.orbitRadius - 0.02, planet.orbitRadius + 0.02, 64]} />
        <meshBasicMaterial color="#f472b6" opacity={0.25} transparent side={THREE.DoubleSide} />
      </mesh>

      {/* The Planet itself */}
      <group position={[planet.orbitRadius, 0, 0]}>
        <mesh
          ref={meshRef}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { document.body.style.cursor = 'auto'; }}
        >
          <sphereGeometry args={[planet.radius, 32, 32]} />
          <meshStandardMaterial
            color={planet.color}
            emissive={planet.emissive}
            emissiveIntensity={isVisited ? 1.4 : 0.6}
            roughness={0.25}
            metalness={0.7}
          />
        </mesh>

        {/* Planet Ring if applicable */}
        {planet.hasRing && (
          <mesh rotation={[0.4, 0.2, 0]}>
            <ringGeometry args={[planet.radius * 1.3, planet.radius * 2, 32]} />
            <meshStandardMaterial
              color="#ffc2dc"
              emissive="#f43f75"
              emissiveIntensity={0.8}
              transparent
              opacity={0.8}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}
      </group>
    </group>
  );
};
