import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export const AZUL3 = "#0A3DFF", ROSA3 = "#FF1464";
export type Bola = [x: number, y: number, z: number, escala: number];

/** Estudio iluminado por codigo, sem arquivo externo. */
const Ambiente = () => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const p = new THREE.PMREMGenerator(gl);
    const env = p.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.42;
    return () => { env.dispose(); p.dispose(); };
  }, [gl, scene]);
  return null;
};
const Camera: React.FC<{ p: number[]; l: number[] }> = ({ p, l }) => {
  const camera = useThree((s) => s.camera);
  useLayoutEffect(() => { camera.position.set(p[0], p[1], p[2]); camera.lookAt(l[0], l[1], l[2]); camera.updateProjectionMatrix(); });
  return null;
};
export const Bolas: React.FC<{ b: Bola[]; cor: string }> = ({ b, cor }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    b.forEach(([x, y, z, s], i) => ref.current!.setMatrixAt(i, m.makeScale(s, s, s).setPosition(x, y, z)));
    ref.current!.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, b.length]} castShadow receiveShadow frustumCulled={false}>
      <sphereGeometry args={[0.47, 48, 32]} />
      <meshPhysicalMaterial color={cor} roughness={0.16} clearcoat={1} clearcoatRoughness={0.06} />
    </instancedMesh>
  );
};
/** Palco com fundo transparente: a mesma aurora do resto do video aparece atras. */
export const Palco: React.FC<{ cam: number[]; olha: number[]; chao?: boolean; children: React.ReactNode }> = ({ cam, olha, chao = true, children }) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} shadows camera={{ fov: 32, near: 0.1, far: 200 }} gl={{ antialias: true, alpha: true, toneMapping: THREE.NoToneMapping }}>
        <Camera p={cam} l={olha} />
        <Ambiente />
        <directionalLight position={[-7, 15, 8]} intensity={2.1} castShadow shadow-mapSize={[2048, 2048]} shadow-radius={9} shadow-camera-left={-16} shadow-camera-right={16} shadow-camera-top={16} shadow-camera-bottom={-16} />
        {children}
        {chao && <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[200, 200]} /><shadowMaterial opacity={0.2} color="#1b2c52" /></mesh>}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
/** Posicoes de um bloco 5x5xN, camada por camada. */
export const bloco = (n: number) => Array.from({ length: n }, (_, i) => [(i % 5) - 2, Math.floor(i / 25), (Math.floor(i / 5) % 5) - 2]);
export const orbita = (a: number, r: number, y: number) => [Math.sin(a) * r, y, Math.cos(a) * r];
