import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTS, KURZ, seededRandom } from "../theme";
import {
  KurzgesagtStarfield,
  StylizedTree,
} from "../components/KurzgesagtPrimitives";

/**
 * SCENE 5 (Global 1170..1491 | Local 0..321 | 39.00s - 49.70s)
 *  - Local 11 (39.36s): "Plants stop growing and food chains collapse."
 *  - Local 92 (42.06s): "But deep in the ocean," -> Vertical dive through frozen ice crust!
 *  - Local 132 (43.40s): "life around hot volcanic vents could carry on,"
 *  - Local 220 (46.32s): "warmed by Earth's own heat."
 */
export const Scene5DeepOceanVents: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Signature Kurzgesagt vertical cross-section dive! (y: 0 -> -1080)
  const diveProgress = interpolate(frame, [88, 146], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const worldY = -diveProgress * 1080;

  // Food chain domino collapse timings (local 10..78)
  const chainSteps = [
    { label: "SUNLIGHT", icon: "sun", failFrame: 12 },
    { label: "PLANTS", icon: "leaf", failFrame: 28 },
    { label: "HERBIVORES", icon: "bird", failFrame: 46 },
    { label: "PREDATORS", icon: "pred", failFrame: 62 },
  ];

  // Geothermal magma pulse intensifies at "warmed by Earth's own heat" (local 215+)
  const magmaBoost = interpolate(frame, [205, 245], [0.55, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const magmaPulse = 0.88 + Math.sin(frame * 0.14) * 0.12;

  // Geothermal info badge pops in at local 218
  const geoBadge = spring({
    frame: frame - 216,
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  // Deterministic ocean particles, rising vent bubbles & bioluminescent microbes
  const microbes = useMemo(() => {
    const rng = seededRandom(505);
    return Array.from({ length: 48 }, (_, i) => ({
      id: i,
      baseX: 340 + rng() * 1240,
      baseY: 1420 + rng() * 480,
      r: 3 + rng() * 5.5,
      speed: 0.7 + rng() * 1.4,
      phase: rng() * Math.PI * 2,
      color: rng() > 0.5 ? KURZ.bioGold : rng() > 0.25 ? KURZ.bioMint : "#FF8552",
    }));
  }, []);

  const ventPlumes = useMemo(() => {
    const rng = seededRandom(555);
    const chimneys = [
      { x: 560, topY: 1620, w: 68 },
      { x: 960, topY: 1540, w: 88 },
      { x: 1350, topY: 1645, w: 64 },
    ];
    return chimneys.flatMap((c, ci) =>
      Array.from({ length: 9 }, (_, pi) => ({
        key: `${ci}-${pi}`,
        cx: c.x,
        topY: c.topY,
        offset: pi / 9,
        wobble: (rng() - 0.5) * 32,
        baseR: 18 + (c.w * 0.34),
      })),
    );
  }, []);

  // Tube worm clusters around vents
  const tubeWorms = [
    { x: 470, y: 1850, h: 95, phase: 0.2 },
    { x: 495, y: 1860, h: 118, phase: 1.1 },
    { x: 645, y: 1855, h: 88, phase: 2.0 },
    { x: 840, y: 1852, h: 110, phase: 0.7 },
    { x: 868, y: 1860, h: 132, phase: 1.6 },
    { x: 1055, y: 1855, h: 124, phase: 2.5 },
    { x: 1085, y: 1862, h: 96, phase: 0.4 },
    { x: 1255, y: 1858, h: 105, phase: 1.9 },
    { x: 1430, y: 1852, h: 115, phase: 2.9 },
  ];

  // Cute Kurzgesagt bioluminescent deep-sea fish
  const deepFish = [
    { x0: 660, y0: 1560, dir: 1, color: "#2DD4BF", accent: "#99F6E4", scale: 1.05, phase: 0 },
    { x0: 1220, y0: 1490, dir: -1, color: "#F472B6", accent: "#FBCFE8", scale: 0.92, phase: 1.7 },
    { x0: 780, y0: 1715, dir: 1, color: "#FBBF24", accent: "#FEF08A", scale: 0.85, phase: 3.1 },
    { x0: 1150, y0: 1700, dir: -1, color: "#38BDF8", accent: "#BAE6FD", scale: 0.96, phase: 4.4 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#040D1F", overflow: "hidden" }}>
      {/* Unified 2160px Tall Vertical Cross-Section World */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1920,
          height: 2160,
          translate: `0px ${worldY}px`,
        }}
      >
        {/* Top Starfield in Frozen Surface Half */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 1920, height: 1080 }}>
          <KurzgesagtStarfield seed={501} starCount={85} nebulaTintA="#14234A" nebulaTintB="#0B3B66" />
        </div>

        <svg width={1920} height={2160} viewBox="0 0 1920 2160">
          <defs>
            <linearGradient id="frozenSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#050919" />
              <stop offset="65%" stopColor="#0B1E42" />
              <stop offset="100%" stopColor="#163E70" />
            </linearGradient>
            <linearGradient id="iceCrustGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="50%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
            <linearGradient id="oceanAbyssGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#07274E" />
              <stop offset="35%" stopColor="#04152E" />
              <stop offset="80%" stopColor="#030A18" />
              <stop offset="100%" stopColor="#180814" />
            </linearGradient>
            <radialGradient id="ventWarmGlow" cx="50%" cy="62%" r="50%">
              <stop offset="0%" stopColor="#FF6B1A" stopOpacity={0.55 * magmaBoost * magmaPulse} />
              <stop offset="48%" stopColor="#EC4899" stopOpacity={0.18 * magmaBoost} />
              <stop offset="100%" stopColor="#04152E" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="magmaChamberGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF099" />
              <stop offset="28%" stopColor="#FF9E00" />
              <stop offset="68%" stopColor="#FF3D00" />
              <stop offset="100%" stopColor="#B91C1C" />
            </linearGradient>
          </defs>

          {/* ==================== TOP HALF (0..1040): FROZEN SURFACE ==================== */}
          <rect x={0} y={0} width={1920} height={1060} fill="url(#frozenSky)" opacity={0.82} />

          {/* Frozen Snow Hills */}
          <path d="M 0 820 Q 480 680 960 770 T 1920 740 L 1920 1040 L 0 1040 Z" fill="#1E3A5F" />
          <path d="M 0 890 Q 520 790 1120 870 T 1920 830 L 1920 1040 L 0 1040 Z" fill="#38BDF8" opacity={0.38} />

          {/* Frozen Brittle Trees & Dying Plants */}
          <StylizedTree x={210} y={850} scale={1.15} variant="pine" frozen={1} />
          <StylizedTree x={365} y={880} scale={0.9} variant="round" frozen={1} />
          <StylizedTree x={1560} y={855} scale={1.15} variant="pine" frozen={1} />
          <StylizedTree x={1720} y={875} scale={0.95} variant="round" frozen={1} />

          {/* FOOD CHAIN COLLAPSE DIAGRAM (Kurzgesagt Geometric Dominoes) */}
          <g transform="translate(0, 120)">
            {/* Connecting arrows */}
            {[0, 1, 2].map((i) => {
              const x1 = 440 + i * 365;
              const x2 = x1 + 195;
              const failed = frame >= chainSteps[i + 1].failFrame;
              return (
                <g key={i} opacity={failed ? 0.3 : 0.95}>
                  <line
                    x1={x1}
                    y1={330}
                    x2={x2}
                    y2={330}
                    stroke={failed ? "#475569" : "#38BDF8"}
                    strokeWidth={5}
                    strokeDasharray="12 10"
                  />
                  <polygon
                    points={`${x2 + 12},330 ${x2 - 8},318 ${x2 - 8},342`}
                    fill={failed ? "#475569" : "#38BDF8"}
                  />
                </g>
              );
            })}

            {chainSteps.map((step, i) => {
              const cx = 345 + i * 365;
              const cy = 330;
              const isFailed = frame >= step.failFrame;
              const failPop = spring({
                frame: frame - step.failFrame,
                fps,
                config: { damping: 12, stiffness: 200 },
              });
              const tilt = isFailed ? interpolate(failPop, [0, 1], [0, i % 2 === 0 ? -9 : 9]) : 0;

              return (
                <g key={step.label} transform={`translate(${cx}, ${cy}) rotate(${tilt})`}>
                  {/* Node card circle */}
                  <circle
                    r={86}
                    fill={isFailed ? "#0E1730" : "#132954"}
                    stroke={isFailed ? "#EF4444" : "#38BDF8"}
                    strokeWidth={5}
                  />

                  {/* Crisp Geometric Icon inside circle */}
                  {step.icon === "sun" && (
                    <circle r={34} fill={isFailed ? "#334155" : KURZ.sunYellow} />
                  )}
                  {step.icon === "leaf" && (
                    <path
                      d="M -28 24 Q -24 -28 32 -32 Q 28 24 -28 24 Z"
                      fill={isFailed ? "#475569" : KURZ.landBright}
                    />
                  )}
                  {step.icon === "bird" && (
                    <g opacity={isFailed ? 0.45 : 1}>
                      <rect x={-22} y={-24} width={44} height={48} rx={22} fill={isFailed ? "#475569" : "#FF6B4A"} />
                      <path d="M 18 -10 L 34 -4 L 18 4 Z" fill={isFailed ? "#64748B" : "#FFB830"} />
                    </g>
                  )}
                  {step.icon === "pred" && (
                    <polygon
                      points="0,-34 32,24 -32,24"
                      fill={isFailed ? "#475569" : "#A855F7"}
                    />
                  )}

                  {/* Label Pill */}
                  <rect x={-90} y={104} width={180} height={38} rx={19} fill="rgba(7, 13, 34, 0.85)" />
                  <text
                    x={0}
                    y={129}
                    textAnchor="middle"
                    fill={isFailed ? "#94A3B8" : "#FFFFFF"}
                    fontFamily={FONTS.mono}
                    fontSize={18}
                    fontWeight={700}
                    letterSpacing="1.5"
                  >
                    {step.label}
                  </text>

                  {/* Dramatic Coral Red X Stamp */}
                  {isFailed && (
                    <g scale={failPop} transform={`scale(${failPop})`}>
                      <line x1={-46} y1={-46} x2={46} y2={46} stroke="#F43F5E" strokeWidth={11} strokeLinecap="round" />
                      <line x1={46} y1={-46} x2={-46} y2={46} stroke="#F43F5E" strokeWidth={11} strokeLinecap="round" />
                    </g>
                  )}
                </g>
              );
            })}
          </g>

          {/* ==================== THICK FROZEN OCEAN ICE CRUST (1000..1210) ==================== */}
          <path
            d="M 0 1000 L 1920 1000 L 1920 1165 L 1760 1192 L 1540 1160 L 1320 1202 L 1080 1168 L 840 1206 L 600 1164 L 340 1196 L 140 1165 L 0 1188 Z"
            fill="url(#iceCrustGrad)"
          />
          {/* Crystalline facets on ice crust */}
          <polygon points="180,1000 320,1000 260,1150" fill="#FFFFFF" opacity={0.32} />
          <polygon points="740,1000 940,1000 840,1180" fill="#FFFFFF" opacity={0.26} />
          <polygon points="1340,1000 1560,1000 1440,1160" fill="#FFFFFF" opacity={0.3} />

          {/* ==================== BOTTOM HALF (1160..2160): DEEP OCEAN ABYSS ==================== */}
          <rect x={0} y={1155} width={1920} height={1005} fill="url(#oceanAbyssGrad)" />
          {/* Re-overlay bottom crystalline ice ceiling cleanly over abyss */}
          <path
            d="M 0 1080 L 1920 1080 L 1920 1165 L 1760 1192 L 1540 1160 L 1320 1202 L 1080 1168 L 840 1206 L 600 1164 L 340 1196 L 140 1165 L 0 1188 Z"
            fill="url(#iceCrustGrad)"
          />
          <polygon points="140,1080 380,1080 340,1196" fill="#FFFFFF" opacity={0.28} />
          <polygon points="780,1080 1020,1080 840,1206" fill="#FFFFFF" opacity={0.22} />
          <polygon points="1260,1080 1500,1080 1320,1202" fill="#FFFFFF" opacity={0.26} />
          <text
            x={960}
            y={1132}
            textAnchor="middle"
            fill="#07274E"
            fontFamily={FONTS.mono}
            fontSize={20}
            fontWeight={800}
            letterSpacing="4"
          >
            SOLID FROZEN OCEAN CRUST
          </text>

          {/* Warm Glowing Oasis Halo around the Volcanic Vents */}
          <ellipse cx={960} cy={1730} rx={780} ry={430} fill="url(#ventWarmGlow)" />

          {/* Rising Mineral Smoke Pill-Clouds from Volcanic Vents */}
          {ventPlumes.map((p) => {
            const prog = ((frame * 0.014 + p.offset) % 1);
            const py = p.topY - prog * 360;
            const px = p.cx + Math.sin(prog * 8 + p.offset * 10) * 26 + p.wobble * prog;
            const r = p.baseR * (0.65 + prog * 1.35);
            const op = (1 - prog) * 0.55;
            const fill = prog < 0.25 ? "#FF8A1E" : prog < 0.5 ? "#9D174D" : "#312E81";
            return <circle key={p.key} cx={px} cy={py} r={r} fill={fill} opacity={op} />;
          })}

          {/* THREE VOLCANIC HYDROTHERMAL CHIMNEYS (Kurzgesagt Geometric Rocks) */}
          {[
            { x: 560, topY: 1620, w: 120 },
            { x: 960, topY: 1540, w: 154 },
            { x: 1350, topY: 1645, w: 116 },
          ].map((c, idx) => (
            <g key={idx}>
              {/* Outer dark volcanic basalt body */}
              <path
                d={`M ${c.x - c.w * 0.65} 1900 L ${c.x - c.w * 0.32} ${c.topY} L ${c.x + c.w * 0.32} ${c.topY} L ${c.x + c.w * 0.68} 1900 Z`}
                fill="#1E1B3A"
              />
              {/* Lit warm rim facet */}
              <path
                d={`M ${c.x - c.w * 0.32} ${c.topY} L ${c.x + c.w * 0.05} ${c.topY} L ${c.x + c.w * 0.14} 1900 L ${c.x - c.w * 0.65} 1900 Z`}
                fill="#2E2652"
              />
              {/* Glowing internal magma conduit rising from Earth's core! */}
              <path
                d={`M ${c.x - 16} 1980 L ${c.x - 10} ${c.topY + 4} L ${c.x + 10} ${c.topY + 4} L ${c.x + 18} 1980 Z`}
                fill="url(#magmaChamberGrad)"
                opacity={0.85 * magmaPulse}
              />
              {/* Blazing orange-gold vent opening glow */}
              <ellipse
                cx={c.x}
                cy={c.topY + 4}
                rx={c.w * 0.32}
                ry={12}
                fill="#FFD147"
                opacity={0.9 * magmaPulse}
              />
            </g>
          ))}

          {/* Swaying Crimson-Plumed Giant Tube Worms (Riftia) */}
          {tubeWorms.map((w, i) => {
            const sway = Math.sin(frame * 0.09 + w.phase) * 14;
            return (
              <g key={i}>
                <path
                  d={`M ${w.x} ${w.y} Q ${w.x + sway * 0.5} ${w.y - w.h * 0.5} ${w.x + sway} ${w.y - w.h}`}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth={11}
                  strokeLinecap="round"
                />
                {/* Bright crimson feather plume */}
                <ellipse
                  cx={w.x + sway}
                  cy={w.y - w.h - 10}
                  rx={10}
                  ry={18}
                  fill="#F43F5E"
                />
                <ellipse
                  cx={w.x + sway}
                  cy={w.y - w.h - 14}
                  rx={5}
                  ry={10}
                  fill="#FDA4AF"
                />
              </g>
            );
          })}

          {/* Cute Kurzgesagt Bioluminescent Deep-Sea Fish Swimming Around Warm Vents */}
          {deepFish.map((f, i) => {
            const swimX = f.x0 + Math.sin(frame * 0.032 + f.phase) * 85;
            const swimY = f.y0 + Math.cos(frame * 0.055 + f.phase) * 22;
            const tailWag = Math.sin(frame * 0.35 + f.phase) * 16;
            return (
              <g
                key={i}
                transform={`translate(${swimX}, ${swimY}) scale(${f.dir * f.scale}, ${f.scale})`}
              >
                {/* Tail */}
                <g transform={`translate(-26, 0) rotate(${tailWag})`}>
                  <path d="M 0 0 L -22 -16 L -16 0 L -22 16 Z" fill={f.accent} />
                </g>
                {/* Capsule fish body */}
                <ellipse cx={0} cy={0} rx={30} ry={18} fill={f.color} />
                <ellipse cx={4} cy={-4} rx={18} ry={8} fill={f.accent} opacity={0.55} />
                {/* Cute glowing angler lure */}
                <path d="M 14 -14 Q 32 -32 42 -16" fill="none" stroke={f.accent} strokeWidth={2.5} />
                <circle cx={42} cy={-16} r={6} fill="#FFF7CC" />
                <circle cx={42} cy={-16} r={13} fill={f.accent} opacity={0.32} />
                {/* Cute big eye */}
                <circle cx={14} cy={-2} r={6.5} fill="#FFFFFF" />
                <circle cx={16} cy={-2} r={3.5} fill="#070B1E" />
              </g>
            );
          })}

          {/* Sparkling Chemosynthetic Microbes & Rising Warm Bubbles */}
          {microbes.map((m) => {
            const my = m.baseY - ((frame * m.speed * 1.4 + m.id * 22) % 440);
            const mx = m.baseX + Math.sin(frame * 0.06 + m.phase) * 22;
            const twinkle = 0.5 + 0.5 * Math.sin(frame * 0.18 + m.phase);
            return (
              <circle
                key={m.id}
                cx={mx}
                cy={my}
                r={m.r}
                fill={m.color}
                opacity={0.35 + 0.65 * twinkle}
              />
            );
          })}

          {/* DARK SEAFLOOR BEDROCK + EARTH'S GLOWING GEOTHERMAL MAGMA CHAMBER CUTAWAY */}
          <path
            d="M 0 1850 Q 320 1810 640 1860 T 1280 1845 T 1920 1860 L 1920 2160 L 0 2160 Z"
            fill="#14112B"
          />
          {/* Glowing Magma Chamber Cutaway at bottom ("warmed by Earth's own heat") */}
          <path
            d="M 0 1985 Q 480 1915 960 1955 T 1920 1975 L 1920 2160 L 0 2160 Z"
            fill="url(#magmaChamberGrad)"
            opacity={0.92 * magmaPulse}
          />
          {/* Rising golden heat-wave chevrons from Earth's magma */}
          {[360, 760, 1160, 1560].map((hx, idx) => {
            const lift = ((frame * 1.8 + idx * 24) % 90);
            return (
              <path
                key={hx}
                d={`M ${hx - 24} ${2020 - lift} L ${hx} ${2000 - lift} L ${hx + 24} ${2020 - lift}`}
                fill="none"
                stroke="#FFF7CC"
                strokeWidth={4}
                strokeLinecap="round"
                opacity={(1 - lift / 90) * 0.8 * magmaBoost}
              />
            );
          })}
        </svg>

        {/* Geothermal Callout Badge in Deep Ocean Half */}
        <div
          style={{
            position: "absolute",
            top: 1235,
            right: 76,
            opacity: geoBadge,
            scale: `${interpolate(geoBadge, [0, 1], [0.8, 1])}`,
            backgroundColor: "rgba(24, 11, 32, 0.84)",
            border: "2.5px solid #FF8A1E",
            borderRadius: 24,
            padding: "20px 30px",
            boxShadow: "0 14px 40px rgba(255, 94, 26, 0.32)",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: KURZ.sunYellow,
            }}
          >
            DEEP OCEAN SANCTUARY
          </div>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 34,
              fontWeight: 900,
              color: "#FFFFFF",
              marginTop: 4,
            }}
          >
            EARTH&apos;S GEOTHERMAL HEAT
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              color: "#FDBA74",
              marginTop: 4,
            }}
          >
            VOLCANIC VENTS • UP TO 400°C
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
