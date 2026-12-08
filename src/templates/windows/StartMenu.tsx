import React from "react";
import { FONT_UI, TASKBAR_H, WinTheme, palette } from "./theme";
import {
  CalcIcon, EdgeIcon, ExplorerIcon, NotepadIcon, PowerIcon, SearchIcon,
  SettingsIcon, StoreIcon, TerminalIcon, Chevron, FileIcon,
} from "./icons";

export type StartApp = { id: string; name: string; icon: React.ReactNode };

export const DEFAULT_PINNED: StartApp[] = [
  { id: "edge", name: "Edge", icon: <EdgeIcon size={36} /> },
  { id: "explorer", name: "Explorador", icon: <ExplorerIcon size={36} /> },
  { id: "store", name: "Microsoft Store", icon: <StoreIcon size={36} /> },
  { id: "settings", name: "Configurações", icon: <SettingsIcon size={36} /> },
  { id: "notepad", name: "Bloco de Notas", icon: <NotepadIcon size={36} /> },
  { id: "calc", name: "Calculadora", icon: <CalcIcon size={36} /> },
  { id: "terminal", name: "Terminal", icon: <TerminalIcon size={36} /> },
];

export const DEFAULT_RECOMMENDED = [
  { name: "Relatório.docx", meta: "Recente", icon: <FileIcon size={28} color="#2b6cd9" label="W" /> },
  { name: "Planilha.xlsx", meta: "Recente", icon: <FileIcon size={28} color="#1f9d55" label="X" /> },
  { name: "Apresentação.pptx", meta: "Ontem", icon: <FileIcon size={28} color="#d9541e" label="P" /> },
  { name: "Notas.txt", meta: "Ontem", icon: <FileIcon size={28} color="#6b7280" label="T" /> },
];

/** progress: 0 (hidden) -> 1 (fully open). highlight: id of the pinned app under the cursor. */
export const StartMenu: React.FC<{
  progress: number;
  theme?: WinTheme;
  pinned?: StartApp[];
  recommended?: typeof DEFAULT_RECOMMENDED;
  highlight?: string;
  userName?: string;
}> = ({ progress, theme = "dark", pinned = DEFAULT_PINNED, recommended = DEFAULT_RECOMMENDED, highlight, userName = "Usuário" }) => {
  const p = palette(theme);
  if (progress <= 0.001) return null;
  return (
    <div
      style={{
        position: "absolute", left: "50%", marginLeft: -320, bottom: TASKBAR_H + 12, width: 640, height: 700,
        borderRadius: 10, background: p.mica, backdropFilter: "blur(40px)",
        border: `1px solid ${p.line}`, boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
        color: p.text, fontFamily: FONT_UI, overflow: "hidden",
        opacity: progress, transform: `translateY(${(1 - progress) * 60}px)`,
      }}
    >
      <div style={{ margin: "26px 32px 0", height: 40, borderRadius: 20, background: p.hover,
        border: `1px solid ${p.line}`, display: "flex", alignItems: "center", gap: 10,
        padding: "0 16px", color: p.dim, fontSize: 14 }}>
        <SearchIcon size={16} /> Pesquise aplicativos, configurações e documentos
      </div>
      <div style={{ padding: "22px 32px 0", display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 600 }}>
        <span>Fixados</span>
        <span style={{ fontWeight: 400, background: p.hover, borderRadius: 4, padding: "2px 10px", display: "flex", alignItems: "center", gap: 4 }}>
          Todos <Chevron size={12} />
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6, padding: "12px 28px" }}>
        {pinned.map((a) => (
          <div key={a.id} style={{
            height: 90, borderRadius: 6, display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", gap: 8, fontSize: 12,
            background: highlight === a.id ? p.hover : "transparent",
          }}>
            {a.icon}
            <span>{a.name}</span>
          </div>
        ))}
      </div>
      <div style={{ padding: "14px 32px 0", display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 600 }}>
        <span>Recomendado</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4, padding: "10px 28px" }}>
        {recommended.map((r) => (
          <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 12, height: 56, padding: "0 10px", borderRadius: 6 }}>
            {r.icon}
            <div style={{ lineHeight: 1.3 }}>
              <div style={{ fontSize: 13 }}>{r.name}</div>
              <div style={{ fontSize: 11, color: p.dim }}>{r.meta}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 64, background: "rgba(0,0,0,0.12)",
        borderTop: `1px solid ${p.line}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 36px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 14 }}>
          <div style={{ width: 32, height: 32, borderRadius: 16, background: "#64748b" }} />
          {userName}
        </div>
        <PowerIcon size={20} />
      </div>
    </div>
  );
};
