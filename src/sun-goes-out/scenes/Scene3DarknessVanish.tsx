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
import {
  KurzgesagtBird,
  KurzgesagtStarfield,
  StylizedTree,
} from "../components/KurzgesagtPrimitives";
import { VanishingPlanets3DCanvas } from "../components/CosmicThreeScene";

/**
 * SCENE 3 (Global 588..882 | Local 0..294 | 19.60s - 29.40s)
 *  - Local 10 (19.94s): "Then, darkness." -> Instant lights-out snap on Earth!
 *  - Local 41 (20.96s): "The sky turns black." -> Stars blaze out in obsidian sky.
 *  - Local 85 (22.42s): "The moon vanishes," -> Moon loses borrowed light and fades!
 *  - Local 119 (23.58s): "and so do the planets, because they only shine with borrowed sunlight."
 */
export const Scene3DarknessVanish: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Instant dramatic blackout snap right at local frame 8..16 ("Then, darkness.")
  const isDark = interpolate(frame, [6, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Camera pans up from darkened hills into the sky (local 62..120)
  const panUp = interpolate(frame, [62, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Moon visibility before vanishing at local 86..108
  const moonGlow = interpolate(frame, [84, 108], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Transition into 3D Vanishing Planets view (local 110..136)
  const planetsMode = interpolate(frame, [108, 134], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // "BORROWED SUNLIGHT" callout badge pops in right around local 154 ("because they only shine...")
  const borrowedBadge = spring({
    frame: frame - 154,
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  // Staggered reflection ray opacities synced to the 3D planets shutting off
  const rayOpacities = [
    interpolate(frame, [130, 145, 168, 188], [0, 0.9, 0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), // Venus
    interpolate(frame, [135, 150, 184, 204], [0, 0.9, 0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), // Mars
    interpolate(frame, [140, 155, 202, 224], [0, 0.9, 0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), // Jupiter
    interpolate(frame, [145, 160, 220, 246], [0, 0.9, 0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), // Saturn
  ];

  // Planet screen-space approximate label positions for crisp Kurzgesagt callouts
  const planetCallouts = [
    { name: "MOON", x: 320, y: 315, vanishFrame: 112 },
    { name: "VENUS", x: 605, y: 695, vanishFrame: 182 },
    { name: "MARS", x: 890, y: 350, vanishFrame: 198 },
    { name: "JUPITER", x: 1230, y: 740, vanishFrame: 218 },
    { name: "SATURN", x: 1615, y: 310, vanishFrame: 238 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: KURZ.obsidian, overflow: "hidden" }}>
      {/* ================================================================= */}
      {/* PART A: DARKENED KURZGESAGT EARTH LANDSCAPE -> MOON VANISHES      */}
      {/* ================================================================= */}
      {planetsMode < 0.98 && (
        <AbsoluteFill style={{ opacity: 1 - planetsMode }}>
          {/* Starfield emerging dramatically as sky turns pitch black */}
          <KurzgesagtStarfield
            seed={309}
            starCount={120}
            opacity={isDark}
            driftY={panUp * 120}
            nebulaTintA="#1F164A"
            nebulaTintB="#0B224A"
          />

          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: "absolute", inset: 0 }}
          >
            {/* Residual daylight sky fading instantly into black */}
            <rect
              width={1920}
              height={1080}
              fill="#1E88E5"
              opacity={1 - isDark}
            />

            {/* Panning container: shifts hills downward as we tilt up to the Moon */}
            <g transform={`translate(0, ${panUp * 460})`}>
              {/* Dotted ghost outline where the Sun vanished */}
              <circle
                cx={1520}
                cy={230}
                r={94}
                fill="none"
                stroke="#475580"
                strokeWidth={3.5}
                strokeDasharray="12 12"
                opacity={isDark * 0.65}
              />

              {/* Darkened Hills Silhouettes */}
              <path
                d="M -40 760 Q 420 580 960 680 T 1960 650 L 1960 1100 L -40 1100 Z"
                fill="#0D1633"
              />
              <path
                d="M -40 820 Q 540 660 1140 780 T 1960 740 L 1960 1100 L -40 1100 Z"
                fill="#091026"
              />

              {/* House with warm yellow windows turning ON in the dark! */}
              <g transform="translate(1280, 680)">
                <rect x={36} y={-64} width={22} height={44} rx={4} fill="#1E293B" />
                <rect x={-72} y={-20} width={144} height={96} rx={10} fill="#17203B" />
                <path d="M -92 -14 L 0 -86 L 92 -14 Z" fill="#1E1B4B" />
                {/* Glowing warm windows */}
                <rect
                  x={-48}
                  y={6}
                  width={30}
                  height={30}
                  rx={6}
                  fill={isDark > 0.6 ? "#FFD147" : "#38BDF8"}
                  style={{
                    filter: isDark > 0.6 ? "drop-shadow(0 0 14px #FF9F1C)" : "none",
                  }}
                />
                <rect
                  x={28}
                  y={6}
                  width={30}
                  height={30}
                  rx={6}
                  fill={isDark > 0.6 ? "#FFD147" : "#38BDF8"}
                  style={{
                    filter: isDark > 0.6 ? "drop-shadow(0 0 14px #FF9F1C)" : "none",
                  }}
                />
                <rect x={-14} y={24} width={28} height={52} rx={12} fill="#312E81" />
              </g>

              {/* Darkened trees */}
              <StylizedTree x={240} y={770} scale={1.15} variant="pine" frozen={1} />
              <StylizedTree x={580} y={760} scale={1.0} variant="pine" frozen={1} />
              <StylizedTree x={1560} y={785} scale={1.2} variant="pine" frozen={1} />

              {/* Foreground hill */}
              <path
                d="M -40 900 Q 520 770 1080 865 T 1960 830 L 1960 1100 L -40 1100 Z"
                fill="#060B1A"
              />

              {/* Shocked wide-eyed Kurzgesagt Birds! */}
              <KurzgesagtBird
                x={760}
                y={815}
                scale={1.45}
                mood={isDark > 0.4 ? "shocked" : "happy"}
                bodyColor="#C44536"
                wingColor="#8B1E3F"
                bellyColor="#D9A05B"
              />
              <KurzgesagtBird
                x={930}
                y={835}
                scale={1.15}
                flipX
                mood={isDark > 0.4 ? "shocked" : "happy"}
                bodyColor="#1D6FA3"
                wingColor="#114670"
                bellyColor="#7EB6D9"
                frameOffset={12}
              />

              {/* Dramatic Shock Exclamation marks above birds */}
              {isDark > 0.5 && frame < 75 && (
                <g
                  transform={`translate(845, ${695 - Math.sin(frame * 0.4) * 6})`}
                  opacity={interpolate(frame, [12, 18, 60, 72], [0, 1, 1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })}
                >
                  <rect x={-7} y={-44} width={14} height={36} rx={7} fill={KURZ.sunYellow} />
                  <circle cx={0} cy={6} r={8} fill={KURZ.sunYellow} />
                </g>
              )}
            </g>

            {/* The Moon high in the night sky — vanishes right at "The moon vanishes" */}
            <g transform={`translate(960, ${interpolate(panUp, [0, 1], [200, 390])})`}>
              {/* Soft moonlight halo */}
              <circle
                r={175}
                fill="#E2E8F0"
                opacity={0.16 * moonGlow * isDark}
              />
              {/* Moon body */}
              <circle
                r={104}
                fill="#E2E8F0"
                opacity={0.08 + 0.92 * moonGlow}
              />
              {/* Stylized craters */}
              <g opacity={moonGlow}>
                <circle cx={-34} cy={-26} r={22} fill="#CBD5E1" />
                <circle cx={38} cy={18} r={28} fill="#CBD5E1" />
                <circle cx={-12} cy={46} r={14} fill="#CBD5E1" />
                <circle cx={24} cy={-44} r={12} fill="#CBD5E1" />
              </g>
              {/* Dashed vanishing outline */}
              <circle
                r={108}
                fill="none"
                stroke="#64748B"
                strokeWidth={3.5}
                strokeDasharray="12 10"
                opacity={(1 - moonGlow) * 0.85}
              />
              {/* Vanishing ripple ring */}
              {moonGlow < 0.95 && moonGlow > 0.02 && (
                <circle
                  r={104 + (1 - moonGlow) * 140}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth={3}
                  opacity={moonGlow * 0.7}
                />
              )}
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ================================================================= */}
      {/* PART B: 3D THREE.JS PLANETS SHUTTING OFF ("borrowed sunlight")    */}
      {/* ================================================================= */}
      {planetsMode > 0.02 && (
        <AbsoluteFill style={{ opacity: planetsMode }}>
          <VanishingPlanets3DCanvas localFrame={frame} />

          {/* Kurzgesagt Vector Overlay: Borrowed Sunlight Reflection Arcs & Planet Labels */}
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Dashed golden "borrowed sunlight" reflection vectors hitting each planet */}
            {[
              { x: 560, y: 585, op: rayOpacities[0] },
              { x: 875, y: 475, op: rayOpacities[1] },
              { x: 1185, y: 555, op: rayOpacities[2] },
              { x: 1560, y: 485, op: rayOpacities[3] },
            ].map((ray, idx) =>
              ray.op > 0.02 ? (
                <g key={idx} opacity={ray.op}>
                  <path
                    d={`M ${ray.x - 160} ${ray.y - 120} L ${ray.x - 24} ${ray.y - 14}`}
                    stroke={KURZ.sunYellow}
                    strokeWidth={3.5}
                    strokeDasharray="10 8"
                    strokeDashoffset={-frame * 3}
                  />
                  <path
                    d={`M ${ray.x - 24} ${ray.y - 14} L ${ray.x - 90} ${ray.y + 85}`}
                    stroke="#FFF7CC"
                    strokeWidth={3}
                    strokeDasharray="8 8"
                    strokeDashoffset={-frame * 3}
                    opacity={0.75}
                  />
                  <circle cx={ray.x - 24} cy={ray.y - 14} r={7} fill={KURZ.sunCore} />
                </g>
              ) : null,
            )}

            {/* Clean minimalist planet name tags that dim when each planet goes dark */}
            {planetCallouts.map((p) => {
              const isOff = frame >= p.vanishFrame;
              const fade = interpolate(frame, [120, 140], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <g key={p.name} opacity={fade * (isOff ? 0.35 : 0.95)}>
                  <rect
                    x={p.x - 68}
                    y={p.y - 20}
                    width={136}
                    height={36}
                    rx={18}
                    fill="rgba(8, 12, 30, 0.78)"
                    stroke={isOff ? "#334155" : "rgba(255, 209, 71, 0.55)"}
                    strokeWidth={1.8}
                  />
                  <text
                    x={p.x}
                    y={p.y + 5}
                    textAnchor="middle"
                    fill={isOff ? "#64748B" : "#FFFFFF"}
                    fontFamily={FONTS.mono}
                    fontSize={16}
                    fontWeight={700}
                    letterSpacing="2"
                  >
                    {p.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Top Callout Banner: "BORROWED SUNLIGHT" */}
          <div
            style={{
              position: "absolute",
              top: 58,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              opacity: borrowedBadge,
              scale: `${interpolate(borrowedBadge, [0, 1], [0.82, 1])}`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                backgroundColor: "rgba(10, 15, 38, 0.82)",
                border: "2px solid rgba(255, 209, 71, 0.45)",
                borderRadius: 999,
                padding: "14px 34px",
                backdropFilter: "blur(8px)",
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 28,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: KURZ.sunYellow,
                }}
              >
                NO REFLECTED SUNLIGHT
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  color: KURZ.textSoft,
                }}
              >
                • WORLDS FADE TO BLACK
              </span>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
