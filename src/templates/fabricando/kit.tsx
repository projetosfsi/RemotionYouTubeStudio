import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Geist";
import { loadFont as loadMono } from "@remotion/google-fonts/GeistMono";
import { enter, go, mix, useT } from "./tempo";

const sans = loadFont("normal", { weights: ["500", "600", "800"], subsets: ["latin"] }).fontFamily;
const mono = loadMono("normal", { weights: ["500"], subsets: ["latin"] }).fontFamily;

/** Azul = economico/recomendado. Rosa-coral = gasto/alerta. Vale para todos os visuais do canal. */
export const C = { ink: "#0E1B2C", azul: "#1557FF", rosa: "#E0205F", gAzul: "linear-gradient(90deg,#39B8FF,#1557FF)", gRosa: "linear-gradient(90deg,#FF7A59,#FF2E7E)", trilho: "rgba(14,27,44,.10)" };
export const big: React.CSSProperties = { fontFamily: sans, fontWeight: 600, color: C.ink, letterSpacing: "-0.05em", lineHeight: 1.02 };
export const lab: React.CSSProperties = { fontFamily: sans, fontWeight: 500, color: C.ink, letterSpacing: "-0.02em", lineHeight: 1.18 };
export const cod: React.CSSProperties = { fontFamily: mono, fontWeight: 500, color: C.ink, letterSpacing: "-0.02em", lineHeight: 1.4 };
export const extra: React.CSSProperties = { ...big, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 0.94, color: "#0A0A0C" };
export const tinta = (g = "linear-gradient(100deg,#FF5A36 0%,#FF2E7E 45%,#2F7BFF 100%)"): React.CSSProperties => ({ background: g, WebkitBackgroundClip: "text", color: "transparent" });
export const vidro: React.CSSProperties = {
  background: "linear-gradient(135deg,rgba(255,255,255,.78),rgba(255,255,255,.42))", backdropFilter: "blur(32px) saturate(1.4)",
  border: "2px solid rgba(255,255,255,.9)", boxShadow: "0 50px 100px -30px rgba(30,70,130,.32), inset 0 2px 0 #fff", boxSizing: "border-box",
};

export const Aurora: React.FC = () => {
  const t = useT();
  const m = [["#7CC9FF", 300, 200, 1100, 0.31], ["#FFB09A", 1550, 880, 950, 0.27], ["#FFC0DA", 1100, 220, 800, 0.4], ["#A9F0E0", 350, 980, 900, 0.35]] as const;
  return <AbsoluteFill style={{ background: "#F3F8FD" }}>{m.map(([c, x, y, d, v], i) => (
    <div key={c} style={{ position: "absolute", left: x - d / 2 + Math.sin(t * v + i * 2) * 190, top: y - d / 2 + Math.cos(t * v * 1.2 + i) * 130, width: d, height: d, background: `radial-gradient(circle,${c} 0%,transparent 66%)`, opacity: 0.75 }} />
  ))}</AbsoluteFill>;
};

export const Cena: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const s = go(t, b - 0.25, 0.25);
  return <AbsoluteFill style={{ opacity: 1 - s, translate: `0px ${-40 * s}px` }}>{children}</AbsoluteFill>;
};

/** Virada: folha branca que sobe, com zoom lento. */
export const Cine: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  return (
    <AbsoluteFill style={{ background: "#fff", clipPath: `inset(${(1 - go(t, a, 0.35)) * 100}% 0 ${go(t, b - 0.35, 0.35) * 100}% 0)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: String(mix(1, 1.05, (t - a) / (b - a))) }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Texto que sobe por tras de uma mascara; some em `ate`, se houver. */
export const Sobe: React.FC<{ at: number; ate?: number; x: number; y: number; w?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, ate, x, y, w, style, children }) => {
  const t = useT();
  if (t < at || (ate !== undefined && t > ate + 0.25)) return null;
  const k = enter(t, at, 0.65);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, overflow: "hidden", fontSize: style?.fontSize, padding: "0.22em 0.08em 0.3em", margin: "-0.22em -0.08em", opacity: ate === undefined ? 1 : 1 - go(t, ate, 0.25) }}>
      <div style={{ translate: `0px ${(1 - k) * 155}%`, whiteSpace: w ? "normal" : "nowrap", ...style }}>{children}</div>
    </div>
  );
};

export const Painel: React.FC<{ at: number; ate?: number; x: number; y: number; w: number; h: number; ry?: number; rx?: number; r?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ at, ate, x, y, w, h, ry = -7, rx = 3, r = 44, style, children }) => {
  const t = useT();
  if (t < at || (ate !== undefined && t > ate + 0.3)) return null;
  const k = enter(t, at, 0.9);
  const s = ate === undefined ? 0 : go(t, ate, 0.3);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, ...vidro, opacity: Math.min(1, k * 2) * (1 - s),
      transform: `perspective(2200px) translateY(${(1 - k) * 180 - s * 60}px) rotateX(${rx + (1 - k) * 12}deg) rotateY(${ry - (1 - k) * 12 + Math.sin((t - at) * 0.5) * 1.3}deg)`, ...style }}>{children}</div>
  );
};

/** Trecho real de uma pagina, com grifo que acompanha a fala. Coordenadas em pixels da captura. */
export const Pagina: React.FC<{ at: number; ate?: number; x: number; y: number; w: number; src: string; iw: number; crop: [number, number, number, number]; url: string; marcas?: { at: number; r: number[][] }[]; ry?: number }> = ({ at, ate, x, y, w, src, iw, crop, url, marcas = [], ry }) => {
  const t = useT();
  const e = w / crop[2], h = crop[3] * e;
  return (
    <Painel at={at} ate={ate} x={x} y={y} w={w} h={h + 84} ry={ry} r={32} style={{ overflow: "hidden", background: "#fff" }}>
      <div style={{ height: 84, display: "flex", alignItems: "center", paddingLeft: 36, ...lab, fontSize: 38, background: "#EEF3F9" }}>{url}</div>
      <div style={{ position: "relative", height: h, overflow: "hidden" }}>
        <Img src={staticFile(src)} style={{ position: "absolute", width: iw * e, left: -crop[0] * e, top: -crop[1] * e, maxWidth: "none" }} />
        {marcas.flatMap((m, i) => m.r.map((q, j) => (
          <div key={`${i}-${j}`} style={{ position: "absolute", left: (q[0] - crop[0] - 6) * e, top: (q[1] - crop[1] - 4) * e, width: (q[2] + 12) * e * go(t, m.at + j * 0.35, 0.45), height: (q[3] + 8) * e, borderRadius: 10, background: "#8FD0FF", mixBlendMode: "multiply" }} />
        )))}
      </div>
    </Painel>
  );
};

export type Linha = { at: number; txt: string; cmd?: boolean; cor?: string };
export const Terminal: React.FC<{ at: number; ate?: number; x: number; y: number; w: number; h: number; linhas: Linha[]; fs?: number; ry?: number; titulo?: string }> = ({ at, ate, x, y, w, h, linhas, fs = 54, ry, titulo = "Claude Code" }) => {
  const t = useT();
  return (
    <Painel at={at} ate={ate} x={x} y={y} w={w} h={h} ry={ry} style={{ background: "linear-gradient(135deg,rgba(255,255,255,.92),rgba(255,255,255,.7))" }}>
      <div style={{ ...lab, fontSize: 40, padding: "26px 48px 0", opacity: 0.65 }}>{titulo}</div>
      <div style={{ ...cod, fontSize: fs, padding: "26px 48px" }}>
        {linhas.map((l) => {
          if (t < l.at) return null;
          const n = l.cmd ? Math.floor((t - l.at) * 22) : 999;
          return (
            <div key={l.at + l.txt} style={{ marginBottom: 26, color: l.cor ?? C.ink, opacity: l.cmd ? 1 : enter(t, l.at, 0.4), display: "flex" }}>
              {l.cmd && <span style={{ color: C.azul, marginRight: "0.6em" }}>&gt;</span>}
              <span>{l.txt.slice(0, n)}{l.cmd && n < l.txt.length + 14 && <span style={{ background: C.azul, color: "transparent" }}>_</span>}</span>
            </div>
          );
        })}
      </div>
    </Painel>
  );
};

/** Etiqueta do ajuste, sempre no mesmo canto. */
export const Etiqueta: React.FC<{ at: number; n?: string; children: string }> = ({ at, n, children }) => {
  const t = useT();
  if (t < at) return null;
  const k = enter(t, at, 0.7);
  return (
    <div style={{ position: "absolute", left: 90, top: 56, height: 92, borderRadius: 46, ...vidro, display: "flex", alignItems: "center", gap: 24, padding: n ? "0 42px 0 12px" : "0 42px", translate: `${(1 - k) * -160}px 0px`, opacity: k }}>
      {n && <div style={{ width: 66, height: 66, borderRadius: 66, background: C.gAzul, ...big, color: "#fff", fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>}
      <div style={{ ...lab, fontWeight: 600, fontSize: 48 }}>{children}</div>
    </div>
  );
};

export const Barra: React.FC<{ x: number; y: number; w: number; h?: number; k: number; g?: string; trilho?: boolean }> = ({ x, y, w, h = 64, k, g = C.gAzul, trilho = true }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: h, background: trilho ? C.trilho : "transparent" }}>
    <div style={{ width: Math.max(h, w * k), height: h, borderRadius: h, background: g, opacity: k > 0 ? 1 : 0, boxShadow: "inset 0 6px 8px rgba(255,255,255,.45)" }} />
  </div>
);

export const Seta: React.FC<{ pts: [number, number, number][]; clique?: number[] }> = ({ pts, clique = [] }) => {
  const t = useT();
  if (t < pts[0][0]) return null;
  let [, x, y] = pts[0];
  for (const p of pts.slice(1)) { const k = go(t, p[0], 0.7); x = mix(x, p[1], k); y = mix(y, p[2], k); }
  const c = clique.find((q) => t >= q && t < q + 0.45);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: enter(t, pts[0][0], 0.3) }}>
      {c !== undefined && <div style={{ position: "absolute", left: -50, top: -50, width: 100, height: 100, borderRadius: 100, border: `6px solid ${C.azul}`, scale: String(0.3 + (t - c) * 2), opacity: 1 - (t - c) / 0.45 }} />}
      <svg width={72} height={72} viewBox="0 0 24 24" style={{ position: "absolute", left: -8, top: -6, filter: "drop-shadow(0 6px 8px rgba(14,27,44,.35))" }}><path d="M3 2l15 9-6.5 1.6L9 19z" fill={C.ink} stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" /></svg>
    </div>
  );
};
