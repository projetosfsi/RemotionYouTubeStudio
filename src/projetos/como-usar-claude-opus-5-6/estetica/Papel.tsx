import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadSans } from "@remotion/google-fonts/DMSans";
import { loadFont as loadMono } from "@remotion/google-fonts/DMMono";
import { Cena, CMD, DADOS, enter, go, milhar, mix, Sobe, T, useT } from "./base";

const serif = loadFont("normal", { weights: ["600"], subsets: ["latin"] }).fontFamily;
const sans = loadSans("normal", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily;
const mono = loadMono("normal", { weights: ["500"], subsets: ["latin"] }).fontFamily;
export const Q = { bg: "#F9E9E8", wine: "#6A1F3C", teal: "#1F8A84", rose: "#EDC4C6", sheet: "#FFF8F6" };
const big: React.CSSProperties = { fontFamily: serif, fontWeight: 600, color: Q.wine, letterSpacing: "-0.03em", lineHeight: 1 };
const lab: React.CSSProperties = { fontFamily: sans, fontWeight: 500, color: Q.wine, lineHeight: 1.1 };
const sombra = "drop-shadow(0 14px 18px rgba(106,31,60,0.20))";

/** Assinatura: arcos de papel recortado, em camadas, que crescem do chao. */
const Arco: React.FC<{ x: number; w: number; h: number; c: string; base?: number; children?: React.ReactNode }> = ({ x, w, h, c, base = 1080, children }) => (
  <div style={{ position: "absolute", left: x, top: base - h, width: w, height: h, background: c, borderRadius: `${w / 2}px ${w / 2}px 0 0`, filter: sombra, overflow: "hidden" }}>{children}</div>
);
const Sol: React.FC<{ x: number; y: number; d: number; c: string; s?: number }> = ({ x, y, d, c, s = 1 }) => (
  <div style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: d, background: c, filter: sombra, scale: s }} />
);

export const Papel = () => {
  const t = useT();
  const vaza = go(t, 1.35, 1.7);
  const R = 330;
  return (
    <AbsoluteFill style={{ background: Q.bg }}>
      <Cena a={T.s1} b={T.s2}>
        <Sobe at={0.1} x={130} y={330} style={{ ...big, fontSize: 168 }}>Seu limite</Sobe>
        <Sobe at={1.35} x={130} y={520} style={{ ...big, fontSize: 168, color: Q.teal }}>indo embora</Sobe>
        <Sol x={1500} y={540} d={R * 2} c={Q.rose} s={enter(t, 0)} />
        <svg style={{ position: "absolute", left: 1500 - R, top: 540 - R, filter: sombra, scale: enter(t, 0.05) }} width={R * 2} height={R * 2}>
          <circle cx={R} cy={R} r={R / 2} fill="none" stroke={Q.wine} strokeWidth={R} pathLength={1} strokeDasharray="1 1" strokeDashoffset={mix(0, 0.84, vaza)} transform={`rotate(-90 ${R} ${R})`} />
        </svg>
      </Cena>
      <Cena a={T.s2} b={T.s3}>
        <Arco x={880} w={300} h={150 * enter(t, 7.3)} c={Q.teal} />
        <Arco x={1330} w={440} h={mix(0, 975, go(t, 4.4, 1.6))} c={Q.wine} />
        <Sobe at={3.3} x={130} y={120} style={{ ...lab, fontSize: 60 }}>Opus 5.6, mesma tarefa</Sobe>
        <Sobe at={5.4} x={130} y={230} style={{ ...big, fontSize: 330 }}>6x</Sobe>
        <Sobe at={6.4} x={138} y={580} style={{ ...lab, fontSize: 72 }}>mais tokens</Sobe>
        <Sobe at={4.6} x={1388} y={440} style={{ ...lab, fontSize: 68, color: "#fff" }}>Máximo</Sobe>
        <Sobe at={5.6} x={1388} y={530} style={{ ...big, fontSize: 116, color: "#fff" }}>{milhar(mix(0, DADOS.maximo, go(t, 4.6, 1.4)))}</Sobe>
        <Sobe at={7.4} x={900} y={700} style={{ ...lab, fontSize: 64 }}>Médio</Sobe>
        <Sobe at={7.5} x={900} y={780} style={{ ...big, fontSize: 104 }}>{milhar(DADOS.medio)}</Sobe>
        <Sobe at={8.95} x={130} y={800} style={{ ...lab, fontWeight: 700, fontSize: 76, color: Q.wine }}>Acertos: 5 de 5</Sobe>
        <Sobe at={9.1} x={130} y={900} style={{ ...lab, fontSize: 60 }}>nos dois</Sobe>
      </Cena>
      <Cena a={T.s3} b={T.s4}>
        {[1500, 1120, 740].map((w, i) => <Arco key={w} x={960 - w / 2} w={w} h={(w / 2 + 40) * enter(t, 9.95 + i * 0.12, 0.7)} c={[Q.rose, Q.teal, Q.wine][i]} />)}
        <Sobe at={10.05} x={545} y={56} style={{ ...big, fontSize: 200 }}>Por quê?</Sobe>
      </Cena>
      <Cena a={T.s4} b={T.s5}>
        <Sobe at={12.9} x={130} y={120} style={{ ...lab, fontSize: 68 }}>Guia oficial da Anthropic</Sobe>
        <Sobe at={16.1} x={130} y={220} style={{ ...big, fontSize: 250 }}>5 ajustes</Sobe>
        {[0, 1, 2, 3, 4].map((i) => (
          <Arco key={i} x={130 + i * 340} w={300} h={(400 + i * 34) * (i === 0 ? enter(t, 12.6, 0.7) : enter(t, 16.2 + i * 0.16))} c={i % 2 ? Q.teal : Q.wine}>
            <div style={{ ...big, color: "#fff", fontSize: 170, textAlign: "center", marginTop: 84 }}>{i + 1}</div>
          </Arco>
        ))}
      </Cena>
      <Cena a={T.s5} b={T.capa}>
        <div style={{ position: "absolute", left: 130, top: 170, width: 930, height: 740, borderRadius: 24, overflow: "hidden", background: Q.sheet, filter: sombra, translate: `0px ${(1 - enter(t, 17.5)) * 70}px`, opacity: enter(t, 17.5) }}>
          <div style={{ height: 84, background: Q.wine }} />
          <div style={{ padding: "50px 54px", fontFamily: mono, fontWeight: 500, fontSize: 48, lineHeight: 1.45, color: Q.wine }}>
            <div>{`> ${CMD}`.slice(0, 2 + Math.floor(Math.max(0, (t - 17.9) * 22)))}</div>
            <div style={{ marginTop: 44, opacity: enter(t, 19.4) }}>Corrigi os três problemas em gastos.py</div>
            <div style={{ marginTop: 44, color: "#17706B", opacity: enter(t, 20.2) }}>testes ocultos: 5/5</div>
          </div>
        </div>
        <Sobe at={19.8} x={1180} y={150} style={{ ...big, fontSize: 230 }}>{Math.round(mix(1, 25, go(t, 19.8, 1.6)))}x</Sobe>
        <Sobe at={18.7} x={1186} y={400} style={{ ...lab, fontSize: 60 }}>a mesma tarefa</Sobe>
        {Array.from({ length: 25 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 1186 + (i % 5) * 122, top: 530 + Math.floor(i / 5) * 78, width: 96, height: 48, borderRadius: "48px 48px 0 0", background: Math.floor(i / 5) % 2 ? Q.teal : Q.wine, transformOrigin: "50% 100%", scale: `1 ${enter(t, 19.8 + i * 0.065, 0.35)}` }} />
        ))}
      </Cena>
      <Cena a={T.capa} b={99}>
        <Arco x={180} w={420} h={210 * enter(t, 24.2)} c={Q.teal} />
        <Arco x={760} w={620} h={680 * enter(t, 24.3, 0.7)} c={Q.wine} />
        <Sobe at={24.15} x={90} y={64} style={{ ...big, fontSize: 196, letterSpacing: "-0.045em" }}>TIRE DO MÁXIMO</Sobe>
        <Sobe at={24.5} x={905} y={600} style={{ ...big, fontSize: 280, color: "#fff" }}>6x</Sobe>
        <Sobe at={24.5} x={272} y={740} style={{ ...lab, fontWeight: 700, fontSize: 84 }}>médio</Sobe>
      </Cena>
    </AbsoluteFill>
  );
};
