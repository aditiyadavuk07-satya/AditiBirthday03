import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial, OrbitControls, Sparkles, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import {
  GLTFErrorBoundary,
  LocalStudioEnvironment,
  SceneResourceDisposer,
  VelvetSkyDome,
  useIsCompactViewport,
} from '../three/ThreeHelpers';

const ENVELOPE_GLB_URL = '/assets/models/optimized/envelope_opt.glb';
const HEART_GLB_URL = '/assets/models/optimized/18_heart_opt.glb';

interface Scene06LoveLetterStageProps {
  onOpenLetter: () => void;
}

const InteractiveEnvelopeMesh: React.FC<{
  onOpenLetter: () => void;
  isCompact: boolean;
}> = ({ onOpenLetter, isCompact }) => {
  const { scene } = useGLTF(ENVELOPE_GLB_URL);
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const { envelopeObj, envelopeMat } = useMemo(() => {
    const clone = scene.clone(true);
    let matClone: THREE.MeshStandardMaterial | null = null;

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const base = mesh.material as THREE.MeshStandardMaterial;
        matClone = base
          ? base.clone()
          : new THREE.MeshStandardMaterial({ color: '#fff5ee' });
        matClone.color.set('#f9e8ef');
        matClone.roughness = 0.42;
        matClone.metalness = 0.08;
        matClone.emissive = new THREE.Color('#48172F');
        matClone.emissiveIntensity = 0.12;
        matClone.envMapIntensity = 1.25;
        mesh.material = matClone;
        mesh.castShadow = true;
      }
    });

    return {
      envelopeObj: clone,
      envelopeMat: matClone as THREE.MeshStandardMaterial | null,
    };
  }, [scene]);

  useEffect(() => {
    return () => {
      envelopeMat?.dispose();
      envelopeObj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          (child as THREE.Mesh).geometry?.dispose();
        }
      });
      useGLTF.clear(ENVELOPE_GLB_URL);
    };
  }, [envelopeObj, envelopeMat]);

  const baseScale = isCompact ? 1.85 : 2.25;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!groupRef.current) return;

    groupRef.current.position.y = 0.08 + Math.sin(t * 1.45) * 0.07 + (hovered ? 0.12 : 0);
    groupRef.current.rotation.y = Math.sin(t * 0.75) * 0.22;
    groupRef.current.rotation.x = -0.14 + Math.cos(t * 0.65) * 0.04;

    const targetScale = baseScale * (hovered ? 1.1 : 1.0);
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.12)
    );

    if (envelopeMat) {
      envelopeMat.emissiveIntensity = THREE.MathUtils.lerp(
        envelopeMat.emissiveIntensity,
        hovered ? 0.34 : 0.12,
        0.1
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, 0.08, 0.1]}
      scale={[baseScale, baseScale, baseScale]}
      onClick={(e) => {
        e.stopPropagation();
        onOpenLetter();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      <primitive object={envelopeObj} />

      {/* Champagne Gold Orbiting Seal Halo */}
      <mesh position={[0, 0, -0.09]}>
        <torusGeometry args={[0.62, 0.008, 16, 72]} />
        <meshStandardMaterial
          color="#E7BD83"
          emissive="#F27BA5"
          emissiveIntensity={hovered ? 0.85 : 0.35}
          metalness={0.94}
          roughness={0.14}
        />
      </mesh>
    </group>
  );
};

const CrystalHeartPaperweight: React.FC<{ isCompact: boolean }> = ({ isCompact }) => {
  const { scene } = useGLTF(HEART_GLB_URL);
  const ref = useRef<THREE.Group>(null);

  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#F27BA5',
        emissive: '#48172F',
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 0.68,
        roughness: 0.04,
        metalness: 0.14,
        clearcoat: 1,
        iridescence: 0.85,
        envMapIntensity: 2.3,
      }),
    []
  );

  const obj = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = glassMat;
      }
    });
    return c;
  }, [scene, glassMat]);

  useEffect(() => {
    return () => {
      glassMat.dispose();
      obj.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) (c as THREE.Mesh).geometry?.dispose();
      });
      useGLTF.clear(HEART_GLB_URL);
    };
  }, [obj, glassMat]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.45;
    }
  });

  return (
    <group
      ref={ref}
      position={isCompact ? [1.2, -0.62, -0.35] : [1.75, -0.62, -0.25]}
      scale={[0.52, 0.52, 0.52]}
    >
      <primitive object={obj} />
    </group>
  );
};

export const Scene06LoveLetterStage: React.FC<Scene06LoveLetterStageProps> = ({
  onOpenLetter,
}) => {
  const isCompact = useIsCompactViewport();

  return (
    <div className="fixed inset-0 z-10 pointer-events-auto select-none bg-[#190C20]">
      <Canvas
        shadows
        camera={{ position: [0, 0.55, isCompact ? 5.6 : 4.5], fov: isCompact ? 48 : 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#190C20']} />
        <fogExp2 attach="fog" args={['#190C20', 0.05]} />

        <ambientLight intensity={0.42} color="#48172F" />
        <spotLight position={[3, 5, 4]} angle={0.5} penumbra={0.8} intensity={3.2} color="#E7BD83" />
        <pointLight position={[-2, 1.5, 2]} intensity={1.8} color="#F27BA5" />
        <pointLight position={[0, 0.2, 2.2]} intensity={1.5} color="#F9E8EF" />

        <VelvetSkyDome topColor="#190C20" midColor="#48172F" bottomColor="#110615" />
        <LocalStudioEnvironment />
        <SceneResourceDisposer />

        {/* Candlelit Reflective Dark Marble Table */}
        <mesh position={[0, -1.08, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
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
            mirror={0.4}
          />
        </mesh>

        <GLTFErrorBoundary>
          <Suspense fallback={null}>
            <InteractiveEnvelopeMesh onOpenLetter={onOpenLetter} isCompact={isCompact} />
            <CrystalHeartPaperweight isCompact={isCompact} />
          </Suspense>
        </GLTFErrorBoundary>

        <Sparkles
          position={[0, 0.2, 0]}
          count={isCompact ? 22 : 36}
          scale={[4.2, 2.6, 2.4]}
          size={2.1}
          speed={0.32}
          color="#E7BD83"
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.05}
          minPolarAngle={Math.PI * 0.3}
          maxPolarAngle={Math.PI * 0.54}
          rotateSpeed={0.45}
        />
      </Canvas>
    </div>
  );
};
