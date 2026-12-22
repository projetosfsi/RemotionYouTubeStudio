import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/Outfit";
import { loadFont as loadMono } from "@remotion/google-fonts/SplineSansMono";
import { Cena, CMD, DADOS, enter, go, milhar, mix, Sobe, T, useT } from "./base";

const sans = loadFont("normal", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily;
const mono = loadMono("normal", { weights: ["500"], subsets: ["latin"] }).fontFamily;
export const R = { bg: "#DDF1EE", ink: "#12343B", saf: "#F0A51E", soft: "#B4DAD6", card: "#F6FCFB" };
const big: React.CSSProperties = { fontFamily: sans, fontWeight: 700, color: R.ink, letterSpacing: "-0.03em", lineHeight: 1 };
const lab: React.CSSProperties = { fontFamily: sans, fontWeight: 500, color: R.ink, lineHeight: 1.1 };

/** Assinatura: pecas modulares que se encaixam, como numa bancada de montagem. `f`: canto recortado em quarto de circulo. */
const Peca: React.FC<{ x: number; y: number; s: number; h?: number; c?: string; f?: number; k?: number; dy?: number; children?: React.ReactNode }> = ({ x, y, s, h = s, c = R.ink, f, k = 1, dy = -260, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: s, height: h, background: c, borderRadius: [0, 1, 2, 3].map((i) => (i === f ? s : 22) + "px").join(" "), translate: `0px ${(1 - k) * dy}px`, opacity: Math.min(1, k * 3), display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
);

export const Pecas = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: R.bg }}>
      <Cena a={T.s1} b={T.s2}>
        <Sobe at={0.1} x={136} y={170} style={{ ...big, fontSize: 216 }}>Seu limite</Sobe>
        <Sobe at={1.35} x={136} y={390} style={{ ...big, fontSize: 216 }}>indo embora</Sobe>
        {Array.from({ length: 10 }, (_, i) => {
          const sai = i > 1 ? go(t, 1.35 + (9 - i) * 0.17, 0.45) : 0;
          return (
            <React.Fragment key={i}>
              <Peca x={140 + i * 165} y={740} s={150} c={R.soft} />
              <div style={{ opacity: 1 - sai }}><Peca x={140 + i * 165} y={740 + sai * 260} s={150} c={i < 2 ? R.saf : R.ink} f={i % 4} k={enter(t, i * 0.03, 0.4)} /></div>
            </React.Fragment>
          );
        })}
      </Cena>
      <Cena a={T.s2} b={T.s3}>
        <Sobe at={3.3} x={136} y={100} style={{ ...lab, fontSize: 64 }}>Opus 5.6, mesma tarefa</Sobe>
        <Sobe at={5.4} x={136} y={190} style={{ ...big, fontSize: 250 }}>6x mais tokens</Sobe>
        <Sobe at={4.2} x={136} y={560} style={{ ...lab, fontSize: 64 }}>Máximo</Sobe>
        {Array.from({ length: 7 }, (_, i) => <Peca key={i} x={480 + i * 146} y={530} s={i === 6 ? 70 : 134} h={134} c={R.ink} f={i === 6 ? undefined : i % 4} k={enter(t, 4.4 + i * 0.2, 0.5)} />)}
        <Sobe at={5.7} x={1480} y={556} style={{ ...big, fontSize: 104 }}>{milhar(mix(0, DADOS.maximo, go(t, 4.6, 1.4)))}</Sobe>
        <Sobe at={7.3} x={136} y={760} style={{ ...lab, fontSize: 64 }}>Médio</Sobe>
        <Peca x={480} y={730} s={134} c={R.saf} f={0} k={enter(t, 7.35)} />
        <Sobe at={7.5} x={650} y={756} style={{ ...big, fontSize: 104 }}>{milhar(DADOS.medio)}</Sobe>
        <Sobe at={8.95} x={1130} y={756} style={{ ...big, fontSize: 100 }}>5 de 5 nos dois</Sobe>
      </Cena>
      <Cena a={T.s3} b={T.s4}>
        <Sobe at={10.0} x={136} y={370} style={{ ...big, fontSize: 340 }}>Por quê</Sobe>
        {([[0, 0, 0], [1, 0, 1], [1, 1, 2], [0, 2, 0], [0, 3.25, 3]] as const).map(([cx, cy, f], i) => (
          <Peca key={i} x={1400 + cx * 194} y={130 + cy * 194} s={184} c={i === 4 ? R.saf : R.ink} f={f} k={enter(t, 10.05 + i * 0.13, 0.5)} />
        ))}
      </Cena>
      <Cena a={T.s4} b={T.s5}>
        <Sobe at={12.9} x={136} y={130} style={{ ...lab, fontSize: 72 }}>Guia oficial da Anthropic</Sobe>
        <Sobe at={16.1} x={136} y={230} style={{ ...big, fontSize: 270 }}>5 ajustes</Sobe>
        {[0, 1, 2, 3, 4].map((i) => (
          <Peca key={i} x={140 + i * 332} y={600} s={312} c={i === 0 ? R.saf : R.ink} f={i % 4} k={i === 0 ? enter(t, 12.6) : enter(t, 16.2 + i * 0.16)}>
            <span style={{ ...big, fontSize: 180, color: i === 0 ? R.ink : "#fff" }}>{i + 1}</span>
          </Peca>
        ))}
      </Cena>
      <Cena a={T.s5} b={T.capa}>
        <div style={{ position: "absolute", left: 136, top: 190, width: 930, height: 700, borderRadius: "22px 22px 180px 22px", background: R.card, translate: `0px ${(1 - enter(t, 17.5)) * 70}px`, opacity: enter(t, 17.5) }}>
          <div style={{ padding: "70px 56px", fontFamily: mono, fontWeight: 500, fontSize: 48, lineHeight: 1.45, color: R.ink }}>
            <div>{`> ${CMD}`.slice(0, 2 + Math.floor(Math.max(0, (t - 17.9) * 22)))}</div>
            <div style={{ marginTop: 44, opacity: enter(t, 19.4) }}>Corrigi os três problemas em gastos.py</div>
            <div style={{ marginTop: 44, opacity: enter(t, 20.2) }}><span style={{ background: R.saf, borderRadius: 10, padding: "4px 14px" }}>testes ocultos: 5/5</span></div>
          </div>
        </div>
        <Sobe at={19.8} x={1180} y={160} style={{ ...big, fontSize: 230 }}>{Math.round(mix(1, 25, go(t, 19.8, 1.6)))}x</Sobe>
        <Sobe at={18.7} x={1186} y={396} style={{ ...lab, fontSize: 60 }}>a mesma tarefa</Sobe>
        {Array.from({ length: 25 }, (_, i) => (
          <Peca key={i} x={1186 + (i % 5) * 88} y={510 + Math.floor(i / 5) * 78} s={70} c={i === 24 ? R.saf : R.ink} f={undefined} k={enter(t, 19.8 + i * 0.065, 0.35)} dy={-60} />
        ))}
      </Cena>
      <Cena a={T.capa} b={99}>
        <Sobe at={24.15} x={96} y={60} style={{ ...big, fontSize: 212, letterSpacing: "-0.045em" }}>TIRE DO MÁXIMO</Sobe>
        <Peca x={120} y={650} s={300} c={R.saf} f={0} k={enter(t, 24.2)} />
        <Sobe at={24.4} x={152} y={530} style={{ ...lab, fontSize: 84 }}>médio</Sobe>
        {[0, 1, 2, 3, 4, 5].map((i) => <Peca key={i} x={640 + (i % 3) * 260} y={430 + Math.floor(i / 3) * 260} s={246} f={i % 4} k={enter(t, 24.25 + i * 0.06)} />)}
      </Cena>
    </AbsoluteFill>
  );
};
