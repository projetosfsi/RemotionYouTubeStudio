import React from "react";
import { useCurrentFrame } from "remotion";
import { V } from "./vkit";

export const hash = (i: number, j: number) => {
  const x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const TOK = ["Qual", "é", "a", "capital", "do", "Brasil", "?"];
export const TOK_IDS = [4501, 318, 262, 3139, 466, 8452, 30];
/** x center of token column i (shared by several scenes) */
export const colX = (i: number) => 250 + i * 230;

const ORB = Array.from({ length: 46 }, (_, i) => {
  const a = hash(i, 7) * Math.PI * 2;
  const r = Math.sqrt(hash(i, 8)) * 0.95;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r, ph: hash(i, 9) * 6.28 };
});
const ORB_EDGES: [number, number][] = [];
for (let i = 0; i < ORB.length; i++) {
  for (let j = i + 1; j < ORB.length; j++) {
    if (Math.hypot(ORB[i].x - ORB[j].x, ORB[i].y - ORB[j].y) < 0.46) ORB_EDGES.push([i, j]);
  }
}

/** Abstract "brain": a disc of connected nodes that pulse */
export const Orb: React.FC<{ size: number; energy?: number; opacity?: number }> = ({
  size,
  energy = 0,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const R = size / 2;
  const ang = frame * 0.004;
  const pos = ORB.map((n) => ({
    x: R + (n.x * Math.cos(ang) - n.y * Math.sin(ang)) * R * 0.92,
    y: R + (n.x * Math.sin(ang) + n.y * Math.cos(ang)) * R * 0.92,
    a: 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(frame / 9 + n.ph)),
  }));
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ opacity, overflow: "visible", filter: `drop-shadow(0 0 ${14 + energy * 30}px ${V.lime}66)` }}
    >
      <circle cx={R} cy={R} r={R * 0.98} fill="none" stroke={V.line} strokeWidth={3} />
      {ORB_EDGES.map(([i, j], k) => (
        <line
          key={k}
          x1={pos[i].x}
          y1={pos[i].y}
          x2={pos[j].x}
          y2={pos[j].y}
          stroke={V.lime}
          strokeWidth={1.6}
          opacity={0.14 + 0.25 * Math.min(pos[i].a, pos[j].a) + energy * 0.35}
        />
      ))}
      {pos.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={4 + p.a * 3 + energy * 3} fill={V.lime} opacity={0.35 + 0.65 * p.a} />
      ))}
    </svg>
  );
};

export const Chip: React.FC<{
  text: string;
  size?: number;
  hot?: number;
  dim?: boolean;
}> = ({ text, size = 46, hot = 0, dim }) => (
  <span
    style={{
      display: "inline-block",
      fontSize: size,
      fontWeight: 700,
      padding: "8px 20px",
      borderRadius: 14,
      border: `3px solid ${hot > 0.05 ? V.lime : V.line}`,
      background: V.panel,
      color: dim ? V.dim : V.text,
      boxShadow: `0 0 ${hot * 36}px ${V.lime}88`,
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </span>
);
