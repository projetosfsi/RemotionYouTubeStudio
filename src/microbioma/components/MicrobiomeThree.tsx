import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { microRandom } from "../theme";

const StaticCamera: React.FC<{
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
 * 3D Kurzgesagt Stylized Glossy Microbiome Swarm & Glowing Cellular Ecosystem.
 * Strictly driven by useCurrentFrame() — zero useFrame().
 */
export const MicrobiomeSwarm3D: React.FC<{
  seed?: number;
  count?: number;
  radius?: number;
  speed?: number;
  showCoreSphere?: boolean;
}> = ({
  seed = 77,
  count = 46,
  radius = 6.5,
  speed = 0.5,
  showCoreSphere = true,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const t = (frame / fps) * speed;

  const microbes = useMemo(() => {
    const rng = microRandom(seed);
    const palette = [
      "#FF4A8D",
      "#16E8B5",
      "#FFE100",
      "#4DD4FF",
      "#FF8A2B",
      "#A78BFA",
      "#E82583",
    ];
    return Array.from({ length: count }, (_, i) => {
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      const r = (showCoreSphere ? 3.2 : 1.5) + rng() * radius;
      return {
        id: i,
        theta,
        phi,
        r,
        isCapsule: rng() > 0.35,
        scale: 0.25 + rng() * 0.42,
        orbitSpeed: (0.25 + rng() * 0.55) * (rng() > 0.5 ? 1 : -1),
        spinX: rng() * Math.PI,
        spinY: rng() * Math.PI,
        color: palette[Math.floor(rng() * palette.length)],
      };
    });
  }, [seed, count, radius, showCoreSphere]);

  return (
    <ThreeCanvas
      width={width}
      height={height}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      gl={{ antialias: true, alpha: true }}
    >
      <StaticCamera
        position={[Math.sin(t * 0.25) * 2.2, Math.cos(t * 0.2) * 1.4, 15.5]}
        lookAt={[0, 0, 0]}
        fov={40}
      />

      {/* Vibrant Kurzgesagt-style multi-colored rim lighting */}
      <ambientLight intensity={0.85} />
      <directionalLight position={[-6, 8, 10]} intensity={1.35} color="#FFFBEB" />
      <pointLight position={[8, -5, 6]} intensity={1.8} color="#FF4A8D" />
      <pointLight position={[-8, -6, 6]} intensity={1.6} color="#16E8B5" />

      {/* Optional central translucent bioluminescent cell globe */}
      {showCoreSphere && (
        <group rotation={[0.18, t * 0.35, 0.1]}>
          <mesh>
            <sphereGeometry args={[2.35, 48, 48]} />
            <meshToonMaterial color="#4DD4FF" transparent opacity={0.26} />
          </mesh>
          <mesh scale={[0.72, 0.72, 0.72]}>
            <icosahedronGeometry args={[1.6, 1]} />
            <meshStandardMaterial
              color="#6C35F5"
              emissive="#E82583"
              emissiveIntensity={0.45}
              roughness={0.25}
            />
          </mesh>
        </group>
      )}

      {/* Floating glossy 3D capsules & cocci spheres */}
      {microbes.map((m) => {
        const a = m.theta + t * m.orbitSpeed;
        const x = m.r * Math.sin(m.phi) * Math.cos(a);
        const y = m.r * Math.cos(m.phi) * 0.75 + Math.sin(t * 1.4 + m.id) * 0.25;
        const z = m.r * Math.sin(m.phi) * Math.sin(a);
        return (
          <mesh
            key={m.id}
            position={[x, y, z]}
            rotation={[m.spinX + t * 0.7, m.spinY + t * 0.9, 0]}
            scale={[m.scale, m.scale, m.scale]}
          >
            {m.isCapsule ? (
              <capsuleGeometry args={[0.45, 0.95, 12, 20]} />
            ) : (
              <sphereGeometry args={[0.62, 24, 24]} />
            )}
            <meshStandardMaterial
              color={m.color}
              roughness={0.22}
              metalness={0.05}
              emissive={m.color}
              emissiveIntensity={0.22}
            />
          </mesh>
        );
      })}
    </ThreeCanvas>
  );
};
