import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT, MONO, V, VScene, prog, pulse } from "./vkit";
import { Icon } from "./icons";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const hash = (i: number, j: number) => {
  const x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

type P3 = [number, number, number];
const PTS: P3[] = Array.from({ length: 48 }, (_, i) => [
  (hash(i, 1) * 2 - 1) * 0.82,
  (hash(i, 2) * 2 - 1) * 0.82,
  (hash(i, 3) * 2 - 1) * 0.82,
]);
const CORNERS: P3[] = [
  [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
  [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
];
const EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

const project = (p: P3, rx: number, ry: number, S: number) => {
  const a = (ry * Math.PI) / 180;
  const b = (rx * Math.PI) / 180;
  const x1 = p[0] * Math.cos(a) + p[2] * Math.sin(a);
  const z1 = -p[0] * Math.sin(a) + p[2] * Math.cos(a);
  const y2 = p[1] * Math.cos(b) - z1 * Math.sin(b);
  const z2 = p[1] * Math.sin(b) + z1 * Math.cos(b);
  const k = 3.6 / (3.6 - z2);
  return { x: S / 2 + x1 * k * S * 0.3, y: S / 2 + y2 * k * S * 0.3, k };
};

/** 3D cube with token points inside; lines connect related tokens */
export const Graph3D: React.FC<{
  size: number;
  n: number;
  prevN: number;
  reveal: number;
  rotX: number;
  rotY: number;
  focus?: number;
  topK?: number;
  focusAmt?: number;
}> = ({ size: S, n, prevN, reveal, rotX, rotY, focus = 5, topK = 3, focusAmt = 0 }) => {
  const pr = PTS.slice(0, n).map((p) => project(p, rotX, rotY, S));
  const sw = Math.max(0.4, S / 230);
  const neighbors = new Set<number>();
  if (focusAmt > 0 && focus < n) {
    PTS.slice(0, n)
      .map((p, i) => ({
        i,
        d: Math.hypot(p[0] - PTS[focus][0], p[1] - PTS[focus][1], p[2] - PTS[focus][2]),
      }))
      .filter((o) => o.i !== focus)
      .sort((a, b) => a.d - b.d)
      .slice(0, topK)
      .forEach((o) => neighbors.add(o.i));
  }
  const lines: React.ReactNode[] = [];
  const hot: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const isNew = j >= prevN;
      const isHot =
        focusAmt > 0 &&
        ((i === focus && neighbors.has(j)) || (j === focus && neighbors.has(i)));
      const op = (isNew ? reveal : 1) * 0.24 * (1 - focusAmt * 0.85);
      if (isHot) {
        hot.push(
          <line key={`h${i}-${j}`} x1={pr[i].x} y1={pr[i].y} x2={pr[j].x} y2={pr[j].y} stroke={V.lime} strokeWidth={sw * 3} strokeLinecap="round" opacity={focusAmt} />,
        );
      }
      lines.push(
        <line key={`${i}-${j}`} x1={pr[i].x} y1={pr[i].y} x2={pr[j].x} y2={pr[j].y} stroke={V.lime} strokeWidth={sw} opacity={op} />,
      );
    }
  }
  const cp = CORNERS.map((c) => project(c, rotX, rotY, S));
  const r = Math.max(1.2, S / 62);
  return (
    <svg
      width={S}
      height={S}
      viewBox={`0 0 ${S} ${S}`}
      style={{ overflow: "visible", filter: S > 100 ? `drop-shadow(0 0 10px ${V.lime}55)` : undefined }}
    >
      {EDGES.map((e, i) => (
        <line key={i} x1={cp[e[0]].x} y1={cp[e[0]].y} x2={cp[e[1]].x} y2={cp[e[1]].y} stroke={V.lime} strokeWidth={sw * 1.6} opacity={0.75} strokeLinecap="round" />
      ))}
      {lines}
      {hot}
      {pr.map((p, i) => {
        const isNew = i >= prevN;
        const s = isNew ? reveal : 1;
        const isF = focusAmt > 0 && i === focus;
        const isN = focusAmt > 0 && neighbors.has(i);
        return (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={r * p.k * s * (isF ? 1.7 : isN ? 1.35 : 1)}
            fill={isF ? V.white : V.lime}
            opacity={focusAmt > 0 && !isF && !isN ? 1 - focusAmt * 0.6 : 1}
          />
        );
      })}
    </svg>
  );
};

/* 7 — The cube explains the quadratic */
const steps = [4, 8, 16, 32];
const links = (n: number) => (n * (n - 1)) / 2;

export const VCube: React.FC = () => {
  const frame = useCurrentFrame();
  const S = 520;
  const cx = 600;
  const cy = 590;
  const appear = prog(frame, 4, 30);
  const k = Math.max(0, Math.min(3, Math.floor((frame - 40) / 80)));
  const n = steps[k];
  const prevN = k === 0 ? 0 : steps[k - 1];
  const local = frame - (40 + k * 80);
  const reveal = interpolate(local, [0, 50], [0, 1], clamp);
  const focusAmt = prog(frame, 370, 30);
  const rotY = 20 + frame * 0.45;
  const rotX = -18 + 8 * Math.sin(frame / 50);
  return (
    <VScene badge="O QUADRÁTICO" title="O cubo da atenção" sub="Cada ponto é um token; cada linha, uma relação entre dois tokens">
      <div style={{ position: "absolute", left: cx - S / 2, top: cy - S / 2, opacity: appear, scale: 0.7 + 0.3 * appear }}>
        <Graph3D size={S} n={n} prevN={prevN} reveal={reveal} rotX={rotX} rotY={rotY} focusAmt={focusAmt} />
      </div>
      <div style={{ position: "absolute", left: cx - 380, top: 940, width: 760, textAlign: "center", fontSize: 28, color: V.dim, opacity: appear }}>
        {focusAmt > 0.5 ? "só os vizinhos mais próximos (top-k) ficam conectados" : "todo token se conecta com todos os outros"}
      </div>

      <div style={{ position: "absolute", left: 1180, top: 290, width: 640, fontFamily: FONT, opacity: 1 - focusAmt }}>
        <div style={{ fontSize: 40, color: V.dim, fontWeight: 700 }}>
          n = <span style={{ color: V.text }}>{n}</span> tokens
        </div>
        <div style={{ fontSize: 36, color: V.dim, fontWeight: 700, marginTop: 8 }}>conexões = n(n−1)/2 ≈ n²/2</div>
        <div
          style={{
            fontSize: 150,
            fontWeight: 900,
            color: V.lime,
            lineHeight: 1.05,
            textShadow: `0 0 40px ${V.lime}66`,
            fontFamily: MONO,
            scale: 1 + pulse(frame, 40 + k * 80) * 0.06,
            transformOrigin: "left center",
          }}
        >
          {links(n)}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 22, height: 230, marginTop: 20 }}>
          {steps.map((s, i) => {
            const on = prog(frame, 40 + i * 80, 20);
            return (
              <div key={s} style={{ width: 110, textAlign: "center" }}>
                <div style={{ height: Math.max(6, (links(s) * 200) / 496) * on, background: i === k ? V.lime : V.lime3, borderRadius: 8, boxShadow: i === k ? `0 0 24px ${V.lime}` : undefined }} />
                <div style={{ fontSize: 26, color: V.dim, marginTop: 8 }}>n={s}</div>
              </div>
            );
          })}
        </div>
        <div style={{ fontSize: 34, fontWeight: 800, color: V.lime, marginTop: 20, opacity: k > 0 ? 1 : 0 }}>
          Dobrou os tokens → ~4× mais conexões
        </div>
      </div>

      <div style={{ position: "absolute", left: 1180, top: 290, width: 640, fontFamily: FONT, opacity: focusAmt }}>
        <div style={{ fontSize: 40, color: V.dim, fontWeight: 700 }}>Busca de vizinhos (top-k)</div>
        <div style={{ fontSize: 36, color: V.dim, fontWeight: 700, marginTop: 8 }}>cada token olha só k = 3</div>
        <div style={{ fontSize: 96, whiteSpace: "nowrap", fontWeight: 900, color: V.lime, lineHeight: 1.2, fontFamily: MONO, textShadow: `0 0 40px ${V.lime}66` }}>
          32 × 3 = 96
        </div>
        <div style={{ fontSize: 34, color: V.text, marginTop: 8, fontWeight: 700 }}>em vez de 496 conexões</div>
        <div style={{ fontSize: 30, color: V.dim, marginTop: 30, lineHeight: 1.35 }}>
          O custo cresce com n × k (linear), não com n².
        </div>
      </div>
    </VScene>
  );
};

/* 8 — With vs without vector DB */
export const VCompare: React.FC = () => {
  const frame = useCurrentFrame();
  const BIG = 400;
  const SMALL = BIG / 50;
  const rotY = 20 + frame * 0.45;
  const rotX = -18 + 8 * Math.sin(frame / 50);
  const a = prog(frame, 6, 24);
  const b = prog(frame, 60, 24);
  const c = prog(frame, 140, 24);
  const ring = 0.5 + 0.5 * Math.sin(frame / 8);
  return (
    <VScene badge="O IMPACTO" title="Por que o banco vetorial ajuda" sub="Trazer só o trecho certo mantém n pequeno">
      <div style={{ position: "absolute", left: 480 - BIG / 2, top: 560 - BIG / 2, opacity: a, scale: 0.8 + 0.2 * a }}>
        <Graph3D size={BIG} n={40} prevN={40} reveal={1} rotX={rotX} rotY={rotY} />
      </div>
      <div style={{ position: "absolute", left: 1340 - SMALL / 2, top: 560 - SMALL / 2, opacity: b }}>
        <Graph3D size={SMALL} n={6} prevN={6} reveal={1} rotX={rotX} rotY={rotY} />
      </div>
      <div style={{ position: "absolute", left: 1340 - 40, top: 560 - 40, width: 80, height: 80, borderRadius: 40, border: `4px solid ${V.lime}`, opacity: b * (0.4 + 0.6 * ring), scale: 1 + ring * 0.2 }} />
      <div style={{ position: "absolute", left: 1340 - 190, top: 430, width: 380, textAlign: "center", fontSize: 28, color: V.lime, fontWeight: 800, opacity: b }}>
        este ponto é o cubo →
      </div>
      {[
        { x: 480, t: "Sem banco vetorial", n: "100.000 tokens", p: "10.000.000.000 pares", o: a },
        { x: 1340, t: "Com RAG (top-k)", n: "2.000 tokens", p: "4.000.000 pares", o: b },
      ].map((col) => (
        <div key={col.t} style={{ position: "absolute", left: col.x - 360, top: 860, width: 720, textAlign: "center", opacity: col.o }}>
          <div style={{ fontSize: 42, fontWeight: 800, color: V.text }}>{col.t}</div>
          <div style={{ fontSize: 32, color: V.dim, marginTop: 6 }}>{col.n}</div>
          <div style={{ fontSize: 36, fontFamily: MONO, fontWeight: 800, color: V.lime, marginTop: 6 }}>{col.p}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 760, width: 400, top: 480, textAlign: "center", fontSize: 64, fontWeight: 900, color: V.lime, opacity: c, scale: 0.8 + 0.2 * c, textShadow: `0 0 30px ${V.lime}77` }}>
        2.500×
        <div style={{ fontSize: 30, fontWeight: 700, color: V.text }}>menos pares</div>
      </div>
      <div style={{ position: "absolute", left: 100, top: 250, width: 1720, fontSize: 24, color: V.dim, opacity: prog(frame, 180, 20) }}>
        Exemplo ilustrativo. Otimizações como FlashAttention poupam memória, mas o cálculo da atenção completa continua quadrático.
      </div>
    </VScene>
  );
};

/* 9 — Summary */
const sum = [
  { icon: "embed" as const, t: "Embeddings", s: "texto vira vetor" },
  { icon: "database" as const, t: "Indexar", s: "vetores no banco" },
  { icon: "search" as const, t: "Buscar", s: "vizinhos mais próximos" },
  { icon: "prompt" as const, t: "RAG", s: "trechos entram no prompt" },
  { icon: "cube" as const, t: "Atenção n²", s: "n pequeno = custo baixo" },
];

export const VSummary: React.FC = () => {
  const frame = useCurrentFrame();
  const end = prog(frame, 120, 24);
  return (
    <VScene badge="RESUMO" title="A ideia em 5 passos" sub="Memória externa + contexto curto = IA mais barata e mais precisa">
      {sum.map((s, i) => {
        const p = prog(frame, 16 + i * 14, 18);
        return (
          <div
            key={s.t}
            style={{
              position: "absolute",
              left: 95 + i * 350,
              top: 340,
              width: 330,
              height: 330,
              borderRadius: 28,
              background: V.panel,
              border: `4px solid ${i === 4 ? V.lime : V.line}`,
              boxShadow: i === 4 ? `0 0 40px ${V.lime}55` : undefined,
              boxSizing: "border-box",
              padding: 26,
              opacity: p,
              scale: 0.85 + 0.15 * p,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Icon name={s.icon} size={74} appear={16 + i * 14} />
              <span style={{ fontSize: 34, fontWeight: 800, color: V.lime }}>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div style={{ fontSize: 42, fontWeight: 800, color: V.text, marginTop: 20 }}>{s.t}</div>
            <div style={{ fontSize: 28, color: V.dim, marginTop: 8, lineHeight: 1.25 }}>{s.s}</div>
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1920,
          top: 800,
          textAlign: "center",
          fontSize: 58,
          fontWeight: 900,
          color: V.text,
          opacity: end,
          scale: 0.9 + 0.1 * end,
        }}
      >
        Recuperar o <span style={{ color: V.lime }}>trecho certo</span> vale mais que um contexto gigante
      </div>
    </VScene>
  );
};
