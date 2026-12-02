import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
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

const GIFT_BOX_GLB_URL = '/assets/models/optimized/gift_box_opt.glb';
const HEART_GLB_URL = '/assets/models/optimized/18_heart_opt.glb';
const ROSE_GLB_URL = '/assets/models/rose.glb';

interface Scene07BirthdayFinaleStageProps {
  onRevealSurprise: () => void;
  isSurpriseRevealed: boolean;
}

/**
 * Multi-tier Rose-Pearl & Champagne-Gold Sculpted Celebration Cake with flickering candles.
 */
const BirthdayCakeCenterpiece3D: React.FC = () => {
  const flamesRef = useRef<THREE.Group>(null);
  const candleOffsets: [number, number][] = [
    [-0.14, 0.08],
    [0.14, 0.08],
    [0, 0.16],
    [-0.08, -0.12],
    [0.08, -0.12],
  ];

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (flamesRef.current) {
      flamesRef.current.children.forEach((child, i) => {
        const s = 0.9 + Math.sin(t * 7.5 + i * 1.9) * 0.16;
        child.scale.set(1, s, 1);
      });
    }
  });

  return (
    <group position={[0, -0.78, 0]}>
      {/* Tall Banquet Pedestal Stem connecting Cake Stand down to Table */}
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.28, 0.52, 0.52, 36]} />
        <meshStandardMaterial color="#2b1224" metalness={0.35} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.45, 0]}>
        <cylinderGeometry args={[0.68, 0.74, 0.05, 42]} />
        <meshStandardMaterial color="#E7BD83" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Gold Tiered Cake Stand */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.92, 0.96, 0.06, 48]} />
        <meshStandardMaterial color="#E7BD83" metalness={0.94} roughness={0.16} />
      </mesh>
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.16, 0.34, 0.18, 32]} />
        <meshStandardMaterial color="#E7BD83" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Bottom Cake Tier */}
      <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.82, 0.85, 0.44, 48]} />
        <meshStandardMaterial color="#f6dbe4" roughness={0.45} metalness={0.05} />
      </mesh>
      <mesh position={[0, 0.29, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.84, 0.02, 12, 48]} />
        <meshStandardMaterial color="#E7BD83" metalness={0.9} roughness={0.16} />
      </mesh>

      {/* Middle Cake Tier */}
      <mesh position={[0, 0.88, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.6, 0.63, 0.4, 48]} />
        <meshStandardMaterial color="#F9E8EF" roughness={0.42} metalness={0.06} />
      </mesh>
      <mesh position={[0, 0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.62, 0.018, 12, 48]} />
        <meshStandardMaterial color="#E7BD83" metalness={0.9} roughness={0.16} />
      </mesh>

      {/* Top Cake Tier */}
      <mesh position={[0, 1.24, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.4, 0.43, 0.34, 48]} />
        <meshStandardMaterial color="#f5d0de" roughness={0.4} metalness={0.08} />
      </mesh>
      <mesh position={[0, 1.09, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.016, 12, 48]} />
        <meshStandardMaterial color="#E7BD83" metalness={0.9} roughness={0.16} />
      </mesh>

      {/* Tapered Gold Birthday Candles */}
      {candleOffsets.map(([cx, cz], idx) => (
        <mesh key={idx} position={[cx, 1.54, cz]}>
          <cylinderGeometry args={[0.02, 0.022, 0.28, 12]} />
          <meshStandardMaterial color="#E7BD83" metalness={0.85} roughness={0.2} />
        </mesh>
      ))}

      {/* Flickering Candlelight Flames */}
      <group ref={flamesRef}>
        {candleOffsets.map(([cx, cz], idx) => (
          <mesh key={idx} position={[cx, 1.72, cz]}>
            <coneGeometry args={[0.028, 0.09, 10]} />
            <meshBasicMaterial color="#ffe4a1" />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const InteractiveGiftBoxMesh: React.FC<{
  onRevealSurprise: () => void;
  isSurpriseRevealed: boolean;
  isCompact: boolean;
}> = ({ onRevealSurprise, isSurpriseRevealed, isCompact }) => {
  const { scene } = useGLTF(GIFT_BOX_GLB_URL);
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const { giftObj, giftMat } = useMemo(() => {
    const clone = scene.clone(true);
    let clonedMat: THREE.MeshStandardMaterial | null = null;

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const base = mesh.material as THREE.MeshStandardMaterial;
        clonedMat = base ? base.clone() : new THREE.MeshStandardMaterial();
        clonedMat.emissive = new THREE.Color('#48172F');
        clonedMat.emissiveIntensity = 0.14;
        clonedMat.envMapIntensity = 1.4;
        mesh.material = clonedMat;
        mesh.castShadow = true;
      }
    });

    return {
      giftObj: clone,
      giftMat: clonedMat as THREE.MeshStandardMaterial | null,
    };
  }, [scene]);

  useEffect(() => {
    return () => {
      giftMat?.dispose();
      giftObj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          (child as THREE.Mesh).geometry?.dispose();
        }
      });
      useGLTF.clear(GIFT_BOX_GLB_URL);
    };
  }, [giftObj, giftMat]);

  const basePos: [number, number, number] = isCompact ? [1.22, -1.25, 0.3] : [1.75, -1.25, 0.4];
  const baseScale = isCompact ? 0.92 : 1.15;

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (!groupRef.current) return;

    const floatAmp = isSurpriseRevealed ? 0.08 : 0.04;
    groupRef.current.position.y = basePos[1] + 0.06 + Math.sin(t * 1.7) * floatAmp;
    groupRef.current.rotation.y += delta * (hovered || isSurpriseRevealed ? 0.85 : 0.32);

    const targetScale = baseScale * (hovered ? 1.1 : isSurpriseRevealed ? 1.07 : 1.0);
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.1)
    );

    if (giftMat) {
      giftMat.emissiveIntensity = THREE.MathUtils.lerp(
        giftMat.emissiveIntensity,
        hovered || isSurpriseRevealed ? 0.3 : 0.12,
        0.1
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={basePos}
      scale={[baseScale, baseScale, baseScale]}
      onClick={(e) => {
        e.stopPropagation();
        onRevealSurprise();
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
      <primitive object={giftObj} />
    </group>
  );
};

const PavilionCrystalHeartAndRoses: React.FC<{ isCompact: boolean }> = ({ isCompact }) => {
  const heartGltf = useGLTF(HEART_GLB_URL);
  const roseGltf = useGLTF(ROSE_GLB_URL);
  const heartRef = useRef<THREE.Group>(null);

  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#F27BA5',
        emissive: '#48172F',
        emissiveIntensity: 0.4,
        transparent: true,
        opacity: 0.65,
        roughness: 0.04,
        clearcoat: 1,
        iridescence: 0.85,
        envMapIntensity: 2.3,
      }),
    []
  );

  const heartObj = useMemo(() => {
    const c = heartGltf.scene.clone(true);
    c.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = glassMat;
      }
    });
    return c;
  }, [heartGltf.scene, glassMat]);

  const roseObj = useMemo(() => {
    const c = roseGltf.scene.clone(true);
    c.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const base = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (base) {
          const mat = base.clone();
          mat.transparent = false;
          mat.alphaTest = 0.45;
          mat.color = new THREE.Color('#ffd3e3');
          mat.emissive = new THREE.Color('#48172F');
          mat.emissiveIntensity = 0.35;
          (child as THREE.Mesh).material = mat;
        }
      }
    });
    return c;
  }, [roseGltf.scene]);

  useEffect(() => {
    return () => {
      glassMat.dispose();
      heartObj.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) (c as THREE.Mesh).geometry?.dispose();
      });
      roseObj.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          (c as THREE.Mesh).geometry?.dispose();
          const m = (c as THREE.Mesh).material;
          (Array.isArray(m) ? m : [m]).forEach((x) => x?.dispose());
        }
      });
      useGLTF.clear(HEART_GLB_URL);
      useGLTF.clear(ROSE_GLB_URL);
    };
  }, [heartObj, roseObj, glassMat]);

  useFrame((state) => {
    if (heartRef.current) {
      heartRef.current.rotation.y = state.clock.getElapsedTime() * 0.55;
    }
  });

  return (
    <>
      <group
        ref={heartRef}
        position={isCompact ? [-1.15, -0.58, 0.25] : [-1.65, -0.55, 0.35]}
        scale={[0.62, 0.62, 0.62]}
      >
        <primitive object={heartObj} />
      </group>
      <primitive
        object={roseObj}
        position={isCompact ? [-0.92, -1.25, 0.7] : [-1.25, -1.25, 0.85]}
        rotation={[0.2, 0.4, -0.25]}
        scale={[3.2, 3.2, 3.2]}
      />
    </>
  );
};

export const Scene07BirthdayFinaleStage: React.FC<Scene07BirthdayFinaleStageProps> = ({
  onRevealSurprise,
  isSurpriseRevealed,
}) => {
  const isCompact = useIsCompactViewport();

  return (
    <div className="fixed inset-0 z-10 pointer-events-auto select-none bg-[#190C20]">
      <Canvas
        shadows
        camera={{ position: [0, 0.52, isCompact ? 6.8 : 5.75], fov: isCompact ? 48 : 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#190C20']} />
        <fogExp2 attach="fog" args={['#190C20', 0.042]} />

        <ambientLight intensity={0.44} color="#48172F" />
        <spotLight position={[3, 7, 5]} angle={0.55} penumbra={0.8} intensity={3.1} color="#E7BD83" castShadow />
        <pointLight position={[0, 1.0, 2.2]} intensity={2.0} color="#F27BA5" />
        <pointLight position={[0, 0.7, 0.4]} intensity={1.8} color="#ffe3a8" distance={4} />

        <VelvetSkyDome topColor="#190C20" midColor="#48172F" bottomColor="#110615" />
        <LocalStudioEnvironment />
        <SceneResourceDisposer />

        {/* Reflective Banquet Marble Table */}
        <mesh position={[0, -1.25, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[32, 32]} />
          <MeshReflectorMaterial
            blur={[260, 80]}
            resolution={isCompact ? 128 : 256}
            mixBlur={0.9}
            mixStrength={0.55}
            roughness={0.28}
            depthScale={1.0}
            color="#1c0d1c"
            metalness={0.35}
            mirror={0.4}
          />
        </mesh>

        {/* Champagne-Gold Celebration Arch framing the Cake */}
        <group position={[0, -0.2, -1.2]}>
          <mesh>
            <torusGeometry args={[2.15, 0.03, 18, 96]} />
            <meshStandardMaterial color="#E7BD83" metalness={0.95} roughness={0.14} envMapIntensity={1.7} />
          </mesh>
          <mesh>
            <torusGeometry args={[1.95, 0.012, 14, 96]} />
            <meshStandardMaterial color="#F9E8EF" emissive="#F27BA5" emissiveIntensity={0.4} metalness={0.9} />
          </mesh>
        </group>

        <BirthdayCakeCenterpiece3D />

        <GLTFErrorBoundary>
          <Suspense fallback={null}>
            <InteractiveGiftBoxMesh
              onRevealSurprise={onRevealSurprise}
              isSurpriseRevealed={isSurpriseRevealed}
              isCompact={isCompact}
            />
            <PavilionCrystalHeartAndRoses isCompact={isCompact} />
          </Suspense>
        </GLTFErrorBoundary>

        <QuixelPetals3D count={isCompact ? 12 : 20} zOffset={0.6} />

        <Sparkles
          position={[0, 0.4, 0]}
          count={isSurpriseRevealed ? 65 : 38}
          scale={[5.2, 3.8, 3.0]}
          size={isSurpriseRevealed ? 2.8 : 2.1}
          speed={0.42}
          color="#E7BD83"
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.05}
          minPolarAngle={Math.PI * 0.34}
          maxPolarAngle={Math.PI * 0.54}
          rotateSpeed={0.42}
        />
      </Canvas>
    </div>
  );
};
