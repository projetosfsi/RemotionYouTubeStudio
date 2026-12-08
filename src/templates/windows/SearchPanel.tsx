import React from "react";
import { FONT_UI, TASKBAR_H, WinTheme, palette } from "./theme";
import { ChromeIcon, EdgeIcon, ExplorerIcon, GearIcon, NotepadIcon, SettingsIcon, VsCodeIcon } from "./icons";

export type RecentSearch = { id: string; name: string; kind: string; when: string; icon: React.ReactNode };

export const DEFAULT_RECENTS: RecentSearch[] = [
  { id: "chrome", name: "Google Chrome", kind: "Aplicativo", when: "há 10 minutos", icon: <ChromeIcon size={30} /> },
  { id: "vscode", name: "Visual Studio Code", kind: "Aplicativo", when: "há 26 minutos", icon: <VsCodeIcon size={30} /> },
  { id: "explorer", name: "Explorador de Arquivos", kind: "Aplicativo", when: "há 2 horas", icon: <ExplorerIcon size={30} /> },
  { id: "notepad", name: "Bloco de Notas", kind: "Aplicativo", when: "há 5 horas", icon: <NotepadIcon size={30} /> },
  { id: "edge", name: "Microsoft Edge", kind: "Aplicativo", when: "ontem", icon: <EdgeIcon size={30} /> },
  { id: "settings", name: "Configurações", kind: "Configurações do sistema", when: "ontem", icon: <SettingsIcon size={30} /> },
];

/** Panel that opens when you click the taskbar search box (Windows 11 "Pesquisas recentes").
 *  progress 0..1, highlight = id of the row under the cursor. */
export const SearchPanel: React.FC<{
  progress: number;
  theme?: WinTheme;
  items?: RecentSearch[];
  highlight?: string;
  /** text typed in the taskbar search; when set, shown as the active query header */
  query?: string;
  /** header when `query` is set (default: Resultados para "..."): e.g. "Melhor correspondência" */
  resultsHeader?: string;
}> = ({ progress, theme = "dark", items = DEFAULT_RECENTS, highlight, query, resultsHeader }) => {
  const p = palette(theme);
  if (progress <= 0.001) return null;
  return (
    <div style={{
      position: "absolute", left: "50%", marginLeft: -380, bottom: TASKBAR_H + 12, width: 760, height: 560,
      borderRadius: 10, background: p.mica, backdropFilter: "blur(40px)",
      border: `1px solid ${p.line}`, boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
      color: p.text, fontFamily: FONT_UI, overflow: "hidden",
      opacity: progress, transform: `translateY(${(1 - progress) * 50}px)`,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "30px 40px 12px" }}>
        <div style={{ fontSize: 22, fontWeight: 600 }}>{query ? resultsHeader ?? `Resultados para "${query}"` : "Pesquisas recentes"}</div>
        <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
          <div style={{ width: 30, height: 30, borderRadius: 15, background: p.hover, display: "flex",
            alignItems: "center", justifyContent: "center", fontSize: 14 }}>A</div>
          <GearIcon size={22} />
        </div>
      </div>
      <div style={{ padding: "0 28px" }}>
        {items.map((r) => (
          <div key={r.id} style={{ display: "flex", alignItems: "center", gap: 16, height: 64, padding: "0 12px",
            borderRadius: 6, background: highlight === r.id ? p.hover : "transparent" }}>
            <div style={{ width: 46, height: 46, borderRadius: 6, background: p.hover, display: "flex",
              alignItems: "center", justifyContent: "center" }}>{r.icon}</div>
            <div style={{ flex: 1, lineHeight: 1.3 }}>
              <div style={{ fontSize: 15 }}>{r.name}</div>
              <div style={{ fontSize: 12, color: p.dim }}>{r.kind}</div>
            </div>
            <div style={{ fontSize: 13, color: p.dim }}>{r.when}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
