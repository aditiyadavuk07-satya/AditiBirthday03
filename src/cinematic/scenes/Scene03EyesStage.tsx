import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import {
  LocalStudioEnvironment,
  SceneResourceDisposer,
  VelvetSkyDome,
  useIsCompactViewport,
} from '../three/ThreeHelpers';
import { playSparkleSound } from '../../utils/soundEffects';

function createIrisTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = 256;
    const cy = 256;
    ctx.fillStyle = '#190C20';
    ctx.fillRect(0, 0, 512, 512);

    // Rich sunlit hazel-amber-mahogany iris gradient
    const irisGrad = ctx.createRadialGradient(cx, cy, 42, cx, cy, 225);
    irisGrad.addColorStop(0, '#0a040c');
    irisGrad.addColorStop(0.22, '#3d1914');
    irisGrad.addColorStop(0.45, '#8b4e2b');
    irisGrad.addColorStop(0.72, '#c88e58');
    irisGrad.addColorStop(0.9, '#3e1a27');
    irisGrad.addColorStop(1, '#190C20');
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 232, 0, Math.PI * 2);
    ctx.fill();

    // Intricate radial iris fibers & golden flecks
    for (let i = 0; i < 220; i++) {
      const angle = (i / 220) * Math.PI * 2;
      const r1 = 56 + (i % 7) * 6;
      const r2 = 205 + Math.sin(i * 1.7) * 14;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
      ctx.lineTo(cx + Math.cos(angle + 0.03) * r2, cy + Math.sin(angle + 0.03) * r2);
      ctx.strokeStyle =
        i % 3 === 0
          ? 'rgba(231, 189, 131, 0.34)'
          : i % 2 === 0
          ? 'rgba(242, 123, 165, 0.16)'
          : 'rgba(65, 25, 18, 0.36)';
      ctx.lineWidth = 1.2 + (i % 3) * 0.6;
      ctx.stroke();
    }

    // Soft rose-gold starlight catchlight reflections inside the eye
    ctx.fillStyle = 'rgba(249, 232, 239, 0.9)';
    ctx.beginPath();
    ctx.ellipse(cx - 42, cy - 42, 18, 12, -0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(231, 189, 131, 0.65)';
    ctx.beginPath();
    ctx.arc(cx + 38, cy + 32, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const CrystalEyeSculpture: React.FC = () => {
  const sculptureRef = useRef<THREE.Group>(null);
  const outerFacetRef = useRef<THREE.Group>(null);
  const pulseRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  const irisTex = useMemo(() => createIrisTexture(), []);

  useEffect(() => () => irisTex.dispose(), [irisTex]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (sculptureRef.current) {
      sculptureRef.current.rotation.y = Math.sin(t * 0.4) * 0.16;
      sculptureRef.current.rotation.x = Math.cos(t * 0.35) * 0.08;
      const targetScale = hovered ? 1.06 : 1.0 + Math.max(0, pulseRef.current) * 0.1;
      sculptureRef.current.scale.setScalar(
        THREE.MathUtils.lerp(sculptureRef.current.scale.x, targetScale, 0.1)
      );
    }
    if (pulseRef.current > 0) {
      pulseRef.current = Math.max(0, pulseRef.current - delta * 1.6);
    }
    if (outerFacetRef.current) {
      outerFacetRef.current.rotation.z = t * 0.1;
    }
  });

  return (
    <group
      ref={sculptureRef}
      position={[0, 0.15, 0]}
      onClick={(e) => {
        e.stopPropagation();
        pulseRef.current = 1;
        playSparkleSound();
      }}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Faceted Optical Crystal Dome Enclosing the Iris */}
      <mesh>
        <sphereGeometry args={[1.38, 48, 48]} />
        <meshPhysicalMaterial
          color="#F9E8EF"
          emissive="#48172F"
          emissiveIntensity={0.22}
          transparent
          opacity={0.34}
          roughness={0.03}
          metalness={0.1}
          ior={1.76}
          clearcoat={1}
          clearcoatRoughness={0.02}
          iridescence={0.85}
          iridescenceIOR={1.5}
          specularColor="#ffffff"
          envMapIntensity={2.6}
          depthWrite={false}
        />
      </mesh>

      {/* Luminous Macro Iris Disc */}
      <mesh position={[0, 0, 0.18]}>
        <circleGeometry args={[1.05, 64]} />
        <meshStandardMaterial
          map={irisTex}
          emissive="#E7BD83"
          emissiveIntensity={hovered ? 0.28 : 0.14}
          roughness={0.22}
          metalness={0.18}
        />
      </mesh>

      {/* Champagne Gold Nazar Frame Ring */}
      <mesh position={[0, 0, 0.2]}>
        <torusGeometry args={[1.06, 0.028, 18, 72]} />
        <meshStandardMaterial color="#E7BD83" metalness={0.95} roughness={0.12} envMapIntensity={1.8} />
      </mesh>

      {/* Surrounding Crystal Faceted Diamond Shards */}
      <group ref={outerFacetRef}>
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.92, Math.sin(angle) * 1.92, -0.1]}
              rotation={[0.4, angle, angle + 0.5]}
            >
              <octahedronGeometry args={[0.24, 0]} />
              <meshPhysicalMaterial
                color="#F27BA5"
                emissive="#48172F"
                emissiveIntensity={0.25}
                transparent
                opacity={0.55}
                roughness={0.04}
                metalness={0.18}
                clearcoat={1}
                iridescence={0.9}
                envMapIntensity={2.5}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};

export const Scene03EyesStage: React.FC = () => {
  const isCompact = useIsCompactViewport();

  return (
    <div className="fixed inset-0 z-10 pointer-events-auto select-none bg-[#190C20]">
      <Canvas
        camera={{ position: [0, 0.1, isCompact ? 6.6 : 5.4], fov: isCompact ? 48 : 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#190C20']} />
        <fogExp2 attach="fog" args={['#190C20', 0.04]} />

        <ambientLight intensity={0.4} color="#48172F" />
        <directionalLight position={[4, 5, 6]} intensity={2.2} color="#F9E8EF" />
        <pointLight position={[-3, -2, 3]} intensity={1.8} color="#E7BD83" />
        <pointLight position={[0, 0, 2.2]} intensity={1.6} color="#F27BA5" />

        <VelvetSkyDome topColor="#190C20" midColor="#48172F" bottomColor="#110615" />
        <LocalStudioEnvironment />
        <SceneResourceDisposer />

        <CrystalEyeSculpture />

        <Sparkles
          count={isCompact ? 28 : 45}
          scale={[5.2, 4.4, 3.0]}
          size={2.1}
          speed={0.32}
          color="#E7BD83"
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.05}
          minPolarAngle={Math.PI * 0.35}
          maxPolarAngle={Math.PI * 0.65}
          rotateSpeed={0.45}
        />
      </Canvas>
    </div>
  );
};
