import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial, OrbitControls, Sparkles, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { BookOpen } from 'lucide-react';
import { POETRY_VERSES } from '../../data/poetry';
import { PoetryVerse } from '../../types';
import { playSparkleSound } from '../../utils/soundEffects';
import {
  GLTFErrorBoundary,
  LocalStudioEnvironment,
  QuixelPetals3D,
  SceneResourceDisposer,
  VelvetSkyDome,
  useIsCompactViewport,
} from '../three/ThreeHelpers';

const ROSE_GLB_URL = '/assets/models/rose.glb';

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function createIlluminatedPageTexture(
  verse: PoetryVerse,
  side: 'left' | 'right'
): THREE.CanvasTexture {
  const W = 1024;
  const H = 1360;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Rich warm antique ivory parchment background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#FFFDF7');
    bg.addColorStop(0.55, '#FCF3E3');
    bg.addColorStop(1, '#F3DEC0');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle book spine crease shadow toward center binding
    const spineGrad =
      side === 'left'
        ? ctx.createLinearGradient(W - 140, 0, W, 0)
        : ctx.createLinearGradient(0, 0, 140, 0);
    if (side === 'left') {
      spineGrad.addColorStop(0, 'rgba(92, 46, 26, 0)');
      spineGrad.addColorStop(1, 'rgba(64, 22, 34, 0.24)');
      ctx.fillStyle = spineGrad;
      ctx.fillRect(W - 140, 0, 140, H);
    } else {
      spineGrad.addColorStop(0, 'rgba(64, 22, 34, 0.24)');
      spineGrad.addColorStop(1, 'rgba(92, 46, 26, 0)');
      ctx.fillStyle = spineGrad;
      ctx.fillRect(0, 0, 140, H);
    }

    // Double gilded book frame & corner filigree brackets
    ctx.strokeStyle = 'rgba(196, 140, 72, 0.85)';
    ctx.lineWidth = 5;
    ctx.strokeRect(48, 48, W - 96, H - 96);

    ctx.strokeStyle = 'rgba(196, 140, 72, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(68, 68, W - 136, H - 136);

    // Decorative corner medallions
    const corners: [number, number][] = [
      [78, 78],
      [W - 78, 78],
      [78, H - 78],
      [W - 78, H - 78],
    ];
    ctx.fillStyle = 'rgba(196, 140, 72, 0.72)';
    ctx.font = '28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    corners.forEach(([x, y]) => ctx.fillText('✦', x, y));

    // Faint floral rose-gold watermark behind center poetry
    ctx.save();
    ctx.fillStyle = 'rgba(214, 142, 162, 0.09)';
    ctx.font = '320px Georgia, serif';
    ctx.fillText('❦', W / 2, H / 2 + 20);
    ctx.restore();

    const cx = W / 2 + (side === 'left' ? -14 : 14);
    const maxTextWidth = W - 210;

    if (side === 'left') {
      // Chapter & Verse eyebrow
      ctx.fillStyle = '#9D6728';
      ctx.font = '700 28px Georgia, serif';
      ctx.fillText(`POETRY  •  VERSE 0${verse.id}`, cx, 195);

      // Theme heading
      ctx.fillStyle = '#58122F';
      ctx.font = 'italic 700 52px Georgia, "Playfair Display", serif';
      ctx.fillText(verse.theme, cx, 275);

      // Ornamental gilt divider
      const divG = ctx.createLinearGradient(cx - 220, 345, cx + 220, 345);
      divG.addColorStop(0, 'rgba(196, 140, 72, 0)');
      divG.addColorStop(0.5, 'rgba(184, 122, 54, 0.9)');
      divG.addColorStop(1, 'rgba(196, 140, 72, 0)');
      ctx.strokeStyle = divG;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - 220, 345);
      ctx.lineTo(cx - 28, 345);
      ctx.moveTo(cx + 28, 345);
      ctx.lineTo(cx + 220, 345);
      ctx.stroke();
      ctx.fillStyle = '#B87A36';
      ctx.font = '28px Georgia, serif';
      ctx.fillText('✦', cx, 346);

      // First Hindi Couplet Line (illuminated book calligraphy)
      ctx.fillStyle = '#2E0A1B';
      ctx.font = 'italic 600 54px Georgia, "Playfair Display", serif';
      const firstLines = wrapTextLines(ctx, `"${verse.hindi[0]}"`, maxTextWidth);
      const lineHeight = 82;
      const startY = 670 - ((firstLines.length - 1) * lineHeight) / 2;
      firstLines.forEach((line, idx) => {
        ctx.fillText(line, cx, startY + idx * lineHeight);
      });

      // Quiet footer fleur-de-lis ornament
      ctx.fillStyle = 'rgba(162, 106, 46, 0.72)';
      ctx.font = '34px Georgia, serif';
      ctx.fillText('❦', cx, H - 155);
    } else {
      // Right page top flourish
      ctx.fillStyle = '#B87A36';
      ctx.font = '28px Georgia, serif';
      ctx.fillText('—  ✦  —', cx, 210);

      // Second Hindi Couplet Punchline in rich rose-burgundy calligraphy ink
      ctx.fillStyle = '#911646';
      ctx.font = 'italic 700 56px Georgia, "Playfair Display", serif';
      const secondLines = wrapTextLines(ctx, `"${verse.hindi[1]}"`, maxTextWidth);
      const lineHeight = 84;
      const startY = 540 - ((secondLines.length - 1) * lineHeight) / 2;
      secondLines.forEach((line, idx) => {
        ctx.fillText(line, cx, startY + idx * lineHeight);
      });

      // Ornamental mid-page divider
      const midY = 785;
      const divG = ctx.createLinearGradient(cx - 200, midY, cx + 200, midY);
      divG.addColorStop(0, 'rgba(196, 140, 72, 0)');
      divG.addColorStop(0.5, 'rgba(184, 122, 54, 0.85)');
      divG.addColorStop(1, 'rgba(196, 140, 72, 0)');
      ctx.strokeStyle = divG;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - 200, midY);
      ctx.lineTo(cx + 200, midY);
      ctx.stroke();

      // English poetic translation
      ctx.fillStyle = '#563928';
      ctx.font = 'italic 500 38px Georgia, serif';
      const engLines = wrapTextLines(ctx, verse.englishEmotion, maxTextWidth - 20);
      const engLH = 56;
      const engStartY = 915 - ((engLines.length - 1) * engLH) / 2;
      engLines.forEach((line, idx) => {
        ctx.fillText(line, cx, engStartY + idx * engLH);
      });

      // Bottom dedication stamp
      ctx.fillStyle = '#9D6728';
      ctx.font = '600 26px Georgia, serif';
      ctx.fillText('FOR ADITI  •  03 DEC', cx, H - 155);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

const OpenPoetryBookWithQuill3D: React.FC<{ verse: PoetryVerse }> = ({ verse }) => {
  const quillRef = useRef<THREE.Group>(null);
  const leftTex = useMemo(() => createIlluminatedPageTexture(verse, 'left'), [verse]);
  const rightTex = useMemo(() => createIlluminatedPageTexture(verse, 'right'), [verse]);

  useEffect(() => {
    return () => {
      leftTex.dispose();
      rightTex.dispose();
    };
  }, [leftTex, rightTex]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (quillRef.current) {
      quillRef.current.position.x = 1.06 + Math.sin(t * 1.3) * 0.12;
      quillRef.current.position.y = 0.44 + Math.abs(Math.sin(t * 2.0)) * 0.06;
      quillRef.current.position.z = -0.58 + Math.cos(t * 1.1) * 0.08;
      quillRef.current.rotation.z = -0.35 + Math.sin(t * 1.3) * 0.06;
    }
  });

  return (
    <group position={[0, -0.2, 0]} rotation={[0.52, 0, 0]}>
      {/* Horizontal Gold Gilded Book Spine lying cleanly along center crease */}
      <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.065, 0.065, 2.02, 24]} />
        <meshStandardMaterial color="#E7BD83" metalness={0.9} roughness={0.18} />
      </mesh>

      {/* Left Book Wing (Leather Board + Illuminated Left Page aligned without crease gap) */}
      <group position={[-0.02, 0, 0]} rotation={[0, 0, -0.08]}>
        <mesh position={[-0.78, -0.045, 0]}>
          <boxGeometry args={[1.56, 0.055, 2.04]} />
          <meshStandardMaterial color="#48172F" roughness={0.52} metalness={0.2} />
        </mesh>
        <mesh position={[-0.75, -0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.46, 1.92]} />
          <meshStandardMaterial map={leftTex} roughness={0.62} />
        </mesh>
      </group>

      {/* Right Book Wing (Leather Board + Illuminated Right Page aligned without crease gap) */}
      <group position={[0.02, 0, 0]} rotation={[0, 0, 0.08]}>
        <mesh position={[0.78, -0.045, 0]}>
          <boxGeometry args={[1.56, 0.055, 2.04]} />
          <meshStandardMaterial color="#48172F" roughness={0.52} metalness={0.2} />
        </mesh>
        <mesh position={[0.75, -0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.46, 1.92]} />
          <meshStandardMaterial map={rightTex} roughness={0.62} />
        </mesh>
      </group>

      {/* Floating Gold Filigree Feather Quill Resting Over Upper-Right Margin */}
      <group ref={quillRef} position={[1.06, 0.44, -0.58]} rotation={[0.25, 0.2, -0.35]}>
        <mesh position={[0, 0.34, 0]}>
          <cylinderGeometry args={[0.018, 0.014, 0.72, 16]} />
          <meshStandardMaterial color="#E7BD83" metalness={0.94} roughness={0.14} />
        </mesh>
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
          <meshStandardMaterial
            color="#F9E8EF"
            emissive="#E7BD83"
            emissiveIntensity={1.1}
            metalness={0.95}
          />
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
  const [activeVerseIdx, setActiveVerseIdx] = useState(0);
  const activeVerse = POETRY_VERSES[activeVerseIdx];

  return (
    <>
      <div className="fixed inset-0 z-10 pointer-events-auto select-none bg-[#190C20]">
        <Canvas
          camera={{ position: [0, 1.05, isCompact ? 5.9 : 4.25], fov: isCompact ? 50 : 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#190C20']} />
          <fogExp2 attach="fog" args={['#190C20', 0.046]} />

          <ambientLight intensity={0.55} color="#48172F" />
          <spotLight position={[2, 5.5, 4.5]} angle={0.6} penumbra={0.8} intensity={3.0} color="#E7BD83" />
          <directionalLight position={[0, 3, 5]} intensity={1.35} color="#FFF4E8" />
          <pointLight position={[-2.2, 1.2, 2]} intensity={1.7} color="#F27BA5" />
          <pointLight position={[0.6, 0.5, 0.8]} intensity={1.4} color="#E7BD83" />

          <VelvetSkyDome topColor="#190C20" midColor="#48172F" bottomColor="#110615" />
          <LocalStudioEnvironment />
          <SceneResourceDisposer />

          {/* Candlelit Reflective Dark Marble Desk */}
          <mesh position={[0, -1.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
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

          <OpenPoetryBookWithQuill3D verse={activeVerse} />
          <QuixelPetals3D count={isCompact ? 10 : 16} zOffset={0.4} />

          <GLTFErrorBoundary>
            <Suspense fallback={null}>
              <DeskRoseAccent />
            </Suspense>
          </GLTFErrorBoundary>

          <Sparkles
            position={[0, 0.25, 0]}
            count={isCompact ? 24 : 38}
            scale={[3.8, 2.4, 2.4]}
            size={2.1}
            speed={0.32}
            color="#E7BD83"
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.05}
            minPolarAngle={Math.PI * 0.22}
            maxPolarAngle={Math.PI * 0.48}
            rotateSpeed={0.42}
            target={[0, -0.15, 0]}
          />
        </Canvas>
      </div>

      {/* Minimal Page-Turn Chapter Switcher Sitting Cleanly Below the Open Book */}
      <div className="fixed bottom-16 sm:bottom-20 inset-x-0 z-30 pointer-events-none flex flex-col items-center gap-1.5 px-4">
        <div className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#190C20]/75 backdrop-blur-xl border border-[#E7BD83]/35 shadow-xl">
          <BookOpen className="w-3.5 h-3.5 text-[#E7BD83] ml-1 mr-0.5 shrink-0" />
          {POETRY_VERSES.map((verse, idx) => (
            <button
              key={verse.id}
              onClick={() => {
                setActiveVerseIdx(idx);
                playSparkleSound();
              }}
              className={`px-3.5 py-1 rounded-full text-xs font-serif font-semibold border transition-all ${
                activeVerseIdx === idx
                  ? 'bg-gradient-to-r from-[#48172F] to-[#F27BA5] text-[#F9E8EF] border-[#E7BD83] shadow-[0_0_16px_rgba(242,123,165,0.45)]'
                  : 'bg-[#190C20]/70 text-[#F9E8EF]/85 border-[#E7BD83]/25 hover:bg-[#48172F]/75'
              }`}
            >
              Verse 0{verse.id}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};
