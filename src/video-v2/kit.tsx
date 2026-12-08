import React, { createContext, useContext } from "react";
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { B, F, FPS, S, SceneKey, sec } from "./theme";

/* ---------- scene timing ---------- */
const Ctx = createContext<{ start: number }>({ start: 0 });

/** Wraps a scene in a Sequence aligned to its absolute audio time. */
export const Scene: React.FC<{ id: SceneKey; children: React.ReactNode; pad?: number }> = ({ id, children, pad = 0 }) => {
  const [a, b] = S[id];
  return (
    <Sequence from={sec(a)} durationInFrames={sec(b) - sec(a) + pad} name={id}>
      <Ctx.Provider value={{ start: a }}>{children}</Ctx.Provider>
    </Sequence>
  );
};

/** Absolute audio time (seconds) of the current frame. */
export const useT = () => {
  const frame = useCurrentFrame();
  const { start } = useContext(Ctx);
  return start + frame / FPS;
};
/** Local frame for an absolute second inside the current scene. */
export const useFr = () => {
  const { start } = useContext(Ctx);
  return (abs: number) => Math.round((abs - start) * FPS);
};

/** Spring "pop" progress 0..1+ starting at absolute second `at`. */
export const usePop = (at: number, cfg: { damping?: number; stiffness?: number; mass?: number } = {}) => {
  const frame = useCurrentFrame();
  const { start } = useContext(Ctx);
  const { fps } = useVideoConfig();
  const f = frame - Math.round((at - start) * FPS);
  if (f < 0) return 0;
  return spring({ frame: f, fps, config: { damping: 11, stiffness: 170, mass: 0.7, ...cfg } });
};

/* ---------- brutal primitives ---------- */
export const hard = (c: string = B.ink, bw = 6, off = 14): React.CSSProperties => ({
  border: `${bw}px solid ${c}`,
  boxShadow: `${off}px ${off}px 0 ${c}`,
});

/** Pops in with overshoot + small rotation, anchored by its own transform origin. */
export const Pop: React.FC<{
  at: number; rot?: number; from?: "scale" | "up" | "left" | "right"; style?: React.CSSProperties; children: React.ReactNode; out?: number;
}> = ({ at, rot = 0, from = "scale", style, children, out }) => {
  const p = usePop(at);
  const t = useT();
  if (p <= 0.001) return null;
  const outK = out !== undefined ? interpolate(t, [out, out + 0.25], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  if (outK <= 0.001) return null;
  const dx = from === "left" ? -(1 - p) * 220 : from === "right" ? (1 - p) * 220 : 0;
  const dy = from === "up" ? (1 - p) * 120 : 0;
  const sc = from === "scale" ? 0.55 + 0.45 * p : 1;
  return (
    <div style={{ position: "absolute", ...style, opacity: Math.min(1, p * 1.6) * outK,
      transform: `translate(${dx}px, ${dy}px) scale(${sc * (0.9 + 0.1 * outK)}) rotate(${rot * p}deg)` }}>
      {children}
    </div>
  );
};

export const Sticker: React.FC<{ children: React.ReactNode; bg?: string; color?: string; size?: number; style?: React.CSSProperties }> = ({
  children, bg = B.yellow, color = B.ink, size = 44, style,
}) => (
  <div style={{ ...hard(B.ink, 5, 10), background: bg, color, fontFamily: F.black, fontSize: size, textTransform: "uppercase",
    padding: `${size * 0.28}px ${size * 0.6}px`, lineHeight: 1, whiteSpace: "nowrap", ...style }}>
    {children}
  </div>
);

export const Title: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ children, size = 150, color = B.white, style }) => (
  <div style={{ fontFamily: F.black, fontSize: size, lineHeight: 0.98, textTransform: "uppercase", color, letterSpacing: -2, ...style }}>{children}</div>
);

export const Mono: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ children, size = 34, color = B.white, style }) => (
  <div style={{ fontFamily: F.mono, fontSize: size, color, ...style }}>{children}</div>
);

export const Hi: React.FC<{ bg?: string; color?: string; children: React.ReactNode }> = ({ bg = B.yellow, color = B.ink, children }) => (
  <span style={{ background: bg, color, padding: "0 0.18em", margin: "0 -0.05em", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{children}</span>
);

/** Reveals words one by one, each at its absolute time. `items`: [text, absSecond, highlight?] */
export const Kinetic: React.FC<{
  items: { w: string; at: number; hi?: "yellow" | "pink" | "ink" }[]; size?: number; color?: string; style?: React.CSSProperties;
}> = ({ items, size = 120, color = B.white, style }) => {
  const t = useT();
  return (
    <div style={{ fontFamily: F.black, fontSize: size, lineHeight: 1.02, textTransform: "uppercase", color, letterSpacing: -2, ...style }}>
      {items.map((it, i) => {
        const k = Math.min(1, Math.max(0, (t - it.at) / 0.18));
        if (k <= 0) return <span key={i} style={{ opacity: 0 }}>{it.w}&nbsp;</span>;
        const bg = it.hi === "yellow" ? B.yellow : it.hi === "pink" ? B.pink : it.hi === "ink" ? B.ink : undefined;
        const fg = it.hi === "yellow" || it.hi === "pink" ? B.ink : it.hi === "ink" ? B.white : color;
        return (
          <span key={i} style={{ display: "inline-block", opacity: k, transform: `translateY(${(1 - k) * 36}px) rotate(${(1 - k) * -3}deg)`,
            background: bg, color: fg, padding: bg ? "0 0.16em" : 0, marginRight: "0.22em" }}>{it.w}</span>
        );
      })}
    </div>
  );
};

/** Full-bleed brutal background with optional dot grid. */
export const Bg: React.FC<{ color: string; dots?: boolean; children?: React.ReactNode }> = ({ color, dots, children }) => (
  <AbsoluteFill style={{ background: color }}>
    {dots && <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(0,0,0,0.16) 2.5px, transparent 2.5px)", backgroundSize: "44px 44px" }} />}
    {children}
  </AbsoluteFill>
);

/** Step counter / progress strip in the corner. Hidden on desktop scenes. */
export const Tag: React.FC<{ label: string; bg?: string; at?: number; style?: React.CSSProperties }> = ({ label, bg = B.yellow, at = 0, style }) => (
  <Pop at={at} rot={-2} from="left" style={{ left: 80, top: 70, ...style }}>
    <Sticker bg={bg} size={30}>{label}</Sticker>
  </Pop>
);

/* ---------- transitions: 3-bar colour wipe ---------- */
export const WipeBars: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.7 }) => {
  const frame = useCurrentFrame();
  const f = frame - sec(at - dur / 2);
  const n = sec(dur);
  if (f < 0 || f > n) return null;
  const colors = [B.yellow, B.pink, B.ink];
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 50 }}>
      {colors.map((c, i) => {
        const delay = i * 0.1 * n;
        const k = interpolate(f, [delay, delay + n * 0.5, delay + n * 0.55, n], [0, 1, 1, 2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const x = k <= 1 ? interpolate(k, [0, 1], [-100, 0]) : interpolate(k, [1, 2], [0, 100]);
        return <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, background: c, transform: `translateX(${x}%)` }} />;
      })}
    </AbsoluteFill>
  );
};
