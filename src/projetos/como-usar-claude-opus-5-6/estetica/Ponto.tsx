import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { Cena, CMD, DADOS, enter, go, milhar, mix, path, Sobe, T, useT } from "./base";

const sans = loadFont("normal", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily;
const mono = loadMono("normal", { weights: ["500"], subsets: ["latin"] }).fontFamily;
export const P = { bg: "#E3EFF5", ink: "#17324D", dot: "#C42C63", soft: "#BFD8E5", card: "#F7FBFD" };
const big: React.CSSProperties = { fontFamily: sans, fontWeight: 700, color: P.ink, letterSpacing: "-0.035em", lineHeight: 1 };
const lab: React.CSSProperties = { fontFamily: sans, fontWeight: 500, color: P.ink, lineHeight: 1.1 };

const Barra: React.FC<{ x: number; y: number; w: number; h: number; c?: string }> = ({ x, y, w, h, c = P.ink }) => (
  <div style={{ position: "absolute", left: x, top: y, width: Math.max(w, h), height: h, borderRadius: h, background: c }} />
);

/** Assinatura: um unico ponto que nunca some e vira cada elemento importante. [segundo, x, y, diametro] */
const Assinatura = () => {
  const t = useT();
  const k = go(t, 1.35, 1.7);
  const m = go(t, 4.4, 1.6);
  const [px, py, d] = path(t, [
    [0, 1680, 800, 96],
    [T.s2 - 0.1, 160 + 235, 430, 96],
    [T.s3 - 0.1, 1428, 742, 128],
    [T.s4 - 0.1, 240, 760, 150],
    [T.s5 - 0.1, 1010, 312, 56],
    [T.capa - 0.1, 800, 720, 300],
  ], 0.55);
  let x = px, y = py;
  if (t < T.s2 - 0.1) x = mix(1680, 420, k);
  if (t > 3.7 && t < T.s3 - 0.1) { x = mix(395, 1690, m); y = mix(430, 700, go(t, 3.7, 0.5)); }
  if (t > 16.1 && t < T.s5 - 0.1) x = mix(240, 1680, go(t, 16.15, 1.0));
  return <div style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: d, background: P.dot }} />;
};

export const Ponto = () => {
  const t = useT();
  const w = mix(1520, 260, go(t, 1.35, 1.7));
  const m = go(t, 4.4, 1.6);
  return (
    <AbsoluteFill style={{ background: P.bg }}>
      <Cena a={T.s1} b={T.s2}>
        <Sobe at={0.1} x={156} y={170} style={{ ...big, fontSize: 210 }}>Seu limite</Sobe>
        <Sobe at={1.35} x={156} y={390} style={{ ...big, fontSize: 210 }}>indo embora</Sobe>
        <Barra x={160} y={776} w={1580} h={48} c={P.soft} />
        <Barra x={160} y={776} w={w} h={48} />
      </Cena>
      <Cena a={T.s2} b={T.s3}>
        <Sobe at={3.3} x={156} y={110} style={{ ...big, fontSize: 120 }}>Opus 5.6, mesma tarefa</Sobe>
        <Sobe at={7.3} x={156} y={320} style={{ ...lab, fontSize: 64 }}>Médio</Sobe>
        <div style={{ opacity: enter(t, 7.3) }}><Barra x={160} y={406} w={235} h={48} /></div>
        <Sobe at={7.4} x={470} y={384} style={{ ...lab, fontSize: 72 }}>{milhar(DADOS.medio)} tokens</Sobe>
        <Sobe at={4.2} x={156} y={590} style={{ ...lab, fontSize: 64 }}>Máximo</Sobe>
        <Barra x={160} y={676} w={mix(235, 1530, m)} h={48} />
        <Sobe at={5.4} x={156} y={770} style={{ ...big, fontSize: 170 }}>6x mais</Sobe>
        <Sobe at={5.9} x={840} y={838} style={{ ...lab, fontSize: 72 }}>{milhar(mix(0, DADOS.maximo, go(t, 5.0, 1.4)))} tokens</Sobe>
        <Sobe at={8.95} x={1380} y={310} style={{ ...big, fontSize: 110 }}>5 de 5</Sobe>
        <Sobe at={9.1} x={1384} y={430} style={{ ...lab, fontSize: 56 }}>nos dois</Sobe>
      </Cena>
      <Cena a={T.s3} b={T.s4}>
        <Sobe at={10.0} x={156} y={500} style={{ ...big, fontSize: 320 }}>Por quê</Sobe>
        <svg style={{ position: "absolute", left: 1290, top: 290 }} width={300} height={400} viewBox="0 0 300 400">
          <path d="M40 130 A100 100 0 1 1 210 200 Q138 250 138 330" fill="none" stroke={P.ink} strokeWidth={76} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - go(t, 10.15, 0.7)} opacity={t > 10.17 ? 1 : 0} transform="translate(0 6) scale(.98)" />
        </svg>
      </Cena>
      <Cena a={T.s4} b={T.s5}>
        <Sobe at={12.9} x={156} y={150} style={{ ...lab, fontSize: 72 }}>Guia oficial da Anthropic</Sobe>
        <Sobe at={16.1} x={156} y={260} style={{ ...big, fontSize: 260 }}>5 ajustes</Sobe>
        <Barra x={240} y={748} w={1440 * go(t, 16.15, 1.0)} h={24} />
        {[0, 1, 2, 3, 4].map((i) => {
          const k = i === 0 ? enter(t, 12.6) : enter(t, 16.25 + i * 0.17, 0.4);
          return <div key={i} style={{ position: "absolute", left: 165 + i * 360, top: 685, width: 150, height: 150, borderRadius: 150, background: P.ink, scale: k }} />;
        })}
      </Cena>
      <Cena a={T.s5} b={T.capa}>
        <div style={{ position: "absolute", left: 120, top: 200, width: 960, height: 680, borderRadius: 28, background: P.card, translate: `0px ${(1 - enter(t, 17.5)) * 60}px`, opacity: enter(t, 17.5) }}>
          <div style={{ padding: "76px 56px", fontFamily: mono, fontWeight: 500, fontSize: 48, lineHeight: 1.45, color: P.ink }}>
            <div>{`> ${CMD}`.slice(0, 2 + Math.floor(Math.max(0, (t - 17.9) * 22)))}</div>
            <div style={{ marginTop: 44, opacity: enter(t, 19.4) }}>Corrigi os três problemas em gastos.py</div>
            <div style={{ marginTop: 44, opacity: enter(t, 20.2) }}>testes ocultos: 5/5</div>
          </div>
        </div>
        <Sobe at={19.8} x={1190} y={180} style={{ ...big, fontSize: 210 }}>{Math.round(mix(1, 25, go(t, 19.8, 1.6)))}x</Sobe>
        <Sobe at={18.7} x={1196} y={400} style={{ ...lab, fontSize: 60 }}>a mesma tarefa</Sobe>
        {Array.from({ length: 25 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 1196 + (i % 5) * 116, top: 530 + Math.floor(i / 5) * 76, width: 50, height: 50, borderRadius: 50, background: P.ink, scale: enter(t, 19.8 + i * 0.065, 0.35) }} />
        ))}
      </Cena>
      <Cena a={T.capa} b={99}>
        <Sobe at={24.15} x={96} y={60} style={{ ...big, fontSize: 218, letterSpacing: "-0.045em" }}>TIRE DO MÁXIMO</Sobe>
        <Barra x={120} y={672} w={1660} h={96} c={P.soft} />
        <Barra x={120} y={672} w={680} h={96} />
        <Sobe at={24.3} x={655} y={430} style={{ ...lab, fontSize: 104 }}>médio</Sobe>
        <Sobe at={24.3} x={1405} y={430} style={{ ...lab, fontSize: 104 }}>máximo</Sobe>
      </Cena>
      <Assinatura />
      {[0, 1, 2, 3, 4].map((i) => t > T.s4 && t < T.s5 - 0.2 && (
        <div key={i} style={{ position: "absolute", left: 165 + i * 360, top: 710, width: 150, textAlign: "center", ...big, color: "#fff", fontSize: 92, opacity: i === 0 ? enter(t, 12.8) : enter(t, 16.3 + i * 0.17, 0.4) }}>{i + 1}</div>
      ))}
    </AbsoluteFill>
  );
};
