import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTS, KURZ } from "../theme";
import { SolarSystem3DCanvas } from "../components/CosmicThreeScene";

/**
 * SCENE 1 (Global 0..318 | 0.00s - 10.60s)
 * "Every second, the Sun pours light and warmth across the solar system.
 *  But what if, right now, it simply went out?"
 */
export const Scene1SolarExtinction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Warm solar background glow collapses when Sun goes out at frame 212
  const sunGlow = interpolate(frame, [206, 222], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Crisp implosion flash right at frame 212..226
  const flashOpacity = interpolate(frame, [209, 213, 226], [0, 0.72, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Top-left subtle cosmic telemetry pill while Sun is alive
  const introBadgeProgress = spring({
    frame: frame - 24,
    fps,
    config: { damping: 18, stiffness: 160 },
  });
  const introBadgeFadeOut = interpolate(frame, [185, 206], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Hero Kurzgesagt Title Card pops in after extinction (frames 226..308)
  const titleSpring = spring({
    frame: frame - 226,
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.9 },
  });
  const subtitleSpring = spring({
    frame: frame - 238,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  const titleScale = interpolate(titleSpring, [0, 1], [0.78, 1]);
  const titleOpacity = interpolate(frame, [224, 236], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle radial golden energy pulse rings in 2D overlay for extra crispness
  const energyPulse = Math.sin(frame * 0.08) * 0.06;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 46% 48%, ${
          sunGlow > 0.1 ? "#24194A" : "#0A0F28"
        } 0%, ${KURZ.spaceDeep} 62%, ${KURZ.obsidian} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Ambient warm solar radial aura behind the 3D scene */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 44% 50%, rgba(255, 145, 36, 0.34) 0%, rgba(255, 85, 24, 0.14) 28%, rgba(20, 24, 64, 0) 64%)",
          opacity: sunGlow * (0.94 + energyPulse),
          pointerEvents: "none",
        }}
      />

      {/* Full Three.js 3D Kurzgesagt Solar System */}
      <SolarSystem3DCanvas />

      {/* Warm golden subtle top-left scientific callout during first half */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 72,
          opacity: introBadgeProgress * introBadgeFadeOut,
          translate: `0px ${interpolate(introBadgeProgress, [0, 1], [-18, 0])}px`,
          display: "flex",
          alignItems: "center",
          gap: 14,
          backgroundColor: "rgba(10, 16, 42, 0.68)",
          border: "1.5px solid rgba(255, 209, 71, 0.38)",
          borderRadius: 999,
          padding: "12px 26px",
          backdropFilter: "blur(8px)",
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: KURZ.sunYellow,
            boxShadow: `0 0 16px ${KURZ.sunAmber}`,
          }}
        />
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: KURZ.sunCore,
          }}
        >
          SOLAR OUTPUT • 3.8 × 10²⁶ WATTS
        </span>
      </div>

      {/* Implosion flash when the Sun snaps out */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #FFFFFF 0%, #BAE6FD 32%, rgba(56,189,248,0) 70%)",
          opacity: flashOpacity,
          pointerEvents: "none",
        }}
      />

      {/* Dramatic Post-Extinction Kurzgesagt Hero Title Card */}
      {frame >= 220 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingBottom: 140,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: titleOpacity,
              scale: `${titleScale}`,
            }}
          >
            {/* Glowing Pill Tag */}
            <div
              style={{
                backgroundColor: "rgba(56, 189, 248, 0.16)",
                border: "2px solid rgba(56, 189, 248, 0.55)",
                borderRadius: 999,
                padding: "8px 26px",
                marginBottom: 22,
                opacity: subtitleSpring,
                translate: `0px ${interpolate(subtitleSpring, [0, 1], [16, 0])}px`,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 21,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: KURZ.iceLight,
                }}
              >
                COSMIC THOUGHT EXPERIMENT
              </span>
            </div>

            {/* Bold Kurzgesagt Headline */}
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 102,
                fontWeight: 900,
                lineHeight: 1.02,
                letterSpacing: "-0.02em",
                textAlign: "center",
                color: "#FFFFFF",
                textShadow:
                  "0 10px 40px rgba(0, 0, 0, 0.75), 0 0 60px rgba(56, 189, 248, 0.35)",
              }}
            >
              WHAT IF THE{" "}
              <span
                style={{
                  color: KURZ.sunYellow,
                  textShadow: "0 0 42px rgba(255, 184, 48, 0.6)",
                }}
              >
                SUN
              </span>
              <br />
              WENT OUT?
            </div>

            {/* Expanding accent underline */}
            <div
              style={{
                marginTop: 24,
                height: 6,
                width: interpolate(frame, [234, 268], [0, 340], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                }),
                borderRadius: 999,
                background: `linear-gradient(90deg, ${KURZ.sunAmber}, ${KURZ.neonCyan})`,
                boxShadow: "0 0 22px rgba(56, 189, 248, 0.65)",
              }}
            />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
