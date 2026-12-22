import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

/** Limites das cenas em segundos do audio (tempo por palavra em captionsData.ts). */
export const T = { s1: 0, s2: 3.2, s3: 9.95, s4: 12.35, s5: 17.45, capa: 24.1, fim: 27.3 } as const;

/** Numeros medidos em videos/<slug>/testes/resultados.md. */
export const DADOS = { medio: 1913, maximo: 12465 };
export const CMD = "claude -p --effort max";

export const useT = () => useCurrentFrame() / useVideoConfig().fps;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const IN_OUT = Easing.bezier(0.6, 0, 0.25, 1);
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
/** Progresso 0..1 a partir do segundo `a`. */
export const go = (t: number, a: number, d = 0.6) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: IN_OUT });
export const enter = (t: number, a: number, d = 0.55) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: OUT });
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** Interpola entre pontos [segundo, ...valores], parando em cada um. */
export const path = (t: number, pts: number[][], d = 0.6) => {
  let v = pts[0].slice(1);
  for (const p of pts.slice(1)) v = v.map((x, i) => mix(x, p[i + 1], go(t, p[0], d)));
  return v;
};
export const milhar = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ".");

/** Mostra a cena apenas entre `a` e `b`, com saida curta. */
export const Cena: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  return <div style={{ position: "absolute", inset: 0, opacity: 1 - go(t, b - 0.22, 0.22) }}>{children}</div>;
};

/** Texto que sobe por tras de uma mascara. */
export const Sobe: React.FC<{ at: number; x: number; y: number; w?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, x, y, w, style, children }) => {
  const k = enter(useT(), at, 0.65);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, overflow: "hidden", fontSize: style?.fontSize, padding: "0.22em 0.06em 0.3em", margin: "-0.22em -0.06em" }}>
      <div style={{ translate: `0px ${(1 - k) * 155}%`, opacity: k === 0 ? 0 : 1, whiteSpace: w ? "normal" : "nowrap", ...style }}>{children}</div>
    </div>
  );
};
