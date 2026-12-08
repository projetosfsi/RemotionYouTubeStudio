import React from "react";
import { useCurrentFrame } from "remotion";
import { WinTheme } from "./theme";
import { Window } from "./Window";
import { PowerShellIcon } from "./icons";

export type TermLine = {
  /** local frame at which the line starts appearing */
  from: number;
  /** text (typed char by char when `cps` is set) */
  text?: string;
  /** characters per second when typing; omit to show instantly */
  cps?: number;
  color?: string;
  /** shown before text in `promptColor` (e.g. "PS C:\\Users\\voce> ") */
  prompt?: string;
  /** arbitrary node instead of text (menus, lists) */
  node?: React.ReactNode;
  /** local frame at which the line disappears (e.g. replaced list) */
  until?: number;
  /** text appended instantly (a "paste") once `from` frame is reached */
  then?: { text: string; from: number; color?: string };
  /** how many terminal rows a `node` line occupies (for auto-scroll). Default 1 */
  rows?: number;
};

export const PS_BLUE = "#3a96dd";

/** Windows Terminal (PowerShell). Lines appear/type along the local timeline. */
export const TerminalWindow: React.FC<{
  x?: number; y?: number; w?: number; h?: number;
  lines: TermLine[];
  title?: string;
  zoom?: number;
  theme?: WinTheme;
  openAt?: number;
  closeAt?: number;
  fontSize?: number;
}> = ({ x = 200, y = 60, w = 1136, h = 700, lines, title = "Windows PowerShell", zoom = 1.15, theme = "dark", openAt, closeAt, fontSize = 17 }) => {
  const frame = useCurrentFrame();
  const vis = lines.filter((l) => frame >= l.from && (l.until === undefined || frame < l.until));
  const last = vis[vis.length - 1];
  const lineH = fontSize * 1.5;
  const maxRows = Math.floor((h / zoom - 38 - 20) / lineH);
  const total = vis.reduce((a, l) => a + (l.rows ?? 1), 0);
  const scroll = Math.max(0, total - maxRows) * lineH;
  const typing = last && !last.then && last.cps !== undefined && last.text !== undefined && Math.floor(((frame - last.from) * last.cps) / 30) < last.text.length;
  const blink = typing || Math.floor(frame / 16) % 2 === 0;
  return (
    <Window x={x} y={y} w={w} h={h} title="" theme={theme} openAt={openAt} closeAt={closeAt} zoom={zoom} titleBar={false}>
      <div style={{ position: "absolute", inset: 0, background: "#0c0c0c", color: "#cccccc", display: "flex", flexDirection: "column" }}>
        <div style={{ height: 38, background: "#1f1f1f", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 6, paddingLeft: 8 }}>
            <div style={{ height: 32, width: 220, background: "#0c0c0c", borderRadius: "8px 8px 0 0", display: "flex", alignItems: "center",
              gap: 8, padding: "0 12px", fontSize: 12, color: "#fff", fontFamily: "'Segoe UI', sans-serif" }}>
              <PowerShellIcon size={15} />{title}<span style={{ marginLeft: "auto", opacity: 0.6 }}>✕</span>
            </div>
            <span style={{ color: "#aaa", fontSize: 16, marginBottom: 8, fontFamily: "'Segoe UI', sans-serif" }}>＋  ⌄</span>
          </div>
          <div style={{ display: "flex", color: "#fff", fontFamily: "'Segoe UI', sans-serif" }}>
            {["—", "☐", "✕"].map((c) => <div key={c} style={{ width: 46, height: 32, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>{c}</div>)}
          </div>
        </div>
        <div style={{ flex: 1, padding: "10px 14px", fontFamily: "'Cascadia Mono', Consolas, 'Courier New', monospace", fontSize, lineHeight: 1.5, overflow: "hidden", whiteSpace: "pre-wrap" }}>
          <div style={{ transform: `translateY(${-scroll}px)` }}>
          {vis.map((l, i) => {
            const n = l.cps !== undefined && l.text !== undefined ? Math.floor(((frame - l.from) * l.cps) / 30) : l.text?.length ?? 0;
            const text = l.text?.slice(0, n);
            const isLast = l === last;
            return (
              <div key={i} style={{ minHeight: fontSize * 1.5 }}>
                {l.node ?? (
                  <>
                    {l.prompt && <span style={{ color: "#f9f1a5" }}>{l.prompt}</span>}
                    <span style={{ color: l.color ?? "#cccccc" }}>{text}</span>
                    {l.then && frame >= l.then.from && <span style={{ color: l.then.color ?? "#cccccc" }}>{l.then.text}</span>}
                    {isLast && blink && <span style={{ background: "#ccc", color: "#0c0c0c" }}>{" "}</span>}
                  </>
                )}
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </Window>
  );
};
