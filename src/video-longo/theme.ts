import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";

export const LONGO_FPS = 30;
export const LONGO_WIDTH = 1920;
export const LONGO_HEIGHT = 1080;
export const TOTAL_LONGO_FRAMES = 12630; // 421.0s @ 30fps (covers 419.98s audio + clean tail)

export const LONGO_AUDIO_SRC = "projetos/remotion-instalacao/audio/VideoLongoRemotion-treated.mp3";

export const TRANSITION_FRAMES = 15; // 0.5s smooth transitions

// Verified TransitionSeries math: sum(durations) - 7*15 = 12735 - 105 = 12630
export const LONGO_SCENES = {
  s1: { start: 0, duration: 699 }, // 0.0s - 22.8s (Hook)
  s2: { start: 684, duration: 1005 }, // 22.8s - 55.8s (Turn + Parte 2 Subscribe)
  s3: { start: 1674, duration: 2454 }, // 55.8s - 137.1s (Node.js)
  s4: { start: 4113, duration: 1956 }, // 137.1s - 201.8s (Folder + Terminal + PowerShell)
  s5: { start: 6054, duration: 2886 }, // 201.8s - 297.5s (GitHub + npx create-video@latest)
  s6: { start: 8925, duration: 2010 }, // 297.5s - 364.0s (Audio -> Whisper -> Studio + Share)
  s7: { start: 10920, duration: 1170 }, // 364.0s - 402.5s (4K GPU Render + Meta Reveal)
  s8: { start: 12075, duration: 555 }, // 402.5s - 421.0s (Close CTA Parte 2)
} as const;

export const atSec = (audioSec: number, sceneStart: number): number =>
  Math.round(audioSec * LONGO_FPS) - sceneStart;

const displayFont = loadSpaceGrotesk("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});
const bodyFont = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});
const monoFont = loadJetBrainsMono("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  display: displayFont.fontFamily,
  body: bodyFont.fontFamily,
  mono: monoFont.fontFamily,
} as const;

export const COLORS = {
  bg: "#070B14",
  surface: "#0F1629",
  surfaceGlass: "rgba(15, 22, 41, 0.90)",
  border: "rgba(255, 255, 255, 0.13)",
  white: "#F8FAFC",
  muted: "#94A3B8",
  cyan: "#00E5FF",
  blue: "#0B84F3",
  purple: "#A855F7",
  emerald: "#00FFA3",
  nodeGreen: "#5FA04E",
  coral: "#FF3B5C",
  amber: "#FFB800",
  winBlue: "#0078D4",
} as const;

export const SFX = {
  whoosh: "https://remotion.media/whoosh.wav",
  click: "https://remotion.media/mouse-click.wav",
  switch: "https://remotion.media/switch.wav",
  ding: "https://remotion.media/ding.wav",
  shutter: "https://remotion.media/shutter-modern.wav",
  whip: "https://remotion.media/whip.wav",
} as const;
