import React, { useLayoutEffect, useMemo, useRef } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { loadFont } from "@remotion/google-fonts/Geist";
import { Cena, DADOS, enter, go, milhar, mix, Sobe, useT } from "../estetica/base";

const f = loadFont("normal", { weights: ["500", "600"], subsets: ["latin"] }).fontFamily;
const INK = "#101418";
const BG = "#E9EDF2";
const big: React.CSSProperties = { fontFamily: f, fontWeight: 600, color: INK, letterSpacing: "-0.055em", lineHeight: 1 };
const lab: React.CSSProperties = { fontFamily: f, fontWeight: 500, color: INK, letterSpacing: "-0.02em", lineHeight: 1.1 };

/** Iluminacao de estudio gerada em codigo, sem arquivo externo. */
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
type Bola = [number, number, number, number];
const Bolas: React.FC<{ b: Bola[]; cor: string }> = ({ b, cor }) => {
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
const cubo = (n: number): number[][] => Array.from({ length: n }, (_, i) => [(i % 5) - 2, Math.floor(i / 25), (Math.floor(i / 5) % 5) - 2]);
const cai = (t: number, a: number) => { const k = Math.min(1, Math.max(0, (t - a) / 0.45)); return k * k; };

/** Cada esfera vale 100 tokens: 125 no maximo (cubo 5x5x5), 19 no medio. */
const Cena3D = () => {
  const t = useT();
  const s1 = t < 3.2, s2 = t >= 3.2 && t < 9.95;
  const max = useMemo(() => cubo(125), []);
  const med = useMemo(() => cubo(19), []);
  let azul: Bola[] = [], rosa: Bola[] = [], cam = [0, 0, 10], look = [0, 0, 0];
  if (s1) {
    azul = max.map(([x, y, z], i) => {
      const q = i < 19 ? 0 : Math.max(0, t - 1.35 - (124 - i) * 0.0115);
      const r = Math.hypot(x, z) + 0.6;
      return [x + (Math.abs(x / r) * 5 + 2.5) * q, Math.max(0.47, y + 0.47 + q * 3.2 - q * q * 8), z + (z / r) * q * 7, enter(t, i * 0.002, 0.4)] as Bola;
    });
    const a = mix(0.95, 0.35, t / 3.2);
    cam = [Math.sin(a) * 14 - 2, mix(8, 5.5, t / 3.2), Math.cos(a) * 14]; look = [-4.7, 2.3, 0];
  } else if (s2) {
    azul = max.map(([x, y, z], i) => { const k = cai(t, 3.5 + i * 0.015); return [x + 4.6, y + 0.47 + (1 - k) * 12, z, k > 0 ? 1 : 0.0001] as Bola; });
    rosa = med.map(([x, y, z], i) => { const k = cai(t, 7.2 + i * 0.03); return [x - 2.4, y + 0.47 + (1 - k) * 10, z, k > 0 ? 1 : 0.0001] as Bola; });
    const a = mix(-0.32, 0.28, (t - 3.2) / 6.75);
    cam = [Math.sin(a) * 18, 7.4, Math.cos(a) * 18]; look = [-0.6, 1.35, 0];
  } else {
    azul = max.map(([x, y, z], i) => [x + 3.4, y + 0.47, z, enter(t, 9.9 + i * 0.002, 0.35)] as Bola);
    rosa = med.map(([x, y, z], i) => [x - 4, y + 0.47, z, enter(t, 9.9 + i * 0.01, 0.35)] as Bola);
    const a = mix(-0.45, -0.25, (t - 9.95) / 2.4);
    cam = [Math.sin(a) * 18, 7, Math.cos(a) * 18]; look = [0.2, 3.6, 0];
  }
  return (
    <>
      <Camera p={cam} l={look} />
      <Ambiente />
      <directionalLight position={[-7, 15, 8]} intensity={2.1} castShadow shadow-mapSize={[2048, 2048]} shadow-radius={9} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={14} shadow-camera-bottom={-14} />
      {azul.length > 0 && <Bolas b={azul} cor="#0A3DFF" />}
      {rosa.length > 0 && <Bolas b={rosa} cor="#FF1464" />}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[200, 200]} /><shadowMaterial opacity={0.2} color="#1b2c52" /></mesh>
    </>
  );
};
export const Estudio = () => {
  const { width, height } = useVideoConfig();
  const t = useT();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 60% 35%,#FFFFFF 0%,${BG} 60%,#D8DFE8 100%)` }}>
      <AbsoluteFill><ThreeCanvas width={width} height={height} shadows camera={{ fov: 32, near: 0.1, far: 200 }} gl={{ antialias: true, alpha: true, toneMapping: THREE.NoToneMapping }}><Cena3D /></ThreeCanvas></AbsoluteFill>
      <Cena a={0} b={3.2}>
        <Sobe at={0.1} x={110} y={330} style={{ ...big, fontSize: 152 }}>Seu limite</Sobe>
        <Sobe at={1.35} x={110} y={500} style={{ ...big, fontSize: 152 }}>indo embora</Sobe>
      </Cena>
      <Cena a={3.2} b={9.95}>
        <div style={{ position: "absolute", inset: 0, opacity: 1 - go(t, 5.1, 0.3) }}><Sobe at={3.3} x={104} y={90} style={{ ...big, fontSize: 200 }}>Opus 5.6</Sobe></div>
        <Sobe at={5.4} x={100} y={70} style={{ ...big, fontSize: 300 }}>6x mais</Sobe>
        <Sobe at={4.2} x={1330} y={850} style={{ ...lab, fontSize: 60 }}>Máximo</Sobe>
        <Sobe at={4.4} x={1326} y={920} style={{ ...big, fontSize: 116 }}>{milhar(mix(0, DADOS.maximo, go(t, 3.7, 1.9)))}</Sobe>
        <Sobe at={7.3} x={480} y={850} style={{ ...lab, fontSize: 60 }}>Médio</Sobe>
        <Sobe at={7.4} x={476} y={920} style={{ ...big, fontSize: 116 }}>{milhar(DADOS.medio)}</Sobe>
        <Sobe at={8.95} x={112} y={390} style={{ ...lab, fontSize: 80 }}>Mesmo resultado</Sobe>
      </Cena>
      <Cena a={9.95} b={99}><Sobe at={9.95} x={84} y={56} style={{ ...big, fontSize: 226 }}>TIRE DO MÁXIMO</Sobe></Cena>
    </AbsoluteFill>
  );
};
