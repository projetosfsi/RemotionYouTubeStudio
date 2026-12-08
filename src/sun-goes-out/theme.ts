import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const outfit = loadOutfit("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin"],
});

const plusJakarta = loadPlusJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const jetbrainsMono = loadJetBrainsMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  display: outfit.fontFamily,
  body: plusJakarta.fontFamily,
  mono: jetbrainsMono.fontFamily,
} as const;

/**
 * Kurzgesagt – In a Nutshell inspired high-saturation cosmic palette.
 * Deep cosmic backdrops paired with hyper-vibrant warm & electric cool accents.
 */
export const KURZ = {
  // Deep cosmic backgrounds
  spaceDeep: "#070B1E",
  spaceMid: "#0E1638",
  spaceIndigo: "#182252",
  spacePurple: "#24184E",
  obsidian: "#040610",

  // Solar & Magma warm accents
  sunCore: "#FFF7CC",
  sunYellow: "#FFD147",
  sunAmber: "#FF9F1C",
  sunOrange: "#FF5E1A",
  sunCrimson: "#E63946",
  magmaHot: "#FF4D00",
  magmaGlow: "#FF9E00",

  // Earth & Nature vibrant accents
  skyDayTop: "#1DA1F2",
  skyDayMid: "#52C5FF",
  skyDayHorizon: "#B8EBFF",
  oceanVibrant: "#1282E3",
  oceanDeep: "#073466",
  oceanAbyss: "#041126",
  landBright: "#2AD382",
  landMid: "#14B368",
  landDark: "#0B8A53",

  // Ice & Arctic freeze accents
  iceWhite: "#F0FAFF",
  iceLight: "#BAE6FD",
  iceCyan: "#38BDF8",
  iceBlue: "#0EA5E9",
  iceDeep: "#1D4ED8",

  // Nebula & Sci-Fi accents
  neonCyan: "#22D3EE",
  neonPink: "#F43F8E",
  neonMagenta: "#D946EF",
  neonViolet: "#8B5CF6",
  bioMint: "#2DD4BF",
  bioGold: "#FBBF24",

  // UI & Typography
  textWhite: "#FFFFFF",
  textSoft: "#CBD5F5",
  textMuted: "#8B98C7",
  cardBg: "rgba(11, 18, 46, 0.78)",
  cardBorder: "rgba(148, 179, 255, 0.25)",
} as const;

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const TOTAL_VIDEO_FRAMES = 1800; // 60.00s @ 30fps

export const TRANSITION_FRAMES = 12;

/**
 * Exact scene durations accounting for 12-frame TransitionSeries overlaps
 * so every single scene aligns cleanly with its audio narration beat:
 *  - Scene 1: global 0 .. 318       (starts 0.00s)
 *  - Scene 2: global 306 .. 600     (starts 10.20s)
 *  - Scene 3: global 588 .. 882     (starts 19.60s)
 *  - Scene 4: global 870 .. 1182    (starts 29.00s)
 *  - Scene 5: global 1170 .. 1491   (starts 39.00s)
 *  - Scene 6: global 1479 .. 1800   (starts 49.30s)
 * Total = 318 + 294 + 294 + 312 + 321 + 321 - 5 * 12 = 1800 frames.
 */
export const SCENE_DURATIONS = {
  scene1: 318,
  scene2: 294,
  scene3: 294,
  scene4: 312,
  scene5: 321,
  scene6: 321,
} as const;

export const SCENE_STARTS = {
  scene1: 0,
  scene2: 306,
  scene3: 588,
  scene4: 870,
  scene5: 1170,
  scene6: 1479,
} as const;

/** Deterministic pseudo-random generator (Mulberry32) for render stability */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp01(t);
}
