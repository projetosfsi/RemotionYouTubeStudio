import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

const inter = loadInter("normal", {
  weights: ["200", "300", "400", "500"],
  subsets: ["latin", "latin-ext"],
});

const mono = loadMono("normal", {
  weights: ["200", "300", "400", "500"],
  subsets: ["latin", "latin-ext"],
});

export const FONT_SANS = `${inter.fontFamily}, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
export const FONT_MONO = `${mono.fontFamily}, "SF Mono", Consolas, monospace`;

export const ASTRO = {
  bg: "#020409",
  deepSpace: "#040814",
  starfield: "#091224",
  grid: "rgba(56, 189, 248, 0.08)",
  gridActive: "rgba(56, 189, 248, 0.22)",
  cyan: "#38bdf8",
  cyanDim: "rgba(56, 189, 248, 0.45)",
  cyanGlow: "rgba(56, 189, 248, 0.15)",
  gold: "#f59e0b",
  goldBright: "#fbbf24",
  goldGlow: "rgba(251, 191, 36, 0.2)",
  sunCore: "#fffbeb",
  sunFlare: "#f97316",
  earthOcean: "#1d4ed8",
  earthAtmosphere: "#60a5fa",
  earthLand: "#10b981",
  moonGrey: "#cbd5e1",
  moonDark: "#475569",
  textPrimary: "#f8fafc",
  textSecondary: "#94a3b8",
  textMuted: "#64748b",
  borderDim: "rgba(148, 163, 184, 0.15)",
  borderBright: "rgba(56, 189, 248, 0.4)",
  cardBg: "rgba(6, 11, 25, 0.75)",
};
