import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Icon, IconName } from "./icons";
import { Chip, TOK, hash } from "./lkit";
import { Graph3D } from "./vscenesB";
import { FONT, MONO, V, VCaption, VScene, prog, pulse } from "./vkit";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* 6 — Attention scales quadratically (the cube) */
const steps = [4, 8, 16, 32];
const links = (n: number) => (n * (n - 1)) / 2;

export const LCube: React.FC = () => {
  const frame = useCurrentFrame();
  const S = 520;
  const cx = 600;
  const cy = 590;
  const appear = prog(frame, 4, 30);
  const k = Math.max(0, Math.min(3, Math.floor((frame - 40) / 80)));
  const n = steps[k];
  const prevN = k === 0 ? 0 : steps[k - 1];
  const reveal = interpolate(frame - (40 + k * 80), [0, 50], [0, 1], clamp);
  const rotY = 20 + frame * 0.45;
  const rotX = -18 + 8 * Math.sin(frame / 50);
  const note = prog(frame, 368, 24);
  return (
    <VScene badge="O QUADRÁTICO" title="O cubo da atenção" sub="Todo token se conecta com todos os anteriores: o custo cresce com n²">
      <div style={{ position: "absolute", left: cx - S / 2, top: cy - S / 2, opacity: appear, scale: 0.7 + 0.3 * appear }}>
        <Graph3D size={S} n={n} prevN={prevN} reveal={reveal} rotX={rotX} rotY={rotY} />
      </div>
      <div style={{ position: "absolute", left: cx - 520, top: 950, width: 1040, textAlign: "center", fontSize: 28, color: V.dim, opacity: appear }}>
        cada ponto = um token · cada linha = uma conexão de atenção
      </div>
      <div style={{ position: "absolute", left: 1180, top: 290, width: 640, fontFamily: FONT }}>
        <div style={{ fontSize: 40, color: V.dim, fontWeight: 700 }}>
          contexto = <span style={{ color: V.text }}>{n}</span> tokens
        </div>
        <div style={{ fontSize: 36, color: V.dim, fontWeight: 700, marginTop: 8 }}>conexões ≈ n²/2</div>
        <div style={{ fontSize: 150, fontWeight: 700, color: V.lime, lineHeight: 1.05, textShadow: `0 0 40px ${V.lime}66`, fontFamily: MONO, scale: 1 + pulse(frame, 40 + k * 80) * 0.06, transformOrigin: "left center" }}>
          {links(n)}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 22, height: 200, marginTop: 20 }}>
          {steps.map((s, i) => {
            const on = prog(frame, 40 + i * 80, 20);
            return (
              <div key={s} style={{ width: 110, textAlign: "center" }}>
                <div style={{ height: Math.max(6, (links(s) * 170) / 496) * on, background: i === k ? V.lime : V.lime3, borderRadius: 8, boxShadow: i === k ? `0 0 24px ${V.lime}` : undefined }} />
                <div style={{ fontSize: 26, color: V.dim, marginTop: 8 }}>n={s}</div>
              </div>
            );
          })}
        </div>
        <div style={{ fontSize: 32, fontWeight: 700, color: V.lime, marginTop: 18, opacity: k > 0 ? 1 : 0 }}>
          Contexto 2× maior → ~4× atenção
        </div>
        <div style={{ fontSize: 26, color: V.dim, marginTop: 14, lineHeight: 1.35, opacity: note }}>
          Por isso contexto longo é caro. Cache de chaves/valores (KV cache) e FlashAttention reduzem o custo prático.
        </div>
      </div>
    </VScene>
  );
};

/* 7 — Layers refine the meaning */
const LAYERS = 6;
const PATH: [number, number][] = [
  [110, 520], [215, 465], [325, 410], [430, 335], [535, 265], [620, 205], [690, 150],
];
const WORDS = [
  { t: "Brasília", x: 700, y: 120, hero: true },
  { t: "Rio", x: 500, y: 360 },
  { t: "São Paulo", x: 300, y: 250 },
  { t: "Lisboa", x: 120, y: 150 },
  { t: "banana", x: 220, y: 560 },
];

export const LLayers: React.FC = () => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [40, 40 + LAYERS * 36], [0, LAYERS], clamp);
  const i0 = Math.min(LAYERS - 1, Math.floor(t));
  const f = t - i0;
  const e = f * f * (3 - 2 * f);
  const px = PATH[i0][0] + (PATH[i0 + 1][0] - PATH[i0][0]) * e;
  const py = PATH[i0][1] + (PATH[i0 + 1][1] - PATH[i0][1]) * e;
  const dotY = 890 - t * 98;
  const SX = 1000;
  const SY = 290;
  const trail = PATH.slice(0, i0 + 1).concat([[px, py]]).map((p) => p.join(",")).join(" ");
  return (
    <VScene badge="PASSO 05" title="Camadas empilhadas" sub="O vetor passa por dezenas de camadas e vai ganhando sentido">
      {Array.from({ length: LAYERS }, (_, i) => {
        const y = 800 - i * 98;
        const o = prog(frame, 6 + i * 6, 16);
        const lit = pulse(frame, 40 + i * 36 + 12);
        return (
          <div key={i} style={{ position: "absolute", left: 160, top: y - 36, width: 560, height: 72, opacity: o }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                transform: "skewX(-30deg)",
                borderRadius: 14,
                background: V.panel,
                border: `4px solid ${lit > 0.05 ? V.lime : V.line}`,
                boxShadow: `0 0 ${lit * 40}px ${V.lime}88`,
              }}
            />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 56px", fontSize: 28 }}>
              <span style={{ fontWeight: 700, color: V.text }}>Camada {i + 1}</span>
              <span style={{ color: V.dim }}>atenção + MLP</span>
            </div>
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 440 - 16,
          top: dotY - 16,
          width: 32,
          height: 32,
          borderRadius: 16,
          background: V.white,
          boxShadow: `0 0 30px ${V.white}`,
          opacity: prog(frame, 30, 10),
          zIndex: 5,
        }}
      />
      <div style={{ position: "absolute", left: 160, top: 870, width: 560, textAlign: "center", fontSize: 26, color: V.dim }}>
        modelos grandes têm dezenas de camadas
      </div>

      <div style={{ position: "absolute", left: SX, top: SY, width: 820, height: 640, borderRadius: 28, border: `4px solid ${V.line}`, background: V.panel, opacity: prog(frame, 10, 20), boxSizing: "border-box" }}>
        <div style={{ position: "absolute", left: 22, top: 14, fontSize: 24, color: V.dim }}>significado do token “?” (2D)</div>
        <svg width={820} height={640} style={{ position: "absolute", left: 0, top: 0 }}>
          <polyline points={trail} fill="none" stroke={V.lime} strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" opacity={0.7} />
        </svg>
        {WORDS.map((w) => {
          const d = Math.hypot(w.x - px, w.y - py);
          const close = Math.exp(-d / 170);
          return (
            <React.Fragment key={w.t}>
              <div style={{ position: "absolute", left: w.x - 11, top: w.y - 11, width: 22, height: 22, borderRadius: 11, background: V.lime, opacity: 0.25 + 0.75 * close, boxShadow: w.hero ? `0 0 ${close * 36}px ${V.lime}` : undefined }} />
              <div style={{ position: "absolute", left: w.x - 90, top: w.y + 18, width: 180, textAlign: "center", fontSize: w.hero ? 34 : 28, fontWeight: 700, color: w.hero ? V.lime : V.text, opacity: 0.3 + 0.7 * close }}>
                {w.t}
              </div>
            </React.Fragment>
          );
        })}
        <div style={{ position: "absolute", left: px - 15, top: py - 15, width: 30, height: 30, borderRadius: 15, background: V.white, boxShadow: `0 0 28px ${V.white}` }} />
      </div>
      <VCaption text="Camada após camada, o vetor de “?” se aproxima do conceito certo: Brasília" />
    </VScene>
  );
};

/* 8 — MLP / knowledge */
export const LMlp: React.FC = () => {
  const frame = useCurrentFrame();
  const COLS = 12;
  const RW = 8;
  const gx = 820;
  const gy = 380;
  const sx = 38;
  const sy = 42;
  const lx = 250;
  const rx = 1650;
  const cell = (cx: number, i: number, seed: number, vis: number) => (
    <div key={`${cx}-${i}`} style={{ position: "absolute", left: cx - 50, top: 400 + i * 44, width: 100, height: 34, borderRadius: 7, background: V.lime, opacity: vis * (0.12 + 0.88 * hash(i, seed)) }} />
  );
  const lines = [0, 1, 2, 3, 4, 5].flatMap((i) => [3, 20, 41, 66, 90].map((n) => ({ i, n })));
  const active = (n: number) => hash(n, 40) > 0.84;
  return (
    <VScene badge="PASSO 06" title="Rede feed-forward (MLP)" sub="Cada camada também expande o vetor, ativa neurônios e comprime de volta">
      {Array.from({ length: 6 }, (_, i) => cell(lx, i, 3, prog(frame, 10 + i * 3, 12)))}
      {Array.from({ length: 6 }, (_, i) => cell(rx, i, 9, prog(frame, 170 + i * 4, 12)))}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {lines.map((l, k) => {
          const c = l.n % COLS;
          const r = Math.floor(l.n / COLS);
          const p = prog(frame, 36, 24);
          return <line key={k} x1={lx + 60} y1={417 + l.i * 44} x2={gx + c * sx} y2={gy + r * sy} stroke={V.lime} strokeWidth={1.5} opacity={0.18 * p} />;
        })}
        {lines.map((l, k) => {
          const c = l.n % COLS;
          const r = Math.floor(l.n / COLS);
          const p = prog(frame, 150, 24);
          return <line key={`o${k}`} x1={gx + c * sx} y1={gy + r * sy} x2={rx - 60} y2={417 + l.i * 44} stroke={V.lime} strokeWidth={1.5} opacity={0.18 * p} />;
        })}
        {Array.from({ length: COLS * RW }, (_, n) => {
          const c = n % COLS;
          const r = Math.floor(n / COLS);
          const a = active(n);
          const p = prog(frame, 60 + c * 2 + r * 2, 14);
          const on = a ? prog(frame, 100 + (n % 17) * 2, 12) : 0;
          return (
            <circle
              key={n}
              cx={gx + c * sx}
              cy={gy + r * sy}
              r={a ? 7 + on * 6 : 7}
              fill={V.lime}
              opacity={p * (a ? 0.35 + 0.65 * on : 0.22)}
              style={a && on > 0.5 ? { filter: `drop-shadow(0 0 8px ${V.lime})` } : undefined}
            />
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: lx - 150, top: 700, width: 300, textAlign: "center", fontSize: 30, color: V.text, fontWeight: 700 }}>entrada</div>
      <div style={{ position: "absolute", left: gx - 60, top: 745, width: 520, textAlign: "center", fontSize: 30, color: V.text, fontWeight: 700 }}>
        camada oculta (~4× maior)
      </div>
      <div style={{ position: "absolute", left: rx - 150, top: 700, width: 300, textAlign: "center", fontSize: 30, color: V.text, fontWeight: 700 }}>saída</div>
      <div style={{ position: "absolute", left: 360, top: 830, width: 1200, textAlign: "center", fontSize: 28, color: V.dim, opacity: prog(frame, 130, 20), lineHeight: 1.35 }}>
        Poucos neurônios acendem por vez (ativação esparsa). Boa parte do conhecimento factual parece ficar guardada nos pesos dessas camadas.
      </div>
    </VScene>
  );
};

/* 9 — Output probabilities */
const CAND = ["Brasília", "Rio", "São Paulo", "Lisboa", "capital", "banana"];
const LOGITS = [5.4, 2.6, 2.3, 1.5, 1.0, -0.8];

export const LOutput: React.FC = () => {
  const frame = useCurrentFrame();
  const T = interpolate(frame, [0, 60, 120, 180, 240], [1, 1, 0.35, 1.8, 1], clamp);
  const ex = LOGITS.map((l) => Math.exp(l / T));
  const sum = ex.reduce((a, b) => a + b, 0);
  const probs = ex.map((e) => e / sum);
  const pick = prog(frame, 250, 16);
  const flow = [
    { icon: "layers" as IconName, t: "vetor final", s: "saída da última camada" },
    { icon: "tokens" as IconName, t: "logits", s: "uma nota por token do vocabulário" },
    { icon: "bars" as IconName, t: "softmax", s: "notas viram probabilidades" },
  ];
  return (
    <VScene badge="PASSO 07" title="Prevendo o próximo token" sub="O modelo não “sabe” a resposta: ele calcula probabilidades">
      {flow.map((f, i) => {
        const o = prog(frame, 8 + i * 14, 16);
        return (
          <div key={f.t} style={{ position: "absolute", left: 100, top: 300 + i * 150, width: 520, height: 120, borderRadius: 22, background: V.panel, border: `4px solid ${V.line}`, display: "flex", alignItems: "center", gap: 22, padding: "0 26px", boxSizing: "border-box", opacity: o, translate: `${(1 - o) * -40}px 0px` }}>
            <Icon name={f.icon} size={60} appear={8 + i * 14} />
            <div>
              <div style={{ fontSize: 34, fontWeight: 700, color: V.text }}>{f.t}</div>
              <div style={{ fontSize: 24, color: V.dim }}>{f.s}</div>
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 100, top: 780, width: 520, opacity: prog(frame, 40, 16) }}>
        <div style={{ fontSize: 30, color: V.text, fontWeight: 700 }}>
          temperatura = <span style={{ fontFamily: MONO, color: V.lime }}>{T.toFixed(2)}</span>
        </div>
        <div style={{ position: "relative", height: 10, borderRadius: 5, background: V.panel2, marginTop: 20 }}>
          <div style={{ position: "absolute", left: `${((T - 0.2) / 1.8) * 100}%`, top: -9, width: 28, height: 28, marginLeft: -14, borderRadius: 14, background: V.lime, boxShadow: `0 0 20px ${V.lime}` }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: V.dim, marginTop: 20 }}>
          <span>previsível</span>
          <span>criativo</span>
        </div>
      </div>

      {CAND.map((w, i) => {
        const o = prog(frame, 14 + i * 8, 14);
        const hero = i === 0;
        return (
          <div key={w} style={{ position: "absolute", left: 740, top: 300 + i * 104, width: 1080, height: 88, opacity: o, display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ width: 220, fontSize: 38, fontWeight: 700, color: hero ? V.lime : V.text, textAlign: "right" }}>{w}</div>
            <div style={{ flex: 1, height: 38, borderRadius: 19, background: V.panel2, overflow: "hidden" }}>
              <div style={{ width: `${probs[i] * 100}%`, height: "100%", background: V.lime, opacity: hero ? 1 : 0.55, boxShadow: hero ? `0 0 24px ${V.lime}` : undefined }} />
            </div>
            <div style={{ width: 120, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: hero ? V.lime : V.dim }}>
              {(probs[i] * 100).toFixed(1)}%
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 960, top: 940, width: 860, textAlign: "center", fontSize: 38, fontWeight: 700, color: V.lime, opacity: pick, scale: 0.9 + 0.1 * pick }}>
        token escolhido: “ Brasília”
      </div>
    </VScene>
  );
};

/* 10 — Autoregressive loop */
const GEN = ["A", "capital", "é", "Brasília", "."];

export const LLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const dash = -frame * 1.2;
  const cards = [
    { icon: "layers" as IconName, t: "KV cache", s: "guarda K e V dos tokens já vistos: só o novo é calculado" },
    { icon: "check" as IconName, t: "Fim da resposta", s: "o ciclo para quando sai o token de fim (EOS)" },
  ];
  return (
    <VScene badge="PASSO 08" title="Um token de cada vez" sub="A resposta é gerada em loop: cada token escolhido volta como entrada">
      <div style={{ position: "absolute", left: 0, width: 1920, top: 380, display: "flex", justifyContent: "center", gap: 14, alignItems: "center" }}>
        {TOK.map((t, i) => (
          <div key={i} style={{ opacity: prog(frame, 4 + i * 3, 12) }}>
            <Chip text={t} size={38} dim />
          </div>
        ))}
        {GEN.map((t, i) => {
          const p = prog(frame, 50 + i * 40, 14);
          return (
            <div key={`g${i}`} style={{ opacity: p, scale: 0.7 + 0.3 * p }}>
              <Chip text={t} size={38} hot={pulse(frame, 50 + i * 40)} />
            </div>
          );
        })}
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d="M 1700 470 C 1700 640, 220 640, 220 470" fill="none" stroke={V.lime} strokeWidth={4} strokeDasharray="4 14" strokeDashoffset={dash} strokeLinecap="round" opacity={prog(frame, 40, 20)} />
        <polygon points="220,470 206,500 234,500" fill={V.lime} opacity={prog(frame, 40, 20)} />
      </svg>
      <div style={{ position: "absolute", left: 460, width: 1000, top: 590, textAlign: "center", fontSize: 32, fontWeight: 700, color: V.lime, opacity: prog(frame, 60, 20) }}>
        repete tudo (tokenizar → atenção → camadas → probabilidades) para cada novo token
      </div>
      {cards.map((c, i) => {
        const o = prog(frame, 120 + i * 16, 16);
        return (
          <div key={c.t} style={{ position: "absolute", left: 200 + i * 790, top: 740, width: 730, height: 150, borderRadius: 24, background: V.panel, border: `4px solid ${V.line}`, display: "flex", alignItems: "center", gap: 24, padding: "0 30px", boxSizing: "border-box", opacity: o, translate: `0px ${(1 - o) * 30}px` }}>
            <Icon name={c.icon} size={64} appear={120 + i * 16} />
            <div>
              <div style={{ fontSize: 36, fontWeight: 700, color: V.text }}>{c.t}</div>
              <div style={{ fontSize: 26, color: V.dim, marginTop: 4, lineHeight: 1.3 }}>{c.s}</div>
            </div>
          </div>
        );
      })}
    </VScene>
  );
};

/* 11 — Summary */
const sum: { icon: IconName; t: string; s: string }[] = [
  { icon: "tokens", t: "Tokenizar", s: "texto vira IDs" },
  { icon: "embed", t: "Embedding", s: "IDs viram vetores + posição" },
  { icon: "nodes", t: "Atenção", s: "tokens se conectam (n²)" },
  { icon: "layers", t: "Camadas + MLP", s: "o sentido é refinado" },
  { icon: "bars", t: "Probabilidades", s: "escolhe o próximo token" },
  { icon: "loop", t: "Repetir", s: "até terminar a resposta" },
];

export const LSummary: React.FC = () => {
  const frame = useCurrentFrame();
  const end = prog(frame, 130, 24);
  return (
    <VScene badge="RESUMO" title="O caminho de uma mensagem" sub="Do texto às probabilidades, e de volta ao texto">
      {sum.map((s, i) => {
        const p = prog(frame, 14 + i * 12, 18);
        return (
          <div
            key={s.t}
            style={{
              position: "absolute",
              left: 100 + i * 290,
              top: 340,
              width: 270,
              height: 330,
              borderRadius: 26,
              background: V.panel,
              border: `4px solid ${i === 2 ? V.lime : V.line}`,
              boxShadow: i === 2 ? `0 0 36px ${V.lime}55` : undefined,
              boxSizing: "border-box",
              padding: 24,
              opacity: p,
              scale: 0.85 + 0.15 * p,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Icon name={s.icon} size={66} appear={14 + i * 12} />
              <span style={{ fontSize: 32, fontWeight: 700, color: V.lime }}>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div style={{ fontSize: 31, fontWeight: 700, color: V.text, marginTop: 22 }}>{s.t}</div>
            <div style={{ fontSize: 26, color: V.dim, marginTop: 8, lineHeight: 1.25 }}>{s.s}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, width: 1920, top: 800, textAlign: "center", fontSize: 54, fontWeight: 700, color: V.text, opacity: end, scale: 0.9 + 0.1 * end }}>
        Tudo isso <span style={{ color: V.lime }}>para cada token</span> que você lê
      </div>
    </VScene>
  );
};
