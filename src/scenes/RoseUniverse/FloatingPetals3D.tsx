import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const FloatingPetals3D: React.FC<{ count?: number }> = ({ count = 120 }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        x: (Math.random() - 0.5) * 16,
        y: Math.random() * 12 - 4,
        z: (Math.random() - 0.5) * 16,
        rotX: Math.random() * Math.PI,
        rotY: Math.random() * Math.PI,
        rotZ: Math.random() * Math.PI,
        speedY: Math.random() * 0.012 + 0.006,
        speedRot: (Math.random() - 0.5) * 0.02,
        scale: Math.random() * 0.12 + 0.06,
      });
    }
    return temp;
  }, [count]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    particles.forEach((p, i) => {
      p.y -= p.speedY * (delta * 60);
      p.rotX += p.speedRot;
      p.rotY += p.speedRot;

      if (p.y < -5) {
        p.y = 8;
        p.x = (Math.random() - 0.5) * 16;
        p.z = (Math.random() - 0.5) * 16;
      }

      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rotX, p.rotY, p.rotZ);
      dummy.scale.set(p.scale, p.scale * 1.3, p.scale * 0.5);
      dummy.updateMatrix();

      meshRef.current?.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial
        color="#f28baf"
        emissive="#ffccd9"
        emissiveIntensity={0.2}
        roughness={0.4}
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  );
};
