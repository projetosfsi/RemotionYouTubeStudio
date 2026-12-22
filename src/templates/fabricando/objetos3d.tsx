import React, { useMemo } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { LOGO_CLAUDE } from "./logoClaude";

type V3 = [number, number, number];
const LARANJA = "#F2591F", AMARELO = "#FFD21A";
const Brilho: React.FC<{ cor: string; aspero?: number }> = ({ cor, aspero = 0.2 }) => <meshPhysicalMaterial color={cor} roughness={aspero} clearcoat={1} clearcoatRoughness={0.08} />;

/** Simbolo do Claude em relevo. `t` = tamanho em unidades da cena. */
export const Estrela3: React.FC<{ p: V3; t: number; r?: V3; cor?: string }> = ({ p, t, r = [0, 0, 0], cor = "#ffffff" }) => {
  const g = useMemo(() => {
    const s = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${LOGO_CLAUDE}"/></svg>`).paths.flatMap((q) => SVGLoader.createShapes(q));
    const e = new THREE.ExtrudeGeometry(s, { depth: 2, bevelEnabled: true, bevelSize: 0.25, bevelThickness: 0.3, bevelSegments: 4, curveSegments: 10 });
    e.center();
    return e.rotateX(Math.PI);
  }, []);
  return <mesh geometry={g} position={p} rotation={r} scale={t / 24} castShadow><Brilho cor={cor} aspero={0.35} /></mesh>;
};
const Caixa: React.FC<{ d: V3; p: V3; cor: string; raio?: number }> = ({ d, p, cor, raio = 0.7 }) => {
  const g = useMemo(() => new RoundedBoxGeometry(d[0], d[1], d[2], 10, raio), [d, raio]);
  return <mesh geometry={g} position={p} castShadow receiveShadow><Brilho cor={cor} /></mesh>;
};
const Esfera: React.FC<{ p: V3; r: number; cor: string }> = ({ p, r, cor }) => <mesh position={p} castShadow><sphereGeometry args={[r, 64, 48]} /><Brilho cor={cor} aspero={0.12} /></mesh>;

const SUP: V3 = [6.6, 3.5, 4.4], INF: V3 = [6.4, 1.7, 4.2];
/** Bicho de boca aberta para a esquerda. */
export const Comilao: React.FC<{ p: V3; e: number }> = ({ p, e }) => (
  <group position={p} scale={e} rotation={[0.05, 0.16, 0]}>
    <group position={[3.1, 0, 0]} rotation={[0, 0, -0.36]}>
      <Caixa d={SUP} p={[-3.1, 1.75, 0]} cor={LARANJA} />
      <Estrela3 p={[-2.2, 1.75, 2.3]} t={2.5} />
      <Esfera p={[-4.9, 3.1, 1.75]} r={0.95} cor="#ffffff" /><Esfera p={[-5.35, 3.0, 2.5]} r={0.42} cor="#0A0A0C" />
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[-5.75 + i * 1.05, -0.38, 1.6]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.46, 0.95, 32]} /><Brilho cor="#ffffff" /></mesh>)}
    </group>
    <group position={[3.1, -0.1, 0]} rotation={[0, 0, 0.2]}>
      <Caixa d={INF} p={[-3.1, -0.9, 0]} cor={LARANJA} raio={0.6} />
      {[0, 1, 2].map((i) => <mesh key={i} position={[-5.3 + i * 1.05, 0.33, 1.5]}><coneGeometry args={[0.42, 0.8, 32]} /><Brilho cor="#ffffff" /></mesh>)}
    </group>
  </group>
);
/** Bomba com pavio aceso. */
export const Bomba: React.FC<{ p: V3; e: number }> = ({ p, e }) => {
  const { pavio, faisca } = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([[0, 3.3, 0], [0.1, 4.2, 0], [0.9, 4.7, 0], [1.9, 4.4, 0]].map((q) => new THREE.Vector3(...(q as V3))));
    const s = new THREE.Shape();
    for (let i = 0; i < 24; i++) { const r = i % 2 ? 0.62 : i % 4 ? 1.15 : 1.6, a = (i / 24) * Math.PI * 2; if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(r, 0); }
    return { pavio: new THREE.TubeGeometry(c, 60, 0.17, 20), faisca: new THREE.ShapeGeometry(s) };
  }, []);
  return (
    <group position={p} scale={e} rotation={[0, 0, -0.22]}>
      <Esfera p={[0, 0, 0]} r={3} cor="#10192E" />
      <mesh position={[0, 3.0, 0]}><cylinderGeometry args={[0.85, 0.95, 0.9, 64]} /><Brilho cor="#24314F" /></mesh>
      <mesh geometry={pavio}><Brilho cor="#F7E6C8" aspero={0.7} /></mesh>
      <mesh geometry={faisca} position={[2.05, 4.35, 0.5]}><meshBasicMaterial color={AMARELO} /></mesh>
      <mesh geometry={faisca} position={[2.05, 4.35, 0.6]} scale={0.52} rotation={[0, 0, 0.3]}><meshBasicMaterial color="#ffffff" /></mesh>
      <Estrela3 p={[-0.35, -0.15, 3.1]} t={3.5} r={[0, 0, 0.22]} cor="#FF7A45" />
    </group>
  );
};
