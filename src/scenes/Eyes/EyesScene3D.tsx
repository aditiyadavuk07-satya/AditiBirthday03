import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface EyesScene3DProps {
  isHeartFormed: boolean;
}

export const EyesScene3D: React.FC<EyesScene3DProps> = ({ isHeartFormed }) => {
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

  return (
    <>
      <ambientLight intensity={0.6} color="#d8b4e2" />
      <directionalLight position={[4, 6, 8]} intensity={1.8} color="#ffe0ea" />
      <pointLight position={[0, 0, 0]} intensity={isHeartFormed ? 3.5 : 2.0} color="#f43f75" />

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
    </>
  );
};
