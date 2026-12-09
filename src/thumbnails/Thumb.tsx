import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { B, F } from "../video-v2/theme";

/** Capa de YouTube 1920x1080 (exportada em JPG < 2 MB). Estética neo-brutal do canal.
 *  Regras: 1 ideia, texto curto, canto inferior direito livre (timestamp do YouTube). */
export type ThumbProps = {
  layout: "resultado" | "pasta" | "comando" | "pessoa" | "tela";
  linhas: string[];
  destaque?: string;
  selo?: string;
  cor: "azul" | "amarelo" | "rosa";
  /** PNG com transparência em public/ (ex.: "thumbnails/recortes/<pessoa>/<foto>.png"), opcional */
  foto?: string | null;
  /** altura da foto recortada em px (padrão 900) */
  fotoAltura?: number;
  /** lado da foto no layout "pessoa" (o texto vai para o lado oposto). Padrão "dir" */
  fotoLado?: "esq" | "dir";
  /** logotipo (PNG/SVG em public/, ex.: "logos/remotion.svg") */
  logo?: string | null;
  logoAltura?: number;
  /** captura de tela (em public/) mostrada no layout "tela" */
  tela?: string | null;
};

export const thumbDefaults: ThumbProps = { layout: "resultado", linhas: ["PASTA VAZIA", "VÍDEO 4K"], cor: "azul", foto: null };

const PAL = {
  azul: { bg: B.blue, fg: B.white, hi: B.yellow, card: B.pink },
  amarelo: { bg: B.yellow, fg: B.ink, hi: B.pink, card: B.white },
  rosa: { bg: B.pink, fg: B.ink, hi: B.yellow, card: B.white },
} as const;
const hard = (off = 18, bw = 8): React.CSSProperties => ({ border: `${bw}px solid ${B.ink}`, boxShadow: `${off}px ${off}px 0 ${B.ink}` });

const Folder: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 0.8} viewBox="0 0 100 80" style={{ filter: `drop-shadow(10px 10px 0 ${B.ink})` }}>
    <path d="M4 14a6 6 0 0 1 6-6h24l8 10h48a6 6 0 0 1 6 6v46a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" fill={B.yellow} stroke={B.ink} strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M4 26h92" stroke={B.ink} strokeWidth="3.5" />
  </svg>
);

export const Thumb: React.FC<ThumbProps> = (p) => {
  const c = PAL[p.cor] ?? PAL.azul;
  return (
    <AbsoluteFill style={{ background: c.bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(0,0,0,0.14) 3px, transparent 3px)", backgroundSize: "52px 52px" }} />

      {p.layout === "resultado" && (
        <>
          <div style={{ position: "absolute", left: 90, top: 70, fontFamily: F.black, fontSize: 205, lineHeight: 1.1, textTransform: "uppercase", color: c.fg, letterSpacing: -6 }}>
            {p.linhas.map((l, i) => (
              <div key={i}>{i === p.linhas.length - 1 ? <span style={{ background: c.hi, color: B.ink, padding: "0 24px" }}>{l}</span> : l}</div>
            ))}
          </div>
          {p.destaque && (
            <div style={{ position: "absolute", right: 80, top: 80, transform: "rotate(7deg)", ...hard(), background: c.card, color: B.ink, fontFamily: F.black, fontSize: 250, padding: "6px 46px", lineHeight: 1.05 }}>
              {p.destaque}
            </div>
          )}
        </>
      )}

      {p.layout === "pasta" && (
        <>
          <div style={{ position: "absolute", left: 80, top: 250 }}><Folder size={560} /></div>
          <div style={{ position: "absolute", left: 700, top: 250, fontFamily: F.black, fontSize: 205, lineHeight: 1, textTransform: "uppercase", color: c.fg, letterSpacing: -5 }}>
            {p.linhas.map((l, i) => (
              <div key={i} style={{ display: "inline-block", marginBottom: 14, background: i === p.linhas.length - 1 ? B.ink : undefined, color: i === p.linhas.length - 1 ? B.white : undefined, padding: i === p.linhas.length - 1 ? "0 26px" : 0 }}>{l}<br /></div>
            ))}
          </div>
          {p.destaque && <div style={{ position: "absolute", left: 120, top: 90, transform: "rotate(-4deg)", ...hard(12, 6), background: c.hi, color: B.ink, fontFamily: F.black, fontSize: 70, padding: "10px 36px" }}>{p.destaque}</div>}
        </>
      )}

      {p.layout === "comando" && (
        <>
          <div style={{ position: "absolute", left: 90, top: 190, ...hard(), background: "#15151a", padding: "60px 70px", transform: "rotate(-2deg)" }}>
            <div style={{ fontFamily: F.mono, fontSize: 118, color: B.white, whiteSpace: "nowrap" }}>
              <span style={{ color: B.green }}>$ </span>{p.linhas[0] ?? "npx create-video"}
            </div>
          </div>
          {p.selo && (
            <div style={{ position: "absolute", left: 130, top: 620, transform: "rotate(3deg)", ...hard(), background: c.hi, color: B.ink, fontFamily: F.black, fontSize: 130, padding: "14px 44px", display: "flex", alignItems: "center", gap: 30 }}>
              <Img src={staticFile("icons/start.svg")} style={{ width: 120, height: 120 }} />{p.selo}
            </div>
          )}
          {p.destaque && <div style={{ position: "absolute", right: 110, top: 90, transform: "rotate(6deg)", ...hard(14, 7), background: c.card, color: B.ink, fontFamily: F.black, fontSize: 100, padding: "10px 40px" }}>{p.destaque}</div>}
        </>
      )}

      {(p.layout === "pessoa" || p.layout === "tela") && (() => {
        const lado = p.fotoLado ?? "dir";
        const textoEsq = p.layout === "tela" || lado === "dir"; // lado do texto
        const x0 = textoEsq ? 80 : 980;
        const larg = textoEsq ? 980 : 880;
        const maxLen = Math.max(...p.linhas.map((l) => l.length), 1);
        const fs = Math.min(p.layout === "tela" ? 170 : 190, Math.floor(larg / (maxLen * 0.8)));
        const presenta = p.layout === "pessoa" && !!p.logo && !textoEsq; // a pessoa "apresenta" o logo ao lado
        const topo = presenta ? 70 : p.logo && p.layout === "pessoa" ? 130 + (p.logoAltura ?? 300) + 30 : 120;
        return (
          <>
            {p.logo && (
              <Img src={staticFile(p.logo)} style={{ position: "absolute", height: p.logoAltura ?? 300, top: presenta ? 470 : 80, ...(textoEsq ? { left: x0 + 10 } : presenta ? { left: x0 + 110 } : { right: 90 }),
                filter: "drop-shadow(10px 10px 0 #0B0B0F)" }} />
            )}
            {p.selo && p.layout === "pessoa" && (
              <div style={{ position: "absolute", top: presenta ? 880 : 110, ...(textoEsq ? { left: x0 + (p.logoAltura ?? 300) * 0.96 + 60 } : { left: presenta ? x0 + 60 : x0 }), transform: "rotate(-4deg)", ...hard(12, 6),
                background: c.hi, color: B.ink, fontFamily: F.black, fontSize: 64, padding: "10px 34px", display: "flex", alignItems: "center", gap: 20 }}>
                <Img src={staticFile("icons/start.svg")} style={{ width: 70, height: 70 }} />{p.selo}
              </div>
            )}
            <div style={{ position: "absolute", left: x0, top: topo, width: larg, fontFamily: F.black, fontSize: fs, lineHeight: 1.16, textTransform: "uppercase", color: c.fg, letterSpacing: -4 }}>
              {p.linhas.map((l, i) => (
                <div key={i}>{i === p.linhas.length - 1 ? <span style={{ background: c.hi, color: B.ink, padding: "0 22px" }}>{l}</span> : l}</div>
              ))}
            </div>
            {p.destaque && (
              <div style={{ position: "absolute", left: p.layout === "tela" ? 100 : textoEsq ? 90 : 1000, bottom: p.layout === "tela" ? undefined : 100, top: p.layout === "tela" ? 420 : undefined,
                transform: "rotate(-4deg)", ...hard(14, 7), background: c.card, color: B.ink, fontFamily: F.black, fontSize: 92, padding: "10px 40px", zIndex: 3 }}>{p.destaque}</div>
            )}
            {p.layout === "tela" && p.tela && (
              <Img src={staticFile(p.tela)} style={{ position: "absolute", right: -150, bottom: -130, width: 1400, transform: "rotate(-3deg)", border: `10px solid ${B.ink}`, borderRadius: 14,
                boxShadow: `18px 18px 0 ${B.ink}` }} />
            )}
          </>
        );
      })()}

      {p.foto && (
        <Img src={staticFile(p.foto)} style={{ position: "absolute", bottom: 0, height: p.fotoAltura ?? 900, ...((p.fotoLado ?? "dir") === "esq" ? { left: 10 } : { right: 20 }),
          filter: "drop-shadow(8px 0 0 #fff) drop-shadow(-8px 0 0 #fff) drop-shadow(0 8px 0 #fff) drop-shadow(0 -8px 0 #fff) drop-shadow(16px 16px 0 #0B0B0F)" }} />
      )}
    </AbsoluteFill>
  );
};
