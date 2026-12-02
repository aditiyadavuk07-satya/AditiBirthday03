import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GALLERY_PHOTOS } from '../../data/gallery';
import { GalleryPhoto } from '../../types';

interface GardenScene3DProps {
  exploredPhotos: number[];
  onSelectFrame: (photo: GalleryPhoto) => void;
}

export const GardenScene3D: React.FC<GardenScene3DProps> = ({
  exploredPhotos,
  onSelectFrame,
}) => {
  const framePositions: [number, number, number][] = [
    [-3.2, 1.2, 0],
    [-1.2, 2.5, -2.5],
    [1.8, 1.6, -1],
    [3.5, 2.8, -3],
    [-2.2, -0.2, 2],
    [2.4, 0.4, 1.8],
  ];

  return (
    <>
      <ambientLight intensity={0.9} color="#fff0f5" />
      <directionalLight position={[6, 12, 6]} intensity={2.2} color="#ffe5d9" />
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
          onClick={() => onSelectFrame(photo)}
          isExplored={exploredPhotos.includes(photo.id)}
        />
      ))}

      {/* Fluttering Butterflies in 3D */}
      <ButterfliesGroup count={8} />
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
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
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
