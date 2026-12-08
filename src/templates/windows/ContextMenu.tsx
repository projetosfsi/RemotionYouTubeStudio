import React from "react";
import { FONT_UI, WinTheme, palette } from "./theme";
import { Chevron } from "./icons";

export type MenuItem = { label: string; sub?: boolean; sep?: boolean; icon?: string; dim?: boolean };

export const FOLDER_MENU: MenuItem[] = [
  { label: "Exibir", sub: true },
  { label: "Classificar por", sub: true },
  { label: "Agrupar por", sub: true },
  { label: "Atualizar" },
  { sep: true, label: "" },
  { label: "Personalizar esta pasta..." },
  { sep: true, label: "" },
  { label: "Colar", dim: true },
  { label: "Desfazer Renomear" },
  { sep: true, label: "" },
  { label: "Abrir no Terminal", icon: "›_" },
  { label: "Novo", sub: true },
  { sep: true, label: "" },
  { label: "Propriedades" },
];

/** Windows 11 context menu. x,y in logical coords. `progress` 0..1, `highlight` = item index. */
export const ContextMenu: React.FC<{
  x: number; y: number; progress: number; highlight?: number; items?: MenuItem[]; theme?: WinTheme; width?: number;
}> = ({ x, y, progress, highlight, items = FOLDER_MENU, theme = "dark", width = 300 }) => {
  const p = palette(theme);
  if (progress <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width, padding: 6, borderRadius: 8, fontFamily: FONT_UI, color: p.text,
      background: theme === "dark" ? "rgba(44,44,44,0.96)" : "rgba(252,252,252,0.96)", border: `1px solid ${p.line}`,
      boxShadow: "0 12px 40px rgba(0,0,0,0.5)", opacity: progress, transform: `scale(${0.96 + 0.04 * progress})`, transformOrigin: "0 0", zIndex: 60 }}>
      {items.map((it, i) =>
        it.sep ? (
          <div key={i} style={{ height: 1, background: p.line, margin: "4px 8px" }} />
        ) : (
          <div key={i} style={{ height: 34, display: "flex", alignItems: "center", gap: 12, padding: "0 12px", borderRadius: 5, fontSize: 14,
            background: highlight === i ? p.hover : "transparent", opacity: it.dim ? 0.5 : 1 }}>
            <span style={{ width: 18, textAlign: "center", fontFamily: "monospace", fontSize: 13 }}>{it.icon ?? ""}</span>
            <span style={{ flex: 1 }}>{it.label}</span>
            {it.sub && <Chevron size={11} color={p.dim} />}
          </div>
        ),
      )}
    </div>
  );
};
