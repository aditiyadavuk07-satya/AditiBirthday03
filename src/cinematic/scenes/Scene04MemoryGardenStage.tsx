import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial, OrbitControls, Sparkles, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, Sparkles as SparkleIcon, X } from 'lucide-react';
import { ADITI_MEMORY_PHOTOS, resolveAditiPhotoUrl } from '../aditiPhotos';
import { AditiMemoryPhoto } from '../types';
import { playSparkleSound } from '../../utils/soundEffects';
import {
  GLTFErrorBoundary,
  LocalStudioEnvironment,
  QuixelPetals3D,
  SceneResourceDisposer,
  VelvetSkyDome,
  useIsCompactViewport,
} from '../three/ThreeHelpers';

const HISTORIC_FRAME_GLB = '/assets/models/optimized/historic_frame_opt.glb';
const ROSE_GLB = '/assets/models/rose.glb';

interface ResolvedPhotoState {
  photo: AditiMemoryPhoto;
  url: string | null;
}

function createPlaceholderFrameTexture(photo: AditiMemoryPhoto): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 620;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 620);
    grad.addColorStop(0, '#fff5f8');
    grad.addColorStop(0.55, '#ffdbe7');
    grad.addColorStop(1, '#f9bfd3');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 620);

    ctx.strokeStyle = 'rgba(217, 151, 133, 0.8)';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 464, 572);

    ctx.fillStyle = '#e11d59';
    ctx.font = '46px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('♡', 256, 215);

    ctx.fillStyle = '#9f123c';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText(photo.subtitle.toUpperCase(), 256, 300);

    ctx.fillStyle = '#412236';
    ctx.font = 'italic bold 32px Georgia, serif';
    ctx.fillText(photo.title, 256, 355);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

const HistoricBaroqueFrame3D: React.FC<{
  item: ResolvedPhotoState;
  frameTemplate: THREE.Group;
  position: [number, number, number];
  rotationY: number;
  scale: number;
  isSelected: boolean;
  isVisited: boolean;
  onSelect: () => void;
}> = ({
  item,
  frameTemplate,
  position,
  rotationY,
  scale,
  isSelected,
  isVisited,
  onSelect,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [photoTexture, setPhotoTexture] = useState<THREE.Texture | null>(null);

  const { frameObj, frameMaterial } = useMemo(() => {
    const clone = frameTemplate.clone(true);
    let clonedMat: THREE.MeshStandardMaterial | null = null;

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const baseMat = mesh.material as THREE.MeshStandardMaterial;
        clonedMat = baseMat
          ? baseMat.clone()
          : new THREE.MeshStandardMaterial({ color: '#e7bd83', roughness: 0.38, metalness: 0.32 });
        clonedMat.color.set('#ffdfaa');
        clonedMat.metalness = 0.28;
        clonedMat.roughness = 0.42;
        clonedMat.emissive = new THREE.Color('#6f4725');
        clonedMat.emissiveIntensity = 0.24;
        clonedMat.envMapIntensity = 1.9;
        mesh.material = clonedMat;
        mesh.castShadow = true;
      }
    });

    return {
      frameObj: clone,
      frameMaterial: clonedMat as THREE.MeshStandardMaterial | null,
    };
  }, [frameTemplate]);

  useEffect(() => {
    return () => {
      frameMaterial?.dispose();
      frameObj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          (child as THREE.Mesh).geometry?.dispose();
        }
      });
    };
  }, [frameObj, frameMaterial]);

  useEffect(() => {
    let activeTexture: THREE.Texture | null = null;
    let isCancelled = false;

    if (item.url) {
      const loader = new THREE.TextureLoader();
      loader.load(
        item.url,
        (loadedTex) => {
          if (isCancelled) {
            loadedTex.dispose();
            return;
          }
          loadedTex.colorSpace = THREE.SRGBColorSpace;
          loadedTex.minFilter = THREE.LinearFilter;
          loadedTex.anisotropy = 4;

          const img = loadedTex.image as { width?: number; height?: number } | undefined;
          if (img && img.width && img.height) {
            const openingAspect = 0.505 / 0.605;
            const imgAspect = img.width / img.height;
            if (imgAspect > openingAspect) {
              const repeatX = openingAspect / imgAspect;
              loadedTex.repeat.set(repeatX, 1);
              loadedTex.offset.set((1 - repeatX) * 0.5, 0);
            } else if (imgAspect < openingAspect) {
              const repeatY = imgAspect / openingAspect;
              const focalY = item.photo.focalY ?? 0.65;
              loadedTex.repeat.set(1, repeatY);
              loadedTex.offset.set(0, (1 - repeatY) * focalY);
            }
          }
          loadedTex.needsUpdate = true;
          activeTexture = loadedTex;
          setPhotoTexture(loadedTex);
        },
        undefined,
        () => {
          if (isCancelled) return;
          const fallback = createPlaceholderFrameTexture(item.photo);
          activeTexture = fallback;
          setPhotoTexture(fallback);
        }
      );
    } else {
      const fallback = createPlaceholderFrameTexture(item.photo);
      activeTexture = fallback;
      setPhotoTexture(fallback);
    }

    return () => {
      isCancelled = true;
      activeTexture?.dispose();
    };
  }, [item.url, item.photo]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!groupRef.current) return;

    const hoverLift = hovered || isSelected ? 0.14 : 0;
    const targetY = position[1] + Math.sin(t * 1.1 + item.photo.id * 1.1) * 0.06 + hoverLift;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.08);

    const targetScale = scale * (hovered || isSelected ? 1.07 : 1.0);
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.1));

    if (frameMaterial) {
      const targetEmissive = hovered || isSelected ? 0.35 : isVisited ? 0.22 : 0.14;
      frameMaterial.emissiveIntensity = THREE.MathUtils.lerp(
        frameMaterial.emissiveIntensity,
        targetEmissive,
        0.1
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={[0, rotationY, 0]}
      scale={[scale, scale, scale]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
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
      <primitive object={frameObj} />

      <mesh position={[0, -0.002, -0.015]}>
        <planeGeometry args={[0.53, 0.63]} />
        <meshStandardMaterial color="#f6d5e0" roughness={0.55} />
      </mesh>

      <mesh position={[0, -0.0025, 0.004]}>
        <planeGeometry args={[0.505, 0.605]} />
        {photoTexture ? (
          <meshBasicMaterial map={photoTexture} toneMapped={false} />
        ) : (
          <meshStandardMaterial color="#ffd8e6" />
        )}
      </mesh>
    </group>
  );
};

const HistoricFramesGallery: React.FC<{
  resolvedPhotos: ResolvedPhotoState[];
  frameTransforms: Array<{ pos: [number, number, number]; rotY: number }>;
  frameScale: number;
  selectedIndex: number | null;
  visitedIds: number[];
  onSelect: (idx: number) => void;
}> = ({
  resolvedPhotos,
  frameTransforms,
  frameScale,
  selectedIndex,
  visitedIds,
  onSelect,
}) => {
  const { scene } = useGLTF(HISTORIC_FRAME_GLB);

  useEffect(() => {
    return () => {
      useGLTF.clear(HISTORIC_FRAME_GLB);
    };
  }, []);

  return (
    <>
      {resolvedPhotos.map((item, idx) => (
        <HistoricBaroqueFrame3D
          key={item.photo.id}
          item={item}
          frameTemplate={scene}
          position={frameTransforms[idx].pos}
          rotationY={frameTransforms[idx].rotY}
          scale={frameScale}
          isSelected={selectedIndex === idx}
          isVisited={visitedIds.includes(item.photo.id)}
          onSelect={() => onSelect(idx)}
        />
      ))}
    </>
  );
};

/**
 * Architectural Rose-Garden Courtyard Arches receding into the twilight mist behind the frames.
 */
const GardenCourtyardArches: React.FC = () => {
  const archDepths = [-2.2, -4.6, -7.0];

  return (
    <group>
      {archDepths.map((z, idx) => (
        <mesh key={idx} position={[0, -0.35, z]}>
          <torusGeometry args={[2.5 + idx * 0.35, 0.028, 12, 64, Math.PI]} />
          <meshStandardMaterial
            color="#E7BD83"
            emissive="#48172F"
            emissiveIntensity={0.25}
            metalness={0.92}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
};

const GardenRoseAccents: React.FC<{ isCompact: boolean }> = ({ isCompact }) => {
  const { scene } = useGLTF(ROSE_GLB);
  const clonedRoses = useMemo(() => {
    const pair = [scene.clone(true), scene.clone(true)];
    pair.forEach((group) => {
      group.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const baseMat = (obj as THREE.Mesh).material as THREE.MeshStandardMaterial;
          if (baseMat) {
            const mat = baseMat.clone();
            mat.transparent = false;
            mat.alphaTest = 0.45;
            mat.color = new THREE.Color('#ffd3e3');
            mat.emissive = new THREE.Color('#48172F');
            mat.emissiveIntensity = 0.35;
            (obj as THREE.Mesh).material = mat;
          }
        }
      });
    });
    return pair;
  }, [scene]);

  useEffect(() => {
    return () => {
      clonedRoses.forEach((group) => {
        group.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            mesh.geometry?.dispose();
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((m) => m?.dispose());
          }
        });
      });
      useGLTF.clear(ROSE_GLB);
    };
  }, [clonedRoses]);

  const xPos = isCompact ? 0.65 : 1.05;
  const yPos = isCompact ? -2.25 : -1.95;
  const roseScale = isCompact ? 3.8 : 4.6;

  return (
    <>
      <primitive
        object={clonedRoses[0]}
        position={[-xPos, yPos, 1.35]}
        scale={[roseScale, roseScale, roseScale]}
        rotation={[0.14, 0.35, -0.22]}
      />
      <primitive
        object={clonedRoses[1]}
        position={[xPos, yPos, 1.35]}
        scale={[roseScale, roseScale, roseScale]}
        rotation={[0.14, -0.35, 0.22]}
      />
    </>
  );
};

export const Scene04MemoryGardenStage: React.FC<{ isIdleDimmed?: boolean }> = ({
  isIdleDimmed = false,
}) => {
  const [resolvedPhotos, setResolvedPhotos] = useState<ResolvedPhotoState[]>(() =>
    ADITI_MEMORY_PHOTOS.map((photo) => ({ photo, url: null }))
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [visitedIds, setVisitedIds] = useState<number[]>([]);
  const isCompactViewport = useIsCompactViewport();

  useEffect(() => {
    let isCancelled = false;

    Promise.all(
      ADITI_MEMORY_PHOTOS.map(async (photo) => ({
        photo,
        url: await resolveAditiPhotoUrl(photo),
      }))
    ).then((items) => {
      if (!isCancelled) {
        setResolvedPhotos(items);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, []);

  const handleOpenMemory = (idx: number) => {
    setSelectedIndex(idx);
    const id = resolvedPhotos[idx].photo.id;
    setVisitedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    playSparkleSound();
  };

  const frameTransforms: Array<{ pos: [number, number, number]; rotY: number }> = isCompactViewport
    ? [
        { pos: [-1.42, 1.1, -0.4], rotY: 0.15 },
        { pos: [1.42, 1.1, -0.4], rotY: -0.15 },
        { pos: [-1.46, -0.48, 0.1], rotY: 0.16 },
        { pos: [1.46, -0.48, 0.1], rotY: -0.16 },
        { pos: [-1.38, -2.02, 0.55], rotY: 0.14 },
        { pos: [1.38, -2.02, 0.55], rotY: -0.14 },
      ]
    : [
        { pos: [-3.55, 0.65, 0.25], rotY: 0.28 },
        { pos: [-1.95, 1.15, -1.15], rotY: 0.14 },
        { pos: [1.95, 1.15, -1.15], rotY: -0.14 },
        { pos: [3.55, 0.65, 0.25], rotY: -0.28 },
        { pos: [-2.6, -1.0, 0.55], rotY: 0.22 },
        { pos: [2.6, -1.0, 0.55], rotY: -0.22 },
      ];

  const frameScale = isCompactViewport ? 1.66 : 2.08;
  const activeItem = selectedIndex !== null ? resolvedPhotos[selectedIndex] : null;

  return (
    <>
      <div className="fixed inset-0 z-10 pointer-events-auto select-none bg-[#190C20]">
        <Canvas
          shadows
          camera={{
            position: [0, 0.15, isCompactViewport ? 7.8 : 6.7],
            fov: isCompactViewport ? 50 : 44,
          }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#190C20']} />
          <fogExp2 attach="fog" args={['#190C20', 0.036]} />

          <ambientLight intensity={0.48} color="#48172F" />
          <directionalLight position={[0, 3, 7]} intensity={2.35} color="#F9E8EF" castShadow />
          <spotLight position={[0, 6, 3]} angle={0.65} penumbra={0.8} intensity={3.1} color="#E7BD83" />
          <pointLight position={[0, 0.5, 2.5]} intensity={1.8} color="#F27BA5" distance={10} />

          <VelvetSkyDome topColor="#190C20" midColor="#48172F" bottomColor="#120716" />
          <LocalStudioEnvironment />
          <SceneResourceDisposer />

          {/* Reflective Rose-Marble Courtyard Walkway */}
          <mesh position={[0, -2.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[36, 36]} />
            <MeshReflectorMaterial
              blur={[240, 80]}
              resolution={isCompactViewport ? 128 : 256}
              mixBlur={0.9}
              mixStrength={0.55}
              roughness={0.32}
              depthScale={1.0}
              color="#1b0c1c"
              metalness={0.35}
              mirror={0.38}
            />
          </mesh>

          <GardenCourtyardArches />

          <GLTFErrorBoundary>
            <Suspense fallback={null}>
              <HistoricFramesGallery
                resolvedPhotos={resolvedPhotos}
                frameTransforms={frameTransforms}
                frameScale={frameScale}
                selectedIndex={selectedIndex}
                visitedIds={visitedIds}
                onSelect={handleOpenMemory}
              />
              <GardenRoseAccents isCompact={isCompactViewport} />
            </Suspense>
          </GLTFErrorBoundary>

          <QuixelPetals3D count={isCompactViewport ? 14 : 22} zOffset={1.1} />

          <Sparkles
            count={isCompactViewport ? 24 : 40}
            scale={[7.5, 4.5, 5.0]}
            size={2.0}
            speed={0.28}
            color="#E7BD83"
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.05}
            minAzimuthAngle={-0.35}
            maxAzimuthAngle={0.35}
            minPolarAngle={Math.PI * 0.4}
            maxPolarAngle={Math.PI * 0.54}
            rotateSpeed={0.35}
          />
        </Canvas>
      </div>

      {/* Auto-dimming Minimal Memory Navigation Chips */}
      <div
        className={`fixed bottom-16 sm:bottom-20 inset-x-0 z-30 flex flex-col items-center gap-1.5 px-3 pointer-events-none transition-opacity duration-500 ${
          isIdleDimmed ? 'opacity-50 hover:opacity-100' : 'opacity-100'
        }`}
      >
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 max-w-2xl">
          {resolvedPhotos.map((item, idx) => {
            const isVisited = visitedIds.includes(item.photo.id);
            return (
              <button
                key={item.photo.id}
                onClick={() => handleOpenMemory(idx)}
                className={`px-3 py-1 rounded-full text-[10px] font-serif tracking-wide backdrop-blur-md border transition-all ${
                  isVisited
                    ? 'bg-[#48172F]/90 text-[#F9E8EF] border-[#E7BD83]/70'
                    : 'bg-[#190C20]/65 hover:bg-[#48172F]/80 text-[#F9E8EF]/85 border-[#E7BD83]/25'
                }`}
              >
                {item.photo.subtitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Preserved Photo Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 pointer-events-auto bg-[#190C20]/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 18, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md glass-pink-glow rounded-3xl p-5 sm:p-7 border-2 border-white shadow-2xl text-center"
            >
              <button
                onClick={() => setSelectedIndex(null)}
                aria-label="Close memory modal"
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white text-rosePink-700 hover:bg-rosePink-500 hover:text-white flex items-center justify-center shadow transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-h-[52vh] bg-gradient-to-b from-[#ffeef5] to-[#ffd6e6] mx-auto mb-4 border-2 border-roseGold-300 shadow-inner">
                {activeItem.url ? (
                  <img
                    src={activeItem.url}
                    alt={activeItem.photo.title}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-3">
                    <div className="w-16 h-16 rounded-full bg-white/90 border border-roseGold-300 flex items-center justify-center shadow">
                      <Heart className="w-8 h-8 text-rosePink-500 fill-current animate-pulse" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-[0.2em] text-rosePink-700 font-bold">
                      <SparkleIcon className="w-3 h-3" />
                      <span>{activeItem.photo.subtitle}</span>
                    </span>
                    <h4 className="font-serif italic text-xl font-bold text-mauve-950">
                      {activeItem.photo.title}
                    </h4>
                  </div>
                )}
              </div>

              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-rosePink-700 font-bold">
                {activeItem.photo.subtitle}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-mauve-950 mt-0.5">
                {activeItem.photo.title}
              </h3>
              <p className="font-serif italic text-sm text-rosePink-900 mt-1">
                "{activeItem.photo.caption}"
              </p>

              <div className="mt-4 pt-3 border-t border-rosePink-200 flex items-center justify-between">
                <button
                  onClick={() =>
                    handleOpenMemory(
                      (selectedIndex - 1 + resolvedPhotos.length) % resolvedPhotos.length
                    )
                  }
                  className="px-3.5 py-1.5 rounded-full bg-white border border-rosePink-200 text-rosePink-800 text-xs font-serif font-semibold hover:bg-rosePink-50 flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev Photo</span>
                </button>
                <span className="text-xs font-mono text-rosePink-700">
                  {selectedIndex + 1} / {resolvedPhotos.length}
                </span>
                <button
                  onClick={() => handleOpenMemory((selectedIndex + 1) % resolvedPhotos.length)}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-rosePink-200 text-rosePink-800 text-xs font-serif font-semibold hover:bg-rosePink-50 flex items-center gap-1"
                >
                  <span>Next Photo</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
