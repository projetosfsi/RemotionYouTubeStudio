import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";

export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_SHORTS_FRAMES = 3360; // 56.0s @ 60fps (covers 55.71s audio + clean tail)

export const AUDIO_SRC = "projetos/shorts-remotion/audio/ShortsRemotion.mp3";

// Exact TransitionSeries timing math (verified: 545+761+899+560+656 - (15+15+15+16) = 3360)
export const SCENE_TIMING = {
  scene1: { start: 0, duration: 545 },
  t12: 15,
  scene2: { start: 530, duration: 761 },
  t23: 15,
  scene3: { start: 1276, duration: 899 },
  t34: 15,
  scene4: { start: 2160, duration: 560 },
  t45: 16,
  scene5: { start: 2704, duration: 656 },
} as const;

export const secToLocalFrame = (audioSec: number, sceneStartFrame: number): number =>
  Math.round(audioSec * FPS) - sceneStartFrame;

// Load Google Fonts with latin subset and needed weights
const spaceGrotesk = loadSpaceGrotesk("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

const inter = loadInter("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

const jetBrainsMono = loadJetBrainsMono("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  display: spaceGrotesk.fontFamily,
  body: inter.fontFamily,
  mono: jetBrainsMono.fontFamily,
} as const;

export const PALETTE = {
  obsidian: "#07080D",
  paper: "#F4F2EC",
  ideDark: "#0A0F1E",
  violetDark: "#090717",
  nvidiaDark: "#050B08",
  cinemaBlack: "#040508",

  white: "#F8FAFC",
  ink: "#0F172A",
  mutedLight: "#94A3B8",
  mutedDark: "#475569",

  coral: "#FF3B5C",
  cyan: "#00E5FF",
  reactBlue: "#61DAFB",
  purple: "#A855F7",
  emerald: "#00FFA3",
  nvidiaGreen: "#76B900",
  amber: "#FFB800",
} as const;

export const SFX = {
  whoosh: "https://remotion.media/whoosh.wav",
  whip: "https://remotion.media/whip.wav",
  switch: "https://remotion.media/switch.wav",
  ding: "https://remotion.media/ding.wav",
  shutter: "https://remotion.media/shutter-modern.wav",
  click: "https://remotion.media/mouse-click.wav",
} as const;
