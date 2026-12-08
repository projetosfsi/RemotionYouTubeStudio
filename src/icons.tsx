import React from "react";
import { useCurrentFrame } from "remotion";
import { prog } from "./kit";

type Shape =
  | { t: "path"; d: string }
  | { t: "circle"; cx: number; cy: number; r: number }
  | { t: "ellipse"; cx: number; cy: number; rx: number; ry: number }
  | { t: "rect"; x: number; y: number; width: number; height: number; rx?: number }
  | { t: "dot"; cx: number; cy: number };

const ICONS: Record<string, Shape[]> = {
  llm: [
    { t: "rect", x: 17, y: 17, width: 30, height: 30, rx: 5 },
    { t: "rect", x: 26, y: 26, width: 12, height: 12, rx: 2 },
    { t: "path", d: "M26 9v8M38 9v8M26 47v8M38 47v8M9 26h8M9 38h8M47 26h8M47 38h8" },
  ],
  database: [
    { t: "ellipse", cx: 32, cy: 15, rx: 20, ry: 7 },
    { t: "path", d: "M12 15v34c0 4 9 7 20 7s20-3 20-7V15" },
    { t: "path", d: "M12 32c0 4 9 7 20 7s20-3 20-7" },
  ],
  document: [
    { t: "path", d: "M16 7h22l10 10v40H16z" },
    { t: "path", d: "M38 7v10h10" },
    { t: "path", d: "M24 30h16M24 38h16M24 46h9" },
  ],
  scissors: [
    { t: "circle", cx: 17, cy: 49, r: 7 },
    { t: "circle", cx: 47, cy: 49, r: 7 },
    { t: "path", d: "M22 43L46 11M42 43L18 11" },
  ],
  embed: [
    { t: "path", d: "M22 10H11v44h11M42 10h11v44H42" },
    { t: "dot", cx: 32, cy: 20 },
    { t: "dot", cx: 32, cy: 32 },
    { t: "dot", cx: 32, cy: 44 },
  ],
  prompt: [
    { t: "path", d: "M9 12h46v30H31L20 53V42H9z" },
    { t: "path", d: "M19 23h26M19 32h16" },
  ],
  question: [
    { t: "circle", cx: 32, cy: 32, r: 23 },
    { t: "path", d: "M25 26c0-5 3-8 7-8s7 3 7 7c0 6-7 6-7 12" },
    { t: "dot", cx: 32, cy: 46 },
  ],
  check: [
    { t: "circle", cx: 32, cy: 32, r: 23 },
    { t: "path", d: "M21 33l8 8 15-17" },
  ],
  frozen: [
    { t: "path", d: "M32 7v50M11 19.5l42 25M11 44.5l42-25" },
    { t: "path", d: "M26 10l6 5 6-5M26 54l6-5 6 5" },
  ],
  ruler: [
    { t: "rect", x: 7, y: 22, width: 50, height: 20, rx: 3 },
    { t: "path", d: "M17 22v8M27 22v11M37 22v8M47 22v11" },
  ],
  lock: [
    { t: "rect", x: 15, y: 28, width: 34, height: 26, rx: 4 },
    { t: "path", d: "M22 28v-7a10 10 0 0 1 20 0v7" },
    { t: "dot", cx: 32, cy: 41 },
  ],
  search: [
    { t: "circle", cx: 27, cy: 27, r: 17 },
    { t: "path", d: "M39.5 39.5L56 56" },
  ],
  send: [
    { t: "path", d: "M8 30L56 8 40 56 30 36z" },
    { t: "path", d: "M30 36L56 8" },
  ],
  tokens: [
    { t: "rect", x: 5, y: 22, width: 16, height: 20, rx: 3 },
    { t: "rect", x: 24, y: 22, width: 16, height: 20, rx: 3 },
    { t: "rect", x: 43, y: 22, width: 16, height: 20, rx: 3 },
  ],
  nodes: [
    { t: "path", d: "M14 14L32 32M50 14L32 32M14 50L32 32M50 50L32 32M14 14H50M14 50H50" },
    { t: "circle", cx: 14, cy: 14, r: 5 },
    { t: "circle", cx: 50, cy: 14, r: 5 },
    { t: "circle", cx: 32, cy: 32, r: 6 },
    { t: "circle", cx: 14, cy: 50, r: 5 },
    { t: "circle", cx: 50, cy: 50, r: 5 },
  ],
  layers: [
    { t: "path", d: "M32 8l24 10-24 10L8 18z" },
    { t: "path", d: "M8 30l24 10 24-10M8 42l24 10 24-10" },
  ],
  bars: [
    { t: "path", d: "M12 50V30M26 50V14M40 50V24M54 50V38" },
    { t: "path", d: "M6 56h52" },
  ],
  loop: [
    { t: "path", d: "M52 36a20 20 0 1 1-4-14" },
    { t: "path", d: "M52 8v14H38" },
  ],
  cube: [
    { t: "path", d: "M32 7l22 12v26L32 57 10 45V19z" },
    { t: "path", d: "M10 19l22 12 22-12M32 31v26" },
  ],
};

export type IconName = keyof typeof ICONS;

/** Hand-drawn SVG line icon; strokes draw themselves on when `appear` starts. */
export const Icon: React.FC<{
  name: IconName;
  size?: number;
  color?: string;
  appear?: number;
  stroke?: number;
}> = ({ name, size = 64, color = "#b6ff00", appear = 0, stroke = 3 }) => {
  const frame = useCurrentFrame();
  const draw = prog(frame, appear, 28);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ filter: `drop-shadow(0 0 6px ${color}77)`, overflow: "visible" }}
    >
      {ICONS[name].map((s, i) => {
        if (s.t === "dot") {
          return <circle key={i} cx={s.cx} cy={s.cy} r={2.4} fill={color} stroke="none" opacity={draw} />;
        }
        const { t, ...rest } = s;
        return React.createElement(t, {
          key: i,
          ...rest,
          pathLength: 1,
          strokeDasharray: 1,
          strokeDashoffset: 1 - draw,
        });
      })}
    </svg>
  );
};
