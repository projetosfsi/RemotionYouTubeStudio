export const WIN_W = 1920;
export const WIN_H = 1080;
export const TASKBAR_H = 48;
/** Windows display scaling used by default (1.25 = 125%) so text stays readable on small screens. */
export const DEFAULT_SCALE = 1.25;

/** Logical (pre-scale) screen size for a given scale. */
export const logicalSize = (scale = DEFAULT_SCALE) => ({ w: 1920 / scale, h: 1080 / scale });

/** Cursor targets in logical coordinates for the default layout (taskbar row is 481px wide, centered).
 *  Measured from a real Windows 11 taskbar at 125%: tiles 40px, pitch 42px, search 220x32. */
export const targets = (scale = DEFAULT_SCALE) => {
  const { w, h } = logicalSize(scale);
  const left = (w - 481) / 2;
  const y = h - TASKBAR_H / 2;
  return {
    start: { x: left + 20, y },
    search: { x: left + 155, y },
    /** center of the n-th taskbar app (0 = Task View, 1 = Edge, 2 = Explorer...) */
    app: (i: number) => ({ x: left + 293 + i * 42, y }),
  };
};

export const FONT_UI = "'Segoe UI Variable', 'Segoe UI', system-ui, sans-serif";

export type WinTheme = "dark" | "light";

export const palette = (t: WinTheme) =>
  t === "dark"
    ? {
        mica: "rgba(32,32,36,0.82)",
        window: "#202020",
        titlebar: "#2b2b2b",
        panel: "#272727",
        hover: "rgba(255,255,255,0.08)",
        select: "rgba(96,165,250,0.22)",
        line: "rgba(255,255,255,0.09)",
        text: "#ffffff",
        dim: "rgba(255,255,255,0.62)",
        accent: "#60cdff",
      }
    : {
        mica: "rgba(243,243,243,0.85)",
        window: "#f9f9f9",
        titlebar: "#f3f3f3",
        panel: "#ffffff",
        hover: "rgba(0,0,0,0.05)",
        select: "rgba(0,120,212,0.15)",
        line: "rgba(0,0,0,0.09)",
        text: "#1b1b1b",
        dim: "rgba(0,0,0,0.6)",
        accent: "#0067c0",
      };

/** Smoothstep-ish 0..1 progress between two frames. */
export const ramp = (frame: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (frame - from) / Math.max(1, to - from)));
  return 1 - Math.pow(1 - t, 3);
};
