import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  C,
  Caption,
  FadeWrap,
  MONO,
  NodeCard,
  Packet,
  Scene,
  SeqDiagram,
  Wires,
  prog,
  pulse,
  typed,
} from "./kit";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const URL_TEXT = "https://www.exemplo.com.br/produtos?id=42";

/* 1 — Intro: typing the URL */
export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const win = prog(frame, 0, 26);
  const title = prog(frame, 4, 26);
  const shown = typed(URL_TEXT, frame, 40, 90);
  const caret = Math.floor(frame / 14) % 2 === 0;
  const enter = prog(frame, 138, 10);
  const spin = interpolate(frame, [146, 190], [0, 1], clamp);
  return (
    <FadeWrap>
      <div
        style={{
          position: "absolute",
          width: 1920,
          top: 90,
          textAlign: "center",
          fontSize: 76,
          fontWeight: 800,
          opacity: title,
          translate: `0px ${(1 - title) * -30}px`,
        }}
      >
        O que acontece quando você <span style={{ color: C.cyan }}>digita uma URL</span>
        <br />e aperta Enter?
      </div>
      <div
        style={{
          position: "absolute",
          left: 210,
          top: 380,
          width: 1500,
          height: 560,
          borderRadius: 28,
          background: C.panel,
          border: `4px solid ${C.line}`,
          opacity: win,
          scale: 0.92 + 0.08 * win,
          overflow: "hidden",
          boxShadow: "0 30px 100px #0008",
        }}
      >
        <div
          style={{
            height: 74,
            background: C.panel2,
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "0 26px",
          }}
        >
          <span style={{ width: 20, height: 20, borderRadius: 10, background: C.red }} />
          <span style={{ width: 20, height: 20, borderRadius: 10, background: C.yellow }} />
          <span style={{ width: 20, height: 20, borderRadius: 10, background: C.green }} />
          <div
            style={{
              marginLeft: 30,
              padding: "8px 28px",
              background: C.panel,
              borderRadius: "16px 16px 0 0",
              fontSize: 26,
              color: C.dim,
            }}
          >
            Nova guia
          </div>
        </div>
        <div style={{ padding: "26px 40px" }}>
          <div
            style={{
              height: 90,
              borderRadius: 45,
              background: "#0e1530",
              border: `3px solid ${C.blue}`,
              display: "flex",
              alignItems: "center",
              padding: "0 36px",
              fontFamily: MONO,
              fontSize: 42,
              gap: 16,
            }}
          >
            <span style={{ fontSize: 36 }}>🔒</span>
            <span>{shown}</span>
            <span style={{ width: 4, height: 50, background: caret ? C.cyan : "transparent" }} />
            <span style={{ flex: 1 }} />
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 800,
                fontSize: 26,
                padding: "6px 18px",
                borderRadius: 12,
                background: C.yellow,
                color: C.bg,
                opacity: enter,
                scale: 0.6 + 0.4 * enter,
              }}
            >
              ENTER ↵
            </span>
          </div>
          <div
            style={{
              marginTop: 80,
              textAlign: "center",
              fontSize: 40,
              color: C.dim,
              opacity: spin > 0 ? 1 : 0,
            }}
          >
            <div
              style={{
                width: 90,
                height: 90,
                margin: "0 auto 24px",
                borderRadius: 45,
                border: `10px solid ${C.line}`,
                borderTopColor: C.cyan,
                rotate: `${frame * 14}deg`,
              }}
            />
            Carregando…
          </div>
        </div>
      </div>
    </FadeWrap>
  );
};

/* 2 — URL anatomy */
const parts = [
  { t: "https", label: "Protocolo", desc: "Como conversar: HTTP seguro", c: C.green },
  { t: "://", c: C.dim },
  { t: "www", label: "Subdomínio", desc: "Uma “seção” do domínio", c: C.cyan },
  { t: ".", c: C.dim },
  { t: "exemplo", label: "Domínio", desc: "O nome registrado do site", c: C.blue },
  { t: ".com.br", label: "TLD", desc: "Extensão de topo (.br = Brasil)", c: C.purple },
  { t: "/produtos", label: "Caminho", desc: "Qual página ou recurso", c: C.orange },
  { t: "?id=42", label: "Query", desc: "Parâmetros extras", c: C.pink },
];
const labeled = parts.filter((p) => p.label);

export const UrlAnatomy: React.FC = () => {
  const frame = useCurrentFrame();
  const step = (i: number) => 28 + i * 26;
  return (
    <Scene badge="PASSO 01" title="Entendendo a URL" sub="O navegador divide o endereço em partes" color={C.green}>
      <div
        style={{
          position: "absolute",
          top: 330,
          width: 1920,
          display: "flex",
          justifyContent: "center",
          fontFamily: MONO,
          fontSize: 66,
          fontWeight: 700,
        }}
      >
        {parts.map((p, i) => {
          const idx = labeled.findIndex((l) => l.t === p.t);
          const on = idx < 0 ? prog(frame, 10, 20) : prog(frame, step(idx), 14);
          return (
            <span key={i} style={{ color: p.c, opacity: 0.3 + 0.7 * on }}>
              {p.t}
            </span>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 520, left: 0, width: 1920, display: "flex", justifyContent: "center", gap: 20 }}>
        {labeled.map((p, i) => {
          const o = prog(frame, step(i), 20);
          return (
            <div
              key={p.t}
              style={{
                width: 280,
                height: 300,
                borderRadius: 24,
                background: C.panel,
                border: `4px solid ${p.c}`,
                padding: 24,
                opacity: o,
                translate: `0px ${(1 - o) * 40}px`,
                boxSizing: "border-box",
              }}
            >
              <div style={{ fontFamily: MONO, fontSize: 34, color: p.c, fontWeight: 800 }}>{p.t}</div>
              <div style={{ fontSize: 36, fontWeight: 800, marginTop: 14 }}>{p.label}</div>
              <div style={{ fontSize: 26, color: C.dim, marginTop: 10, lineHeight: 1.3 }}>{p.desc}</div>
            </div>
          );
        })}
      </div>
      <Caption text="Mas computadores não entendem “exemplo.com.br”… eles precisam de um endereço IP." y={960} />
    </Scene>
  );
};

/* 3 — Local caches */
const caches = [
  { icon: "🧭", label: "Cache do navegador", sub: "Já visitei esse site?" },
  { icon: "💻", label: "Cache do sistema", sub: "Windows / macOS / Linux" },
  { icon: "📄", label: "Arquivo hosts", sub: "Mapeamentos manuais" },
  { icon: "📡", label: "Cache do roteador", sub: "Rede local" },
];

export const Caches: React.FC = () => {
  const frame = useCurrentFrame();
  const banner = prog(frame, 150, 20);
  return (
    <Scene badge="PASSO 02" title="Procurando localmente" sub="Antes de ir à internet, o navegador olha por perto" color={C.yellow}>
      {caches.map((c, i) => {
        const a = 24 + i * 32;
        const miss = prog(frame, a + 22, 10);
        return (
          <React.Fragment key={c.label}>
            <NodeCard x={270 + i * 460} y={520} w={380} h={320} icon={c.icon} label={c.label} sub={c.sub} color={C.red} appear={a} active={pulse(frame, a + 22) * 0.6} />
            <div
              style={{
                position: "absolute",
                left: 270 + i * 460 - 100,
                top: 640,
                width: 200,
                textAlign: "center",
                padding: "6px 0",
                borderRadius: 999,
                background: C.red,
                color: C.bg,
                fontSize: 30,
                fontWeight: 800,
                opacity: miss,
                scale: 0.6 + 0.4 * miss,
              }}
            >
              ✗ NÃO ACHEI
            </div>
            {i < 3 ? (
              <div style={{ position: "absolute", left: 270 + i * 460 + 210, top: 490, fontSize: 56, color: C.dim, opacity: prog(frame, a + 10, 14) }}>
                →
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 360,
          top: 830,
          width: 1200,
          textAlign: "center",
          padding: "26px 0",
          borderRadius: 24,
          background: C.panel2,
          border: `4px solid ${C.cyan}`,
          fontSize: 38,
          fontWeight: 800,
          opacity: banner,
          scale: 0.9 + 0.1 * banner,
        }}
      >
        Nada encontrado → hora de perguntar ao <span style={{ color: C.cyan }}>DNS</span> 🔎
      </div>
    </Scene>
  );
};

/* 4 — DNS resolution */
const B: [number, number] = [210, 650];
const R: [number, number] = [760, 650];
const ROOT: [number, number] = [1260, 410];
const TLD: [number, number] = [1650, 650];
const AUTH: [number, number] = [1260, 840];

const dnsSteps = [
  { from: B, to: R, start: 22, label: "exemplo.com.br?", color: C.blue, text: "1 · O navegador pergunta ao resolvedor DNS (provedor ou 8.8.8.8)" },
  { from: R, to: ROOT, start: 62, label: "Quem cuida do .br?", color: C.blue, text: "2 · O resolvedor pergunta a um servidor raiz" },
  { from: ROOT, to: R, start: 98, label: "Veja o servidor .br", color: C.yellow, text: "3 · A raiz indica os servidores do TLD .br" },
  { from: R, to: TLD, start: 134, label: "exemplo.com.br?", color: C.blue, text: "4 · O servidor .br diz quem é o responsável por exemplo.com.br" },
  { from: TLD, to: R, start: 170, label: "ns1.exemplo.com.br", color: C.yellow, text: "5 · O TLD devolve o servidor de nomes do domínio" },
  { from: R, to: AUTH, start: 206, label: "IP do www?", color: C.blue, text: "6 · O resolvedor pergunta ao servidor autoritativo" },
  { from: AUTH, to: R, start: 242, label: "203.0.113.42", color: C.green, text: "7 · Resposta final: registro A com o endereço IP" },
  { from: R, to: B, start: 278, label: "203.0.113.42", color: C.green, text: "8 · O navegador recebe o IP (e guarda em cache pelo TTL)" },
];

export const Dns: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = 30;
  const act = (at: number[]) => Math.max(0, ...at.map((a) => pulse(frame, a)));
  const cur = [...dnsSteps].reverse().find((s) => frame >= s.start);
  const ip = prog(frame, 308, 20);
  return (
    <Scene badge="PASSO 03" title="Resolução de DNS" sub="A “lista telefônica” da internet traduz nome em IP" color={C.cyan}>
      <Wires
        wires={[
          { from: B, to: R, start: 6 },
          { from: R, to: ROOT, start: 12 },
          { from: R, to: TLD, start: 16 },
          { from: R, to: AUTH, start: 20 },
        ]}
      />
      <NodeCard x={B[0]} y={B[1]} w={300} h={190} icon="🧭" label="Navegador" color={C.blue} appear={2} active={act([dnsSteps[7].start + dur])} />
      <NodeCard x={R[0]} y={R[1]} w={320} h={190} icon="🔎" label="Resolvedor DNS" sub="provedor / 8.8.8.8" color={C.cyan} appear={6} active={act([52, 128, 200, 272])} />
      <NodeCard x={ROOT[0]} y={ROOT[1]} w={320} h={190} icon="🌍" label="Servidor raiz" sub="“.” · 13 endereços" color={C.yellow} appear={10} active={act([92])} />
      <NodeCard x={TLD[0]} y={TLD[1]} w={300} h={190} icon="📂" label="Servidor TLD" sub=".br" color={C.purple} appear={14} active={act([164])} />
      <NodeCard x={AUTH[0]} y={AUTH[1]} w={340} h={190} icon="📘" label="Autoritativo" sub="exemplo.com.br" color={C.green} appear={18} active={act([236])} />
      {dnsSteps.map((s, i) => {
        const dx = s.to[0] - s.from[0];
        const dy = s.to[1] - s.from[1];
        const k = 190 / Math.hypot(dx, dy);
        const a: [number, number] = [s.from[0] + dx * k, s.from[1] + dy * k];
        const b: [number, number] = [s.to[0] - dx * k, s.to[1] - dy * k];
        return <Packet key={i} from={a} to={b} start={s.start} dur={dur} label={s.label} color={s.color} />;
      })}
      <div
        style={{
          position: "absolute",
          left: B[0] - 190,
          top: 790,
          width: 380,
          textAlign: "center",
          padding: "16px 0",
          borderRadius: 20,
          background: C.green,
          color: C.bg,
          fontFamily: MONO,
          fontSize: 38,
          fontWeight: 800,
          opacity: ip,
          scale: 0.7 + 0.3 * ip,
        }}
      >
        203.0.113.42
      </div>
      {cur ? <Caption text={cur.text} color={cur.color === C.green ? C.green : C.cyan} y={1010} /> : null}
    </Scene>
  );
};

/* 5 — TCP handshake */
export const Tcp: React.FC = () => {
  const frame = useCurrentFrame();
  const done = prog(frame, 140, 20);
  return (
    <Scene badge="PASSO 04" title="Conexão TCP" sub="O “aperto de mãos” de três vias com o servidor" color={C.orange}>
      <SeqDiagram
        leftX={420}
        rightX={1500}
        nodeY={370}
        bottom={960}
        left={{ icon: "🧭", label: "Navegador" }}
        right={{ icon: "🖥️", label: "Servidor", sub: "203.0.113.42:443" }}
        msgs={[
          { y: 560, dir: "right", label: "1 · SYN", sub: "“Quero abrir uma conexão”", start: 24, color: C.blue },
          { y: 700, dir: "left", label: "2 · SYN-ACK", sub: "“Ok, também quero. Tudo certo por aqui?”", start: 56, color: C.yellow },
          { y: 840, dir: "right", label: "3 · ACK", sub: "“Combinado!”", start: 88, color: C.green },
        ]}
      />
      <div
        style={{
          position: "absolute",
          left: 560,
          top: 905,
          width: 800,
          textAlign: "center",
          padding: "14px 0",
          borderRadius: 999,
          background: C.green,
          color: C.bg,
          fontSize: 34,
          fontWeight: 800,
          opacity: done,
          scale: 0.8 + 0.2 * done,
        }}
      >
        ✓ Canal confiável estabelecido
      </div>
    </Scene>
  );
};

/* 6 — TLS handshake */
export const Tls: React.FC = () => {
  const frame = useCurrentFrame();
  const lock = prog(frame, 200, 20);
  return (
    <Scene badge="PASSO 05" title="Handshake TLS (HTTPS)" sub="Prova de identidade e criptografia da conversa" color={C.purple}>
      <SeqDiagram
        leftX={420}
        rightX={1500}
        nodeY={350}
        bottom={960}
        left={{ icon: "🧭", label: "Navegador" }}
        right={{ icon: "🖥️", label: "Servidor" }}
        msgs={[
          { y: 480, dir: "right", label: "ClientHello", sub: "TLS 1.3 · cifras suportadas · chave pública efêmera", start: 20, color: C.blue },
          { y: 600, dir: "left", label: "ServerHello + Certificado", sub: "Cifra escolhida · certificado assinado por uma CA", start: 52, color: C.yellow },
          { y: 720, dir: "right", label: "Verifica o certificado", sub: "Confia na CA? Domínio confere? Calcula a chave de sessão", start: 94, color: C.purple },
          { y: 840, dir: "left", label: "Finished", sub: "Os dois lados chegam à mesma chave secreta 🔑", start: 136, color: C.pink },
          { y: 940, dir: "both", label: "", start: 178, color: C.green },
        ]}
      />
      <div
        style={{
          position: "absolute",
          left: 560,
          top: 892,
          width: 800,
          textAlign: "center",
          fontSize: 32,
          fontWeight: 800,
          color: C.green,
          opacity: lock,
        }}
      >
        🔒 Tráfego criptografado (AES-GCM)
      </div>
    </Scene>
  );
};
