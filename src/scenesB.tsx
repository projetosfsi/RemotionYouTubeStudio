import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  C,
  Caption,
  CodeBlock,
  MONO,
  NodeCard,
  Packet,
  Scene,
  prog,
  pulse,
} from "./kit";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* 7 — HTTP request */
export const Request: React.FC = () => {
  return (
    <Scene badge="PASSO 06" title="Requisição HTTP" sub="Agora sim: o navegador pede a página" color={C.blue}>
      <NodeCard x={330} y={360} w={300} h={150} icon="🧭" label="Navegador" color={C.blue} appear={2} active={pulse(useCurrentFrame(), 4)} />
      <NodeCard x={1590} y={360} w={300} h={150} icon="🖥️" label="Servidor" color={C.green} appear={4} active={pulse(useCurrentFrame(), 150)} />
      <Packet from={[330, 360]} to={[1590, 360]} start={125} dur={30} label="GET /produtos?id=42" color={C.blue} />
      <CodeBlock
        x={260}
        y={470}
        w={1400}
        title="Requisição (texto enviado pelo navegador)"
        accent={C.blue}
        lines={[
          { text: "GET /produtos?id=42 HTTP/2", color: C.green, note: "← método + caminho + versão", start: 10 },
          { text: "Host: www.exemplo.com.br", color: C.cyan, note: "← qual site (vários por IP)", start: 28 },
          { text: "User-Agent: Chrome/140", note: "← quem está pedindo", start: 46 },
          { text: "Accept: text/html", note: "← que tipo de conteúdo aceito", start: 64 },
          { text: "Accept-Language: pt-BR", note: "← idioma preferido", start: 82 },
          { text: "Cookie: sessao=abc123", color: C.orange, note: "← identifica você", start: 100 },
        ]}
      />
    </Scene>
  );
};

/* 8 — Server side */
const NX = [180, 492, 804, 1116, 1428, 1740];
const nodes = [
  { icon: "🛡️", label: "CDN / Firewall", color: C.red, cap: "Barra ataques e entrega arquivos estáticos do cache" },
  { icon: "⚖️", label: "Load balancer", color: C.yellow, cap: "Escolhe qual servidor está livre" },
  { icon: "🌐", label: "Servidor web", color: C.green, cap: "Nginx/Apache recebe o pedido HTTP" },
  { icon: "⚙️", label: "Aplicação", color: C.blue, cap: "Roda o código: login, preços, regras" },
  { icon: "⚡", label: "Cache", color: C.orange, cap: "Redis: tem a resposta pronta?" },
  { icon: "🗄️", label: "Banco de dados", color: C.purple, cap: "Busca o produto id=42" },
];
const arrive = (i: number) => 36 + i * 32;

export const Server: React.FC = () => {
  const frame = useCurrentFrame();
  const FY = 400;
  const RY = 720;
  const ret = prog(frame, 212, 14);
  return (
    <Scene badge="PASSO 07" title="Dentro do servidor" sub="O pedido atravessa várias camadas até virar uma resposta" color={C.green}>
      {nodes.map((n, i) => {
        const on = frame >= arrive(i) ? 1 : 0;
        return (
          <React.Fragment key={n.label}>
            <NodeCard x={NX[i]} y={560} w={250} h={220} icon={n.icon} label={n.label} color={n.color} appear={4 + i * 4} active={pulse(frame, arrive(i)) + (frame > 212 + i * 8 && frame < 232 + i * 8 ? 0.5 : 0)} />
            <div
              style={{
                position: "absolute",
                left: NX[i] - 140,
                top: 790,
                width: 280,
                textAlign: "center",
                fontSize: 26,
                lineHeight: 1.3,
                color: C.dim,
                opacity: on ? 1 : 0.15,
              }}
            >
              {n.cap}
            </div>
          </React.Fragment>
        );
      })}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={40} y1={FY} x2={1840} y2={FY} stroke={C.line} strokeWidth={4} strokeDasharray="4 12" />
        <line x1={40} y1={RY} x2={1840} y2={RY} stroke={C.line} strokeWidth={4} strokeDasharray="4 12" />
      </svg>
      <div style={{ position: "absolute", left: 40, top: FY - 56, fontSize: 24, color: C.dim }}>pedido →</div>
      <div style={{ position: "absolute", right: 40, top: RY + 20, fontSize: 24, color: C.dim, opacity: ret }}>← resposta</div>
      <Packet from={[40, FY]} to={[NX[0], FY]} start={arrive(0) - 26} dur={26} label="GET /produtos" color={C.blue} />
      {NX.slice(1).map((x, i) => (
        <Packet key={i} from={[NX[i], FY]} to={[x, FY]} start={arrive(i + 1) - 24} dur={24} label="GET /produtos" color={C.blue} />
      ))}
      <Packet from={[NX[5], RY]} to={[40, RY]} start={214} dur={58} label="200 OK · HTML" color={C.green} />
      <Caption text="Em milissegundos, o servidor monta a página dinamicamente" y={1010} color={C.green} />
    </Scene>
  );
};

/* 9 — HTTP response */
const codes = [
  { code: "200", text: "OK — deu certo", color: C.green },
  { code: "301", text: "Redirecionado", color: C.yellow },
  { code: "404", text: "Não encontrado", color: C.orange },
  { code: "500", text: "Erro no servidor", color: C.red },
];

export const Response: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Scene badge="PASSO 08" title="Resposta HTTP" sub="Status, cabeçalhos e o HTML da página" color={C.green}>
      <CodeBlock
        x={100}
        y={320}
        w={1130}
        title="Resposta do servidor"
        accent={C.green}
        lineH={58}
        fontSize={31}
        lines={[
          { text: "HTTP/2 200 OK", color: C.green, start: 8 },
          { text: "Content-Type: text/html; charset=utf-8", start: 24 },
          { text: "Content-Length: 48213", start: 40 },
          { text: "Cache-Control: max-age=3600", start: 56 },
          { text: "Set-Cookie: sessao=abc123; Secure", color: C.orange, start: 72 },
          { text: "", start: 80 },
          { text: "<!DOCTYPE html>", color: C.pink, start: 92 },
          { text: '<html lang="pt-BR">', color: C.pink, start: 104 },
          { text: "  <head>…</head>", color: C.purple, start: 116 },
          { text: "  <body>…</body>", color: C.cyan, start: 128 },
        ]}
      />
      <div style={{ position: "absolute", left: 1300, top: 330, fontSize: 36, fontWeight: 800, color: C.dim, opacity: prog(frame, 20, 15) }}>
        Códigos de status
      </div>
      {codes.map((c, i) => {
        const p = prog(frame, 30 + i * 18, 16);
        const hi = i === 0 ? pulse(frame, 60) : 0;
        return (
          <div
            key={c.code}
            style={{
              position: "absolute",
              left: 1300,
              top: 400 + i * 130,
              width: 520,
              height: 100,
              borderRadius: 22,
              background: C.panel,
              border: `4px solid ${i === 0 ? c.color : C.line}`,
              boxShadow: `0 0 ${hi * 60}px ${c.color}88`,
              display: "flex",
              alignItems: "center",
              gap: 24,
              padding: "0 28px",
              opacity: p,
              translate: `${(1 - p) * 50}px 0px`,
              boxSizing: "border-box",
            }}
          >
            <span style={{ fontFamily: MONO, fontSize: 48, fontWeight: 800, color: c.color }}>{c.code}</span>
            <span style={{ fontSize: 30 }}>{c.text}</span>
          </div>
        );
      })}
    </Scene>
  );
};

/* 10 — Rendering */
const stages = [
  { n: "HTML → DOM", s: "Árvore de elementos", c: C.pink },
  { n: "CSS → CSSOM", s: "Árvore de estilos", c: C.purple },
  { n: "Render tree", s: "O que é visível", c: C.blue },
  { n: "Layout", s: "Tamanho e posição", c: C.cyan },
  { n: "Paint", s: "Pinta os pixels", c: C.green },
  { n: "Composite", s: "Camadas na GPU", c: C.yellow },
];
const subs = ["style.css", "app.js", "logo.png", "fonte.woff2", "api/dados.json"];

export const Render: React.FC = () => {
  const frame = useCurrentFrame();
  const reveal = (s: number) => prog(frame, s, 24);
  const blur = interpolate(frame, [150, 215], [14, 0], clamp);
  const done = prog(frame, 232, 18);
  return (
    <Scene badge="PASSO 09" title="Renderização" sub="O navegador transforma código em pixels" color={C.pink}>
      {stages.map((s, i) => {
        const p = prog(frame, 14 + i * 24, 18);
        return (
          <React.Fragment key={s.n}>
            <div
              style={{
                position: "absolute",
                left: 70 + i * 298,
                top: 300,
                width: 262,
                height: 150,
                borderRadius: 22,
                background: C.panel,
                border: `4px solid ${s.c}`,
                boxSizing: "border-box",
                padding: 16,
                textAlign: "center",
                opacity: p,
                translate: `0px ${(1 - p) * 30}px`,
                boxShadow: `0 0 ${pulse(frame, 20 + i * 24) * 50}px ${s.c}88`,
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 800, color: s.c }}>{s.n}</div>
              <div style={{ fontSize: 24, color: C.dim, marginTop: 8 }}>{s.s}</div>
            </div>
            {i < 5 ? (
              <div style={{ position: "absolute", left: 70 + i * 298 + 262, top: 350, width: 36, textAlign: "center", fontSize: 36, color: C.dim, opacity: p }}>
                ›
              </div>
            ) : null}
          </React.Fragment>
        );
      })}

      {/* mini browser */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 510,
          width: 900,
          height: 480,
          borderRadius: 24,
          background: C.panel,
          border: `4px solid ${C.line}`,
          overflow: "hidden",
          opacity: reveal(10),
        }}
      >
        <div style={{ height: 50, background: C.panel2, display: "flex", alignItems: "center", gap: 10, padding: "0 20px", fontFamily: MONO, fontSize: 22, color: C.dim }}>
          🔒 www.exemplo.com.br/produtos?id=42
        </div>
        <div style={{ padding: 24, filter: `blur(${blur}px)` }}>
          <div style={{ height: 50, borderRadius: 12, background: C.blue, opacity: frame > 150 ? 1 : 0 }} />
          <div style={{ height: 120, marginTop: 16, borderRadius: 16, background: `linear-gradient(90deg, ${C.purple}, ${C.pink})`, opacity: frame > 160 ? 1 : 0 }} />
          <div style={{ display: "flex", gap: 16, marginTop: 16, opacity: frame > 175 ? 1 : 0 }}>
            {[0, 1, 2].map((k) => (
              <div key={k} style={{ flex: 1, height: 110, borderRadius: 14, background: C.panel2, border: `3px solid ${C.line}` }} />
            ))}
          </div>
          <div style={{ height: 16, width: "70%", marginTop: 22, borderRadius: 8, background: C.line, opacity: frame > 190 ? 1 : 0 }} />
          <div style={{ height: 16, width: "50%", marginTop: 12, borderRadius: 8, background: C.line, opacity: frame > 195 ? 1 : 0 }} />
          <div style={{ marginTop: 18, width: 220, height: 50, borderRadius: 25, background: C.green, opacity: frame > 205 ? 1 : 0 }} />
        </div>
      </div>

      {/* subresources */}
      <div style={{ position: "absolute", left: 1090, top: 510, fontSize: 34, fontWeight: 800, color: C.dim, opacity: reveal(50) }}>
        Novos pedidos em paralelo
      </div>
      {subs.map((s, i) => {
        const p = prog(frame, 66 + i * 14, 14);
        const ok = prog(frame, 100 + i * 14, 8);
        return (
          <div
            key={s}
            style={{
              position: "absolute",
              left: 1090,
              top: 570 + i * 74,
              width: 730,
              height: 60,
              borderRadius: 16,
              background: C.panel,
              border: `3px solid ${C.line}`,
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              padding: "0 20px",
              gap: 16,
              fontFamily: MONO,
              fontSize: 28,
              opacity: p,
              translate: `${(1 - p) * 40}px 0px`,
            }}
          >
            <span style={{ color: C.blue, fontWeight: 800 }}>GET</span>
            <span style={{ flex: 1 }}>{s}</span>
            <span style={{ color: C.green, opacity: ok }}>✓</span>
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 1090,
          top: 950,
          width: 730,
          textAlign: "center",
          padding: "12px 0",
          borderRadius: 999,
          background: C.green,
          color: C.bg,
          fontSize: 32,
          fontWeight: 800,
          opacity: done,
          scale: 0.85 + 0.15 * done,
        }}
      >
        ✓ Página pronta! JavaScript assume o controle
      </div>
    </Scene>
  );
};

/* 11 — Recap */
const recap = [
  { icon: "⌨️", n: "URL", t: "dividida em partes" },
  { icon: "🧠", n: "Caches", t: "instantâneo" },
  { icon: "🔎", n: "DNS", t: "~20–120 ms" },
  { icon: "🤝", n: "TCP", t: "1 viagem (RTT)" },
  { icon: "🔒", n: "TLS", t: "1 RTT no TLS 1.3" },
  { icon: "📨", n: "HTTP", t: "pedido enviado" },
  { icon: "🖥️", n: "Servidor", t: "~50–500 ms" },
  { icon: "🎨", n: "Renderização", t: "~100 ms+" },
];

export const Recap: React.FC = () => {
  const frame = useCurrentFrame();
  const end = prog(frame, 150, 24);
  return (
    <Scene badge="RESUMO" title="A jornada completa" sub="Tempos típicos aproximados de cada etapa" color={C.yellow}>
      {recap.map((r, i) => {
        const p = prog(frame, 14 + i * 14, 18);
        const col = i % 4;
        const row = Math.floor(i / 4);
        return (
          <div
            key={r.n}
            style={{
              position: "absolute",
              left: 80 + col * 448,
              top: 330 + row * 250,
              width: 410,
              height: 215,
              borderRadius: 26,
              background: C.panel,
              border: `4px solid ${C.line}`,
              boxSizing: "border-box",
              padding: "20px 26px",
              opacity: p,
              scale: 0.85 + 0.15 * p,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 60 }}>{r.icon}</span>
              <span style={{ fontSize: 32, fontWeight: 800, color: C.yellow }}>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div style={{ fontSize: 38, fontWeight: 800, marginTop: 8 }}>{r.n}</div>
            <div style={{ fontSize: 28, color: C.dim, marginTop: 4 }}>{r.t}</div>
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1920,
          top: 880,
          textAlign: "center",
          fontSize: 56,
          fontWeight: 800,
          opacity: end,
          scale: 0.9 + 0.1 * end,
        }}
      >
        Tudo isso em <span style={{ color: C.green }}>menos de 1 segundo</span> ⚡
      </div>
    </Scene>
  );
};
