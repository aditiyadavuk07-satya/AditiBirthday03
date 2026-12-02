import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial, OrbitControls, Sparkles, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import {
  GLTFErrorBoundary,
  LocalStudioEnvironment,
  QuixelPetals3D,
  SceneResourceDisposer,
  VelvetSkyDome,
  useIsCompactViewport,
} from '../three/ThreeHelpers';

const ROSE_GLB_URL = '/assets/models/rose.glb';

function createCalligraphyPageTexture(isLeft: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 512, 680);
    bg.addColorStop(0, '#fffaf3');
    bg.addColorStop(1, '#f7e6cf');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 680);

    // Gilded filigree border
    ctx.strokeStyle = 'rgba(205, 152, 92, 0.72)';
    ctx.lineWidth = 4;
    ctx.strokeRect(26, 26, 460, 628);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(36, 36, 440, 608);

    // Delicate handwritten calligraphy strokes
    ctx.strokeStyle = 'rgba(175, 118, 62, 0.58)';
    ctx.lineWidth = 2.4;
    const startY = 140;
    for (let row = 0; row < 7; row++) {
      const y = startY + row * 62;
      ctx.beginPath();
      ctx.moveTo(68, y);
      for (let x = 68; x < 435; x += 28) {
        const dy = Math.sin(x * 0.08 + row * 1.4 + (isLeft ? 0 : 2.1)) * 7;
        ctx.lineTo(x, y + dy);
      }
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const OpenPoetryBookWithQuill3D: React.FC = () => {
  const quillRef = useRef<THREE.Group>(null);
  const leftTex = useMemo(() => createCalligraphyPageTexture(true), []);
  const rightTex = useMemo(() => createCalligraphyPageTexture(false), []);

  useEffect(() => {
    return () => {
      leftTex.dispose();
      rightTex.dispose();
    };
  }, [leftTex, rightTex]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (quillRef.current) {
      quillRef.current.position.x = 0.55 + Math.sin(t * 1.6) * 0.24;
      quillRef.current.position.y = 0.55 + Math.abs(Math.sin(t * 2.4)) * 0.08;
      quillRef.current.position.z = 0.1 + Math.cos(t * 1.1) * 0.16;
      quillRef.current.rotation.z = -0.35 + Math.sin(t * 1.6) * 0.08;
    }
  });

  return (
    <group position={[0, -0.35, 0]} rotation={[0.38, 0, 0]}>
      {/* Leather Plum-Burgundy Book Cover Spine & Boards */}
      <mesh position={[-0.78, -0.05, 0]} rotation={[0, 0, 0.1]}>
        <boxGeometry args={[1.52, 0.06, 1.95]} />
        <meshStandardMaterial color="#48172F" roughness={0.55} metalness={0.18} />
      </mesh>
      <mesh position={[0.78, -0.05, 0]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[1.52, 0.06, 1.95]} />
        <meshStandardMaterial color="#48172F" roughness={0.55} metalness={0.18} />
      </mesh>
      {/* Horizontal Gold Gilded Book Spine lying flat along crease */}
      <mesh position={[0, -0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 1.96, 20]} />
        <meshStandardMaterial color="#E7BD83" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Open Illuminated Parchment Pages */}
      <mesh position={[-0.74, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0.1]}>
        <planeGeometry args={[1.4, 1.82]} />
        <meshStandardMaterial map={leftTex} roughness={0.68} />
      </mesh>
      <mesh position={[0.74, 0.01, 0]} rotation={[-Math.PI / 2, 0, -0.1]}>
        <planeGeometry args={[1.4, 1.82]} />
        <meshStandardMaterial map={rightTex} roughness={0.68} />
      </mesh>

      {/* Floating Gold Filigree Feather Quill */}
      <group ref={quillRef} position={[0.55, 0.55, 0.1]} rotation={[0.25, 0.2, -0.35]}>
        <mesh position={[0, 0.34, 0]}>
          <cylinderGeometry args={[0.018, 0.014, 0.72, 16]} />
          <meshStandardMaterial color="#E7BD83" metalness={0.94} roughness={0.14} />
        </mesh>
        {/* Sculpted Ivory-Rose Feather Plume */}
        <mesh position={[0.04, 0.54, 0]} rotation={[0, 0, -0.12]} scale={[1.1, 3.2, 0.18]}>
          <sphereGeometry args={[0.12, 16, 14]} />
          <meshStandardMaterial
            color="#F9E8EF"
            emissive="#F27BA5"
            emissiveIntensity={0.28}
            roughness={0.42}
            metalness={0.12}
          />
        </mesh>
        <mesh position={[0, -0.06, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.018, 0.13, 12]} />
          <meshStandardMaterial color="#F9E8EF" emissive="#E7BD83" emissiveIntensity={1.1} metalness={0.95} />
        </mesh>
      </group>
    </group>
  );
};

const DeskRoseAccent: React.FC = () => {
  const { scene } = useGLTF(ROSE_GLB_URL);
  const cloned = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const base = (obj as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (base) {
          const mat = base.clone();
          mat.transparent = false;
          mat.alphaTest = 0.45;
          mat.color = new THREE.Color('#ffd3e3');
          mat.emissive = new THREE.Color('#48172F');
          mat.emissiveIntensity = 0.35;
          (obj as THREE.Mesh).material = mat;
        }
      }
    });
    return c;
  }, [scene]);

  useEffect(() => {
    return () => {
      cloned.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          (obj as THREE.Mesh).geometry?.dispose();
          const m = (obj as THREE.Mesh).material;
          (Array.isArray(m) ? m : [m]).forEach((x) => x?.dispose());
        }
      });
      useGLTF.clear(ROSE_GLB_URL);
    };
  }, [cloned]);

  return (
    <primitive
      object={cloned}
      position={[-1.95, -1.02, 0.35]}
      rotation={[1.15, 0.25, -0.8]}
      scale={[4.0, 4.0, 4.0]}
    />
  );
};

export const Scene05PoetryStage: React.FC = () => {
  const isCompact = useIsCompactViewport();

  return (
    <div className="fixed inset-0 z-10 pointer-events-auto select-none bg-[#190C20]">
      <Canvas
        camera={{ position: [0, 0.9, isCompact ? 6.0 : 4.6], fov: isCompact ? 50 : 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#190C20']} />
        <fogExp2 attach="fog" args={['#190C20', 0.05]} />

        <ambientLight intensity={0.45} color="#48172F" />
        <spotLight position={[2, 5, 4]} angle={0.55} penumbra={0.8} intensity={3.0} color="#E7BD83" />
        <pointLight position={[-2.2, 1.2, 2]} intensity={1.8} color="#F27BA5" />
        <pointLight position={[0.6, 0.4, 0.4]} intensity={1.5} color="#E7BD83" />

        <VelvetSkyDome topColor="#190C20" midColor="#48172F" bottomColor="#110615" />
        <LocalStudioEnvironment />
        <SceneResourceDisposer />

        {/* Candlelit Reflective Dark Marble Desk */}
        <mesh position={[0, -1.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[28, 28]} />
          <MeshReflectorMaterial
            blur={[260, 80]}
            resolution={isCompact ? 128 : 256}
            mixBlur={0.9}
            mixStrength={0.55}
            roughness={0.28}
            depthScale={1.0}
            color="#1b0c1d"
            metalness={0.35}
            mirror={0.38}
          />
        </mesh>

        <OpenPoetryBookWithQuill3D />
        <QuixelPetals3D count={isCompact ? 12 : 18} zOffset={0.4} />

        <GLTFErrorBoundary>
          <Suspense fallback={null}>
            <DeskRoseAccent />
          </Suspense>
        </GLTFErrorBoundary>

        <Sparkles
          position={[0, 0.25, 0]}
          count={isCompact ? 26 : 42}
          scale={[3.8, 2.4, 2.4]}
          size={2.2}
          speed={0.35}
          color="#E7BD83"
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.05}
          minPolarAngle={Math.PI * 0.26}
          maxPolarAngle={Math.PI * 0.5}
          rotateSpeed={0.45}
          target={[0, -0.2, 0]}
        />
      </Canvas>
    </div>
  );
};
