import React from "react";
import { FONT_UI, TASKBAR_H, WinTheme, palette } from "./theme";
import { SearchIcon, WinLogo } from "./icons";

export type TaskbarApp = {
  id: string;
  icon: React.ReactNode;
  /** window is open -> shows indicator */
  open?: boolean;
  /** window is focused -> longer, accent indicator + highlighted tile */
  active?: boolean;
};

export const Taskbar: React.FC<{
  apps: TaskbarApp[];
  theme?: WinTheme;
  startActive?: boolean;
  searchActive?: boolean;
  searchText?: string;
  time?: string;
  date?: string;
}> = ({ apps, theme = "dark", startActive, searchActive, searchText, time = "14:32", date = "06/12/2026" }) => {
  const p = palette(theme);
  const tile = (active?: boolean): React.CSSProperties => ({
    width: 40, height: 40, borderRadius: 5, display: "flex", alignItems: "center",
    justifyContent: "center", position: "relative",
    background: active ? p.hover : "transparent",
  });
  return (
    <div
      style={{
        position: "absolute", left: 0, right: 0, bottom: 0, height: TASKBAR_H,
        background: p.mica, backdropFilter: "blur(30px)", borderTop: `1px solid ${p.line}`,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 2,
        fontFamily: FONT_UI, color: p.text,
      }}
    >
      <div style={tile(startActive)}><WinLogo size={24} /></div>
      <div
        style={{
          width: 220, height: 32, borderRadius: 16, margin: "0 6px 0 3px",
          background: searchActive ? p.hover : theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.7)",
          border: `1px solid ${searchActive ? p.accent : p.line}`,
          display: "flex", alignItems: "center", gap: 10,
          padding: "0 12px", color: p.text, fontSize: 14,
        }}
      >
        <SearchIcon size={16} /> {searchText ? <span>{searchText}</span> : "Pesquisar"}
      </div>
      {apps.map((a) => (
        <div key={a.id} style={tile(a.active)}>
          {a.icon}
          {a.open && (
            <div style={{
              position: "absolute", bottom: 2, height: 3, borderRadius: 2,
              width: a.active ? 16 : 6, background: a.active ? p.accent : p.dim,
            }} />
          )}
        </div>
      ))}
      <div style={{ position: "absolute", right: 16, display: "flex", alignItems: "center", gap: 18, fontSize: 13 }}>
        <span style={{ opacity: 0.8 }}>POR</span>
        <div style={{ textAlign: "right", lineHeight: 1.25 }}>
          <div>{time}</div>
          <div>{date}</div>
        </div>
      </div>
    </div>
  );
};
