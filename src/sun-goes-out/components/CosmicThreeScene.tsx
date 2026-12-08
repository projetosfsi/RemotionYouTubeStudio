import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp01, seededRandom } from "../theme";

/**
 * Deterministic camera controller inside ThreeCanvas.
 * Never uses useFrame() — updates synchronously from frame-driven props.
 */
const DeterministicCamera: React.FC<{
  position: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
}> = ({ position, lookAt, fov = 42 }) => {
  const { camera } = useThree();
  camera.position.set(position[0], position[1], position[2]);
  if (camera instanceof THREE.PerspectiveCamera && camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  return null;
};

/**
 * Deterministic 3D cosmic starfield (instanced/points buffer geometry).
 */
const Starfield3D: React.FC<{
  count?: number;
  radius?: number;
  seed?: number;
  rotationY?: number;
}> = ({ count = 750, radius = 65, seed = 101, rotationY = 0 }) => {
  const { geometry, material } = useMemo(() => {
    const rng = seededRandom(seed);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#FFFFFF"),
      new THREE.Color("#9CE8FF"),
      new THREE.Color("#FFE49E"),
      new THREE.Color("#E8B4FF"),
    ];

    for (let i = 0; i < count; i++) {
      const u = rng();
      const v = rng();
      const theta = u * 2 * Math.PI;
      const phi = Math.acos(2 * v - 1);
      const r = radius * (0.55 + rng() * 0.65);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[Math.floor(rng() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.32,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
      depthWrite: false,
    });

    return { geometry: geo, material: mat };
  }, [count, radius, seed]);

  return <points geometry={geometry} material={material} rotation={[0, rotationY, 0]} />;
};

// ============================================================================
// CUSTOM GLSL SHADERS (Kurzgesagt stylized graphic cel-shaded aesthetic)
// ============================================================================

const SUN_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vViewDir;
  void main() {
    vPos = position;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const SUN_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uAlive;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vViewDir;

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
      p = p * 2.05 + vec3(0.15);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float n = fbm(vPos * 2.2 + vec3(uTime * 0.25, -uTime * 0.18, uTime * 0.15));
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0), 2.1);

    // Stylized banded Kurzgesagt solar colors
    vec3 coreColor = vec3(1.0, 0.96, 0.76);   // #FFF5C2
    vec3 midColor  = vec3(1.0, 0.72, 0.18);   // #FFB82E
    vec3 hotOrange = vec3(1.0, 0.35, 0.10);   // #FF591A
    vec3 rimRed    = vec3(0.95, 0.16, 0.32);  // #F22952

    vec3 aliveCol = mix(midColor, coreColor, smoothstep(0.42, 0.72, n));
    aliveCol = mix(hotOrange, aliveCol, smoothstep(0.22, 0.52, n));
    aliveCol = mix(aliveCol, rimRed, fresnel * 0.75);
    aliveCol += coreColor * pow(fresnel, 3.0) * 0.35;

    // Extinguished dark cosmic orb with faint indigo rim & dying ember cracks
    vec3 deadBase = vec3(0.08, 0.10, 0.20);
    vec3 deadRim  = vec3(0.26, 0.34, 0.62);
    vec3 deadCol  = mix(deadBase, deadRim, fresnel * 0.85);
    float embers = smoothstep(0.68, 0.76, n) * smoothstep(0.0, 0.45, uAlive);
    deadCol += hotOrange * embers * 1.4;

    vec3 finalCol = mix(deadCol, aliveCol, smoothstep(0.0, 1.0, uAlive));
    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

const EARTH_VERTEX = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vNormalLocal;
  varying vec3 vPos;
  varying vec3 vViewDir;
  void main() {
    vPos = normalize(position);
    vNormalLocal = normalize(normal);
    vNormalWorld = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const EARTH_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uFreeze;
  uniform float uSunlight;
  uniform vec3 uLightDir;
  varying vec3 vNormalWorld;
  varying vec3 vNormalLocal;
  varying vec3 vPos;
  varying vec3 vViewDir;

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
      p = p * 2.1 + vec3(1.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 nWorld = normalize(vNormalWorld);
    vec3 vDir = normalize(vViewDir);
    float fresnel = pow(1.0 - max(dot(nWorld, vDir), 0.0), 2.6);

    // Stylized Kurzgesagt continents (crisp flat-vector-like edges)
    float continentField = fbm(vPos * 2.7 + vec3(1.2, 0.4, 2.8));
    float isLand = smoothstep(0.49, 0.53, continentField);
    float isHighland = smoothstep(0.61, 0.65, continentField);

    // Lush vibrant colors
    vec3 oceanDeep   = vec3(0.06, 0.40, 0.85);
    vec3 oceanShallow = vec3(0.10, 0.64, 0.94);
    vec3 landGreen   = vec3(0.14, 0.80, 0.48);
    vec3 landBright  = vec3(0.32, 0.90, 0.54);

    vec3 oceanCol = mix(oceanDeep, oceanShallow, smoothstep(0.36, 0.50, continentField));
    vec3 landCol = mix(landGreen, landBright, isHighland);
    vec3 lushSurface = mix(oceanCol, landCol, isLand);

    // Stylized clouds drifting slowly
    float cloudField = fbm(vPos * 3.6 + vec3(uTime * 0.08, 0.0, -uTime * 0.05));
    float clouds = smoothstep(0.60, 0.65, cloudField) * (1.0 - uFreeze * 0.65);
    lushSurface = mix(lushSurface, vec3(0.97, 0.99, 1.0), clouds * 0.88);

    // Polar-to-equator freezing progression!
    float lat = abs(vPos.y);
    float frostNoise = fbm(vPos * 5.2 + vec3(3.1, 1.2, 0.8)) * 0.28;
    float freezeThreshold = 1.08 - uFreeze * 1.38;
    float isFrozen = smoothstep(freezeThreshold - 0.04, freezeThreshold + 0.04, lat + frostNoise);

    // Faceted icy snowball palette
    vec3 iceOcean = vec3(0.55, 0.85, 0.99);
    vec3 iceLand  = vec3(0.92, 0.98, 1.00);
    vec3 iceRidge = vec3(0.24, 0.72, 0.96);
    vec3 frozenSurface = mix(iceOcean, iceLand, isLand * 0.75 + smoothstep(0.54, 0.72, frostNoise * 3.2) * 0.25);
    frozenSurface = mix(frozenSurface, iceRidge, smoothstep(0.58, 0.68, fbm(vPos * 9.0)) * 0.35);

    vec3 baseColor = mix(lushSurface, frozenSurface, isFrozen);

    // Crisp Kurzgesagt stylized lighting (banded cel-like shading)
    float ndl = dot(nWorld, normalize(uLightDir));
    float celLight = mix(0.38, 1.08, smoothstep(-0.12, 0.22, ndl));
    // Ambient cold glow so frozen planet stays readable and gorgeous in dark space
    float ambientLight = mix(0.46, 0.76, isFrozen);
    float finalLight = mix(ambientLight, celLight, uSunlight);

    vec3 col = baseColor * finalLight;

    // Electric cyan/ice atmosphere Fresnel rim glow
    vec3 atmoWarm = vec3(0.25, 0.82, 1.0);
    vec3 atmoIce  = vec3(0.65, 0.92, 1.0);
    vec3 atmoColor = mix(atmoWarm, atmoIce, uFreeze);
    col += atmoColor * fresnel * (0.65 + 0.35 * uFreeze);

    // Subtle city lights on dark side before freeze
    float nightSide = smoothstep(0.05, -0.25, ndl) * isLand * (1.0 - isFrozen);
    float citySpark = smoothstep(0.76, 0.83, noise(vPos * 26.0));
    col += vec3(1.0, 0.78, 0.32) * nightSide * citySpark * 0.9;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const PLANET_FRAGMENT = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform vec3 uRimColor;
  uniform float uSunlight;
  uniform float uBands;
  uniform vec3 uLightDir;
  varying vec3 vNormalWorld;
  varying vec3 vPos;
  varying vec3 vViewDir;

  void main() {
    vec3 nWorld = normalize(vNormalWorld);
    vec3 vDir = normalize(vViewDir);
    float fresnel = pow(1.0 - max(dot(nWorld, vDir), 0.0), 2.5);

    float stripe = sin(vPos.y * uBands + sin(vPos.x * 3.0) * 0.45) * 0.5 + 0.5;
    vec3 surface = mix(uColorA, uColorB, smoothstep(0.2, 0.55, stripe));
    surface = mix(surface, uColorC, smoothstep(0.65, 0.9, stripe));

    float ndl = dot(nWorld, normalize(uLightDir));
    float lit = mix(0.18, 1.12, smoothstep(-0.15, 0.25, ndl));
    vec3 litColor = surface * lit + uRimColor * fresnel * 0.55;

    // Extinguished silhouette in space
    vec3 darkColor = surface * 0.06 + vec3(0.08, 0.11, 0.22) * fresnel * 0.7;

    vec3 finalCol = mix(darkColor, litColor, uSunlight);
    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

// ============================================================================
// REUSABLE 3D STYLIZED PLANET & SUN MESHES
// ============================================================================

const StylizedSun3D: React.FC<{
  position?: [number, number, number];
  radius?: number;
  alive: number;
  time: number;
}> = ({ position = [0, 0, 0], radius = 2.6, alive, time }) => {
  const sunMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: SUN_VERTEX,
        fragmentShader: SUN_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uAlive: { value: 1 },
        },
      }),
    [],
  );

  sunMat.uniforms.uTime.value = time;
  sunMat.uniforms.uAlive.value = alive;

  const pulse = 1 + Math.sin(time * 2.4) * 0.03 * alive;

  return (
    <group position={position}>
      {/* Core sphere */}
      <mesh material={sunMat} scale={[pulse, pulse, pulse]}>
        <sphereGeometry args={[radius, 64, 64]} />
      </mesh>

      {/* Volumetric glowing Kurzgesagt corona layers */}
      {alive > 0.02 && (
        <>
          <mesh scale={[pulse * 1.16, pulse * 1.16, pulse * 1.16]}>
            <sphereGeometry args={[radius, 48, 48]} />
            <meshBasicMaterial
              color="#FFB830"
              transparent
              opacity={0.28 * alive}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.BackSide}
            />
          </mesh>
          <mesh scale={[pulse * 1.42, pulse * 1.42, pulse * 1.42]}>
            <sphereGeometry args={[radius, 48, 48]} />
            <meshBasicMaterial
              color="#FF6B1A"
              transparent
              opacity={0.16 * alive}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.BackSide}
            />
          </mesh>
          <mesh scale={[pulse * 1.85, pulse * 1.85, pulse * 1.85]}>
            <sphereGeometry args={[radius, 36, 36]} />
            <meshBasicMaterial
              color="#FF4500"
              transparent
              opacity={0.07 * alive}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.BackSide}
            />
          </mesh>
        </>
      )}
    </group>
  );
};

const StylizedEarth3D: React.FC<{
  position?: [number, number, number];
  radius?: number;
  freeze: number;
  sunlight: number;
  rotationY: number;
  lightDir?: [number, number, number];
  time: number;
}> = ({
  position = [0, 0, 0],
  radius = 2.0,
  freeze,
  sunlight,
  rotationY,
  lightDir = [-1, 0.3, 0.7],
  time,
}) => {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: EARTH_VERTEX,
        fragmentShader: EARTH_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uFreeze: { value: 0 },
          uSunlight: { value: 1 },
          uLightDir: { value: new THREE.Vector3(-1, 0.3, 0.7) },
        },
      }),
    [],
  );

  mat.uniforms.uTime.value = time;
  mat.uniforms.uFreeze.value = clamp01(freeze);
  mat.uniforms.uSunlight.value = clamp01(sunlight);
  mat.uniforms.uLightDir.value.set(lightDir[0], lightDir[1], lightDir[2]).normalize();

  return (
    <group position={position}>
      {/* Tilted Earth (23.4 deg) */}
      <group rotation={[0, 0, -0.32]}>
        <mesh material={mat} rotation={[0, rotationY, 0]}>
          <sphereGeometry args={[radius, 64, 64]} />
        </mesh>
        {/* Outer atmospheric halo */}
        <mesh scale={[1.11, 1.11, 1.11]}>
          <sphereGeometry args={[radius, 48, 48]} />
          <meshBasicMaterial
            color={freeze > 0.5 ? "#BAE6FD" : "#38BDF8"}
            transparent
            opacity={0.14 + 0.1 * freeze}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.BackSide}
          />
        </mesh>
      </group>
    </group>
  );
};

const StylizedPlanet3D: React.FC<{
  position: [number, number, number];
  radius: number;
  colorA: string;
  colorB: string;
  colorC: string;
  rimColor: string;
  bands?: number;
  sunlight: number;
  rotationY?: number;
  lightDir?: [number, number, number];
  hasRings?: boolean;
  ringColor?: string;
}> = ({
  position,
  radius,
  colorA,
  colorB,
  colorC,
  rimColor,
  bands = 10,
  sunlight,
  rotationY = 0,
  lightDir = [-1, 0.3, 0.6],
  hasRings = false,
  ringColor = "#FCD34D",
}) => {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: EARTH_VERTEX,
        fragmentShader: PLANET_FRAGMENT,
        uniforms: {
          uColorA: { value: new THREE.Color(colorA) },
          uColorB: { value: new THREE.Color(colorB) },
          uColorC: { value: new THREE.Color(colorC) },
          uRimColor: { value: new THREE.Color(rimColor) },
          uSunlight: { value: 1 },
          uBands: { value: bands },
          uLightDir: { value: new THREE.Vector3(-1, 0.3, 0.6) },
        },
      }),
    [colorA, colorB, colorC, rimColor, bands],
  );

  mat.uniforms.uSunlight.value = clamp01(sunlight);
  mat.uniforms.uLightDir.value.set(lightDir[0], lightDir[1], lightDir[2]).normalize();

  return (
    <group position={position}>
      <mesh material={mat} rotation={[0.15, rotationY, 0.18]}>
        <sphereGeometry args={[radius, 48, 48]} />
      </mesh>
      {hasRings && (
        <group rotation={[Math.PI / 2 - 0.36, 0.15, 0.2]}>
          <mesh>
            <ringGeometry args={[radius * 1.38, radius * 2.15, 64]} />
            <meshBasicMaterial
              color={ringColor}
              transparent
              opacity={0.12 + 0.68 * sunlight}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh>
            <ringGeometry args={[radius * 2.22, radius * 2.52, 64]} />
            <meshBasicMaterial
              color="#FDE68A"
              transparent
              opacity={0.08 + 0.42 * sunlight}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};

// ============================================================================
// 1) SCENE 1: 3D KURZGESAGT SOLAR SYSTEM + DRAMATIC EXTINCTION
// ============================================================================

export const SolarSystem3DCanvas: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const t = frame / fps;

  // Sun goes out right around frame 212 (7.07s: "...it simply went out?")
  const implosionScale = interpolate(frame, [196, 211, 216, 232], [1, 1.18, 0.08, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sunAlive = interpolate(frame, [206, 218], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dramatic shockwave ring expanding when Sun shuts off
  const shockProgress = interpolate(frame, [212, 275], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Expanding warm solar light rings while alive
  const waveRings = [0, 1, 2, 3].map((i) => {
    const prog = ((t * 0.38 + i * 0.25) % 1);
    return {
      radius: 2.8 + prog * 18,
      opacity: (1 - prog) * 0.28 * sunAlive,
    };
  });

  // Cinematic camera: majestic wide orbital reveal -> smooth push-in toward Sun at "But what if right now..."
  const pushIn = interpolate(frame, [135, 225], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const camX = interpolate(pushIn, [0, 1], [-1.2 + Math.sin(t * 0.22) * 1.4, -0.3]);
  const camY = interpolate(pushIn, [0, 1], [11.6, 4.4]);
  const camZ = interpolate(pushIn, [0, 1], [25.8, 11.4]);
  const lookX = interpolate(pushIn, [0, 1], [1.6, 0]);
  const lookY = interpolate(pushIn, [0, 1], [-0.4, 0.2]);

  // Orbital planets
  const planets = [
    { name: "Mercury", orbit: 4.5, speed: 1.1, phase: 0.6, r: 0.32, a: "#94A3B8", b: "#CBD5E1", c: "#64748B", rim: "#E2E8F0" },
    { name: "Venus", orbit: 6.4, speed: 0.78, phase: 2.1, r: 0.52, a: "#F59E0B", b: "#FBBF24", c: "#D97706", rim: "#FEF3C7" },
    { name: "Earth", orbit: 8.8, speed: 0.55, phase: 0.35, r: 0.66, isEarth: true },
    { name: "Mars", orbit: 11.2, speed: 0.42, phase: 1.45, r: 0.46, a: "#EF4444", b: "#F97316", c: "#B91C1C", rim: "#FCA5A5" },
    { name: "Jupiter", orbit: 14.2, speed: 0.26, phase: -1.6, r: 1.25, a: "#E76F51", b: "#F4A261", c: "#FDE68A", rim: "#FED7AA" },
    { name: "Saturn", orbit: 17.6, speed: 0.18, phase: -0.35, r: 1.05, a: "#EAB308", b: "#FDE047", c: "#CA8A04", rim: "#FEF08A", rings: true },
  ];

  // Planets keep receiving sunlight briefly during Scene 1, dimming slightly right at the end
  const planetSun = interpolate(frame, [215, 255], [1, 0.22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ThreeCanvas
      width={width}
      height={height}
      style={{ position: "absolute", inset: 0 }}
      gl={{ antialias: true, alpha: true }}
    >
      <DeterministicCamera
        position={[camX, camY, camZ]}
        lookAt={[lookX, lookY, 0]}
        fov={40}
      />

      <Starfield3D count={850} radius={75} seed={17} rotationY={t * 0.025} />

      {/* Central Stylized Sun */}
      <group scale={[implosionScale, implosionScale, implosionScale]}>
        <StylizedSun3D radius={2.6} alive={sunAlive} time={t} />
      </group>

      {/* Expanding golden warmth wave pulses */}
      {waveRings.map((w, idx) =>
        w.opacity > 0.01 ? (
          <mesh key={idx} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[w.radius, w.radius + 0.16, 80]} />
            <meshBasicMaterial
              color="#FFD166"
              transparent
              opacity={w.opacity}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        ) : null,
      )}

      {/* Extinction shockwave ring */}
      {shockProgress > 0 && shockProgress < 1 && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry
            args={[
              2.2 + shockProgress * 16,
              2.6 + shockProgress * 16.8,
              80,
            ]}
          />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={(1 - shockProgress) * 0.85}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Crisp luminous orbital rings & orbiting planets */}
      {planets.map((p) => {
        const angle = p.phase + t * p.speed;
        const px = Math.cos(angle) * p.orbit;
        const pz = Math.sin(angle) * p.orbit;
        const lightDir: [number, number, number] = [-px, 0.25, -pz];

        return (
          <group key={p.name}>
            {/* Orbit track */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[p.orbit - 0.035, p.orbit + 0.035, 110]} />
              <meshBasicMaterial
                color={sunAlive > 0.3 ? "#60A5FA" : "#334155"}
                transparent
                opacity={0.22 + 0.14 * sunAlive}
                side={THREE.DoubleSide}
              />
            </mesh>

            {p.isEarth ? (
              <StylizedEarth3D
                position={[px, 0, pz]}
                radius={p.r}
                freeze={0}
                sunlight={planetSun}
                rotationY={t * 1.4}
                lightDir={lightDir}
                time={t}
              />
            ) : (
              <StylizedPlanet3D
                position={[px, 0, pz]}
                radius={p.r}
                colorA={p.a!}
                colorB={p.b!}
                colorC={p.c!}
                rimColor={p.rim!}
                sunlight={planetSun}
                rotationY={t * 0.8}
                lightDir={lightDir}
                hasRings={p.rings}
              />
            )}
          </group>
        );
      })}
    </ThreeCanvas>
  );
};

// ============================================================================
// 2) SCENE 3: 3D PLANETS VANISHING AS BORROWED SUNLIGHT FADES
// ============================================================================

export const VanishingPlanets3DCanvas: React.FC<{
  localFrame: number;
}> = ({ localFrame }) => {
  const { width, height, fps } = useVideoConfig();
  const t = localFrame / fps;

  // Scene 3 part 2 starts at localFrame ~112 ("and so do the planets, because they only shine with borrowed sunlight")
  const entry = interpolate(localFrame, [110, 138], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Staggered sequential shutdown of each planet's borrowed sunlight!
  const moonLit = interpolate(localFrame, [100, 120], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const venusLit = interpolate(localFrame, [168, 190], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const marsLit = interpolate(localFrame, [184, 206], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const jupiterLit = interpolate(localFrame, [202, 226], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const saturnLit = interpolate(localFrame, [220, 248], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const camX = interpolate(localFrame, [110, 285], [-1.2, 1.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const camZ = interpolate(localFrame, [110, 285], [15.5, 13.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <ThreeCanvas
      width={width}
      height={height}
      style={{ position: "absolute", inset: 0, opacity: entry }}
      gl={{ antialias: true, alpha: true }}
    >
      <DeterministicCamera position={[camX, 1.6, camZ]} lookAt={[0, -0.1, 0]} fov={38} />
      <Starfield3D count={700} radius={65} seed={303} rotationY={t * 0.02} />

      {/* Moon (far left) */}
      <StylizedPlanet3D
        position={[-6.4, 0.9, 0.5]}
        radius={0.85}
        colorA="#CBD5E1"
        colorB="#E2E8F0"
        colorC="#94A3B8"
        rimColor="#F8FAFC"
        bands={4}
        sunlight={moonLit}
        rotationY={t * 0.35}
        lightDir={[-1, 0.4, 0.5]}
      />

      {/* Venus */}
      <StylizedPlanet3D
        position={[-3.6, -0.5, 0.2]}
        radius={1.08}
        colorA="#F59E0B"
        colorB="#FDE047"
        colorC="#D97706"
        rimColor="#FEF08A"
        bands={8}
        sunlight={venusLit}
        rotationY={t * 0.4}
        lightDir={[-1, 0.3, 0.5]}
      />

      {/* Mars */}
      <StylizedPlanet3D
        position={[-0.7, 0.6, -0.2]}
        radius={0.95}
        colorA="#EF4444"
        colorB="#FB923C"
        colorC="#B91C1C"
        rimColor="#FCA5A5"
        bands={6}
        sunlight={marsLit}
        rotationY={t * 0.55}
        lightDir={[-1, 0.3, 0.5]}
      />

      {/* Jupiter */}
      <StylizedPlanet3D
        position={[2.7, -0.2, -0.6]}
        radius={1.78}
        colorA="#E76F51"
        colorB="#F4A261"
        colorC="#FDE68A"
        rimColor="#FED7AA"
        bands={18}
        sunlight={jupiterLit}
        rotationY={t * 0.65}
        lightDir={[-1, 0.3, 0.5]}
      />

      {/* Saturn */}
      <StylizedPlanet3D
        position={[6.8, 0.5, -0.8]}
        radius={1.38}
        colorA="#EAB308"
        colorB="#FEF08A"
        colorC="#CA8A04"
        rimColor="#FEF9C3"
        bands={14}
        sunlight={saturnLit}
        rotationY={t * 0.45}
        lightDir={[-1, 0.3, 0.5]}
        hasRings
      />
    </ThreeCanvas>
  );
};

// ============================================================================
// 3) SCENE 4: HERO 3D FREEZING SNOWBALL EARTH
// ============================================================================

export const FreezingEarth3DCanvas: React.FC<{
  localFrame: number;
}> = ({ localFrame }) => {
  const { width, height, fps } = useVideoConfig();
  const t = localFrame / fps;

  // Freeze progression synced to audio:
  // local 12 (29.4s): "Without the sun's heat, Earth cools fast"
  // local 80..175 (31.7..34.8s): "Within a week, drops to -18°C" -> freeze 0.0 -> 0.55
  // local 195..275 (35.5..38.2s): "Within a year, about -70°C" -> freeze 0.55 -> 1.0
  const freeze = interpolate(
    localFrame,
    [10, 85, 165, 200, 265],
    [0.02, 0.18, 0.58, 0.64, 1.0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Subtle icy orbiting crystal ring fragments that materialize as Earth freezes
  const crystalParticles = useMemo(() => {
    const rng = seededRandom(404);
    return Array.from({ length: 42 }, (_, i) => ({
      id: i,
      angle: rng() * Math.PI * 2,
      radius: 2.95 + rng() * 1.4,
      y: (rng() - 0.5) * 3.0,
      scale: 0.04 + rng() * 0.075,
      speed: 0.25 + rng() * 0.45,
    }));
  }, []);

  const camZ = interpolate(localFrame, [0, 312], [10.2, 9.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ThreeCanvas
      width={width}
      height={height}
      style={{ position: "absolute", inset: 0 }}
      gl={{ antialias: true, alpha: true }}
    >
      <DeterministicCamera position={[0, 0.2, camZ]} lookAt={[0, -0.15, 0]} fov={38} />
      <Starfield3D count={600} radius={55} seed={414} rotationY={t * 0.02} />

      <StylizedEarth3D
        position={[0, 0, 0]}
        radius={2.35}
        freeze={freeze}
        sunlight={0.35}
        rotationY={t * 0.42}
        lightDir={[-0.7, 0.45, 0.8]}
        time={t}
      />

      {/* Swirling geometric ice crystal octahedrons around frozen Earth */}
      {freeze > 0.2 &&
        crystalParticles.map((c) => {
          const a = c.angle + t * c.speed;
          const s = c.scale * clamp01((freeze - 0.2) * 1.6);
          return (
            <mesh
              key={c.id}
              position={[Math.cos(a) * c.radius, c.y, Math.sin(a) * c.radius]}
              rotation={[t * 1.2 + c.id, t * 0.9, 0]}
              scale={[s, s, s]}
            >
              <octahedronGeometry args={[1, 0]} />
              <meshBasicMaterial
                color="#BAE6FD"
                transparent
                opacity={0.78 * clamp01((freeze - 0.2) * 1.5)}
              />
            </mesh>
          );
        })}
    </ThreeCanvas>
  );
};

// ============================================================================
// 4) SCENE 6: 3D SPACETIME GRAVITY WELL + SOLAR RE-IGNITION FINALE
// ============================================================================

const SpacetimeGravityMesh: React.FC<{
  glowColor: string;
  opacity: number;
  depthScale: number;
}> = ({ glowColor, opacity, depthScale }) => {
  const { gridLines } = useMemo(() => {
    const geometries: THREE.BufferGeometry[] = [];
    const maxR = 14.5;
    const minR = 1.65;

    const funnelY = (r: number) => -5.8 / (r * 0.55 + 0.65) + 0.55;

    // Concentric rings
    const ringRadii = [2.0, 2.9, 4.0, 5.3, 6.8, 8.5, 10.4, 12.4, 14.5];
    for (const r of ringRadii) {
      const pts: THREE.Vector3[] = [];
      const segs = 96;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * r, funnelY(r), Math.sin(a) * r));
      }
      geometries.push(new THREE.BufferGeometry().setFromPoints(pts));
    }

    // Radial spokes
    const spokeCount = 24;
    for (let s = 0; s < spokeCount; s++) {
      const a = (s / spokeCount) * Math.PI * 2;
      const pts: THREE.Vector3[] = [];
      const steps = 40;
      for (let j = 0; j <= steps; j++) {
        const r = minR + (j / steps) * (maxR - minR);
        pts.push(new THREE.Vector3(Math.cos(a) * r, funnelY(r), Math.sin(a) * r));
      }
      geometries.push(new THREE.BufferGeometry().setFromPoints(pts));
    }

    return { gridLines: geometries };
  }, []);

  const mat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: glowColor,
        transparent: true,
        opacity,
      }),
    [glowColor, opacity],
  );

  const lineObjects = useMemo(
    () => gridLines.map((geo) => new THREE.Line(geo, mat)),
    [gridLines, mat],
  );

  return (
    <group scale={[1, depthScale, 1]} position={[0, -0.5, 0]}>
      {lineObjects.map((obj, idx) => (
        <primitive key={idx} object={obj} />
      ))}
    </group>
  );
};

export const GravityAndIgnition3DCanvas: React.FC<{
  localFrame: number;
}> = ({ localFrame }) => {
  const { width, height, fps } = useVideoConfig();
  const t = localFrame / fps;

  // local 0..162 (49.3s..54.7s): Gravity stays, frozen Earth orbits in dark
  // local 164 (54.76s: "Luckily, the sun has billions of years of fuel left"): RE-IGNITION!
  const ignition = interpolate(localFrame, [160, 182], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const reIgniteShock = interpolate(localFrame, [162, 225], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Earth thaws rapidly once golden sunlight hits it!
  const earthFreeze = interpolate(localFrame, [168, 198], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gridDepth = interpolate(localFrame, [0, 32], [0.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Orbiting Earth around the gravity funnel
  const orbitR = 7.6;
  const earthAngle = -0.7 + t * 0.72;
  const ex = Math.cos(earthAngle) * orbitR;
  const ez = Math.sin(earthAngle) * orbitR;

  // Sweeping cinematic camera (framed cleanly above bottom captions)
  const camAngle = -0.3 + t * 0.14;
  const camRadius = interpolate(localFrame, [0, 160, 260], [19.8, 17.8, 14.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camY = interpolate(localFrame, [0, 160, 260], [9.6, 8.0, 5.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ThreeCanvas
      width={width}
      height={height}
      style={{ position: "absolute", inset: 0 }}
      gl={{ antialias: true, alpha: true }}
    >
      <DeterministicCamera
        position={[Math.sin(camAngle) * camRadius, camY, Math.cos(camAngle) * camRadius]}
        lookAt={[0, -1.6, 0]}
        fov={40}
      />
      <Starfield3D count={850} radius={72} seed={606} rotationY={t * 0.02} />

      {/* 3D Curved Spacetime Gravity Funnel */}
      <SpacetimeGravityMesh
        glowColor={ignition > 0.4 ? "#F59E0B" : "#8B5CF6"}
        opacity={ignition > 0.4 ? 0.42 : 0.58}
        depthScale={gridDepth}
      />

      {/* Glowing Orbital Track Ring at Earth's orbit */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.7, 0]}>
        <ringGeometry args={[orbitR - 0.06, orbitR + 0.06, 128]} />
        <meshBasicMaterial
          color={ignition > 0.4 ? "#FFD166" : "#38BDF8"}
          transparent
          opacity={0.78}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Central Sun: dark gravity anchor -> blazing re-ignition! */}
      <StylizedSun3D
        position={[0, -1.2, 0]}
        radius={2.15 + ignition * 0.45}
        alive={ignition}
        time={t}
      />

      {/* Golden solar re-ignition shockwave ring */}
      {reIgniteShock > 0 && reIgniteShock < 1 && (
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.7, 0]}>
          <ringGeometry
            args={[
              2.2 + reIgniteShock * 16,
              2.8 + reIgniteShock * 17.5,
              96,
            ]}
          />
          <meshBasicMaterial
            color="#FFD147"
            transparent
            opacity={(1 - reIgniteShock) * 0.9}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Orbiting Earth: frozen ice-world -> thaws back to lush blue & green! */}
      <StylizedEarth3D
        position={[ex, -0.7, ez]}
        radius={1.08}
        freeze={earthFreeze}
        sunlight={0.3 + ignition * 0.7}
        rotationY={t * 1.1}
        lightDir={[-ex, 0.3, -ez]}
        time={t}
      />
    </ThreeCanvas>
  );
};
