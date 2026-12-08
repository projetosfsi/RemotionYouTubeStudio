import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTS, KURZ, seededRandom } from "../theme";
import { FreezingEarth3DCanvas } from "../components/CosmicThreeScene";

/**
 * SCENE 4 (Global 870..1182 | Local 0..312 | 29.00s - 39.40s)
 *  - Local 12 (29.40s): "Without the sun's heat, Earth cools fast."
 *  - Local 80 (31.68s): "Within a week, the surface drops to about minus 18 degrees."
 *  - Local 197 (35.56s): "Within a year, about minus 70."
 */
export const Scene4GreatFreeze: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animated temperature readout (+15°C -> -18°C -> -70°C) locked tightly to spoken numbers
  const tempC = interpolate(
    frame,
    [0, 35, 80, 150, 185, 236],
    [15, 8, -2, -18, -24, -70],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const displayTemp = Math.round(tempC);

  // Liquid column height inside thermometer (normalized 0.08..0.88)
  const mercuryFill = interpolate(tempC, [-80, 20], [0.1, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Frost intensity across scene UI
  const frostLevel = interpolate(frame, [65, 235], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Milestone pop-ins
  const weekCard = spring({
    frame: frame - 84,
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const yearCard = spring({
    frame: frame - 196,
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  // Animated temperature cooling spline progress
  const graphDraw = interpolate(frame, [18, 150, 185, 238], [0.05, 0.52, 0.56, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Deterministic falling geometric snowflakes
  const snowflakes = useMemo(() => {
    const rng = seededRandom(444);
    return Array.from({ length: 34 }, (_, i) => ({
      id: i,
      x: rng() * 1920,
      y: rng() * 1080,
      size: 6 + rng() * 14,
      speedY: 1.4 + rng() * 2.8,
      driftPhase: rng() * Math.PI * 2,
      rotSpeed: (rng() - 0.5) * 2.2,
    }));
  }, []);

  const thermColor =
    tempC > 0 ? KURZ.sunAmber : tempC > -30 ? KURZ.iceCyan : "#60A5FA";

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 50%, #0E224A 0%, ${KURZ.spaceDeep} 60%, ${KURZ.obsidian} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Subtle icy radial frost bloom behind 3D Earth */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.25) 0%, rgba(14, 165, 233, 0.08) 38%, rgba(4, 6, 16, 0) 70%)",
          opacity: 0.4 + frostLevel * 0.6,
          pointerEvents: "none",
        }}
      />

      {/* CENTERPIECE: Three.js 3D Freezing Snowball Earth */}
      <FreezingEarth3DCanvas localFrame={frame} />

      {/* ================================================================= */}
      {/* LEFT HUD: KURZGESAGT STYLIZED VERTICAL THERMOMETER                */}
      {/* ================================================================= */}
      <div
        style={{
          position: "absolute",
          left: 88,
          top: 160,
          width: 320,
          height: 700,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Big Digital Temperature Readout */}
        <div
          style={{
            backgroundColor: "rgba(9, 17, 44, 0.84)",
            border: `2.5px solid ${thermColor}`,
            borderRadius: 24,
            padding: "16px 32px",
            marginBottom: 26,
            boxShadow: `0 12px 36px rgba(0, 0, 0, 0.5), 0 0 28px ${thermColor}44`,
            textAlign: "center",
            minWidth: 240,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: KURZ.textSoft,
            }}
          >
            SURFACE TEMP
          </div>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 66,
              fontWeight: 900,
              lineHeight: 1.05,
              color: thermColor,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {displayTemp > 0 ? `+${displayTemp}°C` : `${displayTemp}°C`}
          </div>
        </div>

        {/* Geometric Vector Thermometer Tube */}
        <svg width={220} height={470} viewBox="0 0 220 470">
          {/* Outer frosted glass capsule */}
          <rect
            x={82}
            y={16}
            width={56}
            height={346}
            rx={28}
            fill="rgba(15, 28, 66, 0.82)"
            stroke="#7DD3FC"
            strokeWidth={4}
          />
          {/* Bulb outer */}
          <circle
            cx={110}
            cy={390}
            r={52}
            fill="rgba(15, 28, 66, 0.9)"
            stroke="#7DD3FC"
            strokeWidth={4}
          />

          {/* Tick marks on left side */}
          {[
            { label: "+15°", y: 54 },
            { label: "0°", y: 122 },
            { label: "-18°", y: 204 },
            { label: "-70°", y: 318 },
          ].map((tk) => (
            <g key={tk.label}>
              <line
                x1={56}
                y1={tk.y}
                x2={78}
                y2={tk.y}
                stroke="#94A3B8"
                strokeWidth={3}
                strokeLinecap="round"
              />
              <text
                x={46}
                y={tk.y + 6}
                textAnchor="end"
                fill="#CBD5F5"
                fontFamily={FONTS.mono}
                fontSize={16}
                fontWeight={700}
              >
                {tk.label}
              </text>
            </g>
          ))}

          {/* Dynamic Liquid Column */}
          <rect
            x={94}
            y={352 - mercuryFill * 316}
            width={32}
            height={mercuryFill * 316 + 38}
            rx={16}
            fill={thermColor}
          />
          <circle cx={110} cy={390} r={36} fill={thermColor} />
          {/* Glossy highlight pill */}
          <rect
            x={98}
            y={34}
            width={9}
            height={300}
            rx={4.5}
            fill="#FFFFFF"
            opacity={0.22}
          />
          <circle cx={96} cy={376} r={10} fill="#FFFFFF" opacity={0.35} />

          {/* Animated Ice Spikes Crystallizing on Thermometer Glass */}
          {frostLevel > 0.25 && (
            <g opacity={interpolate(frostLevel, [0.25, 0.8], [0, 0.92], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <polygon points="138,240 176,222 146,256" fill="#E0F2FE" />
              <polygon points="138,288 188,284 144,308" fill="#BAE6FD" />
              <polygon points="82,270 46,258 76,290" fill="#E0F2FE" />
              <polygon points="154,376 196,368 158,398" fill="#7DD3FC" />
              <polygon points="62,395 26,412 68,414" fill="#BAE6FD" />
            </g>
          )}
        </svg>
      </div>

      {/* ================================================================= */}
      {/* RIGHT HUD: COOLING CURVE + 1 WEEK (-18°C) & 1 YEAR (-70°C) CARDS  */}
      {/* ================================================================= */}
      <div
        style={{
          position: "absolute",
          right: 76,
          top: 165,
          width: 450,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Cooling Curve Card */}
        <div
          style={{
            backgroundColor: "rgba(9, 17, 44, 0.84)",
            border: "2px solid rgba(125, 211, 252, 0.35)",
            borderRadius: 28,
            padding: "24px 28px",
            backdropFilter: "blur(8px)",
            boxShadow: "0 14px 40px rgba(0, 0, 0, 0.5)",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: KURZ.iceCyan,
              marginBottom: 14,
            }}
          >
            GLOBAL TEMPERATURE DROP
          </div>

          <svg width={394} height={210} viewBox="0 0 394 210">
            <defs>
              <linearGradient id="coolCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={KURZ.sunAmber} />
                <stop offset="48%" stopColor={KURZ.iceCyan} />
                <stop offset="100%" stopColor="#60A5FA" />
              </linearGradient>
            </defs>

            {/* Horizontal reference lines */}
            {[34, 88, 142, 188].map((y) => (
              <line
                key={y}
                x1={10}
                y1={y}
                x2={384}
                y2={y}
                stroke="rgba(148, 179, 255, 0.16)"
                strokeWidth={1.5}
              />
            ))}

            {/* Animated Cooling Curve */}
            <path
              d="M 22 34 C 85 52, 130 118, 200 132 C 265 144, 315 174, 372 184"
              fill="none"
              stroke="url(#coolCurveGrad)"
              strokeWidth={6}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - graphDraw}
            />

            {/* Milestone Nodes */}
            <circle cx={22} cy={34} r={7} fill={KURZ.sunAmber} />
            <text x={24} y={20} fill="#FDE68A" fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
              +15°C
            </text>

            {graphDraw > 0.48 && (
              <g>
                <circle cx={200} cy={132} r={9} fill={KURZ.iceCyan} stroke="#FFFFFF" strokeWidth={3} />
                <text x={200} y={114} textAnchor="middle" fill="#E0F2FE" fontFamily={FONTS.mono} fontSize={15} fontWeight={700}>
                  -18°C
                </text>
              </g>
            )}

            {graphDraw > 0.94 && (
              <g>
                <circle cx={372} cy={184} r={10} fill="#60A5FA" stroke="#FFFFFF" strokeWidth={3} />
                <text x={364} y={166} textAnchor="end" fill="#BAE6FD" fontFamily={FONTS.mono} fontSize={15} fontWeight={700}>
                  -70°C
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Milestone 1: WITHIN A WEEK -> -18°C */}
        <div
          style={{
            opacity: weekCard,
            scale: `${interpolate(weekCard, [0, 1], [0.8, 1])}`,
            translate: `${interpolate(weekCard, [0, 1], [40, 0])}px 0px`,
            backgroundColor: "rgba(12, 34, 72, 0.88)",
            border: "2.5px solid #38BDF8",
            borderRadius: 24,
            padding: "20px 28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 12px 34px rgba(14, 165, 233, 0.25)",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: KURZ.iceLight,
              }}
            >
              WITHIN 1 WEEK
            </div>
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 21,
                fontWeight: 600,
                color: KURZ.textSoft,
                marginTop: 4,
              }}
            >
              Surface freezes solid
            </div>
          </div>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 52,
              fontWeight: 900,
              color: "#38BDF8",
            }}
          >
            -18°C
          </div>
        </div>

        {/* Milestone 2: WITHIN A YEAR -> -70°C */}
        <div
          style={{
            opacity: yearCard,
            scale: `${interpolate(yearCard, [0, 1], [0.8, 1])}`,
            translate: `${interpolate(yearCard, [0, 1], [40, 0])}px 0px`,
            backgroundColor: "rgba(15, 28, 76, 0.92)",
            border: "2.5px solid #93C5FD",
            borderRadius: 24,
            padding: "20px 28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 14px 40px rgba(96, 165, 250, 0.35)",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: "#BFDBFE",
              }}
            >
              WITHIN 1 YEAR
            </div>
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 21,
                fontWeight: 600,
                color: KURZ.textSoft,
                marginTop: 4,
              }}
            >
              Global ice world
            </div>
          </div>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 52,
              fontWeight: 900,
              color: "#E0F2FE",
              textShadow: "0 0 22px rgba(147, 197, 253, 0.7)",
            }}
          >
            -70°C
          </div>
        </div>
      </div>

      {/* Swirling Geometric Snowflakes Foreground Parallax */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: interpolate(frostLevel, [0.15, 0.75], [0, 0.75], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {snowflakes.map((s) => {
          const sy = ((s.y + frame * s.speedY) % 1120) - 20;
          const sx = s.x + Math.sin(frame * 0.04 + s.driftPhase) * 28;
          const rot = frame * s.rotSpeed;
          return (
            <g
              key={s.id}
              transform={`translate(${sx}, ${sy}) rotate(${rot})`}
              stroke="#E0F2FE"
              strokeWidth={2}
              strokeLinecap="round"
            >
              <line x1={-s.size} y1={0} x2={s.size} y2={0} />
              <line x1={0} y1={-s.size} x2={0} y2={s.size} />
              <line
                x1={-s.size * 0.7}
                y1={-s.size * 0.7}
                x2={s.size * 0.7}
                y2={s.size * 0.7}
              />
              <line
                x1={-s.size * 0.7}
                y1={s.size * 0.7}
                x2={s.size * 0.7}
                y2={-s.size * 0.7}
              />
            </g>
          );
        })}
      </svg>

      {/* Subtle icy rim vignette */}
      <AbsoluteFill
        style={{
          boxShadow: `inset 0 0 ${110 + frostLevel * 90}px rgba(125, 211, 252, ${
            0.12 + frostLevel * 0.24
          })`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
