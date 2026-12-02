import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FinalDimensionScene3DProps {
  isBoxOpen: boolean;
  onOpenGift: () => void;
}

export const FinalDimensionScene3D: React.FC<FinalDimensionScene3DProps> = ({
  isBoxOpen,
  onOpenGift,
}) => {
  const boxRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Mesh>(null);
  const heartBurstRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (boxRef.current) {
      boxRef.current.rotation.y = time * 0.2;
    }
    if (lidRef.current && isBoxOpen) {
      lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, 2.5, 0.05);
      lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, 0.4, 0.05);
    }
    if (heartBurstRef.current && isBoxOpen) {
      const pulse = 1 + Math.sin(time * 4) * 0.15;
      heartBurstRef.current.scale.set(pulse, pulse, pulse);
      heartBurstRef.current.rotation.y = time * 0.8;
    }
  });

  return (
    <>
      <ambientLight intensity={0.9} color="#ffe0ea" />
      <directionalLight position={[8, 12, 8]} intensity={2.2} color="#fff" />
      <pointLight position={[0, 1, 0]} intensity={isBoxOpen ? 4.5 : 2} color="#f43f75" />

      {/* 3D Giant Luxury Gift Box */}
      <group ref={boxRef} position={[0, -0.2, 0]}>
        {/* Box Base */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.2, 1.8, 2.2]} />
          <meshStandardMaterial
            color="#f9c4d5"
            roughness={0.25}
            metalness={0.3}
          />
        </mesh>

        {/* Box Lid with Satiny Ribbon */}
        <mesh
          ref={lidRef}
          position={[0, 1.0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onOpenGift();
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          <boxGeometry args={[2.35, 0.35, 2.35]} />
          <meshStandardMaterial
            color="#f43f75"
            roughness={0.2}
            metalness={0.4}
          />
        </mesh>

        {/* Satin Cross Ribbon */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.25, 1.85, 0.35]} />
          <meshStandardMaterial color="#dfa58f" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.35, 1.85, 2.25]} />
          <meshStandardMaterial color="#dfa58f" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* 3D Radiant Glowing Heart Emerges when box is opened */}
      {isBoxOpen && (
        <group ref={heartBurstRef} position={[0, 2.2, 0]}>
          <mesh>
            <sphereGeometry args={[0.7, 32, 32]} />
            <meshStandardMaterial
              color="#ff2e75"
              emissive="#f43f75"
              emissiveIntensity={2.5}
              roughness={0.15}
              metalness={0.85}
            />
          </mesh>
          <mesh rotation={[Math.PI / 4, 0, 0]}>
            <torusGeometry args={[1.2, 0.04, 16, 64]} />
            <meshStandardMaterial
              color="#ffd5c2"
              emissive="#dfa58f"
              emissiveIntensity={1.8}
            />
          </mesh>
        </group>
      )}
    </>
  );
};
