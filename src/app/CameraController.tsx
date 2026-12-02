import React, { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { useExperience } from './ExperienceContext';

export const CameraController: React.FC = () => {
  const { camera } = useThree();
  const { cameraPose } = useExperience();
  const currentTargetRef = useRef(new THREE.Vector3(0, 0, 0));
  const pointerPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      pointerPosRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };

    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  // Animate camera to new pose smoothly
  useEffect(() => {
    const [px, py, pz] = cameraPose.position;
    const [tx, ty, tz] = cameraPose.target;

    gsap.to(camera.position, {
      x: px,
      y: py,
      z: pz,
      duration: 2.2,
      ease: 'power2.inOut',
    });

    gsap.to(currentTargetRef.current, {
      x: tx,
      y: ty,
      z: tz,
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: () => {
        camera.lookAt(currentTargetRef.current);
      },
    });
  }, [cameraPose, camera]);

  // Subtle floating breathing & subtle mouse parallax
  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    const floatY = Math.sin(time * 0.8) * 0.08;
    const floatX = Math.cos(time * 0.6) * 0.06;

    // Gentle parallax
    const targetX = cameraPose.position[0] + floatX + pointerPosRef.current.x * 0.3;
    const targetY = cameraPose.position[1] + floatY + pointerPosRef.current.y * 0.2;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 2, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 2, delta);

    camera.lookAt(currentTargetRef.current);
  });

  return null;
};
