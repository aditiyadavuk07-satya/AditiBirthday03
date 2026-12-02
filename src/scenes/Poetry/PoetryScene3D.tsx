import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PoetryScene3DProps {
  discovered: number[];
  onFlowerClick: (id: number) => void;
}

export const PoetryScene3D: React.FC<PoetryScene3DProps> = ({
  discovered,
  onFlowerClick,
}) => {
  const treeRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (treeRef.current) {
      treeRef.current.rotation.y = Math.sin(time * 0.2) * 0.05;
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} color="#ffd6e8" />
      <directionalLight position={[5, 10, 5]} intensity={1.8} color="#ffe5d9" />
      <pointLight position={[0, 2, 0]} intensity={2} color="#f43f75" />

      {/* 3D Sakura & Rose Tree Structure */}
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
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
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
    </>
  );
};
