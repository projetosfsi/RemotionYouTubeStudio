import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/Geist";
import { go } from "../estetica/base";
import { Luz } from "./Luz";
import { Estudio } from "./Estudio";
import { Cinetico } from "./Cinetico";

const f = loadFont("normal", { weights: ["600"], subsets: ["latin"] }).fontFamily;
const CARTAO = 36, CORPO = 372;
const V = [{ n: "4", nome: "Luz", C: Luz }, { n: "5", nome: "Estúdio 3D", C: Estudio }, { n: "6", nome: "Cinético", C: Cinetico }];
export const DEMO2_FRAMES = V.length * (CARTAO + CORPO);
export const DemoEstetica2 = () => (
  <AbsoluteFill style={{ background: "#fff" }}>
    {V.map((v, i) => (
      <React.Fragment key={v.n}>
        <Sequence from={i * (CARTAO + CORPO)} durationInFrames={CARTAO} name={`Cartao ${v.nome}`}>
          <AbsoluteFill style={{ justifyContent: "center", paddingLeft: 120, fontFamily: f, fontWeight: 600, fontSize: 200, letterSpacing: "-0.05em", color: "#0A0A0C" }}>{v.n}. {v.nome}</AbsoluteFill>
        </Sequence>
        <Sequence from={i * (CARTAO + CORPO) + CARTAO} durationInFrames={CORPO} name={v.nome}><v.C /></Sequence>
        <Sequence from={i * (CARTAO + CORPO) + CARTAO} durationInFrames={299} name="Narracao">
          <Audio src={staticFile("projetos/como-usar-claude-opus-5-6/audio/narracao-final.wav")} volume={(q) => 0.7 * (1 - go(q / 30, 9.75, 0.2))} />
        </Sequence>
      </React.Fragment>
    ))}
  </AbsoluteFill>
);
