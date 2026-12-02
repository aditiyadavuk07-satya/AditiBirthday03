import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

export class GLTFErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function useIsCompactViewport(): boolean {
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const handleResize = () => setIsCompact(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return isCompact;
}

/**
 * High-contrast zero-network studio reflections tuned to Champagne Gold (#E7BD83),
 * Rose Pink (#F27BA5), and Pearl highlights over Deep Plum (#190C20) darkness.
 */
export const LocalStudioEnvironment: React.FC = () => {
  return (
    <Environment resolution={256}>
      <group rotation={[-Math.PI / 5, 0, 0]}>
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#F9E8EF"
          position={[0, 5, 4]}
          scale={[6, 2.5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="circle"
          intensity={3.6}
          color="#E7BD83"
          position={[5, 2.2, 2.5]}
          scale={[2.6, 2.6, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.6}
          color="#F27BA5"
          position={[-5, 1.5, 2]}
          scale={[3.2, 3.2, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#48172F"
          position={[0, -4, 1]}
          scale={[10, 4, 1]}
          target={[0, 0, 0]}
        />
      </group>
    </Environment>
  );
};

/**
 * Shared atmospheric silk/velvet sky dome shader backdrop matching Deep Plum -> Burgundy -> Rose accents.
 */
export const VelvetSkyDome: React.FC<{
  topColor?: string;
  midColor?: string;
  bottomColor?: string;
  radius?: number;
}> = ({
  topColor = '#190C20',
  midColor = '#48172F',
  bottomColor = '#120716',
  radius = 30,
}) => {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          uTop: { value: new THREE.Color(topColor) },
          uMid: { value: new THREE.Color(midColor) },
          uBottom: { value: new THREE.Color(bottomColor) },
        },
        vertexShader: `
          varying vec3 vWorldPos;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = wp.xyz;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform vec3 uTop;
          uniform vec3 uMid;
          uniform vec3 uBottom;
          varying vec3 vWorldPos;
          void main() {
            vec3 dir = normalize(vWorldPos);
            float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
            float horizonBand = exp(-pow((h - 0.52) * 3.4, 2.0));
            vec3 col = mix(uBottom, uTop, smoothstep(0.15, 0.9, h));
            col = mix(col, uMid, horizonBand * 0.82);
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    [topColor, midColor, bottomColor]
  );

  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  return (
    <mesh material={material}>
      <sphereGeometry args={[radius, 32, 24]} />
    </mesh>
  );
};

/**
 * Cleans up scene geometries, materials, textures, and render lists when a scene Canvas unmounts.
 */
export const SceneResourceDisposer: React.FC = () => {
  const { gl, scene } = useThree();

  useEffect(() => {
    return () => {
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.Points).isPoints || (obj as THREE.Line).isLine) {
          const item = obj as THREE.Mesh;
          item.geometry?.dispose();
          const materials = Array.isArray(item.material) ? item.material : [item.material];
          materials.forEach((mat) => {
            if (!mat) return;
            const stdMat = mat as THREE.MeshStandardMaterial;
            stdMat.map?.dispose();
            stdMat.normalMap?.dispose();
            stdMat.roughnessMap?.dispose();
            stdMat.metalnessMap?.dispose();
            stdMat.alphaMap?.dispose();
            mat.dispose();
          });
        }
      });
      gl.renderLists.dispose();
    };
  }, [gl, scene]);

  return null;
};

/**
 * Cropped Quixel Megascans Rose Petal 3D instanced particles with GPU disposal.
 */
export const QuixelPetals3D: React.FC<{ count?: number; zOffset?: number }> = ({
  count = 20,
  zOffset = 0.6,
}) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const [petalTex, setPetalTex] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    let cancelled = false;
    let createdTex: THREE.CanvasTexture | null = null;

    const baseImg = new Image();
    const alphaImg = new Image();
    let loadedCount = 0;

    const tryBuildCutout = () => {
      loadedCount++;
      if (loadedCount < 2 || cancelled) return;

      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const sx = 590;
      const sy = 120;
      const sw = 285;
      const sh = 270;

      ctx.drawImage(baseImg, sx, sy, sw, sh, 0, 0, 256, 256);

      const colorData = ctx.getImageData(0, 0, 256, 256);
      const maskCanvas = document.createElement('canvas');
      maskCanvas.width = 256;
      maskCanvas.height = 256;
      const maskCtx = maskCanvas.getContext('2d');
      if (maskCtx) {
        maskCtx.drawImage(alphaImg, sx, sy, sw, sh, 0, 0, 256, 256);
        const maskData = maskCtx.getImageData(0, 0, 256, 256);
        for (let i = 0; i < colorData.data.length; i += 4) {
          colorData.data[i] = Math.min(255, Math.round(colorData.data[i] * 1.04));
          colorData.data[i + 1] = Math.round(colorData.data[i + 1] * 0.64);
          colorData.data[i + 2] = Math.round(colorData.data[i + 2] * 0.78);
          colorData.data[i + 3] = maskData.data[i];
        }
        ctx.putImageData(colorData, 0, 0);
      }

      createdTex = new THREE.CanvasTexture(canvas);
      createdTex.colorSpace = THREE.SRGBColorSpace;
      createdTex.needsUpdate = true;
      setPetalTex(createdTex);
    };

    baseImg.onload = tryBuildCutout;
    alphaImg.onload = tryBuildCutout;
    baseImg.src = '/assets/models/Rose_Petals_olzkY2_2K_BaseColor.jpg';
    alphaImg.src = '/assets/models/Rose_Petals_olzkY2_2K_Opacity.jpg';

    return () => {
      cancelled = true;
      createdTex?.dispose();
    };
  }, []);

  const particles = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      x: (Math.random() - 0.5) * 9.5,
      y: Math.random() * 6 - 2,
      z: (Math.random() - 0.5) * 3.5 + zOffset,
      rx: Math.random() * Math.PI,
      ry: Math.random() * Math.PI,
      rz: Math.random() * Math.PI,
      vy: 0.006 + Math.random() * 0.008,
      vr: (Math.random() - 0.5) * 0.022,
      scale: 0.14 + Math.random() * 0.12,
    }));
  }, [count, zOffset]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    particles.forEach((p, idx) => {
      p.y -= p.vy * (delta * 60);
      p.rx += p.vr;
      p.ry += p.vr * 0.7;

      if (p.y < -3.0) {
        p.y = 3.6;
        p.x = (Math.random() - 0.5) * 9.5;
      }

      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, p.rz);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      meshRef.current?.setMatrixAt(idx, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!petalTex) return null;

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={petalTex} transparent alphaTest={0.25} side={THREE.DoubleSide} />
    </instancedMesh>
  );
};
