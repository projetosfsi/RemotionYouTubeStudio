import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/DMSans";
import { enter, go, T, useT } from "./base";
import { P, Ponto } from "./Ponto";
import { Papel, Q } from "./Papel";
import { Pecas, R } from "./Pecas";

const sans = loadFont("normal", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily;
const FPS = 30;
const CARTAO = 60;
const CORPO = Math.round(T.fim * FPS);
const VISUAIS = [
  { n: "1", nome: "Ponto", C: Ponto, cores: [P.bg, P.soft, P.ink, P.dot] },
  { n: "2", nome: "Papel", C: Papel, cores: [Q.bg, Q.rose, Q.wine, Q.teal] },
  { n: "3", nome: "Peças", C: Pecas, cores: [R.bg, R.soft, R.ink, R.saf] },
];
export const DEMO_FRAMES = VISUAIS.length * (CARTAO + CORPO);

const Cartao: React.FC<(typeof VISUAIS)[number]> = ({ n, nome, cores }) => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: "#fff", fontFamily: sans, color: "#1b1b1f" }}>
      <div style={{ position: "absolute", left: 140, top: 330, fontSize: 72, fontWeight: 500 }}>Visual {n}</div>
      <div style={{ position: "absolute", left: 132, top: 410, fontSize: 220, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.1 }}>{nome}</div>
      {cores.map((c, i) => <div key={c} style={{ position: "absolute", right: 140 + (3 - i) * 180, top: 420, width: 180, height: 240 * enter(t, i * 0.07), background: c }} />)}
    </AbsoluteFill>
  );
};
const Som = () => (
  <Audio src={staticFile("projetos/como-usar-claude-opus-5-6/audio/narracao-final.wav")} volume={(f) => 1 - go(f / FPS, 23.85, 0.2)} />
);

export const DemoEstetica = () => (
  <AbsoluteFill>
    {VISUAIS.map((v, i) => {
      const de = i * (CARTAO + CORPO);
      return (
        <React.Fragment key={v.n}>
          <Sequence from={de} durationInFrames={CARTAO} name={`Cartao ${v.nome}`}><Cartao {...v} /></Sequence>
          <Sequence from={de + CARTAO} durationInFrames={CORPO} name={v.nome}><v.C /></Sequence>
          <Sequence from={de + CARTAO} durationInFrames={Math.round(24.05 * FPS)} name="Narracao"><Som /></Sequence>
        </React.Fragment>
      );
    })}
  </AbsoluteFill>
);
