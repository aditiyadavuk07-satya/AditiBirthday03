import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface PlanetInfo {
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

interface GalaxyScene3DProps {
  planets: PlanetInfo[];
  visitedPlanets: number[];
  onPlanetClick: (planet: PlanetInfo) => void;
}

export const GalaxyScene3D: React.FC<GalaxyScene3DProps> = ({
  planets,
  visitedPlanets,
  onPlanetClick,
}) => {
  const coreRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (coreRef.current) {
      const pulse = 1 + Math.sin(time * 2.5) * 0.08;
      coreRef.current.scale.set(pulse, pulse, pulse);
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = time * 0.5;
      ring1Ref.current.rotation.y = time * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -time * 0.4;
      ring2Ref.current.rotation.x = time * 0.2;
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} color="#ffe0ea" />
      <directionalLight position={[10, 10, 10]} intensity={1.8} color="#fff" />
      <pointLight position={[0, 0, 0]} intensity={2.5} color="#f43f75" />

      {/* Central 3D Glowing Core Sun of Aditi */}
      <group ref={coreRef} position={[0, 0.4, 0]}>
        <mesh>
          <sphereGeometry args={[1.1, 32, 32]} />
          <meshStandardMaterial
            color="#fff8f8"
            emissive="#f43f75"
            emissiveIntensity={2.0}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>

        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.5, 0.03, 16, 64]} />
          <meshStandardMaterial
            color="#dfa58f"
            emissive="#ffd5c2"
            emissiveIntensity={1.5}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.8, 0.025, 16, 64]} />
          <meshStandardMaterial
            color="#f28baf"
            emissive="#ffbed1"
            emissiveIntensity={1.2}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </group>

      {/* 3 Orbiting Planets */}
      {planets.map((p) => (
        <OrbitingPlanet
          key={p.id}
          planet={p}
          onClick={() => onPlanetClick(p)}
          isVisited={visitedPlanets.includes(p.id)}
        />
      ))}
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
