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
  PillCloud,
  StylizedSun2D,
  StylizedTree,
} from "../components/KurzgesagtPrimitives";

/**
 * SCENE 2 (Global 306..600 | Local 0..294 | 10.20s - 20.00s)
 *  - Local 18 (10.8s): "At first, nothing would happen."
 *  - Local 76 (12.7s): "Sunlight takes about eight minutes to reach us."
 *  - Local 155 (15.4s): "So for eight minutes, life goes on as normal."
 *  - Local 270..294: Countdown reaches 00:00 as darkness wavefront arrives!
 */
export const Scene2EightMinutes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase transition: Cosmic Light-Travel Diagram (0..148) -> Zoom into Sunny Kurzgesagt Earth (148..294)
  const zoomToEarth = interpolate(frame, [132, 166], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Darkness front travels from Sun (x=290) toward Earth (x=1590) over frames 10..278
  const darknessProgress = interpolate(frame, [10, 276], [0.05, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const darknessFrontX = interpolate(darknessProgress, [0, 1], [310, 1580]);

  // Remaining time on the 8:00 countdown (seconds: 480 -> 0)
  const remainingSec = Math.max(
    0,
    Math.round(
      interpolate(frame, [10, 145, 272], [480, 180, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );
  const mins = String(Math.floor(remainingSec / 60)).padStart(2, "0");
  const secs = String(remainingSec % 60).padStart(2, "0");

  // Clock widget pop-in right around "eight minutes" (local 66)
  const clockSpring = spring({
    frame: frame - 64,
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  // Final giant shadow wipe sweeping across the sunny landscape at local 268..294
  const shadowSweep = interpolate(frame, [266, 292], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  // Photon wave packets still in flight between darknessFrontX and Earth (x=1590)
  const photonIndices = Array.from({ length: 14 }, (_, i) => i);

  // Cosmic view zooms smoothly into Earth at x=1590, y=540
  const cosmicScale = interpolate(zoomToEarth, [0, 1], [1, 3.8]);
  const cosmicTx = interpolate(zoomToEarth, [0, 1], [0, -1900]);

  return (
    <AbsoluteFill style={{ backgroundColor: KURZ.spaceDeep, overflow: "hidden" }}>
      {/* ================================================================= */}
      {/* PART A: COSMIC 8-MINUTE PHOTON STREAM DIAGRAM                     */}
      {/* ================================================================= */}
      {zoomToEarth < 0.99 && (
        <AbsoluteFill
          style={{
            opacity: 1 - interpolate(zoomToEarth, [0.55, 0.98], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            background: `radial-gradient(circle at 82% 50%, #162B66 0%, ${KURZ.spaceDeep} 62%, ${KURZ.obsidian} 100%)`,
          }}
        >
          <KurzgesagtStarfield seed={202} starCount={90} driftX={-frame * 0.4} />

          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{
              position: "absolute",
              inset: 0,
              transform: `translate(${cosmicTx}px, 0px) scale(${cosmicScale})`,
              transformOrigin: "83% 50%",
            }}
          >
            <defs>
              <linearGradient id="photonBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF9F1C" stopOpacity="0.1" />
                <stop offset="20%" stopColor="#FFD147" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FFF7CC" stopOpacity="0.85" />
              </linearGradient>
              <linearGradient id="earthOcean2d" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="60%" stopColor="#0284C7" />
                <stop offset="100%" stopColor="#073B7A" />
              </linearGradient>
              <radialGradient id="earthHalo2d" cx="50%" cy="50%" r="50%">
                <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </radialGradient>
              <clipPath id="earthClip2d">
                <circle cx={1590} cy={540} r={116} />
              </clipPath>
            </defs>

            {/* Distance Ruler Line (150 MILLION KM) */}
            <g opacity={0.85}>
              <line
                x1={310}
                y1={760}
                x2={1590}
                y2={760}
                stroke="#4F6BA8"
                strokeWidth={3}
                strokeDasharray="10 10"
              />
              <circle cx={310} cy={760} r={7} fill="#64748B" />
              <circle cx={1590} cy={760} r={7} fill={KURZ.iceCyan} />
              <rect
                x={765}
                y={736}
                width={370}
                height={48}
                rx={24}
                fill="#0D1638"
                stroke="#38BDF8"
                strokeWidth={2}
              />
              <text
                x={950}
                y={768}
                textAnchor="middle"
                fill="#E0F2FE"
                fontFamily={FONTS.mono}
                fontSize={22}
                fontWeight={700}
                letterSpacing="2"
              >
                150 MILLION KM • LIGHT
              </text>
            </g>

            {/* Glowing corridor of remaining sunlight still en route to Earth */}
            {darknessFrontX < 1560 && (
              <g>
                <rect
                  x={darknessFrontX}
                  y={474}
                  width={Math.max(0, 1590 - darknessFrontX)}
                  height={132}
                  rx={66}
                  fill="url(#photonBeamGrad)"
                  opacity={0.18}
                />

                {/* Animated photon wave capsules racing rightward */}
                {photonIndices.map((idx) => {
                  const baseOffset = ((frame * 14 + idx * 102) % 1340) + 270;
                  const px = baseOffset;
                  if (px < darknessFrontX + 24 || px > 1520) return null;
                  const row = idx % 3;
                  const py = 540 + (row - 1) * 34 + Math.sin(frame * 0.25 + idx) * 6;
                  return (
                    <g key={idx}>
                      <rect
                        x={px - 34}
                        y={py - 7}
                        width={68}
                        height={14}
                        rx={7}
                        fill={row === 1 ? KURZ.sunCore : KURZ.sunYellow}
                        opacity={0.95}
                      />
                      <circle cx={px + 34} cy={py} r={10} fill="#FFFBEB" opacity={0.9} />
                    </g>
                  );
                })}
              </g>
            )}

            {/* Trailing Darkness Wavefront Marker */}
            <g transform={`translate(${darknessFrontX}, 540)`}>
              <line
                x1={0}
                y1={-125}
                x2={0}
                y2={125}
                stroke={KURZ.neonCyan}
                strokeWidth={4}
                strokeDasharray="8 8"
                opacity={0.9}
              />
              <rect x={-96} y={-166} width={192} height={38} rx={19} fill="#141C42" stroke={KURZ.neonCyan} strokeWidth={2} />
              <text
                x={0}
                y={-141}
                textAnchor="middle"
                fill={KURZ.neonCyan}
                fontFamily={FONTS.mono}
                fontSize={16}
                fontWeight={700}
              >
                LAST PHOTONS →
              </text>
            </g>

            {/* Extinguished Dead Sun (Left) */}
            <StylizedSun2D x={280} y={540} radius={132} alive={0} />
            <text
              x={280}
              y={718}
              textAnchor="middle"
              fill={KURZ.textMuted}
              fontFamily={FONTS.display}
              fontSize={24}
              fontWeight={800}
              letterSpacing="2"
            >
              SUN (OFF)
            </text>

            {/* Vibrant Kurzgesagt Earth (Right) — still brightly lit! */}
            <circle cx={1590} cy={540} r={168} fill="url(#earthHalo2d)" />
            <circle cx={1590} cy={540} r={116} fill="url(#earthOcean2d)" />
            <g clipPath="url(#earthClip2d)">
              {/* Stylized geometric continents */}
              <path
                d="M 1495 480 Q 1545 450 1585 485 Q 1605 515 1565 545 Q 1525 565 1500 535 Z"
                fill={KURZ.landBright}
              />
              <path
                d="M 1575 565 Q 1630 550 1665 595 Q 1675 635 1615 645 Q 1565 625 1575 565 Z"
                fill={KURZ.landMid}
              />
              <path
                d="M 1625 460 Q 1675 445 1705 495 Q 1685 525 1635 510 Z"
                fill={KURZ.landBright}
              />
              {/* Cute rounded white cloud pills */}
              <rect x={1515} y={505} width={66} height={16} rx={8} fill="#FFFFFF" opacity={0.88} />
              <rect x={1605} y={578} width={54} height={14} rx={7} fill="#FFFFFF" opacity={0.85} />
              {/* Crisp flat terminator crescent on right side */}
              <path
                d="M 1628 420 A 116 116 0 0 1 1628 660 A 90 116 0 0 0 1628 420 Z"
                fill="#071B42"
                opacity={0.42}
              />
            </g>
            <text
              x={1590}
              y={718}
              textAnchor="middle"
              fill={KURZ.iceLight}
              fontFamily={FONTS.display}
              fontSize={24}
              fontWeight={800}
              letterSpacing="2"
            >
              EARTH (STILL LIT)
            </text>
          </svg>

          {/* Hero Kurzgesagt 8-Minute Countdown Widget (Top Center) */}
          <div
            style={{
              position: "absolute",
              top: 68,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              opacity: clockSpring,
              scale: `${interpolate(clockSpring, [0, 1], [0.7, 1])}`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                backgroundColor: "rgba(12, 20, 52, 0.86)",
                border: "2.5px solid rgba(255, 209, 71, 0.6)",
                borderRadius: 28,
                padding: "18px 40px",
                boxShadow: "0 16px 50px rgba(0, 0, 0, 0.55)",
              }}
            >
              {/* Animated mini clock icon */}
              <svg width={58} height={58} viewBox="0 0 60 60">
                <circle cx={30} cy={30} r={25} fill="#18255A" stroke={KURZ.sunYellow} strokeWidth={4} />
                <line
                  x1={30}
                  y1={30}
                  x2={30 + Math.cos((frame * 0.14) - Math.PI / 2) * 16}
                  y2={30 + Math.sin((frame * 0.14) - Math.PI / 2) * 16}
                  stroke={KURZ.sunCore}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <circle cx={30} cy={30} r={4} fill={KURZ.sunOrange} />
              </svg>

              <div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: KURZ.sunYellow,
                  }}
                >
                  SUNLIGHT TRAVEL TIME
                </div>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 54,
                    fontWeight: 900,
                    lineHeight: 1.05,
                    color: "#FFFFFF",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {mins}:{secs}
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================================================================= */}
      {/* PART B: SUNNY KURZGESAGT EARTH LANDSCAPE ("life goes on normal")  */}
      {/* ================================================================= */}
      {zoomToEarth > 0.05 && (
        <AbsoluteFill
          style={{
            opacity: interpolate(zoomToEarth, [0.25, 0.85], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: `${interpolate(zoomToEarth, [0, 1], [1.22, 1])}`,
          }}
        >
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <defs>
              <linearGradient id="sunnySkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={KURZ.skyDayTop} />
                <stop offset="56%" stopColor={KURZ.skyDayMid} />
                <stop offset="100%" stopColor={KURZ.skyDayHorizon} />
              </linearGradient>
              <linearGradient id="hillFar" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="hillMid" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2AD382" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
              <linearGradient id="hillNear" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#065F46" />
              </linearGradient>
            </defs>

            {/* Vibrant Sky */}
            <rect width={1920} height={1080} fill="url(#sunnySkyGrad)" />

            {/* Bright Warm Sun (still visible in Earth's sky!) */}
            <StylizedSun2D x={1520} y={230} radius={92} alive={1} />

            {/* Drifting Kurzgesagt Pill Clouds */}
            <PillCloud x={340 + frame * 0.45} y={210} scale={1.25} />
            <PillCloud x={960 + frame * 0.3} y={165} scale={0.95} />
            <PillCloud x={1280 + frame * 0.52} y={310} scale={1.1} />

            {/* Layered Geometric Rolling Hills */}
            <path
              d="M -40 760 Q 420 580 960 680 T 1960 650 L 1960 1100 L -40 1100 Z"
              fill="url(#hillFar)"
            />
            <path
              d="M -40 820 Q 540 660 1140 780 T 1960 740 L 1960 1100 L -40 1100 Z"
              fill="url(#hillMid)"
            />

            {/* Cozy Kurzgesagt Geometric House on mid-hill */}
            <g transform="translate(1280, 680)">
              {/* Chimney smoke puffs */}
              {[0, 1, 2].map((i) => {
                const p = ((frame * 0.025 + i * 0.33) % 1);
                return (
                  <circle
                    key={i}
                    cx={48 + Math.sin(p * 5) * 10}
                    cy={-66 - p * 85}
                    r={10 + p * 16}
                    fill="#FFFFFF"
                    opacity={(1 - p) * 0.72}
                  />
                );
              })}
              {/* Chimney */}
              <rect x={36} y={-64} width={22} height={44} rx={4} fill="#E11D48" />
              {/* House wall */}
              <rect x={-72} y={-20} width={144} height={96} rx={10} fill="#FFF7ED" />
              {/* Right side flat shade */}
              <rect x={16} y={-20} width={56} height={96} rx={8} fill="#FED7AA" />
              {/* Roof */}
              <path d="M -92 -14 L 0 -86 L 92 -14 Z" fill="#F43F5E" />
              {/* Windows */}
              <rect x={-48} y={6} width={30} height={30} rx={6} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={4} />
              <rect x={28} y={6} width={30} height={30} rx={6} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={4} />
              {/* Door */}
              <rect x={-14} y={24} width={28} height={52} rx={12} fill="#F59E0B" />
            </g>

            {/* Stylized Trees */}
            <StylizedTree x={240} y={770} scale={1.15} variant="pine" swayOffset={0.4} />
            <StylizedTree x={360} y={810} scale={0.9} variant="round" swayOffset={1.3} />
            <StylizedTree x={580} y={760} scale={1.0} variant="pine" swayOffset={2.2} />
            <StylizedTree x={1560} y={785} scale={1.2} variant="pine" swayOffset={0.9} />
            <StylizedTree x={1700} y={810} scale={1.0} variant="round" swayOffset={2.8} />

            {/* Foreground lush hill */}
            <path
              d="M -40 900 Q 520 770 1080 865 T 1960 830 L 1960 1100 L -40 1100 Z"
              fill="url(#hillNear)"
            />

            {/* Two iconic Kurzgesagt Birds enjoying normal life! */}
            <KurzgesagtBird
              x={760}
              y={815}
              scale={1.45}
              mood="happy"
              bodyColor="#FF6B4A"
              wingColor="#E63950"
              bellyColor="#FFD166"
            />
            <KurzgesagtBird
              x={930}
              y={835}
              scale={1.15}
              flipX
              mood="happy"
              bodyColor="#38BDF8"
              wingColor="#0284C7"
              bellyColor="#E0F2FE"
              frameOffset={18}
            />
          </svg>

          {/* Compact Corner Countdown Pill ticking down to 00:00 */}
          <div
            style={{
              position: "absolute",
              top: 54,
              left: 68,
              display: "flex",
              alignItems: "center",
              gap: 16,
              backgroundColor: "rgba(9, 17, 44, 0.82)",
              border: `2px solid ${remainingSec <= 20 ? KURZ.sunOrange : KURZ.sunYellow}`,
              borderRadius: 999,
              padding: "12px 30px",
              backdropFilter: "blur(8px)",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.35)",
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                backgroundColor: remainingSec <= 20 ? "#EF4444" : KURZ.sunYellow,
                boxShadow: `0 0 14px ${remainingSec <= 20 ? "#EF4444" : KURZ.sunYellow}`,
              }}
            />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 28,
                fontWeight: 700,
                color: "#FFFFFF",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              T-{mins}:{secs}
            </span>
          </div>

          {/* Incoming darkness shadow edge sweeping right before Scene 3 */}
          {shadowSweep > 0 && (
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(90deg, rgba(4, 6, 16, 0.98) 0%, rgba(4, 6, 16, 0.92) 72%, rgba(4, 6, 16, 0) 100%)",
                translate: `${interpolate(shadowSweep, [0, 1], [-1920, 0])}px 0px`,
                pointerEvents: "none",
              }}
            />
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
