import React from "react";
import { useCurrentFrame } from "remotion";
import {
  Arrow,
  FadeWrap,
  FONT,
  MONO,
  V,
  VCaption,
  VCard,
  VPacket,
  VScene,
  prog,
  pulse,
  typed,
} from "./vkit";
import { Icon } from "./icons";

/* ---------- shared 2D "embedding space" ---------- */
const OFFS: [number, number][] = [
  [-60, -30], [40, -50], [-20, 40], [70, 20], [-80, 30], [10, -10], [50, 60],
];
const CL = [
  { name: "Esportes", fx: 0.22, fy: 0.3 },
  { name: "Culinária", fx: 0.74, fy: 0.3 },
  { name: "Finanças", fx: 0.48, fy: 0.76 },
];

const Space: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  start: number;
  dim?: boolean;
  children?: React.ReactNode;
}> = ({ x, y, w, h, start, dim, children }) => {
  const frame = useCurrentFrame();
  const box = prog(frame, start, 20);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 28,
        border: `4px solid ${V.line}`,
        background: V.panel,
        opacity: box,
        boxSizing: "border-box",
      }}
    >
      <div style={{ position: "absolute", left: 20, top: 12, fontSize: 24, color: V.dim }}>
        espaço de embeddings (2D)
      </div>
      {CL.map((c, ci) =>
        OFFS.map((o, i) => {
          const p = prog(frame, start + 14 + ci * 8 + i * 3, 12);
          return (
            <div
              key={`${ci}-${i}`}
              style={{
                position: "absolute",
                left: c.fx * w + o[0] - 8,
                top: c.fy * h + o[1] - 8,
                width: 16,
                height: 16,
                borderRadius: 8,
                background: V.lime,
                opacity: p * (dim ? 0.35 : 0.8),
                scale: p,
              }}
            />
          );
        }),
      )}
      {CL.map((c, ci) => (
        <div
          key={c.name}
          style={{
            position: "absolute",
            left: c.fx * w - 100,
            top: c.fy * h - 110,
            width: 200,
            textAlign: "center",
            fontSize: 28,
            fontWeight: 800,
            color: V.lime,
            opacity: prog(frame, start + 40 + ci * 8, 16),
          }}
        >
          {c.name}
        </div>
      ))}
      {children}
    </div>
  );
};

/* 1 — Title */
export const VTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const a = prog(frame, 6, 30);
  const b = prog(frame, 34, 30);
  const c = prog(frame, 70, 30);
  return (
    <FadeWrap>
      <div style={{ position: "absolute", width: 1920, top: 300, textAlign: "center", fontFamily: FONT }}>
        <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: 8, color: V.lime, opacity: a }}>
          IA · EMBEDDINGS · RAG
        </div>
        <div
          style={{
            fontSize: 120,
            fontWeight: 900,
            color: V.text,
            marginTop: 24,
            opacity: b,
            translate: `0px ${(1 - b) * 40}px`,
            lineHeight: 1.05,
          }}
        >
          Banco vetorial
          <br />
          dentro de uma <span style={{ color: V.lime, textShadow: `0 0 40px ${V.lime}88` }}>LLM</span>
        </div>
        <div style={{ fontSize: 44, color: V.dim, marginTop: 36, opacity: c }}>
          Como a IA “lembra” do que ela nunca aprendeu — e por que isso custa menos
        </div>
      </div>
    </FadeWrap>
  );
};

/* 2 — Problem */
const problems = [
  { icon: "frozen" as const, t: "Conhecimento congelado", s: "Só sabe o que viu até o fim do treino" },
  { icon: "ruler" as const, t: "Janela de contexto finita", s: "Não cabe a empresa inteira no prompt" },
  { icon: "lock" as const, t: "Dados privados", s: "Seus documentos nunca estiveram no treino" },
];

export const VProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const fill = prog(frame, 70, 60);
  const sol = prog(frame, 140, 20);
  return (
    <VScene badge="PROBLEMA" title="Uma LLM sozinha esquece" sub="Ela só tem o que está nos pesos e no prompt">
      <VCard x={420} y={560} w={480} h={300} icon="llm" label="LLM" sub="pesos congelados" appear={6} />
      <div style={{ position: "absolute", left: 200, top: 740, width: 440, height: 34, borderRadius: 17, border: `3px solid ${V.line}`, overflow: "hidden", opacity: prog(frame, 40, 16) }}>
        <div style={{ width: `${fill * 100}%`, height: "100%", background: V.lime }} />
      </div>
      <div style={{ position: "absolute", left: 200, top: 786, width: 440, textAlign: "center", fontSize: 26, color: V.dim, opacity: prog(frame, 40, 16) }}>
        janela de contexto: {Math.round(fill * 100)}% usada
      </div>
      {problems.map((p, i) => {
        const o = prog(frame, 30 + i * 22, 18);
        return (
          <div
            key={p.t}
            style={{
              position: "absolute",
              left: 860,
              top: 330 + i * 170,
              width: 960,
              height: 140,
              borderRadius: 24,
              background: V.panel,
              border: `4px solid ${V.line}`,
              display: "flex",
              alignItems: "center",
              gap: 28,
              padding: "0 32px",
              boxSizing: "border-box",
              opacity: o,
              translate: `${(1 - o) * 60}px 0px`,
            }}
          >
            <Icon name={p.icon} size={68} appear={30 + i * 22} />
            <div>
              <div style={{ fontSize: 40, fontWeight: 800, color: V.text }}>{p.t}</div>
              <div style={{ fontSize: 28, color: V.dim, marginTop: 4 }}>{p.s}</div>
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, width: 1920, top: 900, textAlign: "center", fontSize: 50, fontWeight: 800, color: V.lime, opacity: sol, scale: 0.9 + 0.1 * sol }}>
        Solução: uma memória externa pesquisável por significado
      </div>
    </VScene>
  );
};

/* 3 — Embeddings */
const sentences = [
  { t: "O gol saiu no fim do jogo", v: "[ 0.81, −0.12, 0.44, … ]", ci: 0 },
  { t: "Receita de bolo de cenoura", v: "[ −0.35, 0.77, 0.09, … ]", ci: 1 },
  { t: "Os juros subiram no mês", v: "[ 0.10, 0.28, −0.90, … ]", ci: 2 },
];

export const VEmbeddings: React.FC = () => {
  const frame = useCurrentFrame();
  const SX = 1000;
  const SY = 290;
  const SW = 820;
  const SH = 640;
  return (
    <VScene badge="PASSO 01" title="Embeddings" sub="O texto vira um vetor: um ponto que representa o significado">
      {sentences.map((s, i) => {
        const a = 24 + i * 56;
        const o = prog(frame, a, 18);
        return (
          <div
            key={s.t}
            style={{
              position: "absolute",
              left: 100,
              top: 310 + i * 200,
              width: 820,
              height: 170,
              borderRadius: 24,
              background: V.panel,
              border: `4px solid ${pulse(frame, a + 40) > 0.1 ? V.lime : V.line}`,
              padding: "20px 30px",
              boxSizing: "border-box",
              opacity: o,
              translate: `${(1 - o) * -50}px 0px`,
            }}
          >
            <div style={{ fontSize: 36, fontWeight: 700, color: V.text }}>“{s.t}”</div>
            <div style={{ fontFamily: MONO, fontSize: 32, color: V.lime, marginTop: 24 }}>
              {typed(s.v, frame, a + 20, 26)}
            </div>
          </div>
        );
      })}
      <Space x={SX} y={SY} w={SW} h={SH} start={8}>
        {sentences.map((s, i) => {
          const a = 24 + i * 56 + 46;
          const p = prog(frame, a, 14);
          const c = CL[s.ci];
          return (
            <div
              key={s.t}
              style={{
                position: "absolute",
                left: c.fx * SW - 17,
                top: c.fy * SH - 17,
                width: 34,
                height: 34,
                borderRadius: 17,
                background: V.white,
                boxShadow: `0 0 ${20 + pulse(frame, a) * 40}px ${V.lime}`,
                opacity: p,
                scale: p,
              }}
            />
          );
        })}
      </Space>
      <VCaption text="Textos parecidos → vetores próximos. Na prática: 768 a 3072 dimensões (aqui, 2)" y={1010} />
    </VScene>
  );
};

/* 4 — Indexing pipeline */
export const VIndexing: React.FC = () => {
  const frame = useCurrentFrame();
  const XS = [200, 620, 1040, 1520];
  const Y = 440;
  const rows = prog(frame, 120, 20);
  return (
    <VScene badge="PASSO 02" title="Indexando o conhecimento" sub="Feito uma vez: documentos viram vetores guardados no banco">
      <VCard x={XS[0]} y={Y} w={300} h={220} icon="document" label="Documentos" sub="PDF, wiki, e-mails" appear={4} active={pulse(frame, 10)} />
      <VCard x={XS[1]} y={Y} w={300} h={220} icon="scissors" label="Chunks" sub="trechos de ~500 tokens" appear={10} active={pulse(frame, 50)} />
      <VCard x={XS[2]} y={Y} w={340} h={220} icon="embed" label="Modelo de embedding" sub="texto → vetor" appear={16} active={pulse(frame, 84)} />
      <VCard x={XS[3]} y={Y} w={380} h={220} icon="database" label="Banco vetorial" sub="pgvector · Qdrant · Pinecone" appear={22} active={pulse(frame, 118)} />
      <Arrow x={410} y={Y} start={14} />
      <Arrow x={830} y={Y} start={20} />
      <Arrow x={1270} y={Y} start={26} />
      <VPacket from={[XS[0], Y - 140]} to={[XS[1], Y - 140]} start={30} dur={22} label="texto" />
      <VPacket from={[XS[1], Y - 140]} to={[XS[2], Y - 140]} start={62} dur={22} label="chunk" />
      <VPacket from={[XS[2], Y - 140]} to={[XS[3], Y - 140]} start={96} dur={22} label="[0.12, −0.8, …]" />
      <div
        style={{
          position: "absolute",
          left: 260,
          top: 640,
          width: 1400,
          borderRadius: 24,
          border: `4px solid ${V.line}`,
          background: V.panel,
          overflow: "hidden",
          opacity: rows,
          fontFamily: MONO,
          fontSize: 28,
        }}
      >
        <div style={{ display: "flex", background: V.panel2, color: V.lime, fontWeight: 800, padding: "14px 28px" }}>
          <span style={{ width: 120 }}>id</span>
          <span style={{ width: 520 }}>vetor</span>
          <span style={{ flex: 1 }}>texto original + metadados</span>
        </div>
        {[
          ["001", "[0.12, −0.83, 0.45, …]", "Bolo de cenoura: bata os ovos…"],
          ["002", "[−0.35, 0.77, 0.09, …]", "Massa aerada: não abra o forno…"],
          ["003", "[0.58, 0.21, −0.40, …]", "Política de reembolso (RH, v3)"],
        ].map((r, i) => (
          <div
            key={r[0]}
            style={{
              display: "flex",
              padding: "14px 28px",
              color: V.text,
              opacity: prog(frame, 130 + i * 12, 12),
              borderTop: `2px solid ${V.line}`,
            }}
          >
            <span style={{ width: 120, color: V.dim }}>{r[0]}</span>
            <span style={{ width: 520, color: V.lime }}>{r[1]}</span>
            <span style={{ flex: 1, fontFamily: FONT, fontSize: 28 }}>{r[2]}</span>
          </div>
        ))}
      </div>
    </VScene>
  );
};

/* 5 — Search */
export const VSearch: React.FC = () => {
  const frame = useCurrentFrame();
  const SX = 100;
  const SY = 290;
  const SW = 860;
  const SH = 660;
  const q: [number, number] = [CL[1].fx * SW - 10, CL[1].fy * SH + 22];
  const near = OFFS.map((o, i) => ({
    i,
    p: [CL[1].fx * SW + o[0], CL[1].fy * SH + o[1]] as [number, number],
  }))
    .map((n) => ({ ...n, d: Math.hypot(n.p[0] - q[0], n.p[1] - q[1]) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 3);
  const scores = [0.93, 0.89, 0.84];
  const names = ["Bolo de cenoura fofinho", "Massa aerada: não abra o forno", "Forno pré-aquecido a 180 °C"];
  const qp = prog(frame, 40, 16);
  const lines = prog(frame, 80, 24);
  return (
    <VScene badge="PASSO 03" title="Busca por similaridade" sub="A pergunta também vira vetor — e procuramos os vizinhos mais próximos">
      <Space x={SX} y={SY} w={SW} h={SH} start={4} dim>
        <svg width={SW} height={SH} style={{ position: "absolute", left: 0, top: 0 }}>
          {near.map((n, k) => (
            <line
              key={k}
              x1={q[0]}
              y1={q[1]}
              x2={q[0] + (n.p[0] - q[0]) * lines}
              y2={q[1] + (n.p[1] - q[1]) * lines}
              stroke={V.lime}
              strokeWidth={4}
              strokeDasharray="2 10"
              strokeLinecap="round"
            />
          ))}
        </svg>
        {near.map((n, k) => (
          <div
            key={k}
            style={{
              position: "absolute",
              left: n.p[0] - 13,
              top: n.p[1] - 13,
              width: 26,
              height: 26,
              borderRadius: 13,
              background: V.lime,
              boxShadow: `0 0 ${lines * 28}px ${V.lime}`,
              opacity: lines > 0 ? 1 : 0,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: q[0] - 18,
            top: q[1] - 18,
            width: 36,
            height: 36,
            borderRadius: 18,
            background: V.white,
            boxShadow: `0 0 ${30 + pulse(frame, 44) * 40}px ${V.white}`,
            opacity: qp,
            scale: qp,
          }}
        />
        <div style={{ position: "absolute", left: q[0] + 26, top: q[1] + 10, fontSize: 26, fontWeight: 800, color: V.white, opacity: qp }}>
          pergunta
        </div>
      </Space>

      <div
        style={{
          position: "absolute",
          left: 1020,
          top: 290,
          width: 800,
          borderRadius: 24,
          background: V.panel,
          border: `4px solid ${V.line}`,
          padding: "20px 28px",
          boxSizing: "border-box",
          opacity: prog(frame, 20, 16),
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 700, display: "flex", alignItems: "center", gap: 14 }}><Icon name="search" size={40} appear={22} />“como fazer bolo fofinho?”</div>
        <div style={{ fontFamily: MONO, fontSize: 28, color: V.lime, marginTop: 14 }}>
          {typed("→ [ −0.31, 0.74, 0.12, … ]", frame, 30, 24)}
        </div>
      </div>
      <div style={{ position: "absolute", left: 1020, top: 470, fontSize: 32, fontWeight: 800, color: V.dim, opacity: prog(frame, 96, 14) }}>
        Top-3 por similaridade do cosseno
      </div>
      {scores.map((s, k) => {
        const o = prog(frame, 104 + k * 18, 16);
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              left: 1020,
              top: 530 + k * 118,
              width: 800,
              height: 98,
              borderRadius: 20,
              background: V.panel,
              border: `4px solid ${k === 0 ? V.lime : V.line}`,
              padding: "12px 24px",
              boxSizing: "border-box",
              opacity: o,
              translate: `${(1 - o) * 50}px 0px`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
              <span style={{ color: V.text }}>{names[k]}</span>
              <span style={{ fontFamily: MONO, color: V.lime, fontWeight: 800 }}>{s.toFixed(2)}</span>
            </div>
            <div style={{ height: 14, borderRadius: 7, background: V.panel2, marginTop: 12, overflow: "hidden" }}>
              <div style={{ width: `${s * 100 * prog(frame, 112 + k * 18, 24)}%`, height: "100%", background: V.lime }} />
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1020, top: 900, width: 800, fontSize: 26, color: V.dim, lineHeight: 1.35, opacity: prog(frame, 170, 16) }}>
        Índices ANN (como HNSW) evitam comparar com todos os milhões de vetores.
      </div>
    </VScene>
  );
};

/* 6 — RAG */
export const VRag: React.FC = () => {
  const frame = useCurrentFrame();
  const XS = [190, 560, 960, 1360, 1730];
  const Y = 390;
  const lines: { t: string; c?: string; s: number }[] = [
    { t: "Contexto recuperado:", c: V.lime, s: 90 },
    { t: "• Bolo de cenoura fofinho: bata os ovos…", s: 104 },
    { t: "• Massa aerada: não abra o forno antes…", s: 120 },
    { t: "Pergunta: como fazer bolo fofinho?", c: V.white, s: 138 },
  ];
  return (
    <VScene badge="PASSO 04" title="RAG: gerar com contexto" sub="Os trechos achados entram no prompt, e a LLM responde com base neles">
      <VCard x={XS[0]} y={Y} w={260} h={190} icon="question" label="Pergunta" appear={4} active={pulse(frame, 4)} />
      <VCard x={XS[1]} y={Y} w={280} h={190} icon="database" label="Banco vetorial" sub="top-k" appear={8} active={pulse(frame, 50)} />
      <VCard x={XS[2]} y={Y} w={280} h={190} icon="prompt" label="Prompt" sub="pergunta + trechos" appear={12} active={pulse(frame, 90)} />
      <VCard x={XS[3]} y={Y} w={260} h={190} icon="llm" label="LLM" appear={16} active={pulse(frame, 130)} />
      <VCard x={XS[4]} y={Y} w={260} h={190} icon="check" label="Resposta" sub="com fontes" appear={20} active={pulse(frame, 168)} />
      {[0, 1, 2, 3].map((i) => (
        <Arrow key={i} x={(XS[i] + XS[i + 1]) / 2} y={Y} start={24 + i * 4} />
      ))}
      <VPacket from={[XS[0], Y - 120]} to={[XS[1], Y - 120]} start={26} dur={22} label="vetor" />
      <VPacket from={[XS[1], Y - 120]} to={[XS[2], Y - 120]} start={62} dur={26} label="3 trechos" />
      <VPacket from={[XS[2], Y - 120]} to={[XS[3], Y - 120]} start={102} dur={26} label="prompt" />
      <VPacket from={[XS[3], Y - 120]} to={[XS[4], Y - 120]} start={140} dur={26} label="texto" />
      <div
        style={{
          position: "absolute",
          left: 460,
          top: 590,
          width: 1000,
          borderRadius: 24,
          background: "#070b06",
          border: `4px solid ${V.line}`,
          padding: "24px 36px",
          boxSizing: "border-box",
          opacity: prog(frame, 80, 16),
        }}
      >
        {lines.map((l) => (
          <div key={l.t} style={{ fontFamily: MONO, fontSize: 30, height: 56, color: l.c ?? V.text }}>
            {typed(l.t, frame, l.s, 16)}
          </div>
        ))}
      </div>
      <VCaption text="Menos alucinação, dados sempre atuais, sem retreinar o modelo" y={1010} />
    </VScene>
  );
};
