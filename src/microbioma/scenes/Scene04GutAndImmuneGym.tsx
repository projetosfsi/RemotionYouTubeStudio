import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BIO, MICRO_FONTS, microRandom } from "../theme";
import {
  CapsuleMicrobe,
  KurzgesagtRibbonTag,
  MicroConfettiBg,
  MuscleImmuneCell,
} from "../components/MicrobeKit";

const clampOpt = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Beat 1 (0..420): Deep ultraviolet intestinal canyon with rounded mucosal ridges,
 * big animated counters (380 BILHÕES DE BACTÉRIAS & 5.000 ESPÉCIES),
 * and cute red & teal capsule microbes breaking food cubes into glowing golden energy orbs!
 */
const GutDigestionBeat: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const card1Pop = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 125 } });
  const card2Pop = spring({ frame: frame - 65, fps, config: { damping: 12, stiffness: 125 } });

  const billionsCount = Math.round(interpolate(frame, [16, 110], [0, 380], clampOpt));
  const speciesCount = Math.round(interpolate(frame, [72, 165], [0, 5000], clampOpt));
  const formattedSpecies = speciesCount.toLocaleString("pt-BR");

  const wave = Math.sin(frame * 0.08) * 10;

  // Food cubes drifting in from the left -> broken at center -> golden energy orbs floating right
  const foodCubes = [
    { id: 0, startDelay: 0, yOffset: -80, color: BIO.coral, size: 68 },
    { id: 1, startDelay: 55, yOffset: 55, color: BIO.mintElectric, size: 62 },
    { id: 2, startDelay: 110, yOffset: -20, color: BIO.tangerine, size: 70 },
    { id: 3, startDelay: 165, yOffset: 85, color: BIO.pinkSoft, size: 60 },
  ];

  const orbs = useMemo(() => {
    const rng = microRandom(401);
    return Array.from({ length: 22 }, (_, i) => ({
      id: i,
      delay: rng() * 140,
      ySpread: (rng() - 0.5) * 260,
      r: 12 + rng() * 14,
      speed: 3.4 + rng() * 2.2,
    }));
  }, []);

  return (
    <AbsoluteFill style={{ backgroundColor: "#260673" }}>
      <MicroConfettiBg
        seed={401}
        count={44}
        colors={["#6C35F5", BIO.pinkBright, BIO.tealBright, BIO.yellowCanary]}
        opacity={0.42}
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* TOP INTESTINAL MUCOSAL RIDGES */}
        <path
          d={`M 0 0 L 1920 0 L 1920 140 Q 1780 ${210 + wave} 1640 135 Q 1500 ${225 - wave} 1340 145 Q 1180 ${215 + wave} 1020 138 Q 840 ${220 - wave} 680 145 Q 510 ${215 + wave} 340 138 Q 170 ${220 - wave} 0 145 Z`}
          fill="#5B1199"
        />
        <path
          d={`M 0 0 L 1920 0 L 1920 96 Q 1740 ${152 - wave} 1560 92 Q 1360 ${160 + wave} 1160 94 Q 940 ${155 - wave} 740 94 Q 520 ${162 + wave} 300 92 Q 140 ${150 - wave} 0 96 Z`}
          fill="#7D18AD"
        />

        {/* BOTTOM INTESTINAL MUCOSAL RIDGES */}
        <path
          d={`M 0 1080 L 1920 1080 L 1920 905 Q 1750 ${835 - wave} 1580 915 Q 1400 ${825 + wave} 1220 910 Q 1020 ${830 - wave} 840 912 Q 640 ${825 + wave} 440 912 Q 220 ${835 - wave} 0 908 Z`}
          fill="#5B1199"
        />
        <path
          d={`M 0 1080 L 1920 1080 L 1920 960 Q 1720 ${905 + wave} 1520 962 Q 1300 ${900 - wave} 1080 962 Q 860 ${905 + wave} 640 962 Q 420 ${900 - wave} 200 962 Q 90 ${910 + wave} 0 958 Z`}
          fill="#7D18AD"
        />

        {/* BIG ANIMATED COUNTER CARDS (upper-center, cleanly framed) */}
        <g transform={`translate(625, 255) scale(${card1Pop})`} opacity={card1Pop}>
          <rect
            x={-295}
            y={-82}
            width={590}
            height={164}
            rx={36}
            fill="rgba(18, 6, 62, 0.84)"
            stroke={BIO.yellowCanary}
            strokeWidth={5}
          />
          <text
            x={0}
            y={-2}
            textAnchor="middle"
            fill={BIO.yellowCanary}
            fontFamily={MICRO_FONTS.display}
            fontSize={72}
            fontWeight={900}
            letterSpacing="0.03em"
          >
            {billionsCount} BILHÕES
          </text>
          <text
            x={0}
            y={50}
            textAnchor="middle"
            fill={BIO.white}
            fontFamily={MICRO_FONTS.display}
            fontSize={30}
            fontWeight={800}
            letterSpacing="0.1em"
          >
            DE BACTÉRIAS NO INTESTINO
          </text>
        </g>

        <g transform={`translate(1315, 255) scale(${card2Pop})`} opacity={card2Pop}>
          <rect
            x={-275}
            y={-82}
            width={550}
            height={164}
            rx={36}
            fill="rgba(18, 6, 62, 0.84)"
            stroke={BIO.mintElectric}
            strokeWidth={5}
          />
          <text
            x={0}
            y={-2}
            textAnchor="middle"
            fill={BIO.mintElectric}
            fontFamily={MICRO_FONTS.display}
            fontSize={72}
            fontWeight={900}
            letterSpacing="0.03em"
          >
            {formattedSpecies}
          </text>
          <text
            x={0}
            y={50}
            textAnchor="middle"
            fill={BIO.white}
            fontFamily={MICRO_FONTS.display}
            fontSize={30}
            fontWeight={800}
            letterSpacing="0.1em"
          >
            ESPÉCIES DIFERENTES
          </text>
        </g>

        {/* DIGESTION PIPELINE (y = 605) */}
        {/* Incoming Colorful Food Cubes from the left */}
        {foodCubes.map((cube) => {
          const cycle = (frame + cube.startDelay) % 160;
          const cx = interpolate(cycle, [0, 115], [140, 880], clampOpt);
          const cy = 605 + cube.yOffset + Math.sin(frame * 0.1 + cube.id) * 18;
          const scale = interpolate(cycle, [96, 118], [1, 0], clampOpt);
          const rot = frame * 1.4 + cube.id * 45;

          return (
            <g
              key={cube.id}
              transform={`translate(${cx}, ${cy}) rotate(${rot}) scale(${scale})`}
            >
              <rect
                x={-cube.size / 2}
                y={-cube.size / 2}
                width={cube.size}
                height={cube.size}
                rx={18}
                fill={cube.color}
              />
              <rect
                x={-cube.size / 2 + 10}
                y={-cube.size / 2 + 10}
                width={cube.size * 0.4}
                height={10}
                rx={5}
                fill={BIO.white}
                opacity={0.78}
              />
            </g>
          );
        })}

        {/* Glowing Golden Energy Orbs streaming out to the right! */}
        {orbs.map((orb) => {
          const cycle = (frame * orb.speed + orb.delay) % 920;
          const ox = 980 + cycle;
          const oy = 605 + orb.ySpread * Math.min(1, cycle / 280) + Math.sin(frame * 0.12 + orb.id) * 16;
          const op = interpolate(cycle, [0, 70, 780, 920], [0, 1, 0.95, 0], clampOpt);

          return (
            <g key={orb.id} transform={`translate(${ox}, ${oy})`} opacity={op}>
              <circle r={orb.r * 1.85} fill={BIO.yellowCanary} opacity={0.25} />
              <circle r={orb.r} fill={BIO.yellowCanary} />
              <circle cx={-orb.r * 0.25} cy={-orb.r * 0.25} r={orb.r * 0.35} fill={BIO.white} />
            </g>
          );
        })}

        {/* Cute Red & Teal Capsule Microbes actively breaking down the food cubes! */}
        <CapsuleMicrobe
          x={865}
          y={525}
          w={94}
          h={156}
          color="#FF3D68"
          shadeColor="#BA143D"
          rotation={26}
          mood="happy"
          bobPhase={0.3}
        />
        <CapsuleMicrobe
          x={1025}
          y={665}
          w={92}
          h={152}
          color={BIO.tealBright}
          shadeColor={BIO.tealDeep}
          rotation={-22}
          mood="wink"
          bobPhase={1.5}
        />
        <CapsuleMicrobe
          x={745}
          y={695}
          w={82}
          h={136}
          color={BIO.coral}
          shadeColor="#BF3B1B"
          rotation={14}
          mood="smirk"
          bobPhase={2.6}
        />
        <CapsuleMicrobe
          x={1115}
          y={510}
          w={80}
          h={134}
          color={BIO.mintElectric}
          shadeColor={BIO.mintDeep}
          rotation={-16}
          mood="happy"
          bobPhase={3.4}
        />

        {/* Flow labels */}
        <g transform="translate(310, 800)">
          <rect x={-120} y={-24} width={240} height={48} rx={24} fill="rgba(255,255,255,0.14)" />
          <text
            x={0}
            y={9}
            textAnchor="middle"
            fill={BIO.white}
            fontFamily={MICRO_FONTS.display}
            fontSize={24}
            fontWeight={800}
            letterSpacing="0.08em"
          >
            NUTRIENTES
          </text>
        </g>
        <g transform="translate(1585, 800)">
          <rect x={-120} y={-24} width={240} height={48} rx={24} fill={BIO.yellowCanary} />
          <text
            x={0}
            y={9}
            textAnchor="middle"
            fill={BIO.ink}
            fontFamily={MICRO_FONTS.display}
            fontSize={24}
            fontWeight={900}
            letterSpacing="0.08em"
          >
            ENERGIA ⚡
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Helper: Adorable cheering yellow/orange worm microbe waving a white peace flag! (frame_014)
 */
const CheeringWormWithFlag: React.FC<{
  x: number;
  y: number;
  flipX?: boolean;
  hasFlag?: boolean;
  phase?: number;
}> = ({ x, y, flipX = false, hasFlag = true, phase = 0 }) => {
  const frame = useCurrentFrame();
  const bounce = Math.abs(Math.sin(frame * 0.16 + phase)) * 12;
  const flagWave = Math.sin(frame * 0.28 + phase) * 18;
  const dir = flipX ? -1 : 1;

  return (
    <g transform={`translate(${x}, ${y - bounce}) scale(${dir}, 1)`}>
      {/* White Peace Flag held aloft */}
      {hasFlag && (
        <g transform={`translate(22, -74) rotate(${-12 + flagWave})`}>
          <line x1={0} y1={44} x2={0} y2={-62} stroke={BIO.white} strokeWidth={8} strokeLinecap="round" />
          <path
            d={`M 0 -62 Q 36 ${-72 + flagWave * 0.35} 68 -56 L 64 -14 Q 34 ${-26 + flagWave * 0.35} 0 -16 Z`}
            fill={BIO.white}
          />
          {/* Cute tiny peace/heart dot on the flag */}
          <circle cx={34} cy={-38} r={7} fill={BIO.mintElectric} />
        </g>
      )}

      {/* Horizontal coral-orange lower segment */}
      <rect x={-20} y={-8} width={118} height={54} rx={27} fill={BIO.coral} />
      {/* Upright cheering golden-yellow worm head */}
      <g transform="rotate(-18 0 0)">
        <rect x={-30} y={-105} width={66} height={130} rx={33} fill={BIO.yellowWarm} />
        <rect x={-18} y={-88} width={12} height={42} rx={6} fill={BIO.yellowCanary} opacity={0.85} />
        {/* Happy curved ^_^ cheering eyes */}
        <path d="M -18 -72 Q -10 -84 -2 -72" fill="none" stroke="#B83B14" strokeWidth={5.5} strokeLinecap="round" />
        <path d="M 8 -72 Q 16 -84 24 -72" fill="none" stroke="#B83B14" strokeWidth={5.5} strokeLinecap="round" />
        <path d="M -6 -52 Q 4 -42 14 -52" fill="none" stroke="#B83B14" strokeWidth={5} strokeLinecap="round" />
      </g>
    </g>
  );
};

/**
 * Beat 2 (420..1080): THE ICONIC IMMUNE SYSTEM GYM (frame_014)!
 * Deep violet sky + electric mint-cyan gym floor + TWO buff MuscleImmuneCells (flexing left, bench-pressing giant purple barbell right)
 * + cheering yellow/orange worm microbes waving white peace flags from the teal hills!
 */
const ImmuneSystemGymBeat: React.FC<{ localFrame: number; fps: number }> = ({
  localFrame,
  fps,
}) => {
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 105 },
  });

  // Left macrophage dramatic flex pulse
  const flexAmount = 0.55 + Math.sin(localFrame * 0.16) * 0.45;
  // Right macrophage rhythmic bench press!
  const pressLift = Math.sin(localFrame * 0.17) * 52;
  const strainPulse = Math.max(0, -Math.sin(localFrame * 0.17));

  return (
    <AbsoluteFill style={{ backgroundColor: "#260880" }}>
      <MicroConfettiBg seed={402} count={48} opacity={0.5} />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Background stylized violet villi/pillar gym skyline (frame_014) */}
        <g fill="#3E14B8" opacity={0.82}>
          <rect x={60} y={470} width={170} height={310} rx={85} />
          <rect x={280} y={530} width={140} height={260} rx={70} />
          <rect x={875} y={405} width={235} height={385} rx={75} fill="#5C2EEB" />
          <rect x={1220} y={485} width={175} height={300} rx={80} />
          <rect x={1480} y={450} width={190} height={330} rx={85} />
          <rect x={1720} y={510} width={160} height={270} rx={80} />
        </g>

        {/* ELECTRIC MINT-CYAN GYM FLOOR (#16E8B5, frame_014) */}
        <path
          d="M 120 715 L 1800 715 L 1920 1080 L 0 1080 Z"
          fill={BIO.mintElectric}
        />

        {/* Floor Dumbbell sitting in the center with tiny cute yellow puddle underneath (frame_014) */}
        <g transform={`translate(950, 742) scale(${enter})`}>
          <ellipse cx={45} cy={38} rx={76} ry={14} fill={BIO.yellowCanary} />
          <ellipse cx={-66} cy={4} rx={48} ry={52} fill="#5428BA" />
          <rect x={-72} y={-14} width={132} height={34} rx={17} fill="#BDB6FF" />
          <ellipse cx={64} cy={12} rx={52} ry={56} fill="#7B4AF5" />
          <circle cx={64} cy={12} r={16} fill="#D9D4FF" />
        </g>

        {/* LEFT BUFF IMMUNE CELL FLEXING ANGRILY (frame_014) */}
        <g transform={`translate(565, 575) scale(${enter})`}>
          <MuscleImmuneCell
            x={0}
            y={0}
            scale={1.34}
            flex={flexAmount}
            mood="angry"
          />
        </g>

        {/* RIGHT BUFF IMMUNE CELL BENCH-PRESSING A GIANT PURPLE BARBELL! (frame_014) */}
        <g transform={`translate(1375, 675) scale(${enter})`}>
          {/* Floor shadow */}
          <ellipse cx={-10} cy={104} rx={215} ry={34} fill="rgba(0, 0, 0, 0.18)" />

          {/* Lying-down Bumpy Cyan Macrophage Body */}
          <g transform={`scale(${1 + strainPulse * 0.04}, ${1 - strainPulse * 0.03})`}>
            <rect x={-215} y={-110} width={430} height={216} rx={108} fill={BIO.cyanIce} />
            {/* Perimeter bumps */}
            {[
              [-198, -56],
              [-118, -108],
              [22, -112],
              [144, -92],
              [206, -10],
              [148, 92],
              [-28, 108],
              [-168, 86],
            ].map(([bx, by], i) => (
              <circle key={i} cx={bx} cy={by} r={24} fill="#72E5FF" />
            ))}
            <rect x={-208} y={-102} width={416} height={200} rx={100} fill={BIO.cyanIce} />

            {/* Inner translucent cell dots */}
            <circle cx={96} cy={42} r={24} fill="#72E5FF" opacity={0.65} />
            <circle cx={142} cy={-38} r={18} fill="#72E5FF" opacity={0.6} />

            {/* Crisp white highlight arc */}
            <path
              d="M -175 -32 C -172 -76 -138 -92 -106 -92"
              fill="none"
              stroke={BIO.white}
              strokeWidth={14}
              strokeLinecap="round"
            />

            {/* Hilarious strained bench-press face (> o <) facing upward */}
            <g transform="translate(-85, -10)">
              {/* Sweatband/brow shadow */}
              <rect x={-64} y={-58} width={16} height={112} rx={8} fill="#72E5FF" opacity={0.85} />
              {/* Strained > < eyes */}
              <path d="M -38 -56 L -14 -36 L -38 -20" fill="none" stroke={BIO.ink} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
              <path d="M -38 22 L -14 38 L -38 58" fill="none" stroke={BIO.ink} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
              {/* Open yelling oval mouth */}
              <ellipse cx={-12} cy={0} rx={26} ry={16} fill={BIO.ink} />
            </g>
          </g>

          {/* Back muscular pink arm pushing the far side of the barbell */}
          <g transform={`translate(-35, ${-115 - pressLift * 0.85}) rotate(-18)`}>
            <ellipse cx={-18} cy={-26} rx={36} ry={58} fill="#FF6EA8" />
            <ellipse cx={0} cy={-84} rx={32} ry={46} fill={BIO.pinkBright} />
          </g>

          {/* GIANT PURPLE BARBELL moving smoothly up and down! */}
          <g transform={`translate(18, ${-170 - pressLift}) rotate(40)`}>
            {/* Far giant purple plate */}
            <circle cx={-158} cy={0} r={74} fill="#5C2BC9" />
            <circle cx={-158} cy={0} r={46} fill="#7747F0" />
            {/* Lavender steel bar */}
            <rect x={-165} y={-18} width={330} height={36} rx={18} fill="#D4CFFF" />
            <rect x={-145} y={-12} width={260} height={10} rx={5} fill={BIO.white} opacity={0.75} />
            {/* Near giant purple plate */}
            <circle cx={155} cy={0} r={76} fill="#6C35F5" />
            <circle cx={155} cy={0} r={52} fill="#8858FF" />
            <circle cx={155} cy={0} r={18} fill="#D4CFFF" />
          </g>

          {/* Front muscular pink arm pumping the barbell */}
          <g transform={`translate(28, ${28 - pressLift * 0.55}) rotate(${-14 - pressLift * 0.16})`}>
            <ellipse cx={26} cy={-44} rx={42} ry={66} fill={BIO.pinkSoft} />
            <ellipse cx={6} cy={22} rx={46} ry={56} fill={BIO.pinkBright} />
            <path
              d="M 46 -70 A 38 38 0 0 1 48 -20"
              fill="none"
              stroke={BIO.white}
              strokeWidth={10}
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* FOREGROUND TEAL HILLS LEFT & RIGHT (frame_014) */}
        <path d="M 0 645 Q 250 715 445 1080 L 0 1080 Z" fill="#13A5BD" />
        <path d="M 0 740 Q 175 795 310 1080 L 0 1080 Z" fill="#0B87A1" />

        <path d="M 1920 590 Q 1630 690 1390 1080 L 1920 1080 Z" fill="#13A5BD" />
        <path d="M 1920 700 Q 1720 780 1560 1080 L 1920 1080 Z" fill="#0B87A1" />

        {/* ADORABLE CHEERING YELLOW/ORANGE WORM MICROBES WAVING WHITE PEACE FLAGS! */}
        <g transform={`scale(${enter})`} style={{ transformOrigin: "200px 800px" }}>
          <CheeringWormWithFlag x={145} y={765} hasFlag phase={0.2} />
          <CheeringWormWithFlag x={245} y={885} hasFlag={false} phase={1.4} />
        </g>

        <g transform={`scale(${enter})`} style={{ transformOrigin: "1720px 760px" }}>
          <CheeringWormWithFlag x={1695} y={775} flipX hasFlag phase={0.9} />
          <CheeringWormWithFlag x={1765} y={625} flipX hasFlag phase={2.1} />
        </g>
      </svg>

      <KurzgesagtRibbonTag
        text="ACADEMIA DO SISTEMA IMUNOLÓGICO"
        bg={BIO.pinkBright}
        color={BIO.white}
        top={52}
        left={64}
      />
    </AbsoluteFill>
  );
};

/**
 * Beat 3 (1080..1470): Electric violet-blue split (frame_015) —
 * Left: happy mint-green & cyan intestinal villi cells glowing and regenerating faster;
 * Right: close-up giant beaming mint cell with yellow worm microbe perched atop sending glowing cyan messenger sparkles!
 */
const VilliMessengersBeat: React.FC<{ localFrame: number; fps: number }> = ({
  localFrame,
  fps,
}) => {
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const regenPulse = Math.sin(localFrame * 0.14) * 14;
  const glowAura = 0.25 + Math.sin(localFrame * 0.16) * 0.12;

  const sparkles = useMemo(() => {
    const rng = microRandom(415);
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      delay: i * 16,
      xDrift: (rng() - 0.5) * 90,
      r: 12 + rng() * 14,
      color: i % 2 === 0 ? BIO.cyanIce : BIO.pinkSoft,
    }));
  }, []);

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* LEFT HALF BACKGROUND: Electric Indigo-Blue (#4F32F5, frame_015) */}
        <rect x={0} y={0} width={960} height={1080} fill="#4F32F5" />
        {/* RIGHT HALF BACKGROUND: Electric Orchid-Purple (#9800E0, frame_015) */}
        <rect x={960} y={0} width={960} height={1080} fill="#9800E0" />

        {/* Subtle drifting confetti pills across both halves */}
        {[
          { x: 180, y: 220, c: "#7B61FF" },
          { x: 540, y: 185, c: "#7B61FF" },
          { x: 760, y: 420, c: "#886BFF" },
          { x: 1150, y: 260, c: "#B83BFF" },
          { x: 1640, y: 210, c: "#B83BFF" },
          { x: 1790, y: 450, c: "#B83BFF" },
        ].map((p, idx) => (
          <rect
            key={idx}
            x={p.x}
            y={p.y + Math.sin(localFrame * 0.06 + idx) * 18}
            width={24}
            height={68}
            rx={12}
            transform={`rotate(-28 ${p.x} ${p.y})`}
            fill={p.c}
            opacity={0.55}
          />
        ))}

        {/* === LEFT PANEL: HAPPY INTESTINAL VILLI REGENERATING FASTER (frame_015) === */}
        <clipPath id="s04-left-panel">
          <rect x={0} y={0} width={960} height={1080} />
        </clipPath>
        <g clipPath="url(#s04-left-panel)" transform={`translate(0, ${(1 - enter) * 200})`}>
          {/* Glowing mint regeneration aura behind the hero villus */}
          <ellipse cx={380} cy={620} rx={210} ry={290} fill={BIO.mintElectric} opacity={glowAura} />

          {/* Companion sky-blue villi cells */}
          {[
            { x: 96, y: 690, h: 310, w: 120 },
            { x: 645, y: 740, h: 260, w: 130 },
            { x: 875, y: 675, h: 330, w: 135 },
          ].map((v, idx) => (
            <g key={idx} transform={`translate(${v.x}, ${v.y - regenPulse * 0.5})`}>
              {/* Side nubs */}
              <rect x={-v.w / 2 - 22} y={-v.h * 0.45} width={44} height={24} rx={12} fill="#1496E8" />
              <rect x={v.w / 2 - 22} y={-v.h * 0.3} width={44} height={24} rx={12} fill="#1496E8" />
              {/* Main cyan villus pillar */}
              <rect x={-v.w / 2} y={-v.h * 0.65} width={v.w} height={v.h + 160} rx={v.w / 2} fill="#21C6FF" />
              {/* Specular white arc */}
              <path
                d={`M ${-v.w * 0.34} ${-v.h * 0.4} A ${v.w * 0.38} ${v.w * 0.38} 0 0 1 ${-v.w * 0.08} ${-v.h * 0.57}`}
                fill="none"
                stroke={BIO.white}
                strokeWidth={10}
                strokeLinecap="round"
              />
              {/* Cute happy eyes & smile */}
              <circle cx={-18} cy={-v.h * 0.42} r={6.5} fill={BIO.ink} />
              <circle cx={18} cy={-v.h * 0.42} r={6.5} fill={BIO.ink} />
              <path d={`M -10 ${-v.h * 0.36} Q 0 ${-v.h * 0.28} 10 ${-v.h * 0.36}`} fill={BIO.ink} />
            </g>
          ))}

          {/* HERO TALL MINT-GREEN VILLUS CELL IN FRONT (growing & glowing!) */}
          <g transform={`translate(375, ${640 - regenPulse})`}>
            {/* Blue side nub arms */}
            <rect x={-172} y={-145} width={66} height={36} rx={18} fill="#21C6FF" />
            <rect x={106} y={-105} width={66} height={36} rx={18} fill="#21C6FF" />
            <rect x={-166} y={-20} width={62} height={34} rx={17} fill="#21C6FF" />
            <rect x={104} y={32} width={62} height={34} rx={17} fill="#21C6FF" />

            {/* Tall glowing mint body */}
            <rect x={-132} y={-250} width={264} height={620} rx={132} fill={BIO.mintElectric} />
            {/* White specular highlight pill */}
            <path
              d="M -94 -128 A 104 104 0 0 1 -32 -204"
              fill="none"
              stroke={BIO.white}
              strokeWidth={22}
              strokeLinecap="round"
            />
            {/* Joyful beaming ^_^ face */}
            <path d="M -56 -136 Q -42 -156 -28 -136" fill="none" stroke={BIO.ink} strokeWidth={11} strokeLinecap="round" />
            <path d="M 28 -136 Q 42 -156 56 -136" fill="none" stroke={BIO.ink} strokeWidth={11} strokeLinecap="round" />
            <path d="M -28 -116 Q 0 -76 28 -116 Z" fill={BIO.ink} />

            {/* Cute tiny pink coiled microbe resting on top of the villus */}
            <g transform="translate(36, -288)">
              <rect x={-52} y={-8} width={104} height={42} rx={21} fill="#D829E5" />
              <circle cx={6} cy={-24} r={42} fill={BIO.pinkBright} />
              <circle cx={-8} cy={-26} r={5} fill={BIO.ink} />
              <circle cx={20} cy={-26} r={5} fill={BIO.ink} />
            </g>

            {/* Playful little pink triangle microbe hugging the hero villus */}
            <g transform="translate(-58, 22) rotate(-8)">
              <path d="M 0 -46 L 44 34 L -44 34 Z" fill="#FF5D8F" stroke="#FF5D8F" strokeWidth={16} strokeLinejoin="round" />
              <circle cx={-10} cy={2} r={4.5} fill={BIO.ink} />
              <circle cx={10} cy={2} r={4.5} fill={BIO.ink} />
              <path d="M -5 10 Q 0 16 5 10" fill="none" stroke={BIO.ink} strokeWidth={3.5} strokeLinecap="round" />
            </g>
          </g>

          {/* Rising green/cyan regeneration '+' sparkles! */}
          {[
            { x: 185, y: 410, delay: 0 },
            { x: 565, y: 365, delay: 32 },
            { x: 260, y: 290, delay: 65 },
            { x: 485, y: 255, delay: 95 },
          ].map((sp, idx) => {
            const cyc = (localFrame + sp.delay) % 90;
            const sy = sp.y - cyc * 1.4;
            const op = interpolate(cyc, [0, 18, 70, 90], [0, 1, 0.9, 0], clampOpt);
            return (
              <g key={idx} transform={`translate(${sp.x}, ${sy})`} opacity={op}>
                <rect x={-5} y={-18} width={10} height={36} rx={5} fill={BIO.cyanIce} />
                <rect x={-18} y={-5} width={36} height={10} rx={5} fill={BIO.cyanIce} />
              </g>
            );
          })}

          {/* Mint floor strip */}
          <rect x={0} y={910} width={960} height={170} fill={BIO.mintElectric} />
        </g>

        {/* === RIGHT PANEL: CLOSE-UP BEAMING MINT CELL + YELLOW MESSENGER WORM (frame_015) === */}
        <clipPath id="s04-right-panel">
          <rect x={960} y={0} width={960} height={1080} />
        </clipPath>
        <g clipPath="url(#s04-right-panel)" transform={`translate(0, ${(1 - enter) * 180})`}>
          {/* Giant Beaming Mint-Green Intestinal Cell Close-Up (y = 540..1080) */}
          <g transform={`translate(1485, ${775 - regenPulse * 0.4})`}>
            {/* Sky-blue side receptor bumps */}
            <ellipse cx={-285} cy={12} rx={78} ry={58} fill="#25C2FF" />
            <ellipse cx={-245} cy={-260} rx={68} ry={54} transform="rotate(-30 -245 -260)" fill="#25C2FF" />
            <ellipse cx={255} cy={-260} rx={74} ry={58} transform="rotate(24 255 -260)" fill="#25C2FF" />
            {/* Main giant mint head */}
            <rect x={-290} y={-325} width={580} height={680} rx={290} fill={BIO.mintElectric} />
            {/* Inner translucent blue dot */}
            <circle cx={42} cy={-118} r={54} fill="#25C2FF" opacity={0.75} />
            {/* Huge glossy white specular arc */}
            <path
              d="M -215 -112 C -210 -215 -148 -268 -95 -278"
              fill="none"
              stroke={BIO.white}
              strokeWidth={42}
              strokeLinecap="round"
            />
            {/* Super happy beaming face with cute pink tongue! */}
            <ellipse cx={-122} cy={-16} rx={34} ry={28} fill={BIO.ink} />
            <ellipse cx={142} cy={-16} rx={36} ry={24} fill={BIO.ink} />
            <path d="M -68 6 Q 6 118 82 6 Z" fill={BIO.ink} />
            <ellipse cx={8} cy={88} rx={42} ry={56} fill={BIO.pinkBright} />
          </g>

          {/* ADORABLE YELLOW WORM MICROBE PERCHED ATOP SENDING GLOWING CYAN MESSENGER SPARKLES! (frame_015) */}
          <g transform={`translate(1485, ${405 - regenPulse * 0.6})`}>
            {/* Resting yellow worm body */}
            <rect x={-118} y={-24} width={336} height={112} rx={56} fill={BIO.yellowCanary} />
            <rect x={-118} y={-180} width={136} height={240} rx={68} fill={BIO.yellowCanary} />
            {/* Cute hammerhead ears */}
            <rect x={-172} y={-200} width={250} height={68} rx={34} fill={BIO.yellowGold} />
            <circle cx={-142} cy={-166} r={10} fill={BIO.ink} />
            <circle cx={48} cy={-166} r={10} fill={BIO.ink} />
            {/* Cute spotted freckles */}
            <circle cx={-28} cy={-94} r={18} fill={BIO.coral} opacity={0.8} />
            <circle cx={-74} cy={-58} r={12} fill={BIO.coral} opacity={0.8} />
            {/* Blowing 'O' mouth aimed upward */}
            <ellipse cx={-48} cy={-172} rx={16} ry={26} fill={BIO.ink} />
          </g>

          {/* Stream of Glowing Cyan & Pink-Rimmed Messenger Bubbles/Sparkles floating up! */}
          {sparkles.map((sp) => {
            const cyc = (localFrame * 2.4 + sp.delay) % 340;
            const sx = 1435 - cyc * 0.35 + Math.sin(localFrame * 0.14 + sp.id) * 24 + sp.xDrift * (cyc / 340);
            const sy = 235 - cyc * 0.85;
            const op = interpolate(cyc, [0, 35, 250, 340], [0, 1, 0.9, 0], clampOpt);
            return (
              <g key={sp.id} transform={`translate(${sx}, ${sy})`} opacity={op}>
                <circle r={sp.r * 1.45} fill={BIO.cyanSky} opacity={0.3} />
                <circle r={sp.r} fill={BIO.white} stroke={sp.color} strokeWidth={5} />
                <circle cx={-sp.r * 0.25} cy={-sp.r * 0.25} r={sp.r * 0.25} fill={BIO.cyanIce} />
              </g>
            );
          })}
        </g>

        {/* Crisp Vertical Split Divider */}
        <line x1={960} y1={0} x2={960} y2={1080} stroke="#280970" strokeWidth={8} />

        {/* Clean Top Kurzgesagt Pills for both halves */}
        <g transform={`translate(480, 92) scale(${enter})`}>
          <rect x={-230} y={-34} width={460} height={68} rx={34} fill={BIO.mintElectric} />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill={BIO.ink}
            fontFamily={MICRO_FONTS.display}
            fontSize={30}
            fontWeight={900}
            letterSpacing="0.06em"
          >
            REGENERAÇÃO CELULAR
          </text>
        </g>

        <g transform={`translate(1440, 92) scale(${enter})`}>
          <rect x={-220} y={-34} width={440} height={68} rx={34} fill={BIO.yellowCanary} />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill={BIO.ink}
            fontFamily={MICRO_FONTS.display}
            fontSize={30}
            fontWeight={900}
            letterSpacing="0.06em"
          >
            SINAIS MENSAGEIROS
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const Scene04GutAndImmuneGym: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat2Opacity = interpolate(frame, [410, 428], [0, 1], clampOpt);
  const beat3Opacity = interpolate(frame, [1070, 1088], [0, 1], clampOpt);

  return (
    <AbsoluteFill style={{ backgroundColor: "#260673" }}>
      {frame < 432 && <GutDigestionBeat frame={frame} fps={fps} />}

      {frame >= 410 && frame < 1092 && (
        <AbsoluteFill style={{ opacity: beat2Opacity }}>
          <ImmuneSystemGymBeat localFrame={Math.max(0, frame - 420)} fps={fps} />
        </AbsoluteFill>
      )}

      {frame >= 1070 && (
        <AbsoluteFill style={{ opacity: beat3Opacity }}>
          <VilliMessengersBeat localFrame={Math.max(0, frame - 1080)} fps={fps} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export default Scene04GutAndImmuneGym;
