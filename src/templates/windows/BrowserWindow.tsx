import React from "react";
import { Img, interpolate, useCurrentFrame } from "remotion";
import { FONT_UI, WinTheme, palette } from "./theme";
import { Window } from "./Window";
import { Chevron, EdgeIcon } from "./icons";

export const BROWSER_CHROME_H = 84; // tab strip 40 + toolbar 44

export type BrowserGeometry = { x: number; y: number; w: number; h: number };
export const DEFAULT_BROWSER: BrowserGeometry = { x: 120, y: 40, w: 1296, h: 740 };

/** Where a point of the captured page ends up on the (logical) screen.
 *  `pt` is in screenshot pixels, `scrollY` in screenshot pixels. */
export const pageToScreen = (
  pt: { x: number; y: number },
  opts: { imgW: number; scrollY: number; geo?: BrowserGeometry },
) => {
  const g = opts.geo ?? DEFAULT_BROWSER;
  const s = g.w / opts.imgW;
  return { x: g.x + pt.x * s, y: g.y + BROWSER_CHROME_H + (pt.y - opts.scrollY) * s };
};

/** Max useful scroll (screenshot px) so the last part of the page ends at the viewport bottom. */
export const maxScroll = (imgW: number, imgH: number, geo: BrowserGeometry = DEFAULT_BROWSER) =>
  Math.max(0, imgH - (geo.h - BROWSER_CHROME_H) * (imgW / geo.w));

/** Microsoft Edge-style browser showing a captured page screenshot.
 *  - src/imgW/imgH: full-page screenshot (see public/captures)
 *  - scrollY: scroll offset in screenshot px (animate it with interpolate)
 *  - url: text in the address bar (animate with typed()); focused highlights it
 *  - loading: 0..1 progress line while the page "loads" (page content hidden while loading < 1 if hidePageWhileLoading)
 */
export const BrowserWindow: React.FC<{
  src?: string;
  imgW?: number;
  imgH?: number;
  scrollY?: number;
  url?: string;
  urlFocused?: boolean;
  tabTitle?: string;
  loading?: number;
  showPage?: boolean;
  theme?: WinTheme;
  geo?: BrowserGeometry;
  openAt?: number;
  closeAt?: number;
  children?: React.ReactNode; // overlays inside the viewport (e.g. DownloadFlyout)
}> = ({
  src, imgW = 1620, imgH = 820, scrollY = 0, url = "", urlFocused, tabTitle = "Nova guia",
  loading = 0, showPage = true, theme = "dark", geo = DEFAULT_BROWSER, openAt, closeAt, children,
}) => {
  const p = palette(theme);
  const frame = useCurrentFrame();
  void frame;
  const s = geo.w / imgW;
  const vh = geo.h - BROWSER_CHROME_H;
  const frameBg = theme === "dark" ? "#202020" : "#e6edf7";
  const isLoading = loading > 0 && loading < 1;
  const navIcon = (d: "left" | "right") => <Chevron dir={d} size={16} color={p.dim} />;
  return (
    <Window x={geo.x} y={geo.y} w={geo.w} h={geo.h} title="" theme={theme} openAt={openAt} closeAt={closeAt} titleBar={false}>
      <div style={{ fontFamily: FONT_UI, color: p.text, position: "absolute", inset: 0 }}>
        {/* tab strip */}
        <div style={{ height: 40, background: frameBg, display: "flex", alignItems: "flex-end", position: "relative" }}>
          <div style={{ marginLeft: 10, width: 230, height: 32, borderRadius: "8px 8px 0 0", background: p.panel,
            display: "flex", alignItems: "center", gap: 8, padding: "0 12px", fontSize: 12 }}>
            <EdgeIcon size={14} />
            <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{tabTitle}</span>
            <span style={{ color: p.dim, fontSize: 12 }}>✕</span>
          </div>
          <span style={{ marginLeft: 12, marginBottom: 8, fontSize: 18, color: p.dim }}>+</span>
          <div style={{ position: "absolute", right: 0, top: 0, display: "flex" }}>
            {["—", "☐", "✕"].map((c) => (
              <div key={c} style={{ width: 46, height: 32, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>{c}</div>
            ))}
          </div>
        </div>
        {/* toolbar */}
        <div style={{ height: 44, background: p.panel, display: "flex", alignItems: "center", gap: 14, padding: "0 14px" }}>
          {navIcon("left")}{navIcon("right")}
          <span style={{ fontSize: 16, color: p.dim }}>{isLoading ? "✕" : "↻"}</span>
          <div style={{ flex: 1, height: 30, borderRadius: 15, background: p.window, display: "flex", alignItems: "center",
            gap: 10, padding: "0 16px", fontSize: 14,
            border: `1.5px solid ${urlFocused ? p.accent : "transparent"}` }}>
            <span style={{ fontSize: 12, color: p.dim }}>🔒</span>
            <span>{url}{urlFocused && <span style={{ opacity: Math.floor(frame / 15) % 2 ? 0 : 1 }}>|</span>}</span>
          </div>
          <span style={{ color: p.dim, fontSize: 16 }}>☆</span>
          <div style={{ width: 24, height: 24, borderRadius: 12, background: "#64748b" }} />
          <span style={{ color: p.dim, fontSize: 18 }}>⋯</span>
        </div>
        {/* loading line */}
        {isLoading && (
          <div style={{ position: "absolute", top: BROWSER_CHROME_H - 2, left: 0, height: 2, width: `${loading * 100}%`, background: p.accent, zIndex: 3 }} />
        )}
        {/* viewport */}
        <div style={{ position: "absolute", top: BROWSER_CHROME_H, left: 0, width: geo.w, height: vh, overflow: "hidden", background: theme === "dark" ? "#1b1b1b" : "#fff" }}>
          {src && showPage && (
            <Img src={src} style={{ position: "absolute", left: 0, top: -scrollY * s, width: geo.w, height: imgH * s }} />
          )}
          {children}
        </div>
      </div>
    </Window>
  );
};

/** Edge download flyout (top-right under the toolbar). progress 0..1; done shows "Abrir arquivo". */
export const DownloadFlyout: React.FC<{
  visible: number; // 0..1 fade/slide in
  progress: number;
  fileName: string;
  totalMB: number;
  theme?: WinTheme;
}> = ({ visible, progress, fileName, totalMB, theme = "dark" }) => {
  const p = palette(theme);
  if (visible <= 0.001) return null;
  const done = progress >= 1;
  const mb = (progress * totalMB).toFixed(1).replace(".", ",");
  return (
    <div style={{ position: "absolute", right: 16, top: 8, width: 360, borderRadius: 8, padding: 16,
      background: theme === "dark" ? "#2b2b2b" : "#fff", border: `1px solid ${p.line}`, color: p.text, fontFamily: FONT_UI,
      boxShadow: "0 8px 30px rgba(0,0,0,0.45)", opacity: visible, transform: `translateY(${(1 - visible) * -12}px)`, zIndex: 5 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
        <span>Downloads</span><span style={{ color: p.dim }}>⋯  ⤢  ✕</span>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ width: 36, height: 36, borderRadius: 6, background: p.hover, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="22" height="22" viewBox="0 0 32 32"><path fill="#f5f5f5" d="M7 2h12l7 7v19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" /><rect x="5" y="17" width="21" height="9" rx="1.5" fill="#2b6cd9" /></svg>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{fileName}</div>
          {done ? (
            <div style={{ fontSize: 12, color: p.accent, marginTop: 4 }}>Abrir arquivo</div>
          ) : (
            <>
              <div style={{ height: 4, borderRadius: 2, background: p.hover, marginTop: 8 }}>
                <div style={{ height: 4, borderRadius: 2, width: `${progress * 100}%`, background: p.accent }} />
              </div>
              <div style={{ fontSize: 11, color: p.dim, marginTop: 5 }}>{mb} MB de {String(totalMB).replace(".", ",")} MB</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const scrollAnim = (frame: number, from: number, to: number, a: number, b: number) =>
  interpolate(frame, [from, to], [a, b], { extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: (t) => t * t * (3 - 2 * t) });
