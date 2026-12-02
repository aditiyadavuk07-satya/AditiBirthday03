import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles as SparkleIcon } from 'lucide-react';
import {
  LocalStudioEnvironment,
  SceneResourceDisposer,
  useIsCompactViewport,
} from '../three/ThreeHelpers';
import { playSparkleSound } from '../../utils/soundEffects';

interface CosmicPlanetSpec {
  id: string;
  name: string;
  whisper: string;
  orbitRadius: number;
  speed: number;
  phaseOffset: number;
  tilt: [number, number, number];
  size: number;
  kind: 'rose-quartz' | 'burgundy-gold' | 'plum-pearl' | 'crystal-moon';
  rimColor: string;
  hasDustRing?: boolean;
}

const COSMIC_BODIES: CosmicPlanetSpec[] = [
  {
    id: 'crystal-moon',
    name: 'Crystal Heartbeat',
    whisper: 'A quiet glimmer catching light from every star in your sky.',
    orbitRadius: 1.82,
    speed: 0.42,
    phaseOffset: 0.9,
    tilt: [0.38, 0.14, 0.24],
    size: 0.16,
    kind: 'crystal-moon',
    rimColor: '#F9E8EF',
  },
  {
    id: 'grace',
    name: 'Grace',
    whisper: 'You turn ordinary seconds into moments worth remembering forever.',
    orbitRadius: 2.45,
    speed: 0.24,
    phaseOffset: 2.4,
    tilt: [-0.42, 0.28, -0.18],
    size: 0.34,
    kind: 'rose-quartz',
    rimColor: '#F27BA5',
    hasDustRing: true,
  },
  {
    id: 'radiance',
    name: 'Radiance',
    whisper: 'There is a quiet warmth around you that outshines everything else.',
    orbitRadius: 3.18,
    speed: 0.17,
    phaseOffset: 4.5,
    tilt: [0.24, -0.35, 0.52],
    size: 0.43,
    kind: 'burgundy-gold',
    rimColor: '#E7BD83',
  },
  {
    id: 'serenity',
    name: 'Serenity',
    whisper: 'Calm, rare, and impossible for the heart to ever forget.',
    orbitRadius: 3.92,
    speed: 0.12,
    phaseOffset: 0.35,
    tilt: [-0.56, -0.2, 0.3],
    size: 0.37,
    kind: 'plum-pearl',
    rimColor: '#F9E8EF',
  },
];

const EXTRA_OUTER_RING_TILT: [number, number, number] = [0.16, 0.48, -0.42];

/**
 * Custom GLSL Deep Plum & Burgundy Cosmic Nebula Dome (#190C20 -> #48172F -> subtle #F27BA5 wisps).
 */
const CosmicNebulaBackdrop: React.FC = () => {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uPlum: { value: new THREE.Color('#190C20') },
          uBurgundy: { value: new THREE.Color('#48172F') },
          uRose: { value: new THREE.Color('#F27BA5') },
          uVoid: { value: new THREE.Color('#0c0512') },
        },
        vertexShader: `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform vec3 uPlum;
          uniform vec3 uBurgundy;
          uniform vec3 uRose;
          uniform vec3 uVoid;
          varying vec3 vDir;

          float hash(vec3 p) {
            p = fract(p * 0.3183099 + 0.1);
            p *= 17.0;
            return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
          }

          float noise(vec3 x) {
            vec3 i = floor(x);
            vec3 f = fract(x);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                  mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
              mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                  mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
              f.z
            );
          }

          float fbm(vec3 p) {
            float v = 0.0;
            float a = 0.5;
            for (int i = 0; i < 4; i++) {
              v += a * noise(p);
              p = p * 2.04 + vec3(0.02 * uTime);
              a *= 0.5;
            }
            return v;
          }

          void main() {
            vec3 p = vDir * 2.3;
            float n1 = fbm(p);
            float n2 = fbm(p * 1.8 - vec3(2.4));
            float dustBand = smoothstep(0.32, 0.78, n1 * 0.65 + n2 * 0.35);
            float wisp = pow(smoothstep(0.54, 0.88, n2), 2.2);

            vec3 col = mix(uVoid, uPlum, smoothstep(0.15, 0.65, n1));
            col = mix(col, uBurgundy, dustBand * 0.68);
            col += uRose * wisp * 0.16;

            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  useFrame((state) => {
    mat.uniforms.uTime.value = state.clock.getElapsedTime() * 0.35;
  });

  useEffect(() => () => mat.dispose(), [mat]);

  return (
    <mesh material={mat}>
      <sphereGeometry args={[34, 48, 32]} />
    </mesh>
  );
};

/**
 * Multi-depth layer starfield with soft circular pinpoint star sprites and delicate twinkling.
 */
const LayeredStarfield: React.FC<{ isCompact: boolean }> = ({ isCompact }) => {
  const starCount = isCompact ? 1300 : 2400;

  const { geometry, material } = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const sizes = new Float32Array(starCount);
    const phases = new Float32Array(starCount);

    const palette = [
      new THREE.Color('#F9E8EF'),
      new THREE.Color('#E7BD83'),
      new THREE.Color('#F27BA5'),
      new THREE.Color('#d8c4e8'),
    ];

    for (let i = 0; i < starCount; i++) {
      // Distribute across 3 distinct depth shells (9..30 units)
      const r = 9.5 + Math.pow(Math.random(), 0.7) * 20.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i] = Math.random() * 2.2 + 0.65;
      phases[i] = Math.random() * Math.PI * 2;
    }

    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geom.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.5) },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vAlpha;
        uniform float uTime;
        uniform float uPixelRatio;
        void main() {
          vColor = color;
          vAlpha = 0.55 + 0.45 * sin(uTime * 1.4 + aPhase);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (46.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          float core = smoothstep(0.5, 0.05, d);
          if (core < 0.02) discard;
          gl_FragColor = vec4(vColor, core * vAlpha * 0.85);
        }
      `,
    });

    return { geometry: geom, material: mat };
  }, [starCount]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    material.uniforms.uTime.value = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.008;
    }
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return <points ref={pointsRef} geometry={geometry} material={material} />;
};

/**
 * Central Floating Celestial Crystal Core Sphere with luminous rose plasma core,
 * crystal clearcoat outer shell, and tightly orbiting champagne-gold micro dust.
 */
const CentralCelestialSphere: React.FC = () => {
  const outerRef = useRef<THREE.Mesh>(null);
  const dustRef = useRef<THREE.Points>(null);

  // Inner luminous rose-gold plasma shader (controlled highlight, zero washed-out glare)
  const coreShaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uDeepRose: { value: new THREE.Color('#48172F') },
          uAccentRose: { value: new THREE.Color('#F27BA5') },
          uGold: { value: new THREE.Color('#E7BD83') },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vPos;
          varying vec3 vViewDir;
          void main() {
            vPos = position;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vViewDir = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform vec3 uDeepRose;
          uniform vec3 uAccentRose;
          uniform vec3 uGold;
          varying vec3 vNormal;
          varying vec3 vPos;
          varying vec3 vViewDir;

          void main() {
            float fresnel = pow(1.0 - max(0.0, dot(vNormal, vViewDir)), 2.4);
            float swirl = sin(vPos.x * 5.0 + uTime * 0.7) * cos(vPos.y * 4.5 - uTime * 0.5) * sin(vPos.z * 5.0 + uTime * 0.4);
            float vein = smoothstep(-0.2, 0.7, swirl);

            vec3 col = mix(uDeepRose, uAccentRose, 0.45 + vein * 0.45);
            col += uGold * (fresnel * 0.65 + pow(max(0.0, swirl), 2.0) * 0.3);
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  // Fine golden particles orbiting tightly around the central sphere's surface
  const { dustGeom, dustMat } = useMemo(() => {
    const count = 200;
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.24 + Math.random() * 0.3;
      const theta = Math.random() * Math.PI * 2;
      const band = (Math.random() - 0.5) * 0.9;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = band;
      pos[i * 3 + 2] = Math.sin(theta) * r;
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    const m = new THREE.PointsMaterial({
      color: '#E7BD83',
      size: 0.032,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    return { dustGeom: g, dustMat: m };
  }, []);

  useFrame((state, delta) => {
    coreShaderMat.uniforms.uTime.value = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.14;
      outerRef.current.rotation.z += delta * 0.05;
    }
    if (dustRef.current) {
      dustRef.current.rotation.y -= delta * 0.24;
      dustRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.18;
    }
  });

  useEffect(() => {
    return () => {
      coreShaderMat.dispose();
      dustGeom.dispose();
      dustMat.dispose();
    };
  }, [coreShaderMat, dustGeom, dustMat]);

  return (
    <group>
      {/* Inner Luminous Rose-Pink Core */}
      <mesh material={coreShaderMat}>
        <sphereGeometry args={[0.92, 48, 48]} />
      </mesh>

      {/* Outer Translucent Crystal-Like Faceted Mantle */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.14, 3]} />
        <meshPhysicalMaterial
          color="#F27BA5"
          emissive="#48172F"
          emissiveIntensity={0.28}
          transparent
          opacity={0.44}
          roughness={0.04}
          metalness={0.14}
          ior={1.68}
          clearcoat={1}
          clearcoatRoughness={0.03}
          iridescence={0.85}
          iridescenceIOR={1.45}
          specularColor="#F9E8EF"
          envMapIntensity={2.3}
          depthWrite={false}
        />
      </mesh>

      {/* Surface Golden Micro-Particle Halo */}
      <points ref={dustRef} geometry={dustGeom} material={dustMat} />
    </group>
  );
};

/**
 * Generates bespoke mineral & nebula surface textures per planet.
 */
function createPlanetTexture(kind: CosmicPlanetSpec['kind']): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    if (kind === 'rose-quartz') {
      grad.addColorStop(0, '#6d1e43');
      grad.addColorStop(0.5, '#F27BA5');
      grad.addColorStop(1, '#48172F');
    } else if (kind === 'burgundy-gold') {
      grad.addColorStop(0, '#48172F');
      grad.addColorStop(0.48, '#c78c56');
      grad.addColorStop(1, '#260b1c');
    } else {
      grad.addColorStop(0, '#190C20');
      grad.addColorStop(0.5, '#592556');
      grad.addColorStop(1, '#271033');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Sculpted wispy marble atmospheric bands
    for (let i = 0; i < 16; i++) {
      const y = (i / 16) * 256;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= 512; x += 24) {
        const dy = Math.sin((x / 512) * Math.PI * 4 + i * 1.1) * 10;
        ctx.lineTo(x, y + dy);
      }
      ctx.strokeStyle =
        kind === 'burgundy-gold'
          ? 'rgba(231, 189, 131, 0.28)'
          : kind === 'rose-quartz'
          ? 'rgba(249, 232, 239, 0.25)'
          : 'rgba(242, 123, 165, 0.22)';
      ctx.lineWidth = 3 + (i % 4) * 2;
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Architectural Metallic Champagne-Gold Orbital Ring + Embedded Jewel Celestial Body.
 */
const OrbitalTrackWithPlanet: React.FC<{
  planet: CosmicPlanetSpec;
  isSelected: boolean;
  onSelect: (planet: CosmicPlanetSpec) => void;
}> = ({ planet, isSelected, onSelect }) => {
  const orbitGroupRef = useRef<THREE.Group>(null);
  const planetRef = useRef<THREE.Group>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);
  const pulseAgeRef = useRef(99);
  const [hovered, setHovered] = useState(false);

  const surfaceTex = useMemo(
    () => (planet.kind !== 'crystal-moon' ? createPlanetTexture(planet.kind) : null),
    [planet.kind]
  );

  const rimMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        uniforms: {
          uColor: { value: new THREE.Color(planet.rimColor) },
          uStrength: { value: 0.65 },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          uniform float uStrength;
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            float rim = pow(clamp(dot(vNormal, -vView) + 0.5, 0.0, 1.0), 2.5);
            gl_FragColor = vec4(uColor, rim * uStrength * 0.45);
          }
        `,
      }),
    [planet.rimColor]
  );

  useEffect(() => {
    return () => {
      surfaceTex?.dispose();
      rimMat.dispose();
    };
  }, [surfaceTex, rimMat]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (orbitGroupRef.current) {
      orbitGroupRef.current.rotation.y = planet.phaseOffset + t * planet.speed;
    }
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.35;
      const targetScale = hovered || isSelected ? 1.18 : 1.0;
      planetRef.current.scale.setScalar(
        THREE.MathUtils.lerp(planetRef.current.scale.x, targetScale, 0.1)
      );
    }

    // Light pulse shockwave animation on planet click cleanly in ref (zero React re-renders)
    if (pulseRingRef.current) {
      if (pulseAgeRef.current < 1.6) {
        pulseRingRef.current.visible = true;
        pulseAgeRef.current += delta * 1.4;
        const progress = Math.min(1, pulseAgeRef.current / 1.6);
        const s = 1 + progress * 2.8;
        pulseRingRef.current.scale.set(s, s, s);
        const mat = pulseRingRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = (1 - progress) * 0.85;
      } else {
        pulseRingRef.current.visible = false;
      }
    }
  });

  return (
    <group rotation={planet.tilt}>
      {/* Primary Chamfered Champagne Gold Orbital Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[planet.orbitRadius, 0.013, 14, 128]} />
        <meshStandardMaterial
          color="#E7BD83"
          emissive="#48172F"
          emissiveIntensity={0.2}
          metalness={0.95}
          roughness={0.14}
          envMapIntensity={1.7}
        />
      </mesh>

      {/* Delicate Parallel Inner Filament Track for Architectural Depth */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[planet.orbitRadius - 0.05, 0.004, 8, 128]} />
        <meshStandardMaterial
          color="#F9E8EF"
          emissive="#F27BA5"
          emissiveIntensity={0.25}
          metalness={0.85}
          roughness={0.2}
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Orbiting Celestial Body */}
      <group ref={orbitGroupRef}>
        <group position={[planet.orbitRadius, 0, 0]}>
          <group
            ref={planetRef}
            onClick={(e) => {
              e.stopPropagation();
              pulseAgeRef.current = 0;
              onSelect(planet);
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
            {planet.kind === 'crystal-moon' ? (
              /* Small Transparent Crystal Celestial Body */
              <mesh castShadow>
                <icosahedronGeometry args={[planet.size, 1]} />
                <meshPhysicalMaterial
                  color="#F9E8EF"
                  emissive="#F27BA5"
                  emissiveIntensity={hovered ? 0.55 : 0.25}
                  transparent
                  opacity={0.62}
                  roughness={0.04}
                  metalness={0.12}
                  ior={1.7}
                  clearcoat={1}
                  iridescence={0.95}
                  specularColor="#ffffff"
                  envMapIntensity={2.5}
                />
              </mesh>
            ) : (
              /* Textured 3D Celestial Sphere with Soft Rim Atmosphere */
              <>
                <mesh castShadow receiveShadow>
                  <sphereGeometry args={[planet.size, 36, 36]} />
                  <meshStandardMaterial
                    map={surfaceTex}
                    roughness={planet.kind === 'burgundy-gold' ? 0.34 : 0.52}
                    metalness={planet.kind === 'burgundy-gold' ? 0.42 : 0.14}
                    emissive={planet.rimColor}
                    emissiveIntensity={hovered || isSelected ? 0.28 : 0.08}
                    envMapIntensity={1.25}
                  />
                </mesh>

                {/* Soft Edge Rim Glow */}
                <mesh scale={1.15} material={rimMat}>
                  <sphereGeometry args={[planet.size, 24, 24]} />
                </mesh>

                {/* Delicate Planetary Dust Halo Ring where applicable */}
                {planet.hasDustRing && (
                  <mesh rotation={[0.45, 0.2, 0.2]}>
                    <ringGeometry args={[planet.size * 1.45, planet.size * 2.05, 48]} />
                    <meshStandardMaterial
                      color="#E7BD83"
                      emissive="#F27BA5"
                      emissiveIntensity={0.22}
                      transparent
                      opacity={0.58}
                      roughness={0.3}
                      metalness={0.8}
                      side={THREE.DoubleSide}
                    />
                  </mesh>
                )}
              </>
            )}
          </group>

          {/* Expanding Champagne-Gold Light Pulse Ring on Click */}
          <mesh
            ref={pulseRingRef}
            rotation={[Math.PI / 2, 0, 0]}
            visible={false}
          >
            <ringGeometry args={[planet.size * 1.15, planet.size * 1.32, 48]} />
            <meshBasicMaterial
              color={planet.rimColor}
              transparent
              opacity={0}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
};

/**
 * 5th Outer Astrolabe Gold Ring rotating continuously with delicate marker nodes.
 */
const OuterAstrolabeRing: React.FC = () => {
  const ringRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.05;
    }
  });

  return (
    <group rotation={EXTRA_OUTER_RING_TILT}>
      <group ref={ringRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[4.68, 0.015, 14, 128]} />
          <meshStandardMaterial
            color="#E7BD83"
            metalness={0.95}
            roughness={0.14}
            envMapIntensity={1.6}
          />
        </mesh>
        {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle, i) => (
          <mesh key={i} position={[Math.cos(angle) * 4.68, 0, Math.sin(angle) * 4.68]}>
            <octahedronGeometry args={[0.045, 0]} />
            <meshStandardMaterial
              color="#F9E8EF"
              emissive="#E7BD83"
              emissiveIntensity={0.8}
              metalness={0.9}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};

/**
 * Personalized Hidden Detail: Delicate Astronomical Constellation Inspired by Letter 'A'
 * softly twinkling in the upper cosmic background vault.
 */
const ConstellationA: React.FC<{ isCompact: boolean }> = ({ isCompact }) => {
  const [hovered, setHovered] = useState(false);

  // Stylized astronomical 'A' coordinates
  const starNodes: [number, number, number][] = [
    [0.0, 0.72, 0],     // 0: Apex
    [-0.32, 0.12, 0],   // 1: Left mid
    [0.32, 0.12, 0],    // 2: Right mid
    [-0.62, -0.58, 0],  // 3: Left foot
    [0.62, -0.58, 0],   // 4: Right foot
  ];

  const leftLeg: [number, number, number][] = [starNodes[3], starNodes[1], starNodes[0]];
  const rightLeg: [number, number, number][] = [starNodes[0], starNodes[2], starNodes[4]];
  const crossbar: [number, number, number][] = [starNodes[1], starNodes[2]];

  const pos: [number, number, number] = isCompact ? [1.25, 2.05, -6.5] : [3.4, 2.1, -6.5];

  return (
    <group
      position={pos}
      scale={isCompact ? 0.95 : 1.2}
      rotation={[0, -0.22, -0.08]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <Line
        points={leftLeg}
        color="#E7BD83"
        lineWidth={0.9}
        transparent
        opacity={hovered ? 0.55 : 0.18}
      />
      <Line
        points={rightLeg}
        color="#E7BD83"
        lineWidth={0.9}
        transparent
        opacity={hovered ? 0.55 : 0.18}
      />
      <Line
        points={crossbar}
        color="#F27BA5"
        lineWidth={0.8}
        transparent
        opacity={hovered ? 0.5 : 0.15}
      />

      {starNodes.map((pt, idx) => (
        <mesh key={idx} position={pt}>
          <sphereGeometry args={[idx === 0 ? 0.045 : 0.032, 12, 12]} />
          <meshBasicMaterial color={idx === 0 ? '#F9E8EF' : '#E7BD83'} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Slow Cinematic Dolly & Subtle Mouse Parallax Camera Rig.
 */
const CosmicCameraRig: React.FC<{ isCompact: boolean }> = ({ isCompact }) => {
  const pointerRef = useRef({ x: 0, y: 0 });
  const baseZ = isCompact ? 11.4 : 8.8;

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
    const targetX = pointerRef.current.x * 0.48 + Math.sin(t * 0.18) * 0.22;
    const targetY = 0.85 + pointerRef.current.y * 0.32 + Math.cos(t * 0.22) * 0.14;
    const targetZ = baseZ + Math.sin(t * 0.15) * 0.35;

    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX, 2.0, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY, 2.0, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetZ, 1.8, delta);
    state.camera.lookAt(0, 0, 0);
  });

  return null;
};

export const Scene02UniverseStage: React.FC = () => {
  const isCompact = useIsCompactViewport();
  const [selectedPlanet, setSelectedPlanet] = useState<CosmicPlanetSpec | null>(null);

  const handleSelectPlanet = (planet: CosmicPlanetSpec) => {
    setSelectedPlanet(planet);
    playSparkleSound();
  };

  return (
    <>
      <div className="fixed inset-0 z-10 select-none bg-[#190C20]">
        <div className="w-full h-full pointer-events-auto">
          <Canvas
            shadows
            camera={{ position: [0, 0.85, isCompact ? 11.4 : 8.8], fov: isCompact ? 50 : 42 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
          >
          <color attach="background" args={['#190C20']} />
          <fogExp2 attach="fog" args={['#190C20', 0.024]} />

          {/* High-contrast cinematic lighting */}
          <ambientLight intensity={0.28} color="#48172F" />
          <pointLight position={[0, 0, 0]} intensity={3.2} color="#F27BA5" distance={14} decay={1.6} />
          <directionalLight
            position={[7, 6, 5]}
            intensity={1.9}
            color="#F9E8EF"
            castShadow
            shadow-mapSize={[512, 512]}
          />
          <directionalLight position={[-6, -3, -4]} intensity={0.9} color="#E7BD83" />

          <LocalStudioEnvironment />
          <SceneResourceDisposer />
          <CosmicCameraRig isCompact={isCompact} />

          <CosmicNebulaBackdrop />
          <LayeredStarfield isCompact={isCompact} />
          <ConstellationA isCompact={isCompact} />

          <CentralCelestialSphere />

          {COSMIC_BODIES.map((planet) => (
            <OrbitalTrackWithPlanet
              key={planet.id}
              planet={planet}
              isSelected={selectedPlanet?.id === planet.id}
              onSelect={handleSelectPlanet}
            />
          ))}

          <OuterAstrolabeRing />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.05}
            minPolarAngle={Math.PI * 0.28}
            maxPolarAngle={Math.PI * 0.68}
            rotateSpeed={0.4}
          />
        </Canvas>
        </div>
      </div>

      {/* Prominent Upper-Center Poetic Celestial Card on Planet Click */}
      <AnimatePresence>
        {selectedPlanet && (
          <motion.div
            key={selectedPlanet.id}
            initial={{ opacity: 0, y: -16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.95 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="fixed top-[76px] sm:top-[84px] inset-x-0 z-40 flex justify-center px-4 pointer-events-none"
          >
            <div
              className="pointer-events-auto w-full max-w-lg sm:max-w-xl bg-[#190C20]/90 backdrop-blur-2xl border border-[#E7BD83]/60 rounded-3xl px-7 py-4 sm:px-9 sm:py-5 text-center shadow-[0_20px_60px_rgba(0,0,0,0.75),0_0_32px_rgba(242,123,165,0.22)]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(42, 15, 40, 0.92) 0%, rgba(25, 12, 32, 0.96) 100%)',
              }}
            >
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-cinzel font-semibold tracking-[0.28em] uppercase text-[#E7BD83]">
                <SparkleIcon className="w-4 h-4 text-[#F27BA5]" />
                <span>{selectedPlanet.name}</span>
                <SparkleIcon className="w-4 h-4 text-[#F27BA5]" />
              </div>
              <p className="font-serif italic text-base sm:text-xl text-[#F9E8EF] mt-2.5 leading-relaxed">
                "{selectedPlanet.whisper}"
              </p>
              <button
                onClick={() => setSelectedPlanet(null)}
                className="mt-3.5 px-4 py-1 rounded-full bg-[#48172F]/60 hover:bg-[#F27BA5]/30 border border-[#E7BD83]/35 text-[11px] sm:text-xs font-serif tracking-wide text-[#F9E8EF]/90 hover:text-white transition-all"
              >
                Dismiss
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
