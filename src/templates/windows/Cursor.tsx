import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export type CursorPoint = { frame: number; x: number; y: number; click?: boolean };

const smooth = (t: number) => t * t * (3 - 2 * t);

/** Animated mouse pointer. Moves through `points` (sorted by frame) with easing;
 *  a point with click: true shows a click ripple when the cursor arrives. */
export const Cursor: React.FC<{ points: CursorPoint[] }> = ({ points }) => {
  const frame = useCurrentFrame();
  if (points.length === 0) return null;
  let x = points[0].x, y = points[0].y;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i], b = points[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const t = smooth((frame - a.frame) / Math.max(1, b.frame - a.frame));
      x = a.x + (b.x - a.x) * t;
      y = a.y + (b.y - a.y) * t;
    }
  }
  const last = points[points.length - 1];
  if (frame > last.frame) { x = last.x; y = last.y; }
  const click = points.find((p) => p.click && frame >= p.frame && frame <= p.frame + 14);
  const ck = click ? (frame - click.frame) / 14 : 0;
  const press = click && frame - click.frame < 4 ? 0.88 : 1;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", zIndex: 100 }}>
      {click && (
        <div style={{
          position: "absolute", left: click.x - 22, top: click.y - 22, width: 44, height: 44, borderRadius: 22,
          border: "2px solid rgba(255,255,255,0.8)", background: "rgba(255,255,255,0.15)",
          opacity: interpolate(ck, [0, 1], [0.9, 0]), transform: `scale(${0.3 + ck * 1.1})`,
        }} />
      )}
      <svg width="24" height="24" viewBox="0 0 24 24" style={{ position: "absolute", left: x, top: y,
        transform: `scale(${press})`, transformOrigin: "0 0", filter: "drop-shadow(1px 2px 2px rgba(0,0,0,0.5))" }}>
        <path d="M3 2l15 9-6.5 1.6L9 19z" fill="#fff" stroke="#000" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
