import React from 'react';
import { MainRose } from './MainRose';
import { FloatingPetals3D } from './FloatingPetals3D';

interface RoseScene3DProps {
  isOpen: boolean;
  onHeartClick: () => void;
}

export const RoseScene3D: React.FC<RoseScene3DProps> = ({ isOpen, onHeartClick }) => {
  return (
    <>
      <ambientLight intensity={0.8} color="#fff0f5" />
      <directionalLight position={[5, 8, 5]} intensity={1.8} color="#ffd5c2" />
      <pointLight position={[-4, 3, -3]} intensity={1.2} color="#f28baf" />
      <pointLight position={[0, 1.2, 0]} intensity={isOpen ? 3.5 : 1.5} color="#ff4081" />

      {/* Reflective Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#f9c4d5" roughness={0.15} metalness={0.7} />
      </mesh>

      {/* Main 3D Rose */}
      <MainRose isOpen={isOpen} onHeartClick={onHeartClick} />

      {/* 3D Drifting Rose Petals */}
      <FloatingPetals3D count={140} />
    </>
  );
};
