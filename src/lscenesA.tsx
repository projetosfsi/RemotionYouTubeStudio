import React from "react";
import { useCurrentFrame } from "remotion";
import { Icon } from "./icons";
import { Chip, Orb, TOK, TOK_IDS, colX, hash } from "./lkit";
import {
  FadeWrap,
  FONT,
  MONO,
  V,
  VCaption,
  VPacket,
  VScene,
  prog,
  pulse,
  typed,
} from "./vkit";

/* 1 — Title */
export const LTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const a = prog(frame, 6, 30);
  const b = prog(frame, 30, 30);
  const c = prog(frame, 66, 30);
  return (
    <FadeWrap>
      <div style={{ position: "absolute", left: 560, top: 120, opacity: 0.5 * a }}>
        <Orb size={800} />
      </div>
      <div style={{ position: "absolute", width: 1920, top: 330, textAlign: "center", fontFamily: FONT }}>
        <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: 8, color: V.lime, opacity: a }}>
          TRANSFORMERS · ATENÇÃO · TOKENS
        </div>
        <div style={{ fontSize: 120, fontWeight: 700, color: V.text, marginTop: 24, opacity: b, translate: `0px ${(1 - b) * 40}px`, lineHeight: 1.05 }}>
          Dentro do <span style={{ color: V.lime, textShadow: `0 0 40px ${V.lime}88` }}>cérebro</span>
          <br />
          de uma LLM
        </div>
        <div style={{ fontSize: 44, color: V.dim, marginTop: 36, opacity: c }}>
          O que acontece quando você aperta “Enviar”
        </div>
      </div>
    </FadeWrap>
  );
};

/* 2 — The message */
export const LPrompt: React.FC = () => {
  const frame = useCurrentFrame();
  const panel = prog(frame, 4, 24);
  const shown = typed("Qual é a capital do Brasil?", frame, 24, 56);
  const sent = prog(frame, 92, 10);
  const energy = pulse(frame, 130) + prog(frame, 130, 40) * 0.4;
  return (
    <VScene badge="PASSO 01" title="A mensagem chega" sub="Texto puro entra por um lado; precisa virar números para o modelo entender">
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 330,
          width: 900,
          height: 440,
          borderRadius: 28,
          background: V.panel,
          border: `4px solid ${V.line}`,
          opacity: panel,
          padding: 30,
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 26, color: V.dim, marginBottom: 24 }}>chat</div>
        <div
          style={{
            marginLeft: "auto",
            width: "fit-content",
            maxWidth: 760,
            padding: "20px 30px",
            borderRadius: 24,
            background: V.panel2,
            border: `3px solid ${V.lime3}`,
            fontSize: 42,
            minWidth: 120,
            minHeight: 80,
          }}
        >
          {shown}
          <span style={{ opacity: Math.floor(frame / 14) % 2 === 0 ? 1 : 0, color: V.lime }}>▍</span>
        </div>
        <div style={{ position: "absolute", right: 30, bottom: 28, display: "flex", alignItems: "center", gap: 14, padding: "10px 24px", borderRadius: 999, background: V.lime, color: V.bg, fontWeight: 700, fontSize: 30, scale: 1 + sent * 0.08 }}>
          Enviar <Icon name="send" size={34} color={V.bg} appear={70} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 1100, top: 300, opacity: prog(frame, 20, 24) }}>
        <Orb size={640} energy={energy} />
      </div>
      <div style={{ position: "absolute", left: 1100 + 320 - 120, top: 590, width: 240, textAlign: "center", fontSize: 40, fontWeight: 700, color: V.lime, opacity: prog(frame, 40, 20), textShadow: `0 0 20px ${V.bg}` }}>
        LLM
      </div>
      <VPacket from={[1000, 560]} to={[1260, 560]} start={104} dur={30} label="mensagem" />
      <VCaption text="Dentro do modelo não há letras nem palavras: só números" />
    </VScene>
  );
};

/* 3 — Tokenization */
export const LTokens: React.FC = () => {
  const frame = useCurrentFrame();
  const split = prog(frame, 40, 30);
  const gap = split * 20;
  const rare = prog(frame, 140, 20);
  const rsplit = prog(frame, 170, 30);
  const parts = ["inter", "nacional", "ização"];
  return (
    <VScene badge="PASSO 02" title="Tokenização" sub="O texto é cortado em pedaços (tokens) e cada pedaço vira um número">
      <div style={{ position: "absolute", top: 330, left: 0, width: 1920, display: "flex", justifyContent: "center", gap }}>
        {TOK.map((t, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <span
              style={{
                fontSize: 56,
                fontWeight: 700,
                padding: "8px 20px",
                borderRadius: 14,
                border: `3px solid ${split > 0.02 ? V.lime : "transparent"}`,
                background: split > 0.02 ? V.panel : "transparent",
                color: V.text,
                boxShadow: `0 0 ${pulse(frame, 40 + i * 4) * 30}px ${V.lime}88`,
              }}
            >
              {t}
            </span>
            <span style={{ fontFamily: MONO, fontSize: 34, color: V.lime, opacity: prog(frame, 76 + i * 8, 14) }}>
              {TOK_IDS[i]}
            </span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, width: 1920, top: 540, textAlign: "center", fontSize: 28, color: V.dim, opacity: prog(frame, 100, 16) }}>
        IDs ilustrativos: cada ID aponta para uma linha da tabela de vocabulário (dezenas de milhares de tokens)
      </div>

      <div style={{ position: "absolute", left: 0, width: 1920, top: 660, textAlign: "center", fontSize: 34, color: V.dim, opacity: rare }}>
        Palavras raras ou longas viram vários pedaços:
      </div>
      <div style={{ position: "absolute", top: 730, left: 0, width: 1920, display: "flex", justifyContent: "center", gap: rsplit * 16, opacity: rare }}>
        {parts.map((p, i) => (
          <span
            key={p}
            style={{
              fontSize: 64,
              fontWeight: 700,
              padding: "6px 20px",
              borderRadius: 14,
              border: `3px solid ${rsplit > 0.02 ? V.lime : "transparent"}`,
              background: rsplit > 0.02 ? V.panel : "transparent",
              color: rsplit > 0.02 && i === 1 ? V.lime : V.text,
            }}
          >
            {p}
          </span>
        ))}
      </div>
      <VCaption text="Tokens não são exatamente palavras: podem ser sílabas, símbolos ou espaços" />
    </VScene>
  );
};

/* 4 — Embeddings + position */
const ROWS = 12;
export const LEmbed: React.FC = () => {
  const frame = useCurrentFrame();
  const posAmt = prog(frame, 120, 40);
  const wave = prog(frame, 112, 20);
  const W = 1600;
  const wavePath = Array.from({ length: 81 }, (_, k) => {
    const x = 160 + (W * k) / 80;
    const y = 300 + Math.sin(k / 5) * 16;
    return `${k === 0 ? "M" : "L"}${x},${y}`;
  }).join(" ");
  return (
    <VScene badge="PASSO 03" title="Embeddings + posição" sub="Cada token vira um vetor de números; a posição na frase também é somada">
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={wavePath} fill="none" stroke={V.lime} strokeWidth={3} opacity={wave * 0.8} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: 160, top: 258, fontSize: 26, color: V.lime, fontWeight: 700, opacity: wave }}>
        + codificação de posição
      </div>
      {TOK.map((t, i) => {
        const start = 18 + i * 9;
        return (
          <div key={i} style={{ position: "absolute", left: colX(i) - 60, top: 350 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {Array.from({ length: ROWS }, (_, r) => {
                const on = prog(frame, start + r * 2, 10);
                const base = hash(i * 13 + r, 5);
                const posv = Math.sin(i * 0.9 + r * 0.55) * 0.3 * posAmt;
                const v = Math.max(0.05, Math.min(1, base + posv));
                return (
                  <div key={r} style={{ width: 120, height: 28, borderRadius: 6, background: V.lime, opacity: on * (0.1 + 0.9 * v) }} />
                );
              })}
            </div>
            <div style={{ textAlign: "center", marginTop: 18, fontSize: 40, fontWeight: 700, color: V.text, opacity: prog(frame, start, 14) }}>
              {t}
            </div>
            <div style={{ textAlign: "center", fontFamily: MONO, fontSize: 26, color: V.dim, opacity: prog(frame, start, 14) }}>
              ID {TOK_IDS[i]}
            </div>
          </div>
        );
      })}
      <VCaption text="Cada token vira milhares de números (aqui, 12): é nesse espaço que o significado vive" />
    </VScene>
  );
};

/* 5 — Self-attention */
const QW = [0.05, 0.04, 0.03, 0.36, 0.05, 0.44, 0.03];
const ROWY = 800;

export const LAttention: React.FC = () => {
  const frame = useCurrentFrame();
  const qkv = [
    { k: "Q", t: "Query", s: "o que busco?" },
    { k: "K", t: "Key", s: "o que eu ofereço?" },
    { k: "V", t: "Value", s: "o que eu entrego" },
  ];
  const qi = 6;
  return (
    <VScene badge="PASSO 04" title="Atenção" sub="Cada token olha para os anteriores e decide quais importam">
      {qkv.map((q, i) => {
        const o = prog(frame, 14 + i * 12, 16);
        return (
          <div
            key={q.k}
            style={{
              position: "absolute",
              left: 100 + i * 300,
              top: 280,
              width: 280,
              height: 130,
              borderRadius: 22,
              background: V.panel,
              border: `4px solid ${V.line}`,
              padding: "14px 20px",
              boxSizing: "border-box",
              opacity: o,
              translate: `0px ${(1 - o) * 20}px`,
            }}
          >
            <div style={{ fontSize: 36, fontWeight: 700, color: V.lime }}>
              {q.k} <span style={{ color: V.text, fontSize: 28 }}>{q.t}</span>
            </div>
            <div style={{ fontSize: 24, color: V.dim, marginTop: 6 }}>{q.s}</div>
          </div>
        );
      })}

      {[0, 1, 2, 3].map((h) => {
        const o = prog(frame, 170 + h * 10, 16);
        return (
          <div key={h} style={{ position: "absolute", left: 1090 + h * 190, top: 280, opacity: o }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 16px)", gap: 3 }}>
              {Array.from({ length: 49 }, (_, n) => {
                const r = Math.floor(n / 7);
                const c = n % 7;
                const v = c <= r ? Math.min(1, hash(r * 7 + c, 30 + h) * 0.9 + (c === r ? 0.2 : 0)) : 0;
                return (
                  <div key={n} style={{ width: 16, height: 16, borderRadius: 3, background: c <= r ? V.lime : "transparent", opacity: c <= r ? 0.12 + 0.88 * v : 1, border: c > r ? `1px solid ${V.line}` : undefined, boxSizing: "border-box" }} />
                );
              })}
            </div>
            <div style={{ fontSize: 24, color: V.dim, marginTop: 8, textAlign: "center", width: 130 }}>cabeça {h + 1}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1090, top: 450, width: 760, fontSize: 26, color: V.dim, opacity: prog(frame, 200, 16) }}>
        Várias cabeças, várias relações ao mesmo tempo
      </div>

      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {QW.map((w, j) => {
          if (j === qi) return null;
          const x1 = colX(qi);
          const x2 = colX(j);
          const h = 90 + (qi - j) * 38;
          const p = prog(frame, 60 + j * 8, 26);
          return (
            <path
              key={j}
              d={`M ${x1} ${ROWY - 40} C ${x1} ${ROWY - 40 - h}, ${x2} ${ROWY - 40 - h}, ${x2} ${ROWY - 40}`}
              fill="none"
              stroke={V.lime}
              strokeWidth={2 + w * 18}
              strokeLinecap="round"
              opacity={0.25 + w * 1.4}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - p}
            />
          );
        })}
      </svg>
      {QW.map((w, j) => {
        if (j === qi || w < 0.2) return null;
        return (
          <div key={j} style={{ position: "absolute", left: colX(j) - 50, top: ROWY + 70, width: 100, textAlign: "center", fontFamily: MONO, fontSize: 32, fontWeight: 700, color: V.lime, opacity: prog(frame, 100, 16) }}>
            {Math.round(w * 100)}%
          </div>
        );
      })}
      {TOK.map((t, j) => (
        <div key={j} style={{ position: "absolute", left: colX(j) - 100, top: ROWY - 10, width: 200, textAlign: "center", opacity: prog(frame, 6 + j * 4, 14) }}>
          <Chip text={t} size={40} hot={j === qi ? 1 : QW[j] > 0.2 ? prog(frame, 100, 20) : 0} />
        </div>
      ))}
      <div style={{ position: "absolute", left: colX(qi) - 100, top: ROWY + 70, width: 200, textAlign: "center", fontSize: 24, color: V.lime, fontWeight: 700, opacity: prog(frame, 40, 14) }}>
        token atual
      </div>
      <VCaption text="“?” presta atenção em “capital” e “Brasil”: é assim que as palavras se conectam" />
    </VScene>
  );
};
