import React from "react";
import { AbsoluteFill, Img } from "remotion";

/** Default wallpaper: blue "bloom" in the spirit of Windows 11 (original SVG, no assets).
 *  Pass `src` (e.g. staticFile("brand/wallpaper-dark.jpg")) to use a real image instead. */
export const Wallpaper: React.FC<{ src?: string; dark?: boolean }> = ({ src, dark }) => {
  if (src) {
    return (
      <AbsoluteFill>
        <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
    );
  }
  const petals = [0, 60, 120, 180, 240, 300];
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="wbg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={dark ? "#04122e" : "#0a3d8f"} />
            <stop offset="0.55" stopColor={dark ? "#0a2a6b" : "#1c7ae0"} />
            <stop offset="1" stopColor={dark ? "#02081c" : "#0b2f78"} />
          </linearGradient>
          <radialGradient id="wglow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#7fd0ff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#7fd0ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="wpetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8fe0ff" />
            <stop offset="0.5" stopColor="#2f8cff" />
            <stop offset="1" stopColor="#1646b8" />
          </linearGradient>
          <filter id="wblur"><feGaussianBlur stdDeviation="2" /></filter>
        </defs>
        <rect width="1920" height="1080" fill="url(#wbg)" />
        <ellipse cx="960" cy="540" rx="760" ry="560" fill="url(#wglow)" />
        <g transform="translate(960 540)" filter="url(#wblur)">
          {petals.map((a, i) => (
            <path
              key={a}
              transform={`rotate(${a + 15})`}
              d="M0 0C140 -90 330 -80 400 40C300 150 120 120 0 0Z"
              fill="url(#wpetal)"
              opacity={0.55 + (i % 2) * 0.25}
              style={{ mixBlendMode: "screen" }}
            />
          ))}
          {petals.map((a) => (
            <path
              key={`i${a}`}
              transform={`rotate(${a + 45}) scale(0.6)`}
              d="M0 0C140 -90 330 -80 400 40C300 150 120 120 0 0Z"
              fill="#bfeaff"
              opacity={0.3}
            />
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
