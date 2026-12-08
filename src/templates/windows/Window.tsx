import React from "react";
import { useCurrentFrame } from "remotion";
import { FONT_UI, WinTheme, palette, ramp } from "./theme";

/** Generic window chrome (title bar + min/max/close). Opens with a scale-in from `openAt`,
 *  closes (scale-out) at `closeAt`. */
export const Window: React.FC<{
  x: number; y: number; w: number; h: number;
  title: string;
  icon?: React.ReactNode;
  theme?: WinTheme;
  openAt?: number;
  closeAt?: number;
  /** Scales the whole window content (title bar + body) while keeping the outer w/h. */
  zoom?: number;
  /** false = no title bar (the child draws its own, e.g. a browser with tabs). */
  titleBar?: boolean;
  children?: React.ReactNode;
}> = ({ x, y, w, h, title, icon, theme = "dark", openAt = 0, closeAt, zoom = 1, titleBar = true, children }) => {
  const frame = useCurrentFrame();
  const p = palette(theme);
  const opened = ramp(frame, openAt, openAt + 12);
  const closed = closeAt === undefined ? 0 : ramp(frame, closeAt, closeAt + 8);
  const k = opened * (1 - closed);
  if (k <= 0.001) return null;
  const ctl = (c: React.ReactNode, red?: boolean) => (
    <div style={{ width: 46, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
      color: p.text, background: red && false ? "#c42b1c" : "transparent" }}>{c}</div>
  );
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 8, overflow: "hidden",
      background: p.window, border: `1px solid ${p.line}`, boxShadow: "0 24px 70px rgba(0,0,0,0.5)",
      opacity: k, transform: `scale(${0.92 + 0.08 * k})`, fontFamily: FONT_UI, color: p.text,
    }}>
     <div style={{ width: w / zoom, height: h / zoom, transform: `scale(${zoom})`, transformOrigin: "0 0",
      display: "flex", flexDirection: "column" }}>
      {titleBar && <div style={{ height: 36, background: p.titlebar, display: "flex", alignItems: "center",
        justifyContent: "space-between", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, paddingLeft: 12, fontSize: 12 }}>
          {icon}{title}
        </div>
        <div style={{ display: "flex" }}>
          {ctl(<span style={{ fontSize: 14 }}>—</span>)}
          {ctl(<span style={{ fontSize: 12 }}>☐</span>)}
          {ctl(<span style={{ fontSize: 15 }}>✕</span>, true)}
        </div>
      </div>}
      <div style={{ flex: 1, position: "relative", minHeight: 0 }}>{children}</div>
     </div>
    </div>
  );
};
