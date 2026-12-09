import { loadFont as loadArchivoBlack } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadPlexMono } from "@remotion/google-fonts/IBMPlexMono";
import { VIDEO_LONGO_CAPTIONS } from "../video-longo/captionsData";

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const AUDIO_SRC = "projetos/remotion-instalacao/audio/VideoLongoRemotion-treated.mp3";
export const AUDIO_SECONDS = 419.98;
export const TOTAL_V2_FRAMES = Math.ceil(AUDIO_SECONDS * FPS) + 12;

export const sec = (s: number) => Math.round(s * FPS);

export const B = {
  blue: "#2B3FF0",
  blueDark: "#1A29B8",
  yellow: "#FFE14D",
  pink: "#FF7AB6",
  ink: "#0B0B0F",
  white: "#FFFFFF",
  green: "#3DDC84",
  paper: "#F6F3EA",
} as const;

export const F = {
  black: loadArchivoBlack("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily,
  sans: loadGrotesk("normal", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily,
  mono: loadPlexMono("normal", { weights: ["400", "500"], subsets: ["latin"] }).fontFamily,
};

/** Scene boundaries in absolute audio seconds (from the word timestamps). */
export const S = {
  hook: [0, 23.05],
  promise: [23.05, 56.05],
  prereq: [56.05, 68.25],
  browser: [68.25, 113.25],
  terminalTip: [113.25, 137.2],
  folder: [137.2, 152.6],
  context: [152.6, 166.0],
  win10: [166.0, 202.3],
  remotionSite: [202.3, 226.5],
  installer: [226.5, 282.3],
  help: [282.3, 297.55],
  flow: [297.55, 346.0],
  share: [346.0, 364.4],
  render: [364.4, 394.3],
  links: [394.3, 402.7],
  outro: [402.7, AUDIO_SECONDS + 0.4],
} as const;
export type SceneKey = keyof typeof S;

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9.]/g, "");
const WORDS = VIDEO_LONGO_CAPTIONS.map((c) => ({ w: norm(c.text), t: c.startMs / 1000, e: c.endMs / 1000, raw: c.text.trim() }));

/** Absolute second at which a spoken phrase starts (nth occurrence). Falls back to `fallback`. */
export const cue = (phrase: string, nth = 0, fallback = 0) => {
  const p = phrase.split(" ").map(norm);
  let n = 0;
  for (let i = 0; i < WORDS.length; i++) {
    if (p.every((x, j) => WORDS[i + j] && WORDS[i + j].w === x)) {
      if (n++ === nth) return WORDS[i].t;
    }
  }
  return fallback;
};

/** Words spoken between two absolute seconds. */
export const wordsBetween = (a: number, b: number) => WORDS.filter((w) => w.t >= a && w.t < b);
