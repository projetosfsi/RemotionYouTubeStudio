import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BIO, MICRO_FONTS, microRandom } from "../theme";
import { MicroConfettiBg } from "../components/MicrobeKit";

/**
 * Iconic flat-vector Kurzgesagt Bird (clean geometric circles, crisp white eye, orange beak).
 */
const KurzgesagtBird: React.FC<{
  x: number;
  y: number;
  scale?: number;
  bodyColor: string;
  wingColor: string;
  bellyColor?: string;
  flipX?: boolean;
  flapAngle?: number;
  bobY?: number;
}> = ({
  x,
  y,
  scale = 1,
  bodyColor,
  wingColor,
  bellyColor,
  flipX = false,
  flapAngle = 0,
  bobY = 0,
}) => (
  <g
    transform={`translate(${x}, ${y + bobY}) scale(${flipX ? -scale : scale}, ${scale})`}
  >
    {/* Cute orange feet */}
    <rect
      x={-18}
      y={56}
      width={14}
      height={32}
      rx={7}
      fill="#FF8A1B"
      transform="rotate(14 -11 72)"
    />
    <rect
      x={10}
      y={56}
      width={14}
      height={32}
      rx={7}
      fill="#FF8A1B"
      transform="rotate(-10 17 72)"
    />
    {/* Tail feathers */}
    <ellipse
      cx={-58}
      cy={12}
      rx={28}
      ry={16}
      fill={wingColor}
      transform="rotate(-24 -58 12)"
    />
    {/* Main round bird body */}
    <circle cx={0} cy={14} r={58} fill={bodyColor} />
    {bellyColor && (
      <path
        d="M -22 52 A 46 46 0 0 0 54 14 A 48 48 0 0 1 -22 52 Z"
        fill={bellyColor}
      />
    )}
    {/* Head */}
    <circle cx={24} cy={-38} r={42} fill={bodyColor} />
    {/* Cute crest tuft */}
    <ellipse
      cx={4}
      cy={-78}
      rx={12}
      ry={22}
      fill={bodyColor}
      transform="rotate(-28 4 -78)"
    />
    {/* Orange rounded beak */}
    <rect x={54} y={-46} width={36} height={24} rx={12} fill="#FF8A1B" />
    <rect x={58} y={-42} width={22} height={7} rx={3.5} fill="#FFB830" />
    {/* Signature big crisp white Kurzgesagt eye */}
    <circle cx={38} cy={-40} r={18} fill={BIO.white} />
    {/* Flapping geometric wing */}
    <g transform={`translate(-14, 10) rotate(${flapAngle})`}>
      <ellipse cx={-6} cy={14} rx={36} ry={24} fill={wingColor} />
      <path
        d="M -24 4 A 24 24 0 0 1 6 0"
        fill="none"
        stroke={BIO.white}
        strokeWidth={5}
        strokeLinecap="round"
        opacity={0.45}
      />
    </g>
  </g>
);

/**
 * Warm glowing hanging paper lantern for the Night Jungle (frame_039).
 */
const PaperLantern: React.FC<{
  x: number;
  y: number;
  scale?: number;
  sway: number;
}> = ({ x, y, scale = 1, sway }) => (
  <g transform={`translate(${x}, ${y}) rotate(${sway}) scale(${scale})`}>
    {/* Soft warm radial glow */}
    <circle cx={0} cy={46} r={118} fill="url(#lanternGlow)" />
    {/* Violet hanging cap */}
    <polygon points="-16,0 16,0 10,-22 -10,-22" fill="#7D3CFF" />
    {/* Lantern ribbed body */}
    <rect x={-44} y={4} width={88} height={82} rx={34} fill="#FF9E1B" />
    <rect x={-40} y={14} width={80} height={62} rx={26} fill="#FFD52E" />
    {/* Glowing warm center core */}
    <ellipse cx={0} cy={45} rx={30} ry={22} fill="#FFF7A8" opacity={0.85} />
    {/* Horizontal lantern ribs */}
    <rect x={-42} y={24} width={84} height={8} rx={4} fill="#FF8A1B" opacity={0.85} />
    <rect x={-44} y={42} width={88} height={8} rx={4} fill="#FF8A1B" opacity={0.85} />
    <rect x={-42} y={60} width={84} height={8} rx={4} fill="#FF8A1B" opacity={0.85} />
    {/* Bottom cap */}
    <rect x={-22} y={84} width={44} height={10} rx={5} fill="#E66414" />
  </g>
);

export const Scene11NatureOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- BEAT TIMING ---
  // Beat 1: Local 0..520    (Night Jungle + Hanging Lanterns + Cute Birds + Floating Science Posters)
  // Beat 2: Local 520..1080 (Curiosity Showcase — 3x2 Geometric Badge Cards over sage-to-violet gradient)
  // Beat 3: Local 1080..1600 (Sunlit Rainforest Finale + Waterfall + Rotating Earth Globe + Closing Type)

  const beat1Opacity = interpolate(frame, [0, 22, 495, 535], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const beat2Opacity = interpolate(frame, [505, 540, 1055, 1095], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const beat3Opacity = interpolate(frame, [1065, 1110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 1 posters gentle slide-in springs
  const poster1Spring = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: { damping: 14, stiffness: 70 },
  });
  const poster2Spring = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: { damping: 14, stiffness: 70 },
  });

  // Beat 2 header & 6 curiosity card springs
  const showcaseHeaderSpring = spring({
    frame: Math.max(0, frame - 528),
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  // Beat 3 globe & closing typography springs
  const globeSpring = spring({
    frame: Math.max(0, frame - 1095),
    fps,
    config: { damping: 14, stiffness: 75 },
  });
  const closingTextSpring = spring({
    frame: Math.max(0, frame - 1140),
    fps,
    config: { damping: 13, stiffness: 88 },
  });

  // Deterministic twinkling stars for Beat 1 Night Jungle
  const nightStars = useMemo(() => {
    const rng = microRandom(1139);
    return Array.from({ length: 42 }, (_, i) => ({
      id: i,
      x: rng() * 1920,
      y: 20 + rng() * 340,
      r: 2 + rng() * 3.5,
      phase: rng() * Math.PI * 2,
      isDiamond: rng() > 0.65,
    }));
  }, []);

  // Deterministic fireflies for Beat 1 & Beat 3
  const fireflies = useMemo(() => {
    const rng = microRandom(1141);
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: 120 + rng() * 1680,
      y: 140 + rng() * 720,
      ampX: 25 + rng() * 45,
      ampY: 18 + rng() * 35,
      speed: 0.03 + rng() * 0.04,
      phase: rng() * Math.PI * 2,
      r: 4 + rng() * 4,
    }));
  }, []);

  // Curiosity Showcase 6 badge cards configuration
  const curiosityCards = [
    {
      id: "space",
      title: "ESPAÇO",
      subtitle: "Planetas & Estrelas",
      bg: "#211068",
      accent: "#4DD4FF",
      delay: 545,
    },
    {
      id: "dna",
      title: "VIDA & DNA",
      subtitle: "Mapa da Evolução",
      bg: "#0A6C7A",
      accent: "#16E8B5",
      delay: 572,
    },
    {
      id: "bird",
      title: "NATUREZA",
      subtitle: "Fauna & Florestas",
      bg: "#D9326A",
      accent: "#FFE100",
      delay: 599,
    },
    {
      id: "leaf",
      title: "ECOSSISTEMAS",
      subtitle: "Planeta Vivo",
      bg: "#127A4B",
      accent: "#9EF738",
      delay: 626,
    },
    {
      id: "microscope",
      title: "CIÊNCIA",
      subtitle: "Mundo Invisível",
      bg: "#5E23D4",
      accent: "#FF7EB3",
      delay: 653,
    },
    {
      id: "atom",
      title: "UNIVERSO",
      subtitle: "Curiosidade Sem Fim",
      bg: "#1943B8",
      accent: "#FFE100",
      delay: 680,
    },
  ] as const;

  // Rotating Earth globe scroll offset for Beat 3
  const earthScroll = ((frame - 1080) * 1.65) % 420;

  return (
    <AbsoluteFill style={{ backgroundColor: "#110938", overflow: "hidden" }}>
      {/* =================================================================== */}
      {/* BEAT 1: DEEP LUSH KURZGESAGT NIGHT JUNGLE + LANTERNS + POSTERS      */}
      {/* =================================================================== */}
      {beat1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: beat1Opacity }}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <defs>
              <linearGradient id="nightSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0E0630" />
                <stop offset="55%" stopColor="#1D125E" />
                <stop offset="100%" stopColor="#132F68" />
              </linearGradient>
              <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFE96B" stopOpacity="0.72" />
                <stop offset="45%" stopColor="#FF9E1B" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FF9E1B" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="cosmicPosterGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#16E8B5" stopOpacity="0.55" />
                <stop offset="60%" stopColor="#6C35F5" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#6C35F5" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Starry Night Sky */}
            <rect width={1920} height={1080} fill="url(#nightSkyGrad)" />

            {/* Twinkling Stars */}
            {nightStars.map((st) => {
              const tw = 0.35 + Math.sin(frame * 0.09 + st.phase) * 0.55;
              if (st.isDiamond) {
                return (
                  <path
                    key={st.id}
                    d={`M ${st.x} ${st.y - st.r * 2} Q ${st.x} ${st.y} ${st.x + st.r * 2} ${st.y} Q ${st.x} ${st.y} ${st.x} ${st.y + st.r * 2} Q ${st.x} ${st.y} ${st.x - st.r * 2} ${st.y} Q ${st.x} ${st.y} ${st.x} ${st.y - st.r * 2} Z`}
                    fill="#9D7CFF"
                    opacity={tw}
                  />
                );
              }
              return (
                <circle
                  key={st.id}
                  cx={st.x}
                  cy={st.y}
                  r={st.r}
                  fill="#B8C8FF"
                  opacity={tw}
                />
              );
            })}

            {/* Deep Background Indigo Jungle Hills */}
            <path
              d="M 0 540 Q 260 390 540 480 Q 820 340 1160 440 Q 1520 320 1920 460 L 1920 1080 L 0 1080 Z"
              fill="#18226E"
            />
            <path
              d="M 0 650 Q 340 500 680 610 Q 1080 460 1440 590 Q 1720 490 1920 580 L 1920 1080 L 0 1080 Z"
              fill="#163F7A"
            />

            {/* Stylized Winding Jungle Trees (frame_039 emerald & lime canopies) */}
            <g transform={`translate(0, ${Math.sin(frame * 0.04) * 3})`}>
              {/* Tall graceful blue-teal trunk center-right */}
              <path
                d="M 1185 880 C 1225 690 1170 530 1050 420"
                fill="none"
                stroke="#1670B8"
                strokeWidth={26}
                strokeLinecap="round"
              />
              <path
                d="M 1180 680 C 1100 640 1040 580 1000 520"
                fill="none"
                stroke="#1670B8"
                strokeWidth={18}
                strokeLinecap="round"
              />
              {/* Layered Glowing Emerald & Lime Canopy Pads */}
              <path d="M 860 330 C 860 225 1030 185 1135 235 C 1225 220 1300 285 1295 350 L 860 350 Z" fill="#4DC842" />
              <path d="M 790 360 C 790 280 915 245 1005 295 C 1075 290 1110 330 1110 360 Z" fill="#89EC38" />
              <path d="M 1030 345 C 1030 295 1125 270 1190 308 L 1190 345 Z" fill="#A6F542" />
              <path d="M 1340 520 C 1340 420 1510 390 1630 430 C 1740 430 1810 485 1810 535 L 1340 535 Z" fill="#52CF40" />
              <path d="M 1495 490 C 1495 425 1620 405 1715 445 C 1765 455 1790 485 1790 508 L 1495 508 Z" fill="#9AF03A" />
            </g>

            {/* Foreground Rolling Lime & Emerald Canopy Bushes */}
            <path
              d="M -60 880 Q 180 700 440 820 Q 680 650 940 800 Q 1240 670 1520 810 Q 1760 690 1980 820 L 1980 1080 L -60 1080 Z"
              fill="#198A4E"
            />
            <path
              d="M -40 940 Q 220 790 510 880 Q 820 760 1120 890 Q 1460 770 1740 890 L 1980 860 L 1980 1080 L -40 1080 Z"
              fill="#0E4A4B"
            />

            {/* Top-left & Top-right Silhouetted Palm Fronds */}
            <g fill="#1F8A9C" opacity={0.85}>
              <path d="M -20 80 Q 110 70 180 160 Q 80 140 -20 160 Z" />
              <path d="M -20 150 Q 120 160 165 260 Q 70 220 -20 220 Z" />
              <path d="M 1940 70 Q 1790 70 1715 160 Q 1830 145 1940 170 Z" />
              <path d="M 1940 155 Q 1795 165 1740 265 Q 1850 225 1940 230 Z" />
            </g>

            {/* Draped Dark-Violet Lantern Cables */}
            <path
              d="M -40 20 Q 740 170 1480 42 Q 1740 88 1960 66"
              fill="none"
              stroke="#3E2585"
              strokeWidth={10}
            />
            <path
              d="M 1220 -10 Q 1580 56 1960 20"
              fill="none"
              stroke="#3E2585"
              strokeWidth={8}
            />

            {/* 5 Glowing Warm Amber Hanging Paper Lanterns */}
            <PaperLantern x={428} y={102} scale={0.9} sway={Math.sin(frame * 0.05) * 4} />
            <PaperLantern x={985} y={128} scale={1.0} sway={Math.sin(frame * 0.055 + 1.2) * 3.5} />
            <PaperLantern x={1284} y={118} scale={0.84} sway={Math.sin(frame * 0.06 + 2.4) * 4.5} />
            <PaperLantern x={1440} y={54} scale={1.15} sway={Math.sin(frame * 0.048 + 0.7) * 3} />
            <PaperLantern x={1756} y={76} scale={0.88} sway={Math.sin(frame * 0.052 + 3.1) * 4} />

            {/* Cute Exploring Kurzgesagt Birds in Night Jungle */}
            {/* Flying sky-blue bird near center-left lantern */}
            <KurzgesagtBird
              x={724 + Math.sin(frame * 0.04) * 28}
              y={292}
              scale={0.86}
              bodyColor="#1A9BFF"
              wingColor="#4EE365"
              flapAngle={Math.sin(frame * 0.34) * 24}
              bobY={Math.sin(frame * 0.12) * 14}
            />
            {/* Sunny yellow bird perched in center foliage */}
            <KurzgesagtBird
              x={846}
              y={695}
              scale={0.82}
              bodyColor="#FFD400"
              wingColor="#1B9E62"
              flipX={true}
              flapAngle={Math.sin(frame * 0.16) * 8}
              bobY={Math.sin(frame * 0.09 + 1) * 5}
            />
            {/* Cute pink flamingo bird peeking on far left */}
            <g transform={`translate(226, ${645 + Math.sin(frame * 0.08) * 6})`}>
              <ellipse cx={-35} cy={95} rx={84} ry={58} fill="#EC287A" />
              <path
                d="M 8 68 C 14 -12 18 -64 24 -94"
                fill="none"
                stroke="#FF4A98"
                strokeWidth={54}
                strokeLinecap="round"
              />
              <circle cx={26} cy={-100} r={46} fill="#FF4A98" />
              <path d="M 60 -116 Q 108 -108 106 -64 Q 76 -64 60 -86 Z" fill="#FF6B35" />
              <circle cx={42} cy={-106} r={19} fill={BIO.white} />
            </g>

            {/* =========================================================== */}
            {/* FLOATING FRAMED SCIENCE POSTERS SLIDING GENTLY INTO VIEW    */}
            {/* =========================================================== */}
            {/* Poster 1: MAPA DA EVOLUÇÃO (Left-Center) */}
            <g
              transform={`translate(${486 + (1 - poster1Spring) * -420}, ${465 + Math.sin(frame * 0.06) * 10}) rotate(${-4 + Math.sin(frame * 0.05) * 1.2}) scale(${poster1Spring})`}
            >
              {/* Soft drop shadow */}
              <rect x={-196} y={-232} width={416} height={496} rx={24} fill="#08031E" opacity={0.45} />
              {/* Cream/white outer poster frame */}
              <rect x={-208} y={-248} width={416} height={496} rx={22} fill="#FFFDF5" />
              {/* Deep teal poster canvas */}
              <rect x={-190} y={-230} width={380} height={460} rx={14} fill="#14374A" />
              {/* Poster Title */}
              <text
                x={0}
                y={-180}
                textAnchor="middle"
                fill="#A8F5FF"
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 28,
                  fontWeight: 900,
                  letterSpacing: "0.08em",
                }}
              >
                MAPA DA EVOLUÇÃO
              </text>
              {/* Glowing branching evolution tree diagram */}
              <path
                d="M 0 176 L 0 92 M 0 92 L -110 20 M 0 92 L 110 20 M -110 20 L -145 -68 M -110 20 L -42 -68 M 110 20 L 42 -68 M 110 20 L 145 -68 M -42 -68 L -75 -134 M -42 -68 L -8 -134 M 42 -68 L 78 -134"
                fill="none"
                stroke="#16E8B5"
                strokeWidth={5}
                strokeLinecap="round"
              />
              {/* Colorful species nodes on the evolution tree */}
              {[
                { x: 0, y: 176, c: "#4DD4FF", r: 16 },
                { x: -110, y: 20, c: "#FFE100", r: 14 },
                { x: 110, y: 20, c: "#FF4A8D", r: 14 },
                { x: -145, y: -68, c: "#9EF738", r: 16 },
                { x: -42, y: -68, c: "#FF8A2B", r: 15 },
                { x: 42, y: -68, c: "#A78BFA", r: 15 },
                { x: 145, y: -68, c: "#FFE100", r: 16 },
                { x: -75, y: -134, c: "#FF4A8D", r: 13 },
                { x: -8, y: -134, c: "#4DD4FF", r: 13 },
                { x: 78, y: -134, c: "#16E8B5", r: 14 },
              ].map((n, idx) => (
                <g key={idx}>
                  <circle cx={n.x} cy={n.y} r={n.r} fill={n.c} />
                  <circle cx={n.x - n.r * 0.3} cy={n.y - n.r * 0.3} r={n.r * 0.25} fill={BIO.white} />
                </g>
              ))}
              {/* Glossy white diagonal sheen */}
              <polygon
                points="-190,-230 -80,-230 -190,-100"
                fill={BIO.white}
                opacity={0.14}
              />
            </g>

            {/* Poster 2: BRILHA NO ESCURO • COSMOS (Right-Center) */}
            <g
              transform={`translate(${1418 + (1 - poster2Spring) * 420}, ${475 + Math.sin(frame * 0.06 + 1.8) * 10}) rotate(${4 + Math.sin(frame * 0.05 + 1) * 1.2}) scale(${poster2Spring})`}
            >
              {/* Bioluminescent glow-in-the-dark aura */}
              <circle
                cx={0}
                cy={0}
                r={310 + Math.sin(frame * 0.1) * 18}
                fill="url(#cosmicPosterGlow)"
              />
              {/* Outer glowing mint-white frame */}
              <rect x={-208} y={-248} width={416} height={496} rx={22} fill="#D8FFF4" />
              {/* Deep cosmic indigo canvas */}
              <rect x={-190} y={-230} width={380} height={460} rx={14} fill="#140748" />
              {/* Nebula clouds */}
              <circle cx={-60} cy={-18} r={115} fill="#E82583" opacity={0.38} />
              <circle cx={68} cy={46} r={120} fill="#16E8B5" opacity={0.34} />
              <circle cx={10} cy={-36} r={85} fill="#6C35F5" opacity={0.45} />
              {/* Glowing ringed planet */}
              <g transform="translate(0, -10) rotate(-18)">
                <ellipse
                  cx={0}
                  cy={0}
                  rx={136}
                  ry={34}
                  fill="none"
                  stroke="#16E8B5"
                  strokeWidth={14}
                />
                <circle cx={0} cy={0} r={66} fill="#4DD4FF" />
                <path d="M -42 -26 A 54 54 0 0 1 -6 -52" fill="none" stroke={BIO.white} strokeWidth={10} strokeLinecap="round" />
                <path
                  d="M -136 0 A 136 34 0 0 0 136 0"
                  fill="none"
                  stroke="#FFE100"
                  strokeWidth={12}
                  strokeLinecap="round"
                />
              </g>
              {/* Twinkling neon poster stars */}
              {[
                [-128, -144], [116, -138], [-134, 118], [126, 128], [0, -136],
              ].map(([sx, sy], i) => (
                <circle
                  key={i}
                  cx={sx}
                  cy={sy}
                  r={6 + Math.sin(frame * 0.16 + i) * 2.5}
                  fill={i % 2 === 0 ? "#FFE100" : "#16E8B5"}
                />
              ))}
              {/* Poster Title */}
              <text
                x={0}
                y={186}
                textAnchor="middle"
                fill="#16E8B5"
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 24,
                  fontWeight: 900,
                  letterSpacing: "0.08em",
                }}
              >
                BRILHA NO ESCURO
              </text>
            </g>

            {/* Warm glowing fireflies drifting through the Night Jungle */}
            {fireflies.slice(0, 10).map((ff) => {
              const fx = ff.x + Math.sin(frame * ff.speed + ff.phase) * ff.ampX;
              const fy = ff.y + Math.cos(frame * ff.speed * 1.2 + ff.phase) * ff.ampY;
              const op = 0.4 + Math.sin(frame * 0.14 + ff.phase) * 0.5;
              return (
                <g key={ff.id} opacity={op}>
                  <circle cx={fx} cy={fy} r={ff.r * 3.2} fill="#FFE100" opacity={0.25} />
                  <circle cx={fx} cy={fy} r={ff.r} fill="#FFF7A8" />
                </g>
              );
            })}
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 2: KURZGESAGT CURIOSITY SHOWCASE — 3x2 GEOMETRIC BADGE CARDS   */}
      {/* =================================================================== */}
      {beat2Opacity > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: beat2Opacity,
            background:
              "linear-gradient(135deg, #6BB37B 0%, #4E96A8 50%, #6A4AA8 100%)",
          }}
        >
          {/* Subtle playful confetti in backdrop */}
          <MicroConfettiBg
            seed={1152}
            count={34}
            colors={["#FFFFFF", "#FFE100", "#16E8B5", "#FF7EB3", "#A8F5FF"]}
            opacity={0.32}
            speed={0.4}
          />

          {/* Top Floating Showcase Header */}
          <div
            style={{
              position: "absolute",
              top: 48,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              opacity: showcaseHeaderSpring,
              transform: `translateY(${interpolate(showcaseHeaderSpring, [0, 1], [-40, 0])}px)`,
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(20, 26, 59, 0.72)",
                border: "2px solid rgba(255, 255, 255, 0.25)",
                borderRadius: 999,
                padding: "12px 44px",
                boxShadow: "0 12px 30px rgba(0, 0, 0, 0.22)",
              }}
            >
              <span
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 34,
                  fontWeight: 900,
                  letterSpacing: "0.09em",
                  color: BIO.white,
                }}
              >
                DESPERTE SUA CURIOSIDADE
              </span>
            </div>
          </div>

          {/* 3x2 Animated Grid of Glossy Kurzgesagt Geometric Badge Cards (above y=900!) */}
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: "absolute", inset: 0 }}
          >
            {curiosityCards.map((card, idx) => {
              const col = idx % 3;
              const row = Math.floor(idx / 3);
              const cx = 445 + col * 515;
              const cy = 342 + row * 372;
              const cardSpring = spring({
                frame: Math.max(0, frame - card.delay),
                fps,
                config: { damping: 12, stiffness: 110 },
              });
              const hoverBob = Math.sin(frame * 0.08 + idx * 1.1) * 7;
              const pulse = 1 + Math.sin(frame * 0.07 + idx * 1.4) * 0.018;

              return (
                <g
                  key={card.id}
                  transform={`translate(${cx}, ${cy + hoverBob + (1 - cardSpring) * 90}) scale(${cardSpring * pulse})`}
                >
                  {/* Soft card shadow */}
                  <rect
                    x={-216}
                    y={-144}
                    width={432}
                    height={314}
                    rx={38}
                    fill="#100836"
                    opacity={0.28}
                  />
                  {/* Main glossy rounded card */}
                  <rect
                    x={-216}
                    y={-156}
                    width={432}
                    height={312}
                    rx={38}
                    fill={card.bg}
                  />
                  {/* Subtle accent inner ring / glow */}
                  <circle cx={0} cy={-36} r={96} fill={card.accent} opacity={0.14} />
                  {/* Signature white specular corner pill */}
                  <path
                    d="M -184 -100 L -184 -120 Q -184 -132 -172 -132 L -132 -132"
                    fill="none"
                    stroke={BIO.white}
                    strokeWidth={8}
                    strokeLinecap="round"
                    opacity={0.65}
                  />

                  {/* Custom Flat-Vector Kurzgesagt Icon per Card */}
                  {card.id === "space" && (
                    <g transform={`translate(0, -40) rotate(${-16 + Math.sin(frame * 0.06) * 5})`}>
                      <ellipse cx={0} cy={0} rx={104} ry={28} fill="none" stroke="#FFE100" strokeWidth={12} />
                      <circle cx={0} cy={0} r={54} fill="#4DD4FF" />
                      <circle cx={14} cy={12} r={44} fill="#2589FF" opacity={0.45} />
                      <path d="M -34 -22 A 42 42 0 0 1 -6 -42" fill="none" stroke={BIO.white} strokeWidth={9} strokeLinecap="round" />
                      <path d="M -104 0 A 104 28 0 0 0 104 0" fill="none" stroke="#FFE100" strokeWidth={12} strokeLinecap="round" />
                      {/* Tiny orbiting moon */}
                      <circle
                        cx={Math.cos(frame * 0.08) * 96}
                        cy={Math.sin(frame * 0.08) * 44 - 24}
                        r={12}
                        fill="#FF7EB3"
                      />
                    </g>
                  )}

                  {card.id === "dna" && (
                    <g transform="translate(0, -42) rotate(18)">
                      {[-58, -35, -12, 12, 35, 58].map((dy, i) => {
                        const wave = Math.sin(frame * 0.1 + i * 0.85) * 44;
                        return (
                          <g key={i}>
                            <line
                              x1={-wave}
                              y1={dy}
                              x2={wave}
                              y2={dy}
                              stroke="#FFE100"
                              strokeWidth={8}
                              strokeLinecap="round"
                            />
                            <circle cx={-wave} cy={dy} r={12} fill="#16E8B5" />
                            <circle cx={wave} cy={dy} r={12} fill="#FF4A8D" />
                          </g>
                        );
                      })}
                    </g>
                  )}

                  {card.id === "bird" && (
                    <KurzgesagtBird
                      x={-8}
                      y={-36}
                      scale={0.96}
                      bodyColor="#1A1647"
                      wingColor="#7C3BFF"
                      flapAngle={Math.sin(frame * 0.25) * 20}
                    />
                  )}

                  {card.id === "leaf" && (
                    <g transform={`translate(0, -38) rotate(${Math.sin(frame * 0.07) * 6})`}>
                      <path
                        d="M 0 64 C -68 38 -82 -34 0 -78 C 82 -34 68 38 0 64 Z"
                        fill="#4EE365"
                      />
                      <path
                        d="M 0 64 C 68 38 82 -34 0 -78 Z"
                        fill="#9EF738"
                        opacity={0.65}
                      />
                      <line x1={0} y1={72} x2={0} y2={-54} stroke="#FFFBEB" strokeWidth={8} strokeLinecap="round" />
                      <line x1={0} y1={14} x2={-30} y2={-12} stroke="#FFFBEB" strokeWidth={6} strokeLinecap="round" />
                      <line x1={0} y1={-12} x2={28} y2={-34} stroke="#FFFBEB" strokeWidth={6} strokeLinecap="round" />
                      <circle cx={-56} cy={-48} r={7} fill="#FFE100" opacity={0.85} />
                      <circle cx={62} cy={-26} r={5.5} fill="#A8F5FF" opacity={0.85} />
                    </g>
                  )}

                  {card.id === "microscope" && (
                    <g transform="translate(0, -34)">
                      {/* Base */}
                      <rect x={-56} y={44} width={112} height={22} rx={11} fill="#FFFFFF" />
                      {/* Curved arm */}
                      <path
                        d="M 24 44 C 58 26 58 -36 16 -54"
                        fill="none"
                        stroke="#D8DCFF"
                        strokeWidth={20}
                        strokeLinecap="round"
                      />
                      {/* Stage & glowing pink specimen */}
                      <rect x={-46} y={10} width={68} height={12} rx={6} fill="#16E8B5" />
                      <circle cx={-12} cy={4} r={10 + Math.sin(frame * 0.16) * 2} fill="#FF4A8D" />
                      {/* Optical tube */}
                      <g transform="translate(-10, -38) rotate(24)">
                        <rect x={-16} y={-44} width={32} height={74} rx={12} fill="#FFFFFF" />
                        <rect x={-20} y={-52} width={40} height={16} rx={8} fill="#4DD4FF" />
                        <rect x={-10} y={24} width={20} height={18} rx={6} fill="#FFE100" />
                      </g>
                    </g>
                  )}

                  {card.id === "atom" && (
                    <g transform="translate(0, -40)">
                      {[0, 60, 120].map((deg, i) => {
                        const orbAngle = frame * 0.1 + i * 2.1;
                        return (
                          <g key={deg} transform={`rotate(${deg})`}>
                            <ellipse
                              cx={0}
                              cy={0}
                              rx={78}
                              ry={28}
                              fill="none"
                              stroke="#4DD4FF"
                              strokeWidth={6}
                              opacity={0.85}
                            />
                            <circle
                              cx={Math.cos(orbAngle) * 78}
                              cy={Math.sin(orbAngle) * 28}
                              r={10}
                              fill={i === 1 ? "#FF4A8D" : "#16E8B5"}
                            />
                          </g>
                        );
                      })}
                      <circle cx={0} cy={0} r={22} fill="#FFE100" />
                      <circle cx={-7} cy={-7} r={6} fill={BIO.white} />
                    </g>
                  )}

                  {/* Card Title & Subtitle */}
                  <text
                    x={0}
                    y={88}
                    textAnchor="middle"
                    fill={BIO.white}
                    style={{
                      fontFamily: MICRO_FONTS.display,
                      fontSize: 34,
                      fontWeight: 900,
                      letterSpacing: "0.06em",
                    }}
                  >
                    {card.title}
                  </text>
                  <text
                    x={0}
                    y={124}
                    textAnchor="middle"
                    fill={card.accent}
                    style={{
                      fontFamily: MICRO_FONTS.body,
                      fontSize: 22,
                      fontWeight: 700,
                    }}
                  >
                    {card.subtitle}
                  </text>
                </g>
              );
            })}
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 3: GLORIOUS SUNLIT KURZGESAGT RAINFOREST FINALE (frame_041)    */}
      {/* =================================================================== */}
      {beat3Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: beat3Opacity }}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <defs>
              <radialGradient id="sunlitClearing" cx="50%" cy="38%" r="58%">
                <stop offset="0%" stopColor="#FFFFE6" />
                <stop offset="46%" stopColor="#ECFF9E" />
                <stop offset="100%" stopColor="#94E639" />
              </radialGradient>
              <linearGradient id="sunbeamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFD8" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#FFFFD8" stopOpacity="0" />
              </linearGradient>
              <clipPath id="earthGlobeClip">
                <circle cx={0} cy={0} r={146} />
              </clipPath>
            </defs>

            {/* Sunlit Rainforest Clearing Sky */}
            <rect width={1920} height={1080} fill="url(#sunlitClearing)" />

            {/* Background Lime-Green Jungle Trunks */}
            <g fill="#A2EC3A" opacity={0.75}>
              <path d="M 600 180 L 665 180 L 720 820 L 620 820 Z" />
              <path d="M 1290 160 L 1355 160 L 1460 820 L 1380 820 Z" />
              <path d="M 1490 120 L 1545 120 L 1610 720 L 1535 720 Z" />
              <path d="M 380 180 L 455 180 L 510 760 L 420 760 Z" />
            </g>

            {/* Shimmering Golden Sunbeams Piercing Through Canopy */}
            <g opacity={0.75 + Math.sin(frame * 0.06) * 0.15}>
              <polygon points="720,0 910,0 640,940 390,940" fill="url(#sunbeamGrad)" />
              <polygon points="940,0 1120,0 1080,940 820,940" fill="url(#sunbeamGrad)" />
              <polygon points="1160,0 1320,0 1520,880 1310,880" fill="url(#sunbeamGrad)" />
            </g>

            {/* Graceful Hanging Lime Vines Gently Swaying */}
            <g
              fill="none"
              stroke="#97E834"
              strokeWidth={12}
              strokeLinecap="round"
            >
              <path
                d={`M 480 180 Q ${580 + Math.sin(frame * 0.05) * 16} 490 660 200`}
              />
              <path
                d={`M 1140 160 Q ${1215 + Math.sin(frame * 0.055 + 1) * 14} 440 1255 210`}
              />
              <path
                d={`M 1550 180 Q ${1585 + Math.sin(frame * 0.045 + 2) * 16} 470 1650 280`}
              />
            </g>

            {/* =========================================================== */}
            {/* SPARKLING CYAN-VIOLET TERRACED WATERFALL ON RIGHT           */}
            {/* =========================================================== */}
            <g transform="translate(1285, 360)">
              {/* Vibrant Purple & Magenta Jungle Waterfall Rocks */}
              <path
                d="M 0 320 C 30 220 110 190 190 190 C 210 100 280 55 370 40 C 440 -10 540 -20 650 0 L 650 480 L -40 480 Z"
                fill="#5B0FA8"
              />
              <path
                d="M 270 280 C 310 140 385 52 445 30 C 485 18 520 55 510 130 L 460 310 Z"
                fill="#9618DE"
              />

              {/* Upper Cascade Tier (Electric Cyan -> Ice White) */}
              <path
                d="M 425 78 L 645 78 L 645 340 L 425 340 Z"
                fill="#29E2FF"
              />
              <path
                d="M 248 164 C 282 124 345 122 374 164 L 374 340 L 248 340 Z"
                fill="#29E2FF"
              />
              {/* Lower Wide Cascade Tier */}
              <path
                d="M 54 276 C 110 218 240 214 395 248 L 395 450 L 54 450 Z"
                fill="#44ECFF"
              />

              {/* Animated Falling Sparkling Water Streaks */}
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const offset = ((frame * 7 + i * 52) % 210);
                const sx = 94 + i * 74;
                const sy = (i > 3 ? 92 : 246) + (offset % 150);
                return (
                  <rect
                    key={i}
                    x={sx}
                    y={sy}
                    width={10}
                    height={46}
                    rx={5}
                    fill={BIO.white}
                    opacity={0.78}
                  />
                );
              })}

              {/* Crisp Rounded Foam Crest Lines */}
              <path
                d="M 88 262 Q 160 232 232 262 M 268 158 Q 312 136 356 158 M 448 94 L 620 94"
                fill="none"
                stroke={BIO.white}
                strokeWidth={12}
                strokeLinecap="round"
                opacity={0.85}
              />

              {/* Pulsing Bubbly White Waterfall Plunge Foam */}
              {[
                { cx: 120, cy: 386, r: 44 },
                { cx: 196, cy: 374, r: 54 },
                { cx: 282, cy: 388, r: 46 },
                { cx: 368, cy: 396, r: 42 },
              ].map((b, i) => (
                <circle
                  key={i}
                  cx={b.cx}
                  cy={b.cy + Math.sin(frame * 0.2 + i) * 6}
                  r={b.r + Math.sin(frame * 0.16 + i * 1.4) * 5}
                  fill={BIO.white}
                  opacity={0.94}
                />
              ))}
            </g>

            {/* =========================================================== */}
            {/* ROTATING STYLIZED KURZGESAGT EARTH GLOBE AT CENTER          */}
            {/* =========================================================== */}
            <g
              transform={`translate(960, ${408 + Math.sin(frame * 0.06) * 8}) scale(${globeSpring})`}
            >
              {/* Soft sunlit aura behind Earth */}
              <circle
                cx={0}
                cy={0}
                r={186 + Math.sin(frame * 0.08) * 10}
                fill="#FFFFFF"
                opacity={0.42}
              />

              <g clipPath="url(#earthGlobeClip)">
                {/* Ocean base: bright cerulean left, deeper cobalt right */}
                <circle cx={0} cy={0} r={146} fill="#1E88F5" />
                <rect x={0} y={-150} width={155} height={300} fill="#1955C4" />

                {/* Continuously scrolling capsule continents (loops seamlessly!) */}
                {[0, 420].map((shift) => (
                  <g key={shift} transform={`translate(${earthScroll - shift - 140}, 0)`}>
                    {/* Emerald landmasses */}
                    <rect x={-165} y={-92} width={126} height={36} rx={18} fill="#44E078" />
                    <rect x={-120} y={-62} width={86} height={28} rx={14} fill="#32C868" />
                    <rect x={-28} y={-18} width={156} height={44} rx={22} fill="#44E078" />
                    <rect x={28} y={22} width={96} height={36} rx={18} fill="#32C868" />
                    <rect x={-142} y={48} width={104} height={32} rx={16} fill="#44E078" />
                    <rect x={165} y={-64} width={94} height={32} rx={16} fill="#3EDB72" />
                    <rect x={196} y={44} width={84} height={28} rx={14} fill="#32C868" />

                    {/* Crisp white floating clouds */}
                    <rect x={-110} y={-118} width={66} height={18} rx={9} fill={BIO.white} />
                    <rect x={46} y={-74} width={78} height={20} rx={10} fill={BIO.white} />
                    <rect x={-76} y={14} width={110} height={22} rx={11} fill={BIO.white} />
                    <rect x={-48} y={32} width={64} height={18} rx={9} fill={BIO.white} />
                    <rect x={88} y={76} width={72} height={18} rx={9} fill={BIO.white} />
                    <rect x={182} y={-16} width={68} height={18} rx={9} fill={BIO.white} />
                  </g>
                ))}

                {/* Iconic Kurzgesagt crisp split-hemisphere right shading overlay */}
                <rect x={0} y={-150} width={155} height={300} fill="#0F2C8A" opacity={0.28} />
                {/* Glossy specular arc on left hemisphere */}
                <path
                  d="M -108 -54 A 118 118 0 0 1 -52 -108"
                  fill="none"
                  stroke={BIO.white}
                  strokeWidth={11}
                  strokeLinecap="round"
                  opacity={0.55}
                />
              </g>
            </g>

            {/* =========================================================== */}
            {/* LUSH EMERALD & PINE CANOPY FRAMING TOP & BRANCHES           */}
            {/* =========================================================== */}
            {/* Sweeping brown jungle branch on left */}
            <path
              d="M -40 770 C 120 620 190 460 250 360 C 310 270 430 330 560 320 C 660 312 720 260 760 220"
              fill="none"
              stroke="#5A1C2A"
              strokeWidth={76}
              strokeLinecap="round"
            />
            <path
              d="M -20 755 C 120 605 188 450 248 350 C 306 262 428 320 558 310"
              fill="none"
              stroke="#7A2938"
              strokeWidth={34}
              strokeLinecap="round"
            />

            {/* Top Canopy Multi-Layer Foliage */}
            <g fill="#42C444">
              <circle cx={420} cy={120} r={145} />
              <circle cx={660} cy={90} r={130} />
              <circle cx={1230} cy={100} r={148} />
              <circle cx={1540} cy={110} r={160} />
              <circle cx={1820} cy={150} r={150} />
            </g>
            <g fill="#167D4E">
              <circle cx={190} cy={70} r={165} />
              <circle cx={490} cy={52} r={152} />
              <circle cx={880} cy={38} r={138} />
              <circle cx={1160} cy={45} r={145} />
              <circle cx={1480} cy={35} r={155} />
              <circle cx={1790} cy={60} r={165} />
            </g>
            <g fill="#0A3A40">
              <circle cx={80} cy={20} r={155} />
              <circle cx={340} cy={10} r={145} />
              <circle cx={740} cy={-15} r={142} />
              <circle cx={1100} cy={-25} r={130} />
              <circle cx={1660} cy={-10} r={158} />
              <circle cx={1910} cy={30} r={150} />
            </g>

            {/* Joyful Kurzgesagt Wildlife! */}
            {/* Purple bird hopping happily on the left brown branch */}
            <KurzgesagtBird
              x={116}
              y={412}
              scale={0.78}
              bodyColor="#2C1D63"
              wingColor="#21A86E"
              flapAngle={Math.sin(frame * 0.28) * 26}
              bobY={Math.abs(Math.sin(frame * 0.14)) * -18}
            />
            {/* Warm tangerine bird peeking from lower-left leaves */}
            <KurzgesagtBird
              x={152}
              y={748}
              scale={0.88}
              bodyColor="#FFA024"
              wingColor="#F25A44"
              flapAngle={Math.sin(frame * 0.18 + 1) * 14}
              bobY={Math.sin(frame * 0.09) * 8}
            />
            {/* Cute turquoise bird peeking from lower-right bushes */}
            <KurzgesagtBird
              x={1638}
              y={884}
              scale={0.76}
              bodyColor="#2CE2D8"
              wingColor="#129E9C"
              flipX={true}
              flapAngle={Math.sin(frame * 0.22 + 2) * 16}
              bobY={Math.sin(frame * 0.1 + 2) * 6}
            />

            {/* Fluttering white-winged dragonfly near upper-right canopy */}
            <g
              transform={`translate(${1530 + Math.sin(frame * 0.06) * 52}, ${212 + Math.cos(frame * 0.09) * 24})`}
            >
              <ellipse
                cx={-26}
                cy={-16}
                rx={36}
                ry={14}
                fill={BIO.white}
                opacity={0.9}
                transform={`rotate(${-18 + Math.sin(frame * 0.65) * 24} -26 -16)`}
              />
              <ellipse
                cx={26}
                cy={-16}
                rx={36}
                ry={14}
                fill={BIO.white}
                opacity={0.9}
                transform={`rotate(${18 - Math.sin(frame * 0.65) * 24} 26 -16)`}
              />
              <rect x={-16} y={-8} width={44} height={18} rx={9} fill="#144452" />
              <circle cx={-12} cy={0} r={8} fill="#4DD4FF" />
            </g>

            {/* Foreground Rolling Jungle Foliage Framing Lower Edges */}
            <path
              d="M -60 760 Q 140 670 360 760 Q 610 680 860 790 Q 1120 690 1380 780 Q 1650 670 1980 760 L 1980 1080 L -60 1080 Z"
              fill="#35B83E"
            />
            <path
              d="M -40 850 Q 220 755 480 865 Q 780 785 1100 875 Q 1420 770 1720 865 L 1980 820 L 1980 1080 L -40 1080 Z"
              fill="#0E5E47"
            />
            <path
              d="M -40 945 Q 240 860 520 945 Q 960 905 1400 945 Q 1680 860 1980 930 L 1980 1080 L -40 1080 Z"
              fill="#0C1C40"
            />

            {/* Decorative purple jungle ferns in far bottom-left & bottom-right corners */}
            <g fill="#5B2BE0" opacity={0.9}>
              <path d="M 140 960 Q 190 830 280 800 Q 250 900 220 960 Z" />
              <path d="M 240 960 Q 320 850 390 845 Q 340 925 300 960 Z" />
              <path d="M 1780 940 Q 1740 820 1830 780 Q 1860 880 1840 940 Z" />
            </g>

            {/* Floating golden pollen sparkles */}
            {fireflies.slice(10).map((ff) => {
              const fx = ff.x + Math.sin(frame * ff.speed + ff.phase) * ff.ampX;
              const fy = ff.y * 0.78 + Math.cos(frame * ff.speed + ff.phase) * ff.ampY;
              return (
                <circle
                  key={ff.id}
                  cx={fx}
                  cy={fy}
                  r={ff.r}
                  fill="#FFFBEB"
                  opacity={0.45 + Math.sin(frame * 0.14 + ff.phase) * 0.4}
                />
              );
            })}
          </svg>

          {/* Crisp Closing Typography (cleanly positioned below Earth Globe & above bottom 120px) */}
          <div
            style={{
              position: "absolute",
              top: 604,
              left: 0,
              right: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              opacity: closingTextSpring,
              transform: `translateY(${interpolate(closingTextSpring, [0, 1], [48, 0])}px)`,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                fontFamily: MICRO_FONTS.display,
                fontSize: 78,
                fontWeight: 900,
                letterSpacing: "0.04em",
                color: BIO.white,
                textShadow:
                  "0 8px 32px rgba(10, 38, 42, 0.72), 0 3px 0 rgba(12, 28, 64, 0.65)",
                textAlign: "center",
              }}
            >
              OBRIGADO POR ASSISTIR!
            </div>

            <div
              style={{
                backgroundColor: "rgba(12, 28, 64, 0.80)",
                border: "2.5px solid rgba(255, 225, 0, 0.55)",
                borderRadius: 999,
                padding: "12px 42px",
                boxShadow: "0 12px 30px rgba(0, 0, 0, 0.32)",
              }}
            >
              <span
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 30,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: BIO.yellowCanary,
                }}
              >
                EXPLORE A CIÊNCIA &amp; A NATUREZA
              </span>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export default Scene11NatureOutro;
