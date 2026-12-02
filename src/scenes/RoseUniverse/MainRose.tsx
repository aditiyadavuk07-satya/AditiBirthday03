import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface MainRoseProps {
  isOpen: boolean;
  onHeartClick: () => void;
}

export const MainRose: React.FC<MainRoseProps> = ({ isOpen, onHeartClick }) => {
  const groupRef = useRef<THREE.Group>(null);
  const heartRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  // Generate parametric layered petals for realistic rose flower
  const petals = useMemo(() => {
    const list: {
      position: [number, number, number];
      rotation: [number, number, number];
      scale: [number, number, number];
      layer: number;
    }[] = [];

    const layers = 5;
    const petalsPerLayer = [4, 6, 8, 10, 12];
    const radii = [0.25, 0.55, 0.9, 1.3, 1.75];
    const tilts = [0.15, 0.35, 0.55, 0.8, 1.1];

    let layerIdx = 0;
    for (const count of petalsPerLayer) {
      const r = radii[layerIdx];
      const tilt = tilts[layerIdx];
      for (let i = 0; i < count; i++) {
        const phi = (i / count) * Math.PI * 2 + (layerIdx * 0.45);
        const x = Math.cos(phi) * r;
        const z = Math.sin(phi) * r;
        const y = (layers - layerIdx) * 0.18;

        list.push({
          position: [x, y, z],
          rotation: [-tilt, phi, 0.1],
          scale: [0.7 + layerIdx * 0.18, 0.8 + layerIdx * 0.22, 0.6 + layerIdx * 0.15],
          layer: layerIdx,
        });
      }
      layerIdx++;
    }
    return list;
  }, []);

  // Custom curved petal geometry
  const petalGeometry = useMemo(() => {
    const geom = new THREE.CylinderGeometry(0.5, 0.15, 1.2, 16, 8, true, 0, Math.PI * 1.2);
    geom.scale(1, 1, 0.4);
    return geom;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.15;
    }
    if (heartRef.current) {
      const pulse = 1 + Math.sin(time * 3) * 0.12;
      heartRef.current.scale.set(pulse, pulse, pulse);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = time * 0.8;
      ringRef.current.rotation.x = Math.sin(time * 0.5) * 0.4;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Central Glowing Heart */}
      <mesh
        ref={heartRef}
        position={[0, 1.1, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onHeartClick();
        }}
      >
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshStandardMaterial
          color="#ff2e75"
          emissive="#f43f75"
          emissiveIntensity={isOpen ? 3.5 : 1.6}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Orbiting Energy Ring */}
      <mesh ref={ringRef} position={[0, 1.1, 0]}>
        <torusGeometry args={[0.65, 0.025, 16, 64]} />
        <meshStandardMaterial
          color="#dfa58f"
          emissive="#ffd5c2"
          emissiveIntensity={isOpen ? 2.5 : 0.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Layered Rose Petals */}
      {petals.map((p, i) => (
        <mesh
          key={i}
          geometry={petalGeometry}
          position={
            isOpen
              ? [p.position[0] * 1.5, p.position[1] * 0.7, p.position[2] * 1.5]
              : p.position
          }
          rotation={[
            isOpen ? p.rotation[0] * 1.4 : p.rotation[0],
            p.rotation[1],
            p.rotation[2],
          ]}
          scale={p.scale}
        >
          <meshStandardMaterial
            color={i % 2 === 0 ? '#f28baf' : '#f9c4d5'}
            roughness={0.35}
            metalness={0.15}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* Realistic Stem */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[0.08, 0.09, 2.6, 16]} />
        <meshStandardMaterial color="#2d5a3f" roughness={0.6} />
      </mesh>

      {/* Rose Leaves */}
      {[-0.6, -1.2].map((y, idx) => (
        <group key={idx} position={[0, y, 0]} rotation={[0, idx * 2.2, 0]}>
          <mesh position={[0.45, 0, 0]} rotation={[0.2, 0, -0.4]}>
            <coneGeometry args={[0.3, 0.8, 12]} />
            <meshStandardMaterial color="#386b4d" roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
