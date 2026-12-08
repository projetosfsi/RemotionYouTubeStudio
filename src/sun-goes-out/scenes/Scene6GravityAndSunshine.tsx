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
import { GravityAndIgnition3DCanvas } from "../components/CosmicThreeScene";
import {
  KurzgesagtBird,
  PillCloud,
  StylizedSun2D,
  StylizedTree,
} from "../components/KurzgesagtPrimitives";

/**
 * SCENE 6 (Global 1479..1800 | Local 0..321 | 49.30s - 60.00s)
 *  - Local 8 (49.58s): "But the sun's gravity stays," -> 3D spacetime gravity well!
 *  - Local 56 (51.18s): "so Earth keeps orbiting, a frozen world in the dark."
 *  - Local 164 (54.76s): "Luckily, the sun has billions of years of fuel left," -> EPIC RE-IGNITION!
 *  - Local 262 (58.04s): "so enjoy the sunshine." -> Joyful golden closing horizon!
 */
export const Scene6GravityAndSunshine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gravity badge (local 10..155)
  const gravBadge = spring({
    frame: frame - 10,
    fps,
    config: { damping: 15, stiffness: 160 },
  });
  const gravBadgeOut = interpolate(frame, [145, 162], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Solar re-ignition flash right at local 160..190 ("Luckily, the sun...")
  const ignitionFlash = interpolate(frame, [158, 168, 194], [0, 0.82, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fuel gauge card ("~5 BILLION YEARS OF FUEL LEFT") springs in at local 170..256
  const fuelBadge = spring({
    frame: frame - 170,
    fps,
    config: { damping: 14, stiffness: 155 },
  });
  const fuelMeterFill = interpolate(frame, [176, 224], [0, 0.54], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Joyful golden closing horizon blooms in right at local 248..276 ("so enjoy the sunshine.")
  const finaleBloom = interpolate(frame, [246, 274], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const closingTextSpring = spring({
    frame: frame - 262,
    fps,
    config: { damping: 13, stiffness: 145 },
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 48%, #16143D 0%, ${KURZ.spaceDeep} 62%, ${KURZ.obsidian} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* ================================================================= */}
      {/* PART A & B: 3D SPACETIME GRAVITY WELL + SOLAR RE-IGNITION         */}
      {/* ================================================================= */}
      {finaleBloom < 0.99 && (
        <AbsoluteFill style={{ opacity: 1 - finaleBloom }}>
          {/* Warm golden glow behind 3D canvas after re-ignition */}
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(circle at 50% 52%, rgba(255, 184, 48, 0.36) 0%, rgba(255, 94, 26, 0.14) 36%, rgba(10, 14, 36, 0) 68%)",
              opacity: interpolate(frame, [160, 184], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              pointerEvents: "none",
            }}
          />

          <GravityAndIgnition3DCanvas localFrame={frame} />

          {/* Gravity Stays Callout Badge */}
          <div
            style={{
              position: "absolute",
              top: 56,
              left: 72,
              opacity: gravBadge * gravBadgeOut,
              translate: `0px ${interpolate(gravBadge, [0, 1], [-20, 0])}px`,
              backgroundColor: "rgba(15, 14, 42, 0.84)",
              border: "2px solid rgba(167, 139, 250, 0.65)",
              borderRadius: 22,
              padding: "16px 28px",
              backdropFilter: "blur(8px)",
              boxShadow: "0 12px 36px rgba(139, 92, 246, 0.25)",
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.15em",
                color: "#C4B5FD",
              }}
            >
              SPACETIME CURVATURE
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 32,
                fontWeight: 900,
                color: "#FFFFFF",
                marginTop: 2,
              }}
            >
              GRAVITY REMAINS INTACT
            </div>
          </div>

          {/* Billions of Years Solar Fuel Gauge */}
          {frame >= 166 && (
            <div
              style={{
                position: "absolute",
                top: 56,
                left: 0,
                right: 0,
                display: "flex",
                justifyContent: "center",
                opacity: fuelBadge,
                scale: `${interpolate(fuelBadge, [0, 1], [0.78, 1])}`,
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(18, 14, 42, 0.86)",
                  border: "2.5px solid rgba(255, 209, 71, 0.72)",
                  borderRadius: 26,
                  padding: "20px 38px",
                  minWidth: 720,
                  backdropFilter: "blur(10px)",
                  boxShadow: "0 16px 50px rgba(255, 159, 28, 0.35)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 36,
                    marginBottom: 12,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 17,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      color: KURZ.sunYellow,
                    }}
                  >
                    HYDROGEN FUEL RESERVE
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 32,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    ~5 BILLION YEARS LEFT
                  </span>
                </div>

                {/* Blazing fuel bar */}
                <div
                  style={{
                    width: "100%",
                    height: 22,
                    borderRadius: 999,
                    backgroundColor: "rgba(255, 255, 255, 0.12)",
                    overflow: "hidden",
                    padding: 3,
                  }}
                >
                  <div
                    style={{
                      width: `${fuelMeterFill * 100}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${KURZ.sunOrange}, ${KURZ.sunAmber}, ${KURZ.sunCore})`,
                      boxShadow: "0 0 22px rgba(255, 209, 71, 0.85)",
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Blinding Golden Re-Ignition Flash */}
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(circle at 50% 54%, #FFFBEB 0%, #FFD147 36%, rgba(255, 94, 26, 0) 72%)",
              opacity: ignitionFlash,
              pointerEvents: "none",
            }}
          />
        </AbsoluteFill>
      )}

      {/* ================================================================= */}
      {/* PART C: JOYFUL KURZGESAGT FINALE ("so enjoy the sunshine.")       */}
      {/* ================================================================= */}
      {finaleBloom > 0.01 && (
        <AbsoluteFill style={{ opacity: finaleBloom }}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <defs>
              <linearGradient id="finaleSky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0EA5E9" />
                <stop offset="48%" stopColor="#38BDF8" />
                <stop offset="82%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#FDBA74" />
              </linearGradient>
              <linearGradient id="finaleHillA" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="finaleHillB" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
            </defs>

            {/* Warm Radiant Sky */}
            <rect width={1920} height={1080} fill="url(#finaleSky)" />

            {/* Rotating Golden Sunbeam Rays Behind Horizon */}
            <g transform={`translate(960, 560) rotate(${(frame - 246) * 0.28})`} opacity={0.22}>
              {Array.from({ length: 12 }, (_, i) => (
                <polygon
                  key={i}
                  points="0,0 -95,-1200 95,-1200"
                  fill="#FFFBEB"
                  transform={`rotate(${i * 30})`}
                />
              ))}
            </g>

            {/* Giant Glorious Kurzgesagt Sun Rising Over Horizon */}
            <StylizedSun2D
              x={960}
              y={interpolate(finaleBloom, [0, 1], [720, 565])}
              radius={196}
              alive={1}
              pulseSpeed={0.07}
            />

            {/* Fluffy Pastel Clouds */}
            <PillCloud x={280 + (frame - 246) * 0.6} y={240} scale={1.2} color="#FFFBEB" highlightColor="#FDE68A" />
            <PillCloud x={1620 - (frame - 246) * 0.5} y={220} scale={1.15} color="#FFFBEB" highlightColor="#FDE68A" />

            {/* Lush Rolling Emerald Horizon */}
            <path
              d="M -40 830 Q 480 680 960 760 T 1960 750 L 1960 1100 L -40 1100 Z"
              fill="url(#finaleHillA)"
            />
            <StylizedTree x={250} y={830} scale={1.25} variant="pine" swayOffset={0.4} />
            <StylizedTree x={410} y={860} scale={1.05} variant="round" swayOffset={1.2} />
            <StylizedTree x={1520} y={830} scale={1.2} variant="pine" swayOffset={2.1} />
            <StylizedTree x={1690} y={855} scale={1.0} variant="round" swayOffset={0.8} />

            <path
              d="M -40 910 Q 560 800 1080 885 T 1960 855 L 1960 1100 L -40 1100 Z"
              fill="url(#finaleHillB)"
            />

            {/* Iconic Kurzgesagt Bird Wearing Sunglasses Enjoying the Sunshine! */}
            <KurzgesagtBird
              x={960}
              y={840}
              scale={1.65}
              mood="sunbathing"
              bodyColor="#FF6B4A"
              wingColor="#E63950"
              bellyColor="#FFD166"
            />
          </svg>

          {/* Triumphant Closing Typography */}
          <AbsoluteFill
            style={{
              justifyContent: "flex-start",
              alignItems: "center",
              paddingTop: 72,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                opacity: closingTextSpring,
                scale: `${interpolate(closingTextSpring, [0, 1], [0.76, 1])}`,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 96,
                  fontWeight: 900,
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                  textShadow:
                    "0 10px 34px rgba(14, 30, 80, 0.45), 0 0 42px rgba(255, 209, 71, 0.65)",
                }}
              >
                ENJOY THE{" "}
                <span style={{ color: KURZ.sunCore }}>SUNSHINE</span>
              </div>
              <div
                style={{
                  marginTop: 14,
                  height: 7,
                  width: 320,
                  borderRadius: 999,
                  background: "linear-gradient(90deg, #FFF7CC, #FFD147, #FF6B2B)",
                  boxShadow: "0 4px 20px rgba(255, 145, 36, 0.55)",
                }}
              />
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
