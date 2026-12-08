import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const outfit = loadOutfit("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin"],
});

const plusJakarta = loadPlusJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const jetbrainsMono = loadJetBrainsMono("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

export const MICRO_FONTS = {
  display: outfit.fontFamily,
  body: plusJakarta.fontFamily,
  mono: jetbrainsMono.fontFamily,
} as const;

/**
 * Exact Kurzgesagt Microbiome color palette sampled from captured reference frames.
 */
export const BIO = {
  // Deep vibrant purple & plum backdrops
  purpleDeep: "#25087A",
  purpleRoyal: "#340D9E",
  purpleBright: "#6C35F5",
  purpleLavender: "#9B6BFF",
  plumDeep: "#5D0A58",
  plumMid: "#8D1168",

  // Electric pinks & magentas
  magentaHot: "#E82583",
  pinkBright: "#FF4A8D",
  pinkSoft: "#FF7EB3",
  coral: "#FF6B4A",
  tangerine: "#FF8A2B",

  // Sunny yellows & golds
  yellowCanary: "#FFE100",
  yellowGold: "#FFC914",
  yellowWarm: "#FFB01F",
  cream: "#FFFBEB",

  // Electric mints, cyans & aquas
  mintElectric: "#16E8B5",
  mintDeep: "#09B896",
  tealBright: "#13D3D8",
  tealDeep: "#0A8799",
  cyanIce: "#A8F5FF",
  cyanSky: "#4DD4FF",
  blueElectric: "#2589FF",
  blueDeep: "#13296B",

  // Expressive ink & whites
  ink: "#141A3B",
  white: "#FFFFFF",
  offWhite: "#F0F5FF",
} as const;

export const MICRO_FPS = 30;
export const MICRO_WIDTH = 1920;
export const MICRO_HEIGHT = 1080;

/**
 * 11 synchronized chapters summing to 14,800 frames (493.33s @ 30fps)
 * locked to public/microbioma-original.mp3 (493.28s).
 */
export const MICRO_SCENES = {
  s01: { start: 0, duration: 1020 },      // 0.0s - 34.0s
  s02: { start: 1020, duration: 1620 },   // 34.0s - 88.0s
  s03: { start: 2640, duration: 1305 },   // 88.0s - 131.5s
  s04: { start: 3945, duration: 1470 },   // 131.5s - 180.5s
  s05: { start: 5415, duration: 1740 },   // 180.5s - 238.5s
  s06: { start: 7155, duration: 1350 },   // 238.5s - 283.5s
  s07: { start: 8505, duration: 1830 },   // 283.5s - 344.5s
  s08: { start: 10335, duration: 840 },   // 344.5s - 372.5s
  s09: { start: 11175, duration: 1365 },  // 372.5s - 418.0s
  s10: { start: 12540, duration: 660 },   // 418.0s - 440.0s
  s11: { start: 13200, duration: 1600 },  // 440.0s - 493.33s
} as const;

export const TOTAL_MICRO_FRAMES = 14800;

export function microRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
