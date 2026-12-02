import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CastleScene3DProps {
  isDoorUnlocked: boolean;
  onUnlockCastle: () => void;
  onOpenLetter: () => void;
}

export const CastleScene3D: React.FC<CastleScene3DProps> = ({
  isDoorUnlocked,
  onUnlockCastle,
  onOpenLetter,
}) => {
  const castleRef = useRef<THREE.Group>(null);
  const heartLockRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (heartLockRef.current) {
      const pulse = 1 + Math.sin(time * 3) * 0.12;
      heartLockRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} color="#ffe0ea" />
      <directionalLight position={[8, 14, 8]} intensity={2.0} color="#fff" />
      <pointLight position={[0, 2, 2]} intensity={2.2} color="#f43f75" />

      {/* 3D Fantasy Castle & Clouds */}
      <group ref={castleRef} position={[0, -0.5, 0]}>
        {/* Main Central Palace Tower */}
        <mesh position={[0, 2, -3]}>
          <cylinderGeometry args={[1.8, 2.2, 5, 32]} />
          <meshStandardMaterial color="#fff8f8" roughness={0.25} metalness={0.1} />
        </mesh>

        {/* Central Rose-Gold Dome */}
        <mesh position={[0, 5, -3]}>
          <sphereGeometry args={[1.9, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#dfa58f" metalness={0.9} roughness={0.15} />
        </mesh>

        {/* Left & Right Flanking Towers */}
        {[-3.2, 3.2].map((x, i) => (
          <group key={i} position={[x, 1, -2.5]}>
            <mesh position={[0, 1, 0]}>
              <cylinderGeometry args={[0.9, 1.1, 4.5, 24]} />
              <meshStandardMaterial color="#fff8f8" roughness={0.3} />
            </mesh>
            <mesh position={[0, 3.8, 0]}>
              <coneGeometry args={[1.1, 2.2, 24]} />
              <meshStandardMaterial color="#f28baf" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        ))}

        {/* Castle Gate Portal / Doors */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[2.2, 2.8, 0.2]} />
          <meshStandardMaterial color={isDoorUnlocked ? '#3a1727' : '#be1245'} roughness={0.4} />
        </mesh>

        {/* Glowing Heart Lock on the Gate */}
        {!isDoorUnlocked && (
          <mesh
            ref={heartLockRef}
            position={[0, 0.8, 0.2]}
            onClick={(e) => {
              e.stopPropagation();
              onUnlockCastle();
            }}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            <sphereGeometry args={[0.3, 32, 32]} />
            <meshStandardMaterial
              color="#ff4081"
              emissive="#ff1493"
              emissiveIntensity={2.8}
              roughness={0.1}
            />
          </mesh>
        )}

        {/* Inside Table with 3D Envelope */}
        {isDoorUnlocked && (
          <group position={[0, 0.3, 2]}>
            <mesh position={[0, 0.4, 0]}>
              <cylinderGeometry args={[0.9, 0.9, 0.1, 24]} />
              <meshStandardMaterial color="#dfa58f" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh
              position={[0, 0.5, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onOpenLetter();
              }}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
              }}
            >
              <boxGeometry args={[0.6, 0.05, 0.4]} />
              <meshStandardMaterial color="#fffefc" emissive="#ffd5c2" emissiveIntensity={0.5} />
            </mesh>
          </group>
        )}
      </group>
    </>
  );
};
