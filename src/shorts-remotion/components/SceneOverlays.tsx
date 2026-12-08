import { lightLeak } from "@remotion/effects/light-leak";
import React from "react";
import {
  AbsoluteFill,
  Interactive,
  Solid,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTS, PALETTE } from "../theme";

const LightLeakOverlayInner: React.FC<{
  readonly style?: React.CSSProperties;
  readonly seed?: number;
}> = ({ style, seed = 3 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, height, width } = useVideoConfig();

  return (
    <Solid
      width={width}
      height={height}
      style={{ mixBlendMode: "screen", opacity: 0.85, ...style }}
      effects={[
        lightLeak({
          seed,
          progress: interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }),
      ]}
    />
  );
};

export const LightLeakOverlay = Interactive.create({
  Component: LightLeakOverlayInner,
  layout: "none",
});

export const RetentionProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames - 1)));

  // Light mode window is Scene 2 first half (~8.83s to ~15.6s = frames 530..936)
  const isLightMode = frame >= 530 && frame < 936;

  return (
    <div
      style={{
        position: "absolute",
        top: 56,
        left: 72,
        right: 72,
        height: 8,
        borderRadius: 999,
        backgroundColor: isLightMode
          ? "rgba(15, 23, 42, 0.14)"
          : "rgba(255, 255, 255, 0.14)",
        overflow: "hidden",
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: `${progress * 100}%`,
          height: "100%",
          borderRadius: 999,
          background: isLightMode
            ? `linear-gradient(90deg, ${PALETTE.coral}, ${PALETTE.ink})`
            : `linear-gradient(90deg, ${PALETTE.coral}, ${PALETTE.cyan}, ${PALETTE.emerald})`,
          boxShadow: isLightMode ? "none" : `0 0 18px ${PALETTE.cyan}`,
        }}
      />
    </div>
  );
};

export const TechGridBg: React.FC<{
  bg: string;
  lineColor?: string;
  glowA?: string;
  glowB?: string;
  gridSize?: number;
}> = ({
  bg,
  lineColor = "rgba(255,255,255,0.045)",
  glowA = "rgba(0, 229, 255, 0.18)",
  glowB = "rgba(255, 59, 92, 0.16)",
  gridSize = 72,
}) => {
  const frame = useCurrentFrame();
  const driftY = (frame * 0.65) % gridSize;
  const orbX = Math.sin(frame * 0.018) * 90;
  const orbY = Math.cos(frame * 0.014) * 70;

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -gridSize,
          backgroundImage: `linear-gradient(${lineColor} 1px, transparent 1px), linear-gradient(90deg, ${lineColor} 1px, transparent 1px)`,
          backgroundSize: `${gridSize}px ${gridSize}px`,
          translate: `0px ${driftY}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -160 + orbY,
          left: -140 + orbX,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${glowA} 0%, transparent 68%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -180 - orbY,
          right: -140 - orbX,
          width: 820,
          height: 820,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${glowB} 0%, transparent 68%)`,
        }}
      />
    </AbsoluteFill>
  );
};

export const StatusPill: React.FC<{
  label: string;
  dotColor?: string;
  lightMode?: boolean;
}> = ({ label, dotColor = PALETTE.coral, lightMode = false }) => {
  const frame = useCurrentFrame();
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.16);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 28px",
        borderRadius: 999,
        backgroundColor: lightMode
          ? "rgba(15, 23, 42, 0.07)"
          : "rgba(255, 255, 255, 0.07)",
        border: lightMode
          ? "2px solid rgba(15, 23, 42, 0.12)"
          : "2px solid rgba(255, 255, 255, 0.14)",
        fontFamily: FONTS.mono,
        fontSize: 26,
        fontWeight: 700,
        letterSpacing: "0.1em",
        color: lightMode ? PALETTE.ink : PALETTE.white,
        textTransform: "uppercase",
      }}
    >
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: "50%",
          backgroundColor: dotColor,
          opacity: pulse,
          boxShadow: `0 0 14px ${dotColor}`,
        }}
      />
      {label}
    </div>
  );
};
