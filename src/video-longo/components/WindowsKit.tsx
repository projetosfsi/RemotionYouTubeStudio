import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONTS } from "../theme";

/** Sleek Windows 11 Bloom dark wallpaper + floating taskbar */
export const WindowsDesktop: React.FC<{
  activeApp?: "explorer" | "browser" | "terminal" | "studio" | "none";
  dimWallpaper?: boolean;
  children?: React.ReactNode;
}> = ({ activeApp = "none", dimWallpaper = false, children }) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame * 0.015) * 35;
  const drift2 = Math.cos(frame * 0.012) * 28;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060A14",
        overflow: "hidden",
        fontFamily: FONTS.body,
      }}
    >
      {/* Windows 11 Dark Bloom abstract background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: dimWallpaper ? 0.45 : 1,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 90 + drift2,
            left: 360 + drift,
            width: 980,
            height: 780,
            borderRadius: "48% 52% 62% 38% / 44% 56% 44% 56%",
            background:
              "radial-gradient(circle at 40% 40%, rgba(11, 132, 243, 0.42), rgba(168, 85, 247, 0.18) 52%, transparent 74%)",
            filter: "blur(32px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 40 - drift2,
            right: 260 - drift,
            width: 820,
            height: 620,
            borderRadius: "58% 42% 46% 54% / 50% 44% 56% 50%",
            background:
              "radial-gradient(circle at 55% 50%, rgba(0, 229, 255, 0.30), rgba(11, 132, 243, 0.12) 55%, transparent 74%)",
            filter: "blur(34px)",
          }}
        />
      </div>

      {/* Desktop shortcuts (left edge) */}
      <div
        style={{
          position: "absolute",
          top: 36,
          left: 34,
          display: "flex",
          flexDirection: "column",
          gap: 26,
          opacity: dimWallpaper ? 0.35 : 0.9,
        }}
      >
        {[
          { label: "Este Computador", color: "#38BDF8", icon: "PC" },
          { label: "Documentos", color: "#FBBF24", icon: "DIR" },
          { label: "Navegador", color: "#00E5FF", icon: "WEB" },
          { label: "Terminal", color: "#A855F7", icon: ">_" },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              width: 108,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                backgroundColor: "rgba(15, 23, 42, 0.72)",
                border: `1.5px solid ${item.color}66`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                color: item.color,
                boxShadow: "0 10px 24px rgba(0,0,0,0.4)",
              }}
            >
              {item.icon}
            </div>
            <span
              style={{
                fontSize: 14,
                color: COLORS.white,
                textAlign: "center",
                textShadow: "0 2px 6px rgba(0,0,0,0.9)",
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Main Window Content Layer */}
      {children}

      {/* Windows 11 Taskbar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 54,
          backgroundColor: "rgba(12, 16, 28, 0.88)",
          borderTop: "1px solid rgba(255, 255, 255, 0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          zIndex: 40,
        }}
      >
        {/* Start icon */}
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            backgroundColor: "rgba(0, 120, 212, 0.25)",
            border: "1px solid rgba(56, 189, 248, 0.5)",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 2,
            padding: 7,
            boxSizing: "border-box",
          }}
        >
          <div style={{ backgroundColor: "#38BDF8", borderRadius: 1 }} />
          <div style={{ backgroundColor: "#38BDF8", borderRadius: 1 }} />
          <div style={{ backgroundColor: "#0EA5E9", borderRadius: 1 }} />
          <div style={{ backgroundColor: "#0EA5E9", borderRadius: 1 }} />
        </div>

        {/* Search Pill */}
        <div
          style={{
            width: 190,
            height: 32,
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.1)",
            display: "flex",
            alignItems: "center",
            paddingLeft: 14,
            fontSize: 13,
            color: COLORS.muted,
          }}
        >
          Pesquisar...
        </div>

        {/* Pinned Apps */}
        {[
          { id: "explorer", label: "DIR", color: "#FBBF24" },
          { id: "browser", label: "WEB", color: "#00E5FF" },
          { id: "terminal", label: ">_", color: "#A855F7" },
          { id: "studio", label: "▶", color: "#0B84F3" },
        ].map((app) => {
          const isActive = activeApp === app.id;
          return (
            <div
              key={app.id}
              style={{
                width: 38,
                height: 36,
                borderRadius: 8,
                backgroundColor: isActive
                  ? "rgba(255,255,255,0.14)"
                  : "transparent",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 700,
                color: app.color,
              }}
            >
              {app.label}
              {isActive && (
                <div
                  style={{
                    position: "absolute",
                    bottom: 2,
                    width: 16,
                    height: 3,
                    borderRadius: 2,
                    backgroundColor: COLORS.cyan,
                  }}
                />
              )}
            </div>
          );
        })}

        {/* System Tray Clock */}
        <div
          style={{
            position: "absolute",
            right: 24,
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontFamily: FONTS.mono,
            fontSize: 13,
            color: COLORS.muted,
          }}
        >
          <span>PT-BR</span>
          <span style={{ color: COLORS.white, fontWeight: 600 }}>20:15</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Glassmorphic Windows 11 Application Window */
export const AppWindow: React.FC<{
  title: string;
  badge?: string;
  badgeColor?: string;
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  enterFrame?: number;
  children: React.ReactNode;
}> = ({
  title,
  badge = "APP",
  badgeColor = COLORS.cyan,
  width = 1420,
  height = 820,
  x = 250,
  y = 95,
  enterFrame = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 18, stiffness: 200 },
  });

  if (frame < enterFrame - 2) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        borderRadius: 18,
        backgroundColor: "rgba(13, 19, 35, 0.96)",
        border: "1.5px solid rgba(255, 255, 255, 0.14)",
        boxShadow:
          "0 34px 90px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255,255,255,0.05)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        scale: String(interpolate(pop, [0, 1], [0.92, 1])),
        opacity: pop,
      }}
    >
      {/* Titlebar */}
      <div
        style={{
          height: 48,
          padding: "0 18px",
          backgroundColor: "rgba(255, 255, 255, 0.04)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              padding: "3px 9px",
              borderRadius: 6,
              backgroundColor: `${badgeColor}22`,
              border: `1px solid ${badgeColor}66`,
              fontFamily: FONTS.mono,
              fontSize: 13,
              fontWeight: 700,
              color: badgeColor,
            }}
          >
            {badge}
          </span>
          <span
            style={{
              fontFamily: FONTS.body,
              fontSize: 16,
              fontWeight: 600,
              color: COLORS.white,
            }}
          >
            {title}
          </span>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "#475569",
            }}
          />
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "#475569",
            }}
          />
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "#FF5F56",
            }}
          />
        </div>
      </div>

      {/* Window Body */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
};

/** Simulated Animated Mouse Cursor with Click Ripples */
export const AnimatedCursor: React.FC<{
  waypoints: Array<{ frame: number; x: number; y: number; click?: boolean }>;
}> = ({ waypoints }) => {
  const frame = useCurrentFrame();
  if (waypoints.length === 0 || frame < waypoints[0].frame) {
    return null;
  }

  let x = waypoints[0].x;
  let y = waypoints[0].y;

  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      x = interpolate(frame, [a.frame, b.frame], [a.x, b.x], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      });
      y = interpolate(frame, [a.frame, b.frame], [a.y, b.y], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      });
      break;
    } else if (frame > b.frame) {
      x = b.x;
      y = b.y;
    }
  }

  const activeClick = waypoints.find(
    (w) => w.click && frame >= w.frame && frame < w.frame + 18
  );
  const clickProgress = activeClick
    ? (frame - activeClick.frame) / 18
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        translate: `${x}px ${y}px`,
        pointerEvents: "none",
        zIndex: 80,
      }}
    >
      {activeClick && (
        <div
          style={{
            position: "absolute",
            left: -26,
            top: -26,
            width: 52,
            height: 52,
            borderRadius: "50%",
            border: `3px solid ${COLORS.cyan}`,
            scale: String(0.4 + clickProgress * 1.4),
            opacity: 1 - clickProgress,
          }}
        />
      )}
      <svg
        width="32"
        height="36"
        viewBox="0 0 28 32"
        fill="none"
        style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.65))" }}
      >
        <path
          d="M2 2L24 14.5L13.8 17.4L9.2 28L2 2Z"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/** Top-right Chapter / Step Indicator HUD */
export const StepHud: React.FC<{
  step: string;
  label: string;
  color?: string;
}> = ({ step, label, color = COLORS.cyan }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 24,
        right: 34,
        padding: "10px 22px",
        borderRadius: 999,
        backgroundColor: "rgba(10, 15, 30, 0.86)",
        border: `1.5px solid ${color}66`,
        boxShadow: `0 10px 30px rgba(0,0,0,0.45), 0 0 20px ${color}22`,
        display: "flex",
        alignItems: "center",
        gap: 12,
        zIndex: 60,
      }}
    >
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          color,
        }}
      >
        {step}
      </span>
      <span
        style={{
          fontFamily: FONTS.display,
          fontSize: 18,
          fontWeight: 700,
          color: COLORS.white,
          letterSpacing: "0.02em",
        }}
      >
        {label}
      </span>
    </div>
  );
};

/** Organic Floating CTA Banner (Subscribe / Comment / Share) */
export const CtaBanner: React.FC<{
  tag: string;
  title: string;
  subtitle: string;
  accent: string;
  enterFrame: number;
  exitFrame?: number;
}> = ({ tag, title, subtitle, accent, enterFrame, exitFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < enterFrame - 2) {
    return null;
  }
  if (exitFrame !== undefined && frame > exitFrame + 15) {
    return null;
  }

  const enter = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 16, stiffness: 210 },
  });

  const exit =
    exitFrame !== undefined
      ? interpolate(frame, [exitFrame, exitFrame + 12], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  return (
    <div
      style={{
        position: "absolute",
        right: 48,
        bottom: 130,
        maxWidth: 620,
        padding: "22px 30px",
        borderRadius: 22,
        backgroundColor: "rgba(10, 15, 28, 0.94)",
        border: `2px solid ${accent}`,
        boxShadow: `0 24px 60px rgba(0,0,0,0.7), 0 0 36px ${accent}44`,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        translate: `${interpolate(enter, [0, 1], [120, 0])}px 0px`,
        opacity: enter * exit,
        zIndex: 70,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "0.1em",
          color: accent,
          textTransform: "uppercase",
        }}
      >
        {tag}
      </div>
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 30,
          fontWeight: 700,
          color: COLORS.white,
          lineHeight: 1.15,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: FONTS.body,
          fontSize: 19,
          color: COLORS.muted,
          lineHeight: 1.3,
        }}
      >
        {subtitle}
      </div>
    </div>
  );
};

/** Helper to type text progressively */
export const typedText = (
  text: string,
  frame: number,
  startFrame: number,
  charsPerFrame = 0.85
): string => {
  if (frame <= startFrame) return "";
  const count = Math.floor((frame - startFrame) * charsPerFrame);
  return text.slice(0, Math.max(0, count));
};
