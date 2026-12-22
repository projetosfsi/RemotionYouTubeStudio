import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const IN_OUT = Easing.bezier(0.6, 0, 0.25, 1);
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
/** Segundo atual. As cenas usam o tempo absoluto do audio, sem Sequence. */
export const useT = () => useCurrentFrame() / useVideoConfig().fps;
export const go = (t: number, a: number, d = 0.6) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: IN_OUT });
export const enter = (t: number, a: number, d = 0.55) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: OUT });
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const milhar = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ".");

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
/** Devolve uma funcao que acha o segundo em que uma frase e dita, a partir de `apos`. Erra alto se nao achar. */
export const criarFala = (caps: Caption[]) => {
  const w = caps.map((c) => ({ w: norm(c.text), t: c.startMs / 1000 }));
  return (frase: string, apos = 0) => {
    const p = frase.split(" ").map(norm);
    const i = w.findIndex((x, k) => x.t >= apos - 0.05 && p.every((y, j) => w[k + j]?.w === y));
    if (i < 0) throw new Error(`Frase nao encontrada na narracao: "${frase}" apos ${apos}s`);
    return w[i].t;
  };
};
