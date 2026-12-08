import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FadeWrap as BaseFade, prog, pulse, typed } from "./kit";
import { loadFont as loadSans } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { Icon, IconName } from "./icons";

const sans = loadSans("normal", { weights: ["400", "500", "700"], subsets: ["latin", "latin-ext"] });
const mono = loadMono("normal", { weights: ["400", "700"], subsets: ["latin", "latin-ext"] });
export const FONT = `${sans.fontFamily}, system-ui, sans-serif`;
export const MONO = `${mono.fontFamily}, Consolas, monospace`;

export const FadeWrap: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <BaseFade font={FONT}>{children}</BaseFade>
);

export { prog, pulse, typed };

export const V = {
  bg: "#040604",
  panel: "#0b120a",
  panel2: "#122010",
  line: "#24401a",
  lime: "#b6ff00",
  lime2: "#7fd000",
  lime3: "#3f6b00",
  text: "#f0ffe0",
  dim: "#8da57a",
  white: "#ffffff",
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const VBackground: React.FC<{ total: number }> = ({ total }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: V.bg }}>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(circle at 85% 10%, #b6ff0022 0%, transparent 40%), radial-gradient(circle at 10% 95%, #7fd00018 0%, transparent 45%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(#b6ff000b 2px, transparent 2px), linear-gradient(90deg, #b6ff000b 2px, transparent 2px)",
          backgroundSize: "80px 80px",
          backgroundPosition: `${frame * 0.4}px ${-frame * 0.4}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          height: 8,
          width: `${(frame / total) * 100}%`,
          background: V.lime,
          boxShadow: `0 0 20px ${V.lime}`,
        }}
      />
    </AbsoluteFill>
  );
};

export const VScene: React.FC<{
  badge: string;
  title: string;
  sub: string;
  children: React.ReactNode;
}> = ({ badge, title, sub, children }) => {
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
              background: V.lime,
              color: V.bg,
              fontWeight: 800,
              fontSize: 28,
              padding: "6px 20px",
              borderRadius: 999,
              letterSpacing: 1,
            }}
          >
            {badge}
          </div>
          <div style={{ fontSize: 72, fontWeight: 800, color: V.text }}>{title}</div>
        </div>
        <div style={{ fontSize: 36, color: V.dim, marginTop: 12 }}>{sub}</div>
      </div>
      {children}
    </FadeWrap>
  );
};

export const VCard: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  icon: IconName;
  label: string;
  sub?: string;
  appear?: number;
  active?: number;
}> = ({ x, y, w = 280, h = 200, icon, label, sub, appear = 0, active = 0 }) => {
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
        borderRadius: 26,
        background: V.panel,
        border: `4px solid ${active > 0.05 ? V.lime : V.line}`,
        boxShadow: `0 0 ${active * 60}px ${V.lime}88`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        textAlign: "center",
        boxSizing: "border-box",
        padding: 10,
      }}
    >
      <Icon name={icon} size={64} appear={appear + 4} />
      <div style={{ fontSize: 30, fontWeight: 700, color: V.text }}>{label}</div>
      {sub ? <div style={{ fontSize: 23, color: V.dim }}>{sub}</div> : null}
    </div>
  );
};

export const VPacket: React.FC<{
  from: [number, number];
  to: [number, number];
  start: number;
  dur?: number;
  label: string;
}> = ({ from, to, start, dur = 28, label }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [start, start + dur], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const op =
    frame < start
      ? 0
      : interpolate(frame, [start + dur, start + dur + 10], [1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: from[0] + (to[0] - from[0]) * t,
        top: from[1] + (to[1] - from[1]) * t,
        translate: "-50% -50%",
        opacity: op,
        background: V.lime,
        color: V.bg,
        fontWeight: 800,
        fontSize: 24,
        padding: "8px 18px",
        borderRadius: 999,
        whiteSpace: "nowrap",
        boxShadow: `0 0 30px ${V.lime}`,
        zIndex: 5,
      }}
    >
      {label}
    </div>
  );
};

export const VCaption: React.FC<{ text: string; y?: number }> = ({ text, y = 1010 }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      width: 1920,
      top: y - 30,
      textAlign: "center",
      fontSize: 36,
      fontWeight: 700,
      color: V.lime,
    }}
  >
    {text}
  </div>
);

export const Arrow: React.FC<{ x: number; y: number; start: number }> = ({ x, y, start }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, start, 14);
  return (
    <div style={{ position: "absolute", left: x - 20, top: y - 30, width: 40, textAlign: "center", fontSize: 48, color: V.lime, opacity: p }}>
      ›
    </div>
  );
};
