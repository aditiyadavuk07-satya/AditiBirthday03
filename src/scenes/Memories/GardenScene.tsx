import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Heart, X } from 'lucide-react';
import { useExperience } from '../../app/ExperienceContext';
import { GALLERY_PHOTOS } from '../../data/gallery';
import { GalleryPhoto } from '../../types';
import { playSparkleSound } from '../../utils/soundEffects';

export const GardenScene: React.FC = () => {
  const { nextScene } = useExperience();
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [exploredPhotos, setExploredPhotos] = useState<number[]>([]);

  // 3D Positions distributed in the garden
  const framePositions: [number, number, number][] = [
    [-3.2, 1.2, 0],
    [-1.2, 2.5, -2.5],
    [1.8, 1.6, -1],
    [3.5, 2.8, -3],
    [-2.2, -0.2, 2],
    [2.4, 0.4, 1.8],
  ];

  const handleSelectFrame = (photo: GalleryPhoto) => {
    playSparkleSound();
    setSelectedPhoto(photo);
    if (!exploredPhotos.includes(photo.id)) {
      setExploredPhotos((prev) => [...prev, photo.id]);
    }
  };

  const isGateUnlocked = exploredPhotos.length >= 2;

  return (
    <>
      <ambientLight intensity={0.9} color="#fff0f5" />
      <directionalLight position={[6, 12, 6]} intensity={2.2} color="#ffe5d9" castShadow />
      <pointLight position={[0, 1, 0]} intensity={1.5} color="#f472b6" />

      {/* Reflective Pond / Garden Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#f7a8c4" roughness={0.1} metalness={0.65} />
      </mesh>

      {/* Floating 3D Picture Frames */}
      {GALLERY_PHOTOS.slice(0, 6).map((photo, idx) => (
        <FloatingFrame3D
          key={photo.id}
          photo={photo}
          position={framePositions[idx]}
          onClick={() => handleSelectFrame(photo)}
          isExplored={exploredPhotos.includes(photo.id)}
        />
      ))}

      {/* Fluttering Butterflies in 3D */}
      <ButterfliesGroup count={8} />

      {/* 2D HTML Lightbox & Navigation UI */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 sm:p-10 z-20 select-none">
        {/* Top Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-rosePink-300 shadow-sm text-xs font-serif uppercase tracking-[0.25em] text-rosePink-800">
            <Sparkles className="w-3.5 h-3.5 text-rosePink-500" />
            <span>Scene 04 • The Garden of Memories 📸</span>
          </div>
        </motion.div>

        {/* Cinematic Photograph Lightbox Modal */}
        <div className="pointer-events-auto max-w-lg mx-auto my-auto text-center">
          <AnimatePresence>
            {selectedPhoto && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-pink-glow p-5 sm:p-7 rounded-3xl border-2 border-white shadow-2xl relative"
              >
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white text-rosePink-700 flex items-center justify-center shadow-md hover:bg-rosePink-500 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-h-[50vh] bg-rosePink-100 mx-auto mb-4 border border-rosePink-200">
                  <img
                    src={selectedPhoto.src}
                    alt={selectedPhoto.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                      const fallback = document.getElementById(`garden-fb-${selectedPhoto.id}`);
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  <div
                    id={`garden-fb-${selectedPhoto.id}`}
                    className="hidden w-full h-full flex-col items-center justify-center p-6 bg-gradient-to-b from-rosePink-50 to-rosePink-100 text-center"
                  >
                    <Heart className="w-8 h-8 text-rosePink-500 fill-current mb-2" />
                    <h4 className="font-serif text-base font-bold text-mauve-900">
                      {selectedPhoto.title}
                    </h4>
                    <p className="text-xs text-mauve-600 mt-1">
                      {selectedPhoto.src}
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-mono tracking-widest text-rosePink-700 uppercase">
                  {selectedPhoto.subtitle}
                </span>
                <h3 className="font-serif text-xl text-mauve-950 font-bold mt-0.5 mb-1">
                  {selectedPhoto.title}
                </h3>
                <p className="font-serif italic text-xs sm:text-sm text-rosePink-900">
                  "{selectedPhoto.caption}"
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Garden Gate Prompt */}
        <div className="text-center mx-auto pointer-events-auto">
          {isGateUnlocked ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-2"
            >
              <p className="text-xs sm:text-sm font-serif italic text-rosePink-950 font-bold bg-white/85 px-4 py-1 rounded-full shadow-sm">
                "Some moments are beautiful because they have someone special in them."
              </p>
              <button
                onClick={nextScene}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rosePink-500 to-rosePink-600 text-white font-serif font-bold text-xs sm:text-sm tracking-widest uppercase shadow-glow-pink hover:scale-105 transition-all flex items-center gap-2"
              >
                <span>OPEN THE CASTLE GATE</span>
                <ArrowRight className="w-4 h-4 animate-pulse" />
              </button>
            </motion.div>
          ) : (
            <div className="bg-white/80 backdrop-blur-md px-5 py-2 rounded-full border border-rosePink-200 text-xs font-serif text-mauve-900 shadow-sm">
              Click floating frames in the garden to view her cherished memories ({exploredPhotos.length}/6 viewed)
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const FloatingFrame3D: React.FC<{
  photo: GalleryPhoto;
  position: [number, number, number];
  onClick: () => void;
  isExplored: boolean;
}> = ({ position, onClick, isExplored }) => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(time * 1.2 + position[0]) * 0.12;
      meshRef.current.rotation.y = Math.sin(time * 0.6 + position[2]) * 0.1;
    }
  });

  return (
    <group
      ref={meshRef}
      position={position}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; }}
    >
      {/* Rose-Gold 3D Outer Frame Border */}
      <mesh>
        <boxGeometry args={[1.5, 1.8, 0.08]} />
        <meshStandardMaterial
          color="#dfa58f"
          emissive="#ffd5c2"
          emissiveIntensity={isExplored ? 0.6 : 0.2}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Frame Picture Face Plane */}
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[1.3, 1.6]} />
        <meshStandardMaterial
          color={isExplored ? '#ffffff' : '#f9c4d5'}
          emissive="#f43f75"
          emissiveIntensity={0.2}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
};

const ButterfliesGroup: React.FC<{ count?: number }> = ({ count = 6 }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.children.forEach((b, i) => {
        b.position.x += Math.sin(time * 0.8 + i) * 0.015;
        b.position.y += Math.cos(time * 1.2 + i * 2) * 0.015;
        b.position.z += Math.sin(time * 0.5 + i * 3) * 0.015;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: count }).map((_, i) => (
        <mesh key={i} position={[(i - count / 2) * 2, 1 + (i % 3) * 0.8, (i % 2) * 2]}>
          <coneGeometry args={[0.08, 0.2, 4]} />
          <meshStandardMaterial color="#f43f75" emissive="#ff80ab" emissiveIntensity={1} />
        </mesh>
      ))}
    </group>
  );
};
