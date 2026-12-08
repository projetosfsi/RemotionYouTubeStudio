import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BIO, MICRO_FONTS } from "../theme";
import {
  CapsuleMicrobe,
  KurzgesagtRibbonTag,
  MicroConfettiBg,
  SpikyMicrobe,
} from "../components/MicrobeKit";

/* -------------------------------------------------------------------------- */
/* Beat 1 (0..270): 3-Column Vertical Color-Block Showcase (frame_030)        */
/* -------------------------------------------------------------------------- */
const ThreeColumnHealthyBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const col1Pop = spring({ frame, fps, config: { damping: 13, stiffness: 120 } });
  const col2Pop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 13, stiffness: 120 } });
  const col3Pop = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 13, stiffness: 120 } });

  const appleBounce = Math.abs(Math.sin(frame * 0.14)) * 34;
  const appleSquish = 1 + Math.sin(frame * 0.28) * 0.05;

  const robotStep = Math.sin(frame * 0.18) * 18;
  const robotBob = Math.abs(Math.cos(frame * 0.18)) * 22;

  const cellRoll = Math.sin(frame * 0.12) * 12;
  const cellBounce = Math.abs(Math.sin(frame * 0.12 + 0.8)) * 28;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* 3 Equal Vertical Color-Block Columns (640px each) */}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 640, backgroundColor: "#D6D5FF" }} />
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 640, width: 640, backgroundColor: "#FFCA18" }} />
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 1280, width: 640, backgroundColor: "#FF4E88" }} />

      {/* Subtle matching confetti across all 3 columns */}
      <MicroConfettiBg
        seed={81}
        count={42}
        colors={["#9B6BFF", "#E59819", "#FF85B3", "#16E8B5", "#5C2DF5"]}
        opacity={0.45}
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {/* Floor strips lifted cleanly above bottom 120px */}
        <rect x={0} y={715} width={640} height={365} fill="#ECECFF" />
        <rect x={640} y={715} width={640} height={365} fill="#FFE066" />
        <rect x={1280} y={715} width={640} height={365} fill="#FF8AB3" />

        {/* Subtle wavy mid-horizon silhouettes */}
        <path d="M 0 715 Q 160 630 320 715 T 640 715 Z" fill="#E3E2FF" opacity={0.7} />
        <path d="M 640 715 Q 800 635 960 715 T 1280 715 Z" fill="#FFD642" opacity={0.7} />
        <path d="M 1280 715 Q 1440 635 1600 715 T 1920 715 Z" fill="#FF6B9E" opacity={0.7} />

        {/* COLUMN 1: Happy Glossy Green Apple/Veggie Microbe (frame_030) */}
        <g transform={`translate(320, 770) scale(${col1Pop})`}>
          {/* Ground shadow */}
          <rect x={-145} y={-28} width={290} height={68} rx={34} fill="#D0C2EB" />
          <g transform={`translate(0, ${-125 - appleBounce}) scale(${appleSquish}, ${2 - appleSquish})`}>
            {/* Kinetic motion dashes */}
            <rect x={-230} y={-95} width={18} height={58} rx={9} fill={BIO.white} transform="rotate(10 -220 -65)" opacity={0.9} />
            <rect x={-195} y={-78} width={18} height={34} rx={9} fill={BIO.white} transform="rotate(10 -185 -60)" opacity={0.8} />
            {/* Little green apple stem */}
            <rect x={-10} y={-148} width={20} height={46} rx={10} fill="#0CB888" transform="rotate(-12 0 -125)" />
            {/* Plump emerald-green apple body */}
            <path
              d="M -155 -35 C -165 -115 -75 -135 0 -108 C 85 -135 170 -105 162 -20 C 155 85 88 135 0 132 C -98 130 -150 65 -155 -35 Z"
              fill="#0CE3A4"
            />
            {/* Soft lighter emerald sheen */}
            <circle cx={-58} cy={-8} r={54} fill="#25FFBC" opacity={0.55} />
            {/* Crisp white specular pills */}
            <path d="M -134 -30 C -132 -62 -118 -82 -96 -90" fill="none" stroke={BIO.white} strokeWidth={18} strokeLinecap="round" />
            <path d="M -126 16 A 120 120 0 0 0 -106 58" fill="none" stroke={BIO.white} strokeWidth={18} strokeLinecap="round" />
            <circle cx={-82} cy={80} r={10} fill={BIO.white} />
            {/* Cheerful golden visor pill with cute navy eyes */}
            <rect x={-48} y={-88} width={196} height={86} rx={43} fill={BIO.yellowGold} transform="rotate(-5 50 -45)" />
            <rect x={-38} y={-78} width={176} height={56} rx={28} fill="#FFAE14" transform="rotate(-5 50 -45)" />
            <rect x={-14} y={-58} width={34} height={18} rx={9} fill={BIO.ink} />
            <rect x={82} y={-62} width={34} height={18} rx={9} fill={BIO.ink} />
            <rect x={36} y={-48} width={28} height={14} rx={7} fill={BIO.ink} />
          </g>
        </g>

        {/* COLUMN 2: Robotic Magenta-Pink Capsule Microbe with Purple Spider Legs (frame_030) */}
        <g transform={`translate(960, 770) scale(${col2Pop})`}>
          {/* Ground shadow */}
          <rect x={-155} y={-28} width={310} height={72} rx={36} fill="#E8AC6E" />
          <g transform={`translate(0, ${-275 - robotBob})`}>
            {/* Back third leg */}
            <path
              d={`M 65 95 L 92 180 L ${68 - robotStep * 0.5} 248`}
              fill="none"
              stroke="#4D1EC9"
              strokeWidth={34}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Main glossy crimson-magenta capsule body */}
            <rect x={-112} y={-205} width={224} height={365} rx={112} fill="#E61565" />
            {/* Deep magenta right shading */}
            <path
              d="M 10 -205 L 0 -205 A 112 112 0 0 1 112 -93 L 112 48 A 112 112 0 0 1 0 160 L 10 160 C 78 140 88 20 88 -90 C 88 -150 65 -195 10 -205 Z"
              fill="#B00B52"
              opacity={0.7}
            />
            {/* Crisp white specular arc on top */}
            <path d="M -68 -152 A 84 84 0 0 1 8 -188" fill="none" stroke={BIO.white} strokeWidth={18} strokeLinecap="round" />

            {/* Lavender-framed violet robot visor with glowing white eyes */}
            <rect x={-94} y={-132} width={188} height={128} rx={36} fill="#CDC4FF" />
            <rect x={-72} y={-110} width={144} height={84} rx={22} fill="#6632F5" />
            <rect x={-52} y={-88} width={22} height={36} rx={11} fill={BIO.white} />
            <rect x={30} y={-88} width={22} height={36} rx={11} fill={BIO.white} />
            <path d="M -12 -52 Q 0 -64 12 -52" fill="none" stroke={BIO.ink} strokeWidth={11} strokeLinecap="round" />

            {/* Front articulated electric-purple spider legs stepping joyfully */}
            <path
              d={`M -92 40 L -158 118 L ${-172 + robotStep} 252`}
              fill="none"
              stroke="#6C35F5"
              strokeWidth={36}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={`M 88 55 L 138 158 L ${96 - robotStep} 274`}
              fill="none"
              stroke="#6C35F5"
              strokeWidth={36}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* COLUMN 3: Cute Pale-Blue Bumpy Immune Cell (frame_030) */}
        <g transform={`translate(1600, 770) scale(${col3Pop})`}>
          {/* Ground shadow */}
          <rect x={-195} y={-28} width={390} height={74} rx={37} fill="#D973A3" />
          <g transform={`translate(0, ${-165 - cellBounce}) rotate(${cellRoll})`}>
            {/* Perimeter bumps */}
            {[
              [-142, -55, 28], [-95, -134, 26], [10, -158, 28],
              [125, -96, 26], [150, 20, 28], [40, 152, 26], [-115, 118, 24],
            ].map(([bx, by, br], i) => (
              <circle key={i} cx={bx} cy={by} r={br} fill="#C6CEFF" />
            ))}
            {/* Round pale-periwinkle body */}
            <circle r={158} fill="#DCE2FF" />
            {/* Soft lavender shade crescent */}
            <path d="M 102 -120 A 158 158 0 0 1 -98 124 A 140 140 0 0 0 102 -120 Z" fill="#BDC7FF" opacity={0.75} />
            {/* Craters */}
            <circle cx={-58} cy={92} r={22} fill="#B3BEFF" />
            <circle cx={96} cy={78} r={26} fill="#B3BEFF" />
            {/* White curved specular highlight */}
            <path d="M -112 -74 A 132 132 0 0 1 -10 -132" fill="none" stroke={BIO.white} strokeWidth={20} strokeLinecap="round" />
            <circle cx={-126} cy={-14} r={12} fill={BIO.white} />
            {/* Cute light-purple brow bar & sweet smiling face */}
            <path d="M -78 -72 Q 0 -98 78 -72" fill="none" stroke="#B3BEFF" strokeWidth={22} strokeLinecap="round" />
            <circle cx={-66} cy={-6} r={19} fill={BIO.ink} />
            <circle cx={66} cy={-6} r={19} fill={BIO.ink} />
            <circle cx={-66} cy={22} r={14} fill="#B8C2FF" />
            <circle cx={66} cy={22} r={14} fill="#B8C2FF" />
            <path d="M -14 14 Q 0 -2 14 14" fill="none" stroke={BIO.ink} strokeWidth={11} strokeLinecap="round" />
          </g>
        </g>
      </svg>

      {/* Top Reverse-Cycle Banner Pill */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: "50%",
          transform: `translateX(-50%) scale(${col1Pop})`,
          backgroundColor: BIO.purpleDeep,
          borderRadius: 999,
          padding: "14px 44px",
          border: `5px solid ${BIO.mintElectric}`,
          boxShadow: "0 14px 36px rgba(20, 10, 56, 0.32)",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <span
          style={{
            fontFamily: MICRO_FONTS.display,
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: "0.08em",
            color: BIO.mintElectric,
          }}
        >
          ↺ REVERTENDO COM ALIMENTAÇÃO SAUDÁVEL
        </span>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Beat 2 (270..560): Clinical Gut-Brain Silhouette + 4 Condition Cards       */
/* -------------------------------------------------------------------------- */
const ConditionsInfographicBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bodyPop = spring({ frame, fps, config: { damping: 14, stiffness: 115 } });

  const cards = [
    {
      title: "AUTISMO",
      sub: "EIXO NEURAL",
      accent: BIO.mintElectric,
      popAt: 22,
      x: 940,
      y: 225,
      icon: "autism",
    },
    {
      title: "ESQUIZOFRENIA",
      sub: "NEUROQUÍMICA",
      accent: BIO.pinkBright,
      popAt: 76,
      x: 1385,
      y: 225,
      icon: "schizo",
    },
    {
      title: "CÂNCER",
      sub: "IMUNIDADE & CÉLULAS",
      accent: BIO.coral,
      popAt: 130,
      x: 940,
      y: 555,
      icon: "cancer",
    },
    {
      title: "PARKINSON",
      sub: "ELO INTESTINAL DIRETO",
      accent: BIO.yellowCanary,
      popAt: 184,
      x: 1385,
      y: 555,
      icon: "parkinson",
    },
  ];

  const parkinsonActive = frame >= 184;

  return (
    <AbsoluteFill style={{ backgroundColor: "#23077D", overflow: "hidden" }}>
      <MicroConfettiBg
        seed={84}
        count={36}
        colors={["#4318A8", "#5B2FF5", "#16E8B5", "#FF4A8D", "#FFE100"]}
        opacity={0.35}
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Subtle clinical glow behind silhouette */}
        <circle cx={460} cy={510} r={340} fill="#3A12B8" opacity={0.55} />

        {/* Stylized Human Gut-Brain Silhouette (Left Center) */}
        <g transform={`translate(460, 520) scale(${bodyPop})`}>
          {/* Human head + neck + shoulders + torso silhouette */}
          <circle cx={0} cy={-265} r={112} fill="#461BC4" />
          <rect x={-44} y={-165} width={88} height={68} rx={24} fill="#461BC4" />
          <path
            d="M -195 -105 C -235 -105 -255 -55 -255 15 L -235 305 C -232 340 -202 365 -165 365 L 165 365 C 202 365 232 340 235 305 L 255 15 C 255 -55 235 -105 195 -105 Z"
            fill="#461BC4"
          />

          {/* Glowing Pink Brain inside Head */}
          <g transform="translate(0, -274)">
            <circle r={72} fill="#FF4A8D" opacity={0.22 + Math.sin(frame * 0.14) * 0.08} />
            <rect x={-58} y={-40} width={116} height={78} rx={38} fill="#FF4E89" />
            <path d="M -38 -14 L 12 -14 M -10 12 L 40 12" stroke="#C91659" strokeWidth={12} strokeLinecap="round" />
            <rect x={-38} y={-30} width={34} height={10} rx={5} fill={BIO.white} opacity={0.9} />
          </g>

          {/* Animated Glowing Gut-Brain Spinal Connection Beam */}
          <line
            x1={0}
            y1={-196}
            x2={0}
            y2={75}
            stroke={parkinsonActive ? BIO.yellowCanary : BIO.cyanSky}
            strokeWidth={14}
            strokeDasharray="16 14"
            strokeDashoffset={frame * 4}
            strokeLinecap="round"
          />
          {[0, 1, 2].map((idx) => {
            const p = ((frame * 0.032 + idx * 0.33) % 1);
            const py = interpolate(p, [0, 1], [70, -195]);
            return (
              <circle
                key={idx}
                cx={0}
                cy={py}
                r={12}
                fill={parkinsonActive ? BIO.yellowCanary : BIO.mintElectric}
              />
            );
          })}

          {/* Glowing Winding Mint-Cyan Intestine inside Torso */}
          <g transform="translate(0, 185)">
            <circle
              r={148}
              fill={parkinsonActive ? BIO.yellowCanary : BIO.mintElectric}
              opacity={parkinsonActive ? 0.28 + Math.sin(frame * 0.2) * 0.12 : 0.14}
            />
            <path
              d="M -88 -72 L 88 -72 A 28 28 0 0 1 88 -16 L -88 -16 A 28 28 0 0 0 -88 40 L 88 40 A 28 28 0 0 1 88 96 L -65 96"
              fill="none"
              stroke={parkinsonActive ? BIO.yellowCanary : BIO.mintElectric}
              strokeWidth={36}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M -84 -72 L 84 -72 M -84 -16 L 84 -16 M -84 40 L 84 40"
              fill="none"
              stroke={BIO.white}
              strokeWidth={8}
              strokeLinecap="round"
              opacity={0.65}
            />
          </g>
        </g>

        {/* Glowing Connection Filaments from Silhouette to the 4 Cards */}
        {cards.map((card, i) => {
          const cardPop = spring({
            frame: Math.max(0, frame - card.popAt),
            fps,
            config: { damping: 14, stiffness: 135 },
          });
          if (cardPop <= 0.01) return null;
          const startY = i < 2 ? 270 : 690;
          return (
            <path
              key={`link-${i}`}
              d={`M 655 ${startY} C 790 ${startY} 810 ${card.y + 125} ${card.x} ${card.y + 125}`}
              fill="none"
              stroke={card.accent}
              strokeWidth={6}
              strokeDasharray="12 10"
              opacity={cardPop * 0.72}
            />
          );
        })}

        {/* 4 Sleek Animated Kurzgesagt Condition Cards */}
        {cards.map((card, i) => {
          const cardPop = spring({
            frame: Math.max(0, frame - card.popAt),
            fps,
            config: { damping: 12, stiffness: 140 },
          });
          if (cardPop <= 0.01) return null;

          const isParkinson = card.icon === "parkinson";
          const pulse = isParkinson && parkinsonActive ? 1 + Math.sin(frame * 0.18) * 0.03 : 1;

          return (
            <g
              key={card.title}
              transform={`translate(${card.x + 195}, ${card.y + 125}) scale(${cardPop * pulse}) translate(-195, -125)`}
            >
              {/* Card background */}
              <rect
                x={0}
                y={0}
                width={395}
                height={250}
                rx={34}
                fill="#3510AD"
              />
              {/* Top colored accent bar */}
              <rect x={0} y={0} width={395} height={18} rx={9} fill={card.accent} />

              {/* Flat-vector icon badge */}
              <g transform="translate(80, 108)">
                <circle r={48} fill="#23077D" />
                {card.icon === "autism" && (
                  <g>
                    <path d="M -22 8 Q -10 -24 4 8 T 28 -8" fill="none" stroke={card.accent} strokeWidth={10} strokeLinecap="round" />
                    <circle cx={-22} cy={8} r={7} fill={BIO.white} />
                    <circle cx={28} cy={-8} r={7} fill={BIO.white} />
                  </g>
                )}
                {card.icon === "schizo" && (
                  <g>
                    <circle cx={-12} cy={0} r={22} fill={card.accent} opacity={0.85} />
                    <circle cx={14} cy={0} r={22} fill={BIO.cyanSky} opacity={0.8} />
                  </g>
                )}
                {card.icon === "cancer" && (
                  <g>
                    <circle cx={-12} cy={-8} r={17} fill={card.accent} />
                    <circle cx={14} cy={-4} r={14} fill={BIO.pinkBright} />
                    <circle cx={0} cy={16} r={16} fill={BIO.yellowGold} />
                    <circle cx={-15} cy={-12} r={5} fill={BIO.white} />
                  </g>
                )}
                {card.icon === "parkinson" && (
                  <g>
                    <path d="M -22 14 L 22 14 A 10 10 0 0 0 22 -6 L -22 -6 A 10 10 0 0 1 -22 -24 L 18 -24" fill="none" stroke={card.accent} strokeWidth={11} strokeLinecap="round" />
                    <circle cx={22} cy={-24} r={7} fill={BIO.white} />
                  </g>
                )}
              </g>

              {/* Card Text */}
              <text
                x={148}
                y={104}
                fill={BIO.white}
                fontFamily={MICRO_FONTS.display}
                fontSize={31}
                fontWeight={900}
                letterSpacing="0.04em"
              >
                {card.title}
              </text>
              <text
                x={148}
                y={142}
                fill={card.accent}
                fontFamily={MICRO_FONTS.display}
                fontSize={19}
                fontWeight={800}
                letterSpacing="0.06em"
              >
                {card.sub}
              </text>

              {/* Highlighted intestinal link pill on Parkinson card */}
              {isParkinson ? (
                <g transform="translate(28, 182)">
                  <rect x={0} y={0} width={338} height={42} rx={21} fill={BIO.yellowCanary} />
                  <text
                    x={169}
                    y={28}
                    textAnchor="middle"
                    fill={BIO.ink}
                    fontFamily={MICRO_FONTS.display}
                    fontSize={20}
                    fontWeight={900}
                    letterSpacing="0.06em"
                  >
                    ★ CONEXÃO INTESTINAL
                  </text>
                </g>
              ) : (
                <rect x={28} y={196} width={140 + i * 24} height={12} rx={6} fill={card.accent} opacity={0.45} />
              )}
            </g>
          );
        })}
      </svg>

      <KurzgesagtRibbonTag text="CONDIÇÕES ASSOCIADAS" bg={BIO.magentaHot} top={46} left={54} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Beat 3 (560..840): Marching Army of Friendly Microbes vs Bad Bacteria      */
/* -------------------------------------------------------------------------- */
const FriendlyArmyBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const marchProgress = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 65 },
  });

  // Army marches cheerfully from right toward left, pushing bad red triangular bacteria back!
  const armyAdvance = interpolate(marchProgress, [0, 1], [340, 0]) - frame * 0.55;
  const badPushBack = interpolate(frame, [55, 250], [0, -165], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badShake = Math.sin(frame * 0.5) * 6;
  const hop1 = Math.abs(Math.sin(frame * 0.16)) * 28;
  const hop2 = Math.abs(Math.sin(frame * 0.16 + 1.2)) * 22;
  const hop3 = Math.abs(Math.sin(frame * 0.16 + 2.4)) * 26;

  return (
    <AbsoluteFill style={{ backgroundColor: "#14B8C4", overflow: "hidden" }}>
      <MicroConfettiBg
        seed={88}
        count={48}
        colors={["#2B84F5", "#7C64E8", "#3BF2C4", "#FFE100", "#1FE0C0"]}
        opacity={0.55}
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Layered Aqua-Teal Rolling Background Ridges (frame_031) */}
        <path
          d="M 0 540 Q 170 430 340 545 T 720 510 T 1180 565 T 1560 465 T 1920 545 L 1920 1080 L 0 1080 Z"
          fill="#22C8D6"
        />

        {/* Distant mini friendly trooper silhouettes marching along hills */}
        {[
          { x: 790 + armyAdvance * 0.35, y: 505, color: "#76F5E8" },
          { x: 1365 + armyAdvance * 0.35, y: 515, color: "#8CFFF2" },
          { x: 1510 + armyAdvance * 0.35, y: 445, color: "#68E8FF" },
        ].map((mini, i) => (
          <g key={i} transform={`translate(${mini.x}, ${mini.y - Math.abs(Math.sin(frame * 0.14 + i)) * 12})`}>
            <rect x={-16} y={-28} width={32} height={56} rx={16} fill={mini.color} />
            <circle cx={-5} cy={-8} r={3.5} fill={BIO.ink} />
            <circle cx={6} cy={-8} r={3.5} fill={BIO.ink} />
          </g>
        ))}

        {/* Lush Bright Mint-Aqua Rolling Gut Floor (frame_031, elevated nicely) */}
        <path
          d="M 0 605 Q 150 675 340 705 L 705 705 Q 845 520 990 660 Q 1120 715 1350 705 L 1650 705 Q 1800 545 1920 515 L 1920 1080 L 0 1080 Z"
          fill="#58FFDE"
        />
        <path
          d="M 0 770 Q 240 860 480 940 L 0 940 Z"
          fill="#22F2C8"
        />

        {/* SNEAKY RED TRIANGULAR BAD BACTERIA getting surrounded & pushed back! */}
        <g transform={`translate(${245 + badPushBack}, ${735 + badShake * 0.4}) rotate(${-18 - badPushBack * 0.08})`}>
          {/* Smaller frightened red triangle behind */}
          <g transform="translate(145, -135) scale(0.58) rotate(24)">
            <path d="M -95 -65 C -125 -105 -45 -155 10 -125 L 125 65 C 155 115 85 155 35 115 L -95 -65 Z" fill="#E61E5A" />
            <circle cx={-10} cy={-15} r={14} fill={BIO.ink} />
            <circle cx={34} cy={12} r={14} fill={BIO.ink} />
          </g>
          {/* Hero glossy red-pink triangular bad bacterium (frame_031 left!) */}
          <path
            d="M -145 -85 C -185 -140 -95 -195 -30 -155 L 145 75 C 185 135 115 195 55 150 L -145 -85 Z"
            fill="#F22966"
          />
          <path
            d="M -30 -155 L 145 75 C 185 135 115 195 55 150 L 95 105 L -65 -115 Z"
            fill="#CC164E"
            opacity={0.45}
          />
          {/* Crisp white specular arc & pill */}
          <path d="M -55 -125 C -10 -145 45 -115 65 -68" fill="none" stroke={BIO.white} strokeWidth={24} strokeLinecap="round" />
          <rect x={85} y={-20} width={24} height={66} rx={12} fill={BIO.white} transform="rotate(-34 95 10)" />
          {/* Alarmed pushed-back eyes & mouth */}
          <circle cx={-45} cy={-62} r={16} fill={BIO.ink} />
          <circle cx={14} cy={-2} r={16} fill={BIO.ink} />
          <circle cx={-15} cy={-32} r={19} fill={BIO.ink} />
        </g>

        {/* MARCHING ARMY OF FRIENDLY MICROBES (Mint, Yellow, Orange — frame_031!) */}
        <g transform={`translate(${armyAdvance}, 0)`}>
          {/* Friendly Mint SpikyMicrobe trooper */}
          <g transform={`translate(1195, ${665 - hop2})`}>
            <SpikyMicrobe
              x={0}
              y={0}
              radius={84}
              color="#14E8B2"
              spikeColor="#0A9985"
              mood="happy"
              spikes={8}
              bobPhase={0.6}
            />
          </g>

          {/* Hero Bright Tangerine-Orange Y-Shaped Friendly Microbe (frame_031 center!) */}
          <g transform={`translate(1075, ${665 - hop1})`}>
            {/* Ground shadow */}
            <ellipse cx={25} cy={145 + hop1 * 0.6} rx={115} ry={34} fill="#32E6C4" />
            {/* Right upper branch */}
            <rect x={12} y={-105} width={118} height={165} rx={59} fill="#EA4C00" transform="rotate(34 70 -20)" />
            {/* Main glossy orange vertical capsule + left tilt head */}
            <rect x={-35} y={-40} width={155} height={215} rx={77} fill="#F55B00" />
            <rect x={-92} y={-165} width={132} height={210} rx={66} fill="#FF6600" transform="rotate(-34 -26 -60)" />
            {/* White glossy specular pills */}
            <path d="M -85 -102 A 48 48 0 0 1 -46 -138" fill="none" stroke={BIO.white} strokeWidth={16} strokeLinecap="round" />
            <rect x={-12} y={42} width={18} height={46} rx={9} fill={BIO.white} />
            {/* Cute happy smiling face */}
            <g transform="translate(-32, -88) rotate(-32)">
              <circle cx={-26} cy={0} r={10} fill={BIO.ink} />
              <circle cx={26} cy={0} r={10} fill={BIO.ink} />
              <path d="M -10 8 Q 0 22 10 8" fill="none" stroke={BIO.ink} strokeWidth={9} strokeLinecap="round" />
            </g>
          </g>

          {/* Cute Sunny-Yellow Snail/Slug Friendly Microbe with Twin Antennae (frame_031 right!) */}
          <g transform={`translate(1545, ${765 - hop3 * 0.4})`}>
            {/* Ground shadow */}
            <rect x={-165} y={55} width={310} height={54} rx={27} fill="#32E6C4" />
            {/* Sloped yellow tail */}
            <path
              d="M -25 25 L 95 -135 C 125 -170 185 -165 205 -125 L 225 -65 L 65 75 Z"
              fill="#FFD500"
            />
            {/* Twin cute bobbing antenna stalks */}
            <rect x={-105} y={-95} width={18} height={70} rx={9} fill="#FFAE00" />
            <circle cx={-96} cy={-102} r={18} fill={BIO.yellowCanary} />
            <rect x={-42} y={-95} width={18} height={70} rx={9} fill="#FFAE00" />
            <circle cx={-33} cy={-102} r={18} fill={BIO.yellowCanary} />
            {/* Rounded yellow body */}
            <rect x={-155} y={-44} width={255} height={124} rx={62} fill={BIO.yellowCanary} />
            <rect x={-148} y={38} width={240} height={40} rx={20} fill="#FFAE00" opacity={0.65} />
            {/* White specular pill */}
            <rect x={-4} y={-22} width={64} height={20} rx={10} fill={BIO.white} />
            {/* Sweet friendly smile */}
            <circle cx={-108} cy={12} r={12} fill={BIO.ink} />
            <circle cx={-28} cy={12} r={12} fill={BIO.ink} />
            <path d="M -82 14 C -82 36 -54 36 -54 14 Z" fill={BIO.ink} />
          </g>

          {/* Extra cheerful marching CapsuleMicrobe troopers in formation */}
          <CapsuleMicrobe x={1370} y={525 - hop1 * 0.5} w={68} h={118} color={BIO.yellowCanary} shadeColor="#E59A00" rotation={-12} mood="happy" bobPhase={1.1} />
          <CapsuleMicrobe x={1750} y={565 - hop2 * 0.6} w={74} h={126} color={BIO.mintElectric} shadeColor={BIO.mintDeep} rotation={-8} mood="wink" bobPhase={2.2} />
        </g>

        {/* Foreground mint stalk on far right (frame_031) */}
        <g transform="translate(1825, 650)">
          <path d="M 0 35 L 0 140 Q 0 185 45 185" fill="none" stroke="#E8FFF9" strokeWidth={46} strokeLinecap="round" />
          <circle cx={0} cy={-22} r={84} fill="#76FFE4" />
        </g>
      </svg>

      <KurzgesagtRibbonTag text="EXÉRCITO DE BACTÉRIAS BOAS" bg={BIO.mintDeep} top={46} left={54} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 08 Root Composition (840 frames)                                     */
/* -------------------------------------------------------------------------- */
export const Scene08HealthAndDisease: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={270}>
        <ThreeColumnHealthyBeat />
      </Sequence>
      <Sequence from={270} durationInFrames={290}>
        <ConditionsInfographicBeat />
      </Sequence>
      <Sequence from={560} durationInFrames={280}>
        <FriendlyArmyBeat />
      </Sequence>
    </AbsoluteFill>
  );
};

export default Scene08HealthAndDisease;
