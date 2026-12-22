import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Aurora, big, C, extra } from "./kit";
import { Bomba, Comilao } from "./objetos3d";
import { AZUL3, bloco, Bola, Bolas, orbita, Palco, ROSA3 } from "./tres";

/** Capas do canal, 1920x1080. Texto sempre no topo (metade de cima aparece na TV);
 *  canto inferior direito livre para o tempo do video. */
export type CapaProps = {
  layout: "seletor" | "bateria" | "comparacao" | "comilao" | "pare" | "bomba";
  /** uma ou mais linhas */
  texto: string[];
  /** altura da letra de cada linha */
  tamanhos?: number[];
  /** indice da linha em rosa (gasto) */
  alerta?: number;
  /** nomes curtos: [economico, gasto] */
  rotulos?: string[];
  logo?: string | null;
  /** nome do assunto, ex.: "Opus 5.6"; cada layout tem um lugar proprio para ele */
  assunto?: string;
};
export const capaDefaults: CapaProps = { layout: "seletor", texto: ["TIRE DO", "MÁXIMO"], rotulos: ["médio", "máximo"] };

const Titulo: React.FC<{ l: string[]; fs: number[]; alerta?: number; cor?: string; folga?: number }> = ({ l, fs, alerta, cor, folga = 0 }) => (
  <div style={{ position: "absolute", left: 84, top: 64 }}>
    {l.map((t, i) => <div key={t} style={{ ...extra, fontSize: fs[i] ?? fs[0], color: i === alerta ? C.rosa : cor ?? extra.color, whiteSpace: "nowrap", marginTop: i ? folga : 0 }}>{t}</div>)}
  </div>
);
/** Etiqueta com o simbolo do Claude e o nome do assunto. `fs` = altura da letra. */
const Selo: React.FC<{ t: string; fs: number; claro?: boolean; pos: React.CSSProperties }> = ({ t, fs, claro, pos }) => (
  <div style={{ position: "absolute", ...pos, display: "flex", alignItems: "center", gap: fs * 0.22, padding: `${fs * 0.16}px ${fs * 0.42}px ${fs * 0.2}px ${fs * 0.3}px`, borderRadius: fs, background: claro ? "#fff" : "#0A0A0C", boxShadow: "0 24px 44px -14px rgba(10,20,50,.45)" }}>
    <Img src={staticFile("logos/claude-cor.svg")} style={{ height: fs * 0.92 }} />
    <span style={{ ...extra, fontSize: fs, lineHeight: 1.1, letterSpacing: "-0.045em", color: claro ? extra.color : "#fff", whiteSpace: "nowrap" }}>{t}</span>
  </div>
);
/** Lugar da etiqueta por layout (bateria e pare mostram o nome dentro do proprio desenho). */
const SELO: Partial<Record<CapaProps["layout"], { fs: number; claro?: boolean; pos: React.CSSProperties }>> = {
  seletor: { fs: 122, pos: { right: 84, top: 84 } },
  comparacao: { fs: 122, pos: { right: 84, top: 64 } },
  comilao: { fs: 122, claro: true, pos: { left: 84, top: 862 } },
  bomba: { fs: 164, claro: true, pos: { left: 84, top: 690 } },
};
/** Fundo chapado por layout; sem entrada = aurora clara do canal. */
const FUNDO: Partial<Record<CapaProps["layout"], string>> = {
  bateria: "linear-gradient(120deg,#FF7A45 0%,#FF2E6E 62%,#F01263 100%)",
  comilao: "radial-gradient(circle at 68% 60%,#3F86FF 0%,#1557FF 45%,#0A3DE0 100%)",
  pare: "#FFD91A",
  bomba: "radial-gradient(circle at 72% 52%,#FF8A3D 0%,#FF3B4E 45%,#EE0F4F 100%)",
};
const COR: Partial<Record<CapaProps["layout"], string>> = { bateria: "#fff", comilao: "#fff", bomba: "#fff" };
const pilha = (n: number, dx: number): Bola[] => bloco(n).map(([x, y, z]) => [x + dx, y + 0.47, z, 1]);

export const Capa: React.FC<CapaProps> = ({ layout, texto, tamanhos = [250], alerta, rotulos = [], logo, assunto }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    {FUNDO[layout] ? <AbsoluteFill style={{ background: FUNDO[layout] }} /> : <Aurora />}

    {layout === "seletor" && (
      <>
        <div style={{ position: "absolute", left: 100, top: 690, width: 1640, height: 140, borderRadius: 150, background: "linear-gradient(90deg,#39B8FF 0%,#1557FF 42%,#FF2E7E 78%,#FF1464 100%)", boxShadow: "0 40px 70px -20px rgba(30,70,130,.45), inset 0 14px 18px rgba(255,255,255,.45)" }} />
        <Palco chao={false} cam={[0, 0, 20]} olha={[0, 0, 0]}><Bolas b={[[6.2, -2.3, 0, 4.1]]} cor={ROSA3} /></Palco>
        <div style={{ position: "absolute", left: 722, top: 858, width: 380, textAlign: "center", ...big, fontSize: 130, color: C.azul }}>{rotulos[0]}</div>
        <div style={{ position: "absolute", left: 903, top: 668, width: 18, height: 184, borderRadius: 14, background: "#fff" }} />
      </>
    )}

    {layout === "bateria" && (
      <>
        <div style={{ position: "absolute", left: 250, top: 440, width: 1290, height: 500, borderRadius: 110, border: "34px solid #fff", background: "rgba(255,255,255,.2)", boxSizing: "border-box", boxShadow: "0 50px 80px -20px rgba(120,0,50,.5)" }} />
        <div style={{ position: "absolute", left: 1556, top: 590, width: 62, height: 200, borderRadius: "0 50px 50px 0", background: "#fff" }} />
        <div style={{ position: "absolute", left: 312, top: 502, width: 130, height: 376, borderRadius: 54, background: "#fff" }} />
      </>
    )}

    {layout === "comparacao" && (
      <Palco cam={orbita(-0.12, 17.5, 6.6)} olha={[-0.3, 2.85, 0]}><Bolas b={pilha(125, 4.3)} cor={ROSA3} /><Bolas b={pilha(19, -4.6)} cor={AZUL3} /></Palco>
    )}
    {layout === "comparacao" && rotulos.map((n, i) => (
      <div key={n} style={{ position: "absolute", width: 700, textAlign: "center", ...big, ...(i ? { left: 1105, top: assunto ? 895 : 120, fontSize: assunto ? 120 : 130, color: C.rosa } : { left: 150, top: 895, fontSize: 130, color: C.azul }) }}>{n}</div>
    ))}

    {layout === "comilao" && (
      <Palco chao={false} cam={[-1.5, 0.6, 20]} olha={[0, 0, 0]}>
        <Comilao p={[5.0, -1.55, 0]} e={1.12} />
        <Bolas b={[[-8.3, -2.1, 0, 1.75], [-6.0, -2.05, 0, 1.75], [-3.7, -1.95, 0, 1.75], [-1.4, -1.8, 0, 1.75], [0.9, -1.6, 0, 1.75]]} cor="#FFD21A" />
      </Palco>
    )}

    {layout === "pare" && (
      <div style={{ position: "absolute", left: 110, top: 610, width: 1600, height: 330, rotate: "-3deg", borderRadius: 90, background: "#fff", border: "16px solid #0A0A0C", boxSizing: "border-box", boxShadow: "0 36px 0 -4px rgba(10,10,12,.9)", display: "flex", alignItems: "center", gap: 48, paddingLeft: 64 }}>
        {logo && <Img src={staticFile(logo)} style={{ height: 150 }} />}
        {assunto && <div style={{ ...extra, fontSize: 146, lineHeight: 1.1, whiteSpace: "nowrap" }}>{assunto}</div>}
        <div style={{ position: "relative", ...extra, fontSize: assunto ? 146 : 290, lineHeight: 1.1 }}>
          {rotulos[0]}
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" style={{ position: "absolute", left: "-6%", top: "8%", width: "112%", height: "88%", overflow: "visible" }}><path d="M0 38C30 30 70 16 100 2" fill="none" stroke="#F5133F" strokeWidth={38} strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
        </div>
      </div>
    )}

    {layout === "bomba" && <Palco chao={false} cam={[0, 0, 20]} olha={[0, 0, 0]}><Bomba p={[5.05, -1.5, 0]} e={0.98} /></Palco>}

    <Titulo l={texto} fs={tamanhos} alerta={alerta} cor={COR[layout]} folga={layout === "bomba" ? 34 : 0} />
    {layout === "bateria" && (
      <div style={{ position: "absolute", left: 480, top: 502, width: 990, height: 376, display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}>
        {logo && <Img src={staticFile(logo)} style={{ height: 165 }} />}
        {assunto && <span style={{ ...extra, fontSize: 176, color: "#fff", whiteSpace: "nowrap" }}>{assunto}</span>}
      </div>
    )}
    {assunto && SELO[layout] && <Selo t={assunto} {...SELO[layout]} />}
  </AbsoluteFill>
);
