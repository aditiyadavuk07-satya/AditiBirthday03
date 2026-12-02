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
import { playSparkleSound } from '../../utils/soundEffects';

const HEART_GLB_URL = '/assets/models/optimized/18_heart_opt.glb';
const PEDESTAL_GLB_URL = '/assets/models/optimized/sm_pedestal_opt.glb';
const ROSE_GLB_URL = '/assets/models/rose.glb';

/**
 * Builds a high-contrast luxury Champagne-Gold & Pearl engraved "ADITI" texture
 * designed to float suspended inside the translucent Crystal Heart core.
 */
function createHeartEngravedNameTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 420;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const cx = canvas.width / 2;
    const cy = canvas.height / 2 - 8;

    // Subtle deep-plum radial contrast cushion inside the pink crystal so letters pop crisply
    const cushion = ctx.createRadialGradient(cx, cy, 30, cx, cy, 420);
    cushion.addColorStop(0, 'rgba(38, 11, 28, 0.48)');
    cushion.addColorStop(0.65, 'rgba(72, 23, 47, 0.22)');
    cushion.addColorStop(1, 'rgba(72, 23, 47, 0)');
    ctx.fillStyle = cushion;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Wide-tracked luxury serif typography
    const letters = ['A', 'D', 'I', 'T', 'I'];
    const fontSize = 136;
    const spacing = 26;
    ctx.font = `700 ${fontSize}px Georgia, "Playfair Display", "Times New Roman", serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';

    const charWidths = letters.map((ch) => ctx.measureText(ch).width);
    const totalW =
      charWidths.reduce((sum, w) => sum + w, 0) + spacing * (letters.length - 1);
    let cursorX = cx - totalW / 2;

    const textGrad = ctx.createLinearGradient(0, cy - 72, 0, cy + 72);
    textGrad.addColorStop(0, '#FFFFFF');
    textGrad.addColorStop(0.45, '#F9E8EF');
    textGrad.addColorStop(0.75, '#E7BD83');
    textGrad.addColorStop(1, '#FFF3DE');

    letters.forEach((ch, idx) => {
      const charCenter = cursorX + charWidths[idx] / 2;

      // Pass 1: warm champagne-gold crystal inner glow
      ctx.save();
      ctx.shadowColor = 'rgba(231, 189, 131, 0.95)';
      ctx.shadowBlur = 26;
      ctx.fillStyle = 'rgba(231, 189, 131, 0.65)';
      ctx.fillText(ch, charCenter, cy);
      ctx.restore();

      // Pass 2: crisp plum hairline edge for legibility through refractive glass
      ctx.save();
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(34, 9, 24, 0.72)';
      ctx.strokeText(ch, charCenter, cy);
      ctx.restore();

      // Pass 3: beveled pearl-gold foreground fill
      ctx.save();
      ctx.fillStyle = textGrad;
      ctx.fillText(ch, charCenter, cy);
      ctx.restore();

      cursorX += charWidths[idx] + spacing;
    });

    // Delicate champagne-gold filigree divider & center star beneath "ADITI"
    const lineY = cy + 92;
    const lineGrad = ctx.createLinearGradient(cx - 210, lineY, cx + 210, lineY);
    lineGrad.addColorStop(0, 'rgba(231, 189, 131, 0)');
    lineGrad.addColorStop(0.35, 'rgba(231, 189, 131, 0.85)');
    lineGrad.addColorStop(0.5, 'rgba(249, 232, 239, 1)');
    lineGrad.addColorStop(0.65, 'rgba(231, 189, 131, 0.85)');
    lineGrad.addColorStop(1, 'rgba(231, 189, 131, 0)');

    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx - 210, lineY);
    ctx.lineTo(cx - 24, lineY);
    ctx.moveTo(cx + 24, lineY);
    ctx.lineTo(cx + 210, lineY);
    ctx.stroke();

    ctx.fillStyle = '#F9E8EF';
    ctx.font = '24px Georgia, serif';
    ctx.fillText('✦', cx, lineY + 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Luminous Rose Crystal Heart sculpted from 18_heart.glb (optimized 18_heart_opt.glb),
 * enclosing a rotating crystal-engraved "ADITI" centerpiece above the marble pedestal.
 */
const CrystalHeartMesh: React.FC<{
  boostPulse: number;
  onPulse: () => void;
}> = ({ boostPulse, onPulse }) => {
  const { scene } = useGLTF(HEART_GLB_URL);
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const heartNameTexture = useMemo(() => createHeartEngravedNameTexture(), []);

  // Outer optical pink crystal mantle over a translucent inner rose quartz chamber
  const crystalMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#F27BA5'),
        emissive: new THREE.Color('#48172F'),
        emissiveIntensity: 0.36,
        transparent: true,
        opacity: 0.56,
        roughness: 0.04,
        metalness: 0.14,
        ior: 1.72,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        iridescence: 0.9,
        iridescenceIOR: 1.48,
        reflectivity: 1.0,
        specularIntensity: 1.0,
        specularColor: new THREE.Color('#F9E8EF'),
        envMapIntensity: 2.35,
        depthWrite: false,
      }),
    []
  );

  const innerCoreMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#d94f7f'),
        emissive: new THREE.Color('#F27BA5'),
        emissiveIntensity: 0.42,
        transparent: true,
        opacity: 0.24,
        roughness: 0.14,
        metalness: 0.2,
        flatShading: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  const clonedHeart = useMemo(() => {
    const wrapper = new THREE.Group();
    const outer = scene.clone(true);
    outer.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = crystalMaterial;
        mesh.renderOrder = 3;
        mesh.castShadow = true;
      }
    });
    const inner = scene.clone(true);
    inner.scale.setScalar(0.68);
    inner.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = innerCoreMaterial;
        mesh.renderOrder = 1;
      }
    });
    wrapper.add(inner);
    wrapper.add(outer);
    return wrapper;
  }, [scene, crystalMaterial, innerCoreMaterial]);

  useEffect(() => {
    return () => {
      heartNameTexture.dispose();
      crystalMaterial.dispose();
      innerCoreMaterial.dispose();
      clonedHeart.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          (child as THREE.Mesh).geometry?.dispose();
        }
      });
      useGLTF.clear(HEART_GLB_URL);
    };
  }, [clonedHeart, crystalMaterial, innerCoreMaterial, heartNameTexture]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (!groupRef.current) return;

    groupRef.current.position.y = 0.28 + Math.sin(t * 1.35) * 0.065;
    // Continuous graceful 360° turntable rotation so both the crystal heart and inner ADITI turn together
    groupRef.current.rotation.y += delta * (boostPulse > 0 ? 2.2 : 0.55);

    const pulseScale = 1.2 + (hovered ? 0.08 : 0) + boostPulse * 0.14;
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, pulseScale, 0.1)
    );
    innerCoreMaterial.emissiveIntensity = THREE.MathUtils.lerp(
      innerCoreMaterial.emissiveIntensity,
      hovered || boostPulse > 0 ? 0.95 : 0.42,
      0.1
    );
  });

  return (
    <group
      ref={groupRef}
      position={[0, 0.28, 0]}
      scale={[1.18, 1.18, 1.18]}
      onClick={(e) => {
        e.stopPropagation();
        onPulse();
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
      <primitive object={clonedHeart} />

      {/* Suspended Dual-Sided Engraved "ADITI" Name rotating strictly with the Crystal Heart */}
      <group position={[0, 0.06, 0]}>
        <mesh position={[0, 0, 0.032]} renderOrder={2}>
          <planeGeometry args={[0.68, 0.28]} />
          <meshBasicMaterial
            map={heartNameTexture}
            transparent
            depthWrite={false}
            side={THREE.FrontSide}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0, 0, -0.032]} rotation={[0, Math.PI, 0]} renderOrder={2}>
          <planeGeometry args={[0.68, 0.28]} />
          <meshBasicMaterial
            map={heartNameTexture}
            transparent
            depthWrite={false}
            side={THREE.FrontSide}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Textured Carrara blush-marble display pedestal (sm_pedestal_opt.glb) preserving
 * original UV carved panel maps + roughness + normal map, crowned with Champagne Gold trims.
 */
const MarblePedestalMesh: React.FC = () => {
  const { scene } = useGLTF(PEDESTAL_GLB_URL);

  const clonedPedestal = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const origMat = mesh.material as THREE.MeshStandardMaterial;
        if (origMat) {
          const mat = origMat.clone();
          // Preserve original baked marble BaseColor, Normal, and Roughness PBR maps cleanly!
          mat.color = new THREE.Color('#ffffff');
          mat.roughness = 0.32;
          mat.metalness = 0.06;
          mat.envMapIntensity = 1.05;
          mesh.material = mat;
        }
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return clone;
  }, [scene]);

  useEffect(() => {
    return () => {
      clonedPedestal.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.geometry?.dispose();
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => m?.dispose());
        }
      });
      useGLTF.clear(PEDESTAL_GLB_URL);
    };
  }, [clonedPedestal]);

  // Grounded firmly on the reflective floor plane (y = -1.65 -> top surface sits at y = -0.63)
  return (
    <group position={[0, -1.65, 0]}>
      <primitive object={clonedPedestal} scale={[1.18, 1.02, 1.18]} />

      {/* Upper Display Rim: Square/Circular Champagne Gold Bezel Crown */}
      <mesh position={[0, 1.03, 0]}>
        <cylinderGeometry args={[0.38, 0.4, 0.025, 48]} />
        <meshStandardMaterial
          color="#E7BD83"
          metalness={0.94}
          roughness={0.16}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Recessed Neck Collar Accent */}
      <mesh position={[0, 0.87, 0]}>
        <boxGeometry args={[0.63, 0.02, 0.63]} />
        <meshStandardMaterial
          color="#E7BD83"
          metalness={0.92}
          roughness={0.18}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Lower Plinth Gold Trim Line */}
      <mesh position={[0, 0.24, 0]}>
        <boxGeometry args={[0.74, 0.018, 0.74]} />
        <meshStandardMaterial
          color="#E7BD83"
          metalness={0.92}
          roughness={0.2}
          envMapIntensity={1.4}
        />
      </mesh>
    </group>
  );
};

/**
 * Sculpted 3D Rose Blooms (rose.glb) nestled harmoniously around the pedestal crown & flanks.
 */
const RoseDecorationsGroup: React.FC = () => {
  const { scene } = useGLTF(ROSE_GLB_URL);

  const roses = useMemo(() => {
    const items = [
      { pos: [-1.06, -0.58, 0.44] as [number, number, number], rot: [0.35, 0.42, 0.32] as [number, number, number], scale: 4.4 },
      { pos: [1.06, -0.58, 0.44] as [number, number, number], rot: [0.35, -0.42, -0.32] as [number, number, number], scale: 4.4 },
      { pos: [-1.52, -1.48, 0.56] as [number, number, number], rot: [0.24, 0.28, 0.25] as [number, number, number], scale: 4.8 },
      { pos: [1.52, -1.48, 0.56] as [number, number, number], rot: [0.24, -0.28, -0.25] as [number, number, number], scale: 4.8 },
    ];
    return items.map((item) => {
      const clone = scene.clone(true);
      clone.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          const baseMat = mesh.material as THREE.MeshStandardMaterial;
          if (baseMat) {
            const mat = baseMat.clone();
            mat.transparent = false;
            mat.alphaTest = 0.45;
            mat.color = new THREE.Color('#ffd3e3');
            mat.emissive = new THREE.Color('#48172F');
            mat.emissiveIntensity = 0.35;
            mat.roughness = 0.42;
            mesh.material = mat;
          }
        }
      });
      return { ...item, obj: clone };
    });
  }, [scene]);

  useEffect(() => {
    return () => {
      roses.forEach((r) => {
        r.obj.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.geometry?.dispose();
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((m) => m?.dispose());
          }
        });
      });
      useGLTF.clear(ROSE_GLB_URL);
    };
  }, [roses]);

  return (
    <group>
      {roses.map((r, idx) => (
        <primitive
          key={idx}
          object={r.obj}
          position={r.pos}
          rotation={r.rot}
          scale={[r.scale, r.scale, r.scale]}
        />
      ))}
    </group>
  );
};

/**
 * Dual Champagne Gold Architectural Halo framing the Crystal Heart.
 */
const ProceduralGoldenHalo: React.FC = () => {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.y = Math.sin(t * 0.35) * 0.14;
      outerRingRef.current.rotation.z = t * 0.06;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.45) * 0.1;
      innerRingRef.current.rotation.y = -t * 0.28;
    }
  });

  return (
    <group position={[0, 0.28, -0.05]}>
      <mesh ref={outerRingRef}>
        <torusGeometry args={[1.34, 0.024, 24, 96]} />
        <meshStandardMaterial
          color="#E7BD83"
          emissive="#48172F"
          emissiveIntensity={0.25}
          metalness={0.95}
          roughness={0.14}
          envMapIntensity={1.8}
        />
      </mesh>

      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.06, 0.011, 16, 80]} />
        <meshStandardMaterial
          color="#F9E8EF"
          emissive="#F27BA5"
          emissiveIntensity={0.55}
          metalness={0.85}
          roughness={0.16}
        />
      </mesh>
    </group>
  );
};

const Scene01CameraRig: React.FC<{ isCompact: boolean }> = ({ isCompact }) => {
  const pointerRef = useRef({ x: 0, y: 0 });
  const baseZ = isCompact ? 6.1 : 5.25;

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetX = pointerRef.current.x * 0.22 + Math.sin(t * 0.3) * 0.06;
    const targetY = 0.02 + pointerRef.current.y * 0.12 + Math.cos(t * 0.35) * 0.04;
    const targetZ = baseZ + Math.sin(t * 0.25) * 0.12;

    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX, 2.5, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY, 2.5, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetZ, 2.0, delta);
    state.camera.lookAt(0, -0.22, 0);
  });

  return null;
};

export const Scene01PetalBloomStage: React.FC<{ onHeartTap?: () => void }> = ({
  onHeartTap,
}) => {
  const [boostPulse, setBoostPulse] = useState(0);
  const isCompact = useIsCompactViewport();

  const handlePulse = () => {
    playSparkleSound();
    setBoostPulse(1);
    onHeartTap?.();
    window.setTimeout(() => setBoostPulse(0), 900);
  };

  return (
    <div className="fixed inset-0 z-10 pointer-events-auto select-none bg-[#190C20]">
      <Canvas
        shadows
        camera={{ position: [0, 0.08, isCompact ? 6.1 : 5.25], fov: isCompact ? 48 : 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#190C20']} />
        <fogExp2 attach="fog" args={['#190C20', 0.055]} />

        <ambientLight intensity={0.45} color="#48172F" />
        <directionalLight
          position={[4, 7, 5]}
          intensity={2.4}
          color="#F9E8EF"
          castShadow
          shadow-mapSize={[512, 512]}
        />
        <spotLight
          position={[-4, 5, 3]}
          angle={0.5}
          penumbra={0.8}
          intensity={3.0}
          color="#E7BD83"
        />
        <pointLight position={[0, 0.45, 1.8]} intensity={2.2} color="#F27BA5" distance={7} />
        <pointLight position={[0, -0.5, -2.5]} intensity={2.6} color="#F27BA5" distance={8} />

        <VelvetSkyDome topColor="#190C20" midColor="#48172F" bottomColor="#110615" />
        <LocalStudioEnvironment />
        <SceneResourceDisposer />
        <Scene01CameraRig isCompact={isCompact} />

        {/* Subtle Dark Rose-Marble Reflective Museum Floor grounding the Pedestal */}
        <mesh position={[0, -1.65, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[32, 32]} />
          <MeshReflectorMaterial
            blur={[260, 80]}
            resolution={isCompact ? 128 : 256}
            mixBlur={0.9}
            mixStrength={0.6}
            roughness={0.3}
            depthScale={1.0}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#1c0d1b"
            metalness={0.4}
            mirror={0.4}
          />
        </mesh>

        <GLTFErrorBoundary>
          <Suspense fallback={null}>
            <CrystalHeartMesh boostPulse={boostPulse} onPulse={handlePulse} />
            <MarblePedestalMesh />
            <RoseDecorationsGroup />
          </Suspense>
        </GLTFErrorBoundary>

        <ProceduralGoldenHalo />
        <QuixelPetals3D count={isCompact ? 14 : 22} zOffset={0.4} />

        <Sparkles
          position={[0, 0.25, 0]}
          count={isCompact ? 24 : 38}
          scale={[3.8, 3.6, 2.2]}
          size={2.0}
          speed={0.3}
          color="#E7BD83"
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.05}
          minPolarAngle={Math.PI * 0.36}
          maxPolarAngle={Math.PI * 0.56}
          rotateSpeed={0.5}
          target={[0, -0.1, 0]}
        />
      </Canvas>
    </div>
  );
};
