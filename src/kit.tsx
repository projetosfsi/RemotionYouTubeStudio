import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const C = {
  bg: "#0b1020",
  panel: "#141b34",
  panel2: "#1b2447",
  line: "#2c3866",
  text: "#eef2ff",
  dim: "#9aa6d1",
  blue: "#4f8cff",
  cyan: "#22d3ee",
  green: "#34d399",
  yellow: "#fbbf24",
  orange: "#fb923c",
  red: "#f87171",
  purple: "#a78bfa",
  pink: "#f472b6",
};

export const FONT = "Inter, 'Segoe UI', system-ui, sans-serif";
export const MONO = "'JetBrains Mono', 'Cascadia Code', Consolas, monospace";

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/** 0 -> 1 eased progress between start and start+dur */
export const prog = (frame: number, start: number, dur: number) =>
  interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing: ease });

/** brief 0 -> 1 -> 0 highlight starting at `at` */
export const pulse = (frame: number, at: number) =>
  interpolate(frame, [at, at + 6, at + 34], [0, 1, 0], clamp);

export const typed = (text: string, frame: number, start: number, dur: number) =>
  text.slice(
    0,
    Math.floor(interpolate(frame, [start, start + dur], [0, text.length], clamp)),
  );

/** Fades a scene in and out based on its own duration */
export const FadeWrap: React.FC<{ children: React.ReactNode; font?: string }> = ({
  font = FONT,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 16], [0, 1], clamp);
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    clamp,
  );
  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(fadeIn, fadeOut),
        fontFamily: font,
        color: C.text,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Scene: React.FC<{
  badge: string;
  title: string;
  sub: string;
  color: string;
  children: React.ReactNode;
}> = ({ badge, title, sub, color, children }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, 2, 26);
  return (
    <FadeWrap>
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 64,
          opacity: p,
          translate: `${(1 - p) * -50}px 0px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              background: color,
              color: C.bg,
              fontWeight: 800,
              fontSize: 28,
              padding: "6px 20px",
              borderRadius: 999,
              letterSpacing: 1,
            }}
          >
            {badge}
          </div>
          <div style={{ fontSize: 72, fontWeight: 800 }}>{title}</div>
        </div>
        <div style={{ fontSize: 36, color: C.dim, marginTop: 12 }}>{sub}</div>
      </div>
      {children}
    </FadeWrap>
  );
};

export const NodeCard: React.FC<{
  x: number;
  y: number;
  icon: string;
  label: string;
  sub?: string;
  color: string;
  appear?: number;
  active?: number;
  w?: number;
  h?: number;
}> = ({ x, y, icon, label, sub, color, appear = 0, active = 0, w = 300, h = 200 }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, appear, 20);
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        opacity: p,
        scale: 0.8 + 0.2 * p + active * 0.04,
        borderRadius: 28,
        background: C.panel,
        border: `4px solid ${active > 0.05 ? color : C.line}`,
        boxShadow: `0 0 ${active * 70}px ${color}99`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 60, lineHeight: 1.1 }}>{icon}</div>
      <div style={{ fontSize: 32, fontWeight: 700, color: C.text }}>{label}</div>
      {sub ? <div style={{ fontSize: 24, color: C.dim }}>{sub}</div> : null}
    </div>
  );
};

export const Packet: React.FC<{
  from: [number, number];
  to: [number, number];
  start: number;
  dur?: number;
  label: string;
  color: string;
  offset?: number;
}> = ({ from, to, start, dur = 28, label, color, offset = 0 }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [start, start + dur], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  const x = from[0] + dx * t + (-dy / len) * offset;
  const y = from[1] + dy * t + (dx / len) * offset;
  const op =
    frame < start
      ? 0
      : interpolate(frame, [start + dur, start + dur + 10], [1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        opacity: op,
        background: color,
        color: C.bg,
        fontWeight: 800,
        fontSize: 26,
        padding: "8px 20px",
        borderRadius: 999,
        whiteSpace: "nowrap",
        boxShadow: `0 0 34px ${color}`,
        zIndex: 5,
      }}
    >
      {label}
    </div>
  );
};

export const Wires: React.FC<{
  wires: { from: [number, number]; to: [number, number]; start: number; color?: string }[];
}> = ({ wires }) => {
  const frame = useCurrentFrame();
  return (
    <svg
      width={1920}
      height={1080}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      {wires.map((w, i) => {
        const p = prog(frame, w.start, 24);
        return (
          <line
            key={i}
            x1={w.from[0]}
            y1={w.from[1]}
            x2={w.from[0] + (w.to[0] - w.from[0]) * p}
            y2={w.from[1] + (w.to[1] - w.from[1]) * p}
            stroke={w.color ?? C.line}
            strokeWidth={4}
            strokeDasharray="4 12"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
};

type Msg = {
  y: number;
  dir: "right" | "left" | "both";
  label: string;
  sub?: string;
  start: number;
  color: string;
};

/** Sequence diagram between two endpoints */
export const SeqDiagram: React.FC<{
  leftX: number;
  rightX: number;
  nodeY: number;
  bottom: number;
  left: { icon: string; label: string; sub?: string };
  right: { icon: string; label: string; sub?: string };
  msgs: Msg[];
}> = ({ leftX, rightX, nodeY, bottom, left, right, msgs }) => {
  const frame = useCurrentFrame();
  const pad = 14;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {[leftX, rightX].map((x) => (
          <line
            key={x}
            x1={x}
            y1={nodeY + 80}
            x2={x}
            y2={bottom}
            stroke={C.line}
            strokeWidth={4}
            strokeDasharray="6 12"
          />
        ))}
        {msgs.map((m, i) => {
          const p = prog(frame, m.start, 26);
          if (p <= 0) return null;
          const fwd = m.dir !== "left";
          const x1 = fwd ? leftX + pad : rightX - pad;
          const x2 = fwd ? rightX - pad : leftX + pad;
          const cx = x1 + (x2 - x1) * p;
          const s = Math.sign(x2 - x1);
          const head = (px: number, sg: number) =>
            `${px},${m.y} ${px - sg * 24},${m.y - 14} ${px - sg * 24},${m.y + 14}`;
          return (
            <g key={i}>
              <line x1={x1} y1={m.y} x2={cx} y2={m.y} stroke={m.color} strokeWidth={m.dir === "both" ? 8 : 6} strokeLinecap="round" />
              {p > 0.05 ? <polygon points={head(cx, s)} fill={m.color} /> : null}
              {m.dir === "both" && p > 0.9 ? <polygon points={head(x1, -s)} fill={m.color} /> : null}
            </g>
          );
        })}
      </svg>
      <NodeCard x={leftX} y={nodeY} w={300} h={150} color={C.blue} appear={4} {...left} />
      <NodeCard x={rightX} y={nodeY} w={300} h={150} color={C.green} appear={8} {...right} />
      {msgs.map((m, i) => {
        const p = prog(frame, m.start + 6, 18);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: leftX,
              width: rightX - leftX,
              top: m.y - 50,
              textAlign: "center",
              opacity: p,
              translate: `0px ${(1 - p) * 10}px`,
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 800, color: m.color }}>{m.label}</div>
            {m.sub ? (
              <div style={{ fontSize: 26, color: C.dim, marginTop: 24 }}>{m.sub}</div>
            ) : null}
          </div>
        );
      })}
    </>
  );
};

export const CodeBlock: React.FC<{
  x: number;
  y: number;
  w: number;
  title: string;
  accent: string;
  lines: { text: string; color?: string; note?: string; start: number }[];
  lineH?: number;
  fontSize?: number;
}> = ({ x, y, w, title, accent, lines, lineH = 54, fontSize = 32 }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, 0, 20);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        opacity: p,
        borderRadius: 24,
        background: "#0e1530",
        border: `3px solid ${C.line}`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          background: C.panel2,
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontSize: 26,
          fontWeight: 700,
          color: accent,
        }}
      >
        <span style={{ width: 14, height: 14, borderRadius: 7, background: C.red }} />
        <span style={{ width: 14, height: 14, borderRadius: 7, background: C.yellow }} />
        <span style={{ width: 14, height: 14, borderRadius: 7, background: C.green }} />
        <span style={{ marginLeft: 12 }}>{title}</span>
      </div>
      <div style={{ padding: "20px 28px" }}>
        {lines.map((l, i) => {
          const note = prog(frame, l.start + 14, 14);
          return (
            <div
              key={i}
              style={{
                height: lineH,
                display: "flex",
                alignItems: "center",
                fontFamily: MONO,
                fontSize,
                color: l.color ?? C.text,
                whiteSpace: "pre",
              }}
            >
              <span style={{ width: 640, flexShrink: 0 }}>{typed(l.text, frame, l.start, 16)}</span>
              {l.note ? (
                <span
                  style={{
                    fontFamily: FONT,
                    fontSize: 26,
                    color: C.dim,
                    opacity: note,
                  }}
                >
                  {l.note}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Caption: React.FC<{ text: string; color?: string; y?: number }> = ({
  text,
  color = C.cyan,
  y = 1000,
}) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      width: 1920,
      top: y - 30,
      textAlign: "center",
      fontSize: 36,
      fontWeight: 700,
      color,
    }}
  >
    {text}
  </div>
);

export const Background: React.FC<{ total: number }> = ({ total }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(circle at 20% 15%, #243a8a55 0%, transparent 45%), radial-gradient(circle at 85% 90%, #7c3aed44 0%, transparent 45%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(#ffffff0a 2px, transparent 2px), linear-gradient(90deg, #ffffff0a 2px, transparent 2px)",
          backgroundSize: "80px 80px",
          backgroundPosition: `${-frame * 0.4}px ${-frame * 0.4}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          height: 8,
          width: `${(frame / total) * 100}%`,
          background: `linear-gradient(90deg, ${C.blue}, ${C.cyan}, ${C.green})`,
        }}
      />
    </AbsoluteFill>
  );
};
