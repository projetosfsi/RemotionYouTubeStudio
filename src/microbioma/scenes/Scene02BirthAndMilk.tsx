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
  CuteBaby,
  KurzgesagtRibbonTag,
  MicroConfettiBg,
  SpikyMicrobe,
} from "../components/MicrobeKit";

const clampOpt = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Beat 1 (0..420): Sterile purple womb on left -> bright white birth canal portal -> sunny yellow explosion of bacteria! (frame_004)
 */
const WombPortalBeat: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  // Camera pan / split progression: womb shifts smoothly left as birth portal opens wider
  const panShift = interpolate(frame, [150, 290], [0, -560], clampOpt);
  const babyTravel = interpolate(frame, [140, 285], [0, 1], clampOpt);
  const babyX = interpolate(babyTravel, [0, 1], [680, 1480], clampOpt);
  const babyY = 485 + Math.sin(frame * 0.08) * 14;

  // Baby cross-morphs from sterile sky-blue to rosy pink right as it crosses the white portal (x ~ 1120)
  const pinkMorph = interpolate(babyTravel, [0.42, 0.62], [0, 1], clampOpt);
  const showerTrigger = Math.max(0, frame - 225);
  const showerSpring = spring({
    frame: showerTrigger,
    fps,
    config: { damping: 12, stiffness: 95 },
  });

  const showerMicrobes = useMemo(() => {
    const rng = microRandom(201);
    const palette = [
      BIO.pinkBright,
      BIO.mintElectric,
      BIO.purpleBright,
      BIO.cyanSky,
      BIO.tangerine,
      BIO.magentaHot,
      BIO.tealBright,
    ];
    return Array.from({ length: 24 }, (_, i) => {
      const angle = (i / 24) * Math.PI * 2 + (rng() - 0.5) * 0.25;
      const dist = 175 + rng() * 270;
      return {
        id: i,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist * 0.82,
        w: 30 + rng() * 26,
        h: 62 + rng() * 36,
        rot: rng() * 360,
        color: palette[Math.floor(rng() * palette.length)],
        isSpiky: i % 5 === 0,
        phase: rng() * Math.PI * 2,
      };
    });
  }, []);

  return (
    <AbsoluteFill style={{ backgroundColor: BIO.yellowCanary }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Sliding Womb & Portal Layer */}
        <g transform={`translate(${panShift}, 0)`}>
          {/* Deep purple sterile womb background on the left */}
          <rect x={-200} y={0} width={1660} height={1080} fill="#46048E" />

          {/* Outer magenta-plum womb contour */}
          <path
            d="M 420 510 C 420 130 820 40 1180 180 C 1340 245 1445 270 1560 205 L 1560 855 C 1445 790 1340 815 1180 880 C 820 1020 420 930 420 510 Z"
            fill="#820B6E"
          />
          {/* Inner glowing crimson-magenta cavity */}
          <path
            d="M 490 510 C 490 185 840 115 1170 235 C 1320 290 1425 320 1545 275 L 1545 785 C 1425 740 1320 770 1170 825 C 840 945 490 875 490 510 Z"
            fill="#BD0F66"
          />

          {/* Soft swaying umbilical cord inside womb */}
          <path
            d={`M 475 560 Q 610 ${595 + Math.sin(frame * 0.06) * 20} 670 720 T 870 790`}
            fill="none"
            stroke="#820B6E"
            strokeWidth={34}
            strokeLinecap="round"
          />

          {/* Sunny yellow outside world peeking right of the portal */}
          <path
            d="M 1500 0 L 2650 0 L 2650 1080 L 1500 1080 C 1585 830 1630 700 1545 530 C 1630 360 1585 230 1500 0 Z"
            fill={BIO.yellowCanary}
          />

          {/* Bright white almond-shaped birth canal portal (frame_004) */}
          <path
            d="M 1515 275 C 1625 380 1625 680 1515 785 C 1405 680 1405 380 1515 275 Z"
            fill={BIO.white}
          />
        </g>

        {/* Sterile badge while in womb */}
        <g
          opacity={interpolate(frame, [10, 32, 160, 195], [0, 1, 1, 0], clampOpt)}
          transform="translate(560, 128)"
        >
          <rect x={-115} y={-28} width={230} height={56} rx={28} fill="rgba(255,255,255,0.16)" />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill={BIO.cyanIce}
            fontFamily={MICRO_FONTS.display}
            fontSize={30}
            fontWeight={900}
            letterSpacing="0.1em"
          >
            ESTÉRIL
          </text>
        </g>

        {/* Explosion of colorful happy bacteria on the sunny yellow side! */}
        {showerTrigger > 0 && (
          <g transform={`translate(${babyX}, ${babyY})`}>
            {showerMicrobes.map((m) => {
              const mx = m.dx * showerSpring + Math.sin(frame * 0.09 + m.phase) * 14;
              const my = m.dy * showerSpring + Math.cos(frame * 0.08 + m.phase) * 14;
              const sc = showerSpring * (0.85 + Math.sin(frame * 0.1 + m.phase) * 0.1);
              if (m.isSpiky) {
                return (
                  <g key={m.id} transform={`translate(${mx}, ${my}) scale(${sc * 0.65})`}>
                    <SpikyMicrobe
                      x={0}
                      y={0}
                      radius={52}
                      color={m.color}
                      spikeColor={BIO.purpleRoyal}
                      mood="happy"
                      spikes={6}
                      bobPhase={m.phase}
                    />
                  </g>
                );
              }
              return (
                <g
                  key={m.id}
                  transform={`translate(${mx}, ${my}) rotate(${m.rot + frame * 0.6}) scale(${sc})`}
                >
                  <rect
                    x={-m.w / 2}
                    y={-m.h / 2}
                    width={m.w}
                    height={m.h}
                    rx={m.w / 2}
                    fill={m.color}
                  />
                  <rect
                    x={-m.w / 2 + 6}
                    y={-m.h / 2 + 10}
                    width={7}
                    height={m.h * 0.34}
                    rx={3.5}
                    fill={BIO.white}
                    opacity={0.8}
                  />
                </g>
              );
            })}
          </g>
        )}

        {/* The Baby: Sky-Blue Sterile -> Pink Colonized as it passes the white birth canal! */}
        <g opacity={1 - pinkMorph}>
          <CuteBaby
            x={babyX + panShift * (1 - babyTravel) * 0.2}
            y={babyY}
            scale={1.85}
            variant="blue"
            rotation={-10}
          />
        </g>
        <g opacity={pinkMorph}>
          <CuteBaby
            x={babyX}
            y={babyY}
            scale={1.85}
            variant="pink"
            rotation={-6}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Beat 2 (420..880): Sunny yellow comparison — Pink baby with protective microbe halo vs Blue C-section baby + ASMA / IMUNIDADE / LEUCEMIA pills (frame_005).
 */
const DeliveryComparisonBeat: React.FC<{ localFrame: number; fps: number }> = ({
  localFrame,
  fps,
}) => {
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const pill1 = spring({ frame: localFrame - 90, fps, config: { damping: 11, stiffness: 145 } });
  const pill2 = spring({ frame: localFrame - 165, fps, config: { damping: 11, stiffness: 145 } });
  const pill3 = spring({ frame: localFrame - 240, fps, config: { damping: 11, stiffness: 145 } });

  const haloMicrobes = useMemo(() => {
    const palette = [
      BIO.magentaHot,
      BIO.mintElectric,
      BIO.purpleBright,
      BIO.cyanSky,
      BIO.coral,
      BIO.purpleDeep,
      BIO.pinkSoft,
      BIO.tealBright,
    ];
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      angle: (i / 14) * Math.PI * 2,
      rx: 250 + (i % 3) * 32,
      ry: 195 + (i % 2) * 26,
      color: palette[i % palette.length],
      isCapsule: i % 2 === 0,
    }));
  }, []);

  const riskPills = [
    { label: "ASMA", color: BIO.coral, pop: pill1, x: 1150, y: 760 },
    { label: "IMUNIDADE", color: BIO.purpleBright, pop: pill2, x: 1420, y: 760 },
    { label: "LEUCEMIA", color: BIO.magentaHot, pop: pill3, x: 1690, y: 760 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: BIO.yellowCanary }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Warm amber-gold ground clouds beneath each baby (frame_005) */}
        <g transform={`scale(${enter})`} style={{ transformOrigin: "520px 580px" }}>
          <rect x={165} y={585} width={670} height={112} rx={56} fill="#F2A918" />
          <rect x={250} y={665} width={480} height={64} rx={32} fill="#F2A918" />
          <circle cx={860} cy={635} r={24} fill="#F2A918" />
        </g>

        <g transform={`scale(${enter})`} style={{ transformOrigin: "1400px 580px" }}>
          <rect x={1075} y={585} width={660} height={112} rx={56} fill="#F2A918" />
          <circle cx={1165} cy={728} r={20} fill="#F2A918" />
        </g>

        {/* Subtle vertical divider */}
        <line
          x1={960}
          y1={140}
          x2={960}
          y2={860}
          stroke="#E5B800"
          strokeWidth={6}
          strokeDasharray="16 18"
          strokeLinecap="round"
        />

        {/* LEFT SIDE: Pink Baby + Vibrant Protective Microbe Swarm */}
        <g transform={`translate(500, 465) scale(${enter})`}>
          {/* Protective soft aura */}
          <circle r={240} fill="#FFF2A6" opacity={0.55} />

          {/* Orbiting colorful microbes */}
          {haloMicrobes.map((m) => {
            const a = m.angle + localFrame * 0.015;
            const mx = Math.cos(a) * m.rx;
            const my = Math.sin(a) * m.ry;
            return (
              <g
                key={m.id}
                transform={`translate(${mx}, ${my}) rotate(${(a * 180) / Math.PI + 45})`}
              >
                {m.isCapsule ? (
                  <>
                    <rect x={-16} y={-34} width={32} height={68} rx={16} fill={m.color} />
                    <rect x={-9} y={-24} width={6} height={22} rx={3} fill={BIO.white} opacity={0.85} />
                  </>
                ) : (
                  <>
                    <circle r={22} fill={m.color} />
                    <circle cx={-7} cy={-7} r={6} fill={BIO.white} opacity={0.85} />
                  </>
                )}
              </g>
            );
          })}

          <CuteBaby x={0} y={20} scale={1.72} variant="pink" rotation={-10} />
        </g>

        {/* Left Header Pill */}
        <g transform={`translate(500, 128) scale(${enter})`}>
          <rect x={-190} y={-32} width={380} height={64} rx={32} fill={BIO.magentaHot} />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill={BIO.white}
            fontFamily={MICRO_FONTS.display}
            fontSize={32}
            fontWeight={900}
            letterSpacing="0.06em"
          >
            PARTO NATURAL
          </text>
        </g>

        {/* Left Protective Status Pill */}
        <g transform={`translate(500, 770) scale(${enter})`}>
          <rect x={-230} y={-32} width={460} height={64} rx={32} fill={BIO.mintDeep} />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill={BIO.white}
            fontFamily={MICRO_FONTS.display}
            fontSize={28}
            fontWeight={800}
            letterSpacing="0.05em"
          >
            ESCUDO MICROBIANO COMPLETO
          </text>
        </g>

        {/* RIGHT SIDE: Blue C-Section Baby with sparse microbes */}
        <g transform={`translate(1410, 465) scale(${enter})`}>
          {/* Dotted incomplete protection ring */}
          <circle
            r={228}
            fill="none"
            stroke="#2AA7E1"
            strokeWidth={7}
            strokeDasharray="18 22"
            opacity={0.5}
          />

          {/* Only 3 sparse distant microbes */}
          {[0.4, 2.5, 4.7].map((ang, idx) => {
            const a = ang + localFrame * 0.01;
            return (
              <g
                key={idx}
                transform={`translate(${Math.cos(a) * 235}, ${Math.sin(a) * 185}) rotate(${localFrame * 0.8})`}
              >
                <rect x={-12} y={-24} width={24} height={48} rx={12} fill="#7B42F6" opacity={0.75} />
              </g>
            );
          })}

          <CuteBaby x={0} y={20} scale={1.72} variant="blue" rotation={10} />
        </g>

        {/* Right Header Pill */}
        <g transform={`translate(1410, 128) scale(${enter})`}>
          <rect x={-165} y={-32} width={330} height={64} rx={32} fill={BIO.blueElectric} />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fill={BIO.white}
            fontFamily={MICRO_FONTS.display}
            fontSize={32}
            fontWeight={900}
            letterSpacing="0.06em"
          >
            CESARIANA
          </text>
        </g>

        {/* Risk Infographic Pills (ASMA, IMUNIDADE, LEUCEMIA) popping smoothly above captions! */}
        {riskPills.map((p) => (
          <g
            key={p.label}
            transform={`translate(${p.x}, ${p.y}) scale(${p.pop})`}
            opacity={p.pop}
          >
            <rect x={-118} y={-36} width={236} height={72} rx={36} fill={p.color} />
            {/* Upward arrow badge */}
            <circle cx={-82} cy={0} r={20} fill="rgba(255,255,255,0.22)" />
            <path
              d="M -82 9 L -82 -9 M -90 -1 L -82 -9 L -74 -1"
              fill="none"
              stroke={BIO.white}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x={16}
              y={10}
              textAnchor="middle"
              fill={BIO.white}
              fontFamily={MICRO_FONTS.display}
              fontSize={27}
              fontWeight={900}
              letterSpacing="0.05em"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Beat 3 (880..1360): Electric lavender-purple (#7B42F6) milk sugar-cube feast with yellow microbe & mint bear-eared microbe wearing a white bib (frame_006)!
 */
const BreastMilkFeastBeat: React.FC<{ localFrame: number; fps: number }> = ({
  localFrame,
  fps,
}) => {
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 110 },
  });
  const chomp = Math.abs(Math.sin(localFrame * 0.24));
  const bearBob = Math.sin(localFrame * 0.14) * 10;
  const yellowBob = Math.sin(localFrame * 0.18 + 1) * 12;

  const nutrientCards = [
    { x: 380, y: 270, rot: -34, scale: 1.0, phase: 0.2 },
    { x: 1555, y: 200, rot: -10, scale: 0.65, phase: 1.5 },
    { x: 1575, y: 615, rot: 32, scale: 0.96, phase: 2.8 },
    { x: 185, y: 715, rot: 26, scale: 0.62, phase: 3.9 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#7B42F6" }}>
      <MicroConfettiBg
        seed={203}
        count={48}
        colors={["#A882FF", BIO.yellowCanary, BIO.mintElectric, BIO.pinkSoft, BIO.white]}
        opacity={0.45}
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Floating glowing nutrient glass cards (frame_006) */}
        {nutrientCards.map((c, idx) => {
          const floatY = Math.sin(localFrame * 0.06 + c.phase) * 18;
          const floatRot = c.rot + Math.sin(localFrame * 0.05 + c.phase) * 4;
          return (
            <g
              key={idx}
              transform={`translate(${c.x}, ${c.y + floatY}) rotate(${floatRot}) scale(${c.scale * enter})`}
            >
              {/* Soft outer translucent lavender halo */}
              <rect x={-165} y={-120} width={330} height={240} rx={36} fill="#A982FF" opacity={0.45} />
              {/* Crisp white glass card */}
              <rect x={-135} y={-92} width={270} height={184} rx={22} fill={BIO.white} />
              {/* Cyan nutrient blocks inside */}
              <rect x={-114} y={-72} width={64} height={144} rx={12} fill="#8AF7FF" />
              <rect x={-36} y={-72} width={150} height={144} rx={12} fill="#4DD4FF" />
              <path
                d="M -14 -48 L 62 -48 Q 78 -48 68 -32 L 16 32 Q 4 46 -14 34 Z"
                fill="#B8FAFF"
                opacity={0.75}
              />
              {/* Tiny microbes clinging onto the nutrient card */}
              <rect x={-86} y={-112} width={36} height={62} rx={18} fill={BIO.yellowCanary} />
              <circle cx={116} cy={72} r={22} fill={BIO.mintElectric} />
            </g>
          );
        })}

        {/* CENTER HERO: Giant Glossy Cyan Milk Sugar-Cube + Two Joyful Munching Microbes */}
        <g transform={`translate(960, 625) scale(${enter})`}>
          {/* Outer glowing lavender aura behind cube */}
          <rect x={-370} y={-195} width={740} height={470} rx={92} fill="#C6A8FF" opacity={0.55} />

          {/* Yellow joyous microbe munching on the left side of the sugar cube */}
          <g transform={`translate(-228, ${-105 + yellowBob}) rotate(-18)`}>
            {/* Wavy hair/antenna */}
            <path
              d="M -25 -104 Q -48 -165 -98 -150 Q -120 -144 -136 -170"
              fill="none"
              stroke={BIO.yellowGold}
              strokeWidth={24}
              strokeLinecap="round"
            />
            {/* Body */}
            <rect x={-96} y={-105} width={192} height={280} rx={96} fill={BIO.yellowCanary} />
            {/* White specular arc */}
            <path
              d="M -68 -42 A 70 70 0 0 1 -16 -84"
              fill="none"
              stroke={BIO.white}
              strokeWidth={18}
              strokeLinecap="round"
            />
            {/* Expressive munching face */}
            <rect x={-52} y={-50} width={96} height={16} rx={8} fill="#FF981A" />
            <circle cx={-34} cy={-10} r={12} fill={BIO.ink} />
            <circle cx={40} cy={-14} r={12} fill={BIO.ink} />
            {/* Chomp animated mouth with cute white teeth */}
            <rect
              x={-16}
              y={-6}
              width={44}
              height={36 + chomp * 18}
              rx={20}
              fill={BIO.ink}
            />
            <rect x={-4} y={0} width={20} height={14} rx={5} fill={BIO.white} />
          </g>

          {/* GIANT GLOSSY CYAN MILK SUGAR-CUBE (kept above y = 920) */}
          <g transform="translate(0, 45)">
            {/* Main translucent aqua cube */}
            <rect x={-315} y={-155} width={630} height={350} rx={68} fill="#72F7FF" />
            {/* Front bright cyan face */}
            <rect x={-282} y={-78} width={295} height={240} rx={36} fill="#39D0FF" />
            {/* Right side glowing ice facet */}
            <rect x={165} y={-135} width={150} height={330} rx={48} fill="#E6FDFF" opacity={0.9} />
            <rect x={198} y={-68} width={96} height={225} rx={28} fill="#5BE5FF" opacity={0.85} />
            {/* Top glossy ice facet */}
            <path
              d="M -280 -145 L 180 -145 L 220 -82 L -290 -82 Z"
              fill="#B3FCFF"
              opacity={0.75}
            />
            {/* Scalloped bite marks chewed out of the top edge! */}
            <circle cx={-125} cy={-164} r={34} fill="#C6A8FF" />
            <circle cx={-75} cy={-168} r={32} fill="#C6A8FF" />
            <circle cx={-30} cy={-162} r={28} fill="#C6A8FF" />
            {/* Specular highlight pills */}
            <rect x={-260} y={-128} width={96} height={18} rx={9} fill={BIO.white} opacity={0.9} />
          </g>

          {/* ADORABLE MINT-GREEN BEAR-EARED MICROBE WITH WHITE BIB (frame_006) */}
          <g transform={`translate(148, ${-145 + bearBob})`}>
            {/* Round bear ears */}
            <circle cx={-94} cy={-112} r={62} fill="#14C99A" />
            <circle cx={-94} cy={-112} r={34} fill="#0EA881" opacity={0.5} />
            <circle cx={96} cy={-106} r={62} fill="#14C99A" />
            <circle cx={96} cy={-106} r={34} fill="#0EA881" opacity={0.5} />

            {/* Lower seated capsule body */}
            <ellipse cx={28} cy={145} rx={118} ry={92} fill="#0FB88B" />
            {/* Tall rounded mint head/torso */}
            <rect x={-96} y={-138} width={192} height={240} rx={94} fill={BIO.mintElectric} />
            {/* Soft chubby cheeks */}
            <circle cx={-72} cy={4} r={34} fill={BIO.mintElectric} />
            <circle cx={72} cy={4} r={34} fill={BIO.mintElectric} />

            {/* Crisp white forehead highlight */}
            <path
              d="M -62 -82 A 64 64 0 0 1 -10 -116"
              fill="none"
              stroke={BIO.white}
              strokeWidth={18}
              strokeLinecap="round"
            />

            {/* Happy winking bear-microbe face */}
            <circle cx={-34} cy={-26} r={10} fill={BIO.ink} />
            <line x1={22} y1={-26} x2={46} y2={-26} stroke={BIO.ink} strokeWidth={8} strokeLinecap="round" />
            <path
              d="M -14 -14 Q 0 8 14 -14"
              fill="none"
              stroke={BIO.ink}
              strokeWidth={8}
              strokeLinecap="round"
            />

            {/* Tied White Baby Bib with Lavender Ribbon Bow */}
            <g transform="translate(0, 74)">
              {/* Bow knot on right */}
              <ellipse cx={108} cy={-22} rx={36} ry={24} transform="rotate(-30 108 -22)" fill="#D2D0FF" />
              <ellipse cx={116} cy={12} rx={34} ry={20} transform="rotate(20 116 12)" fill="#D2D0FF" />
              {/* Bib main body */}
              <path
                d="M -98 -32 Q -6 22 92 -38 C 108 18 44 106 -52 132 C -106 144 -112 22 -98 -32 Z"
                fill={BIO.white}
              />
              {/* Soft lavender fold shadow */}
              <path
                d="M -78 24 Q -6 56 64 8 Q 22 72 -58 92 Z"
                fill="#DBD8FF"
                opacity={0.7}
              />
            </g>
          </g>
        </g>
      </svg>

      <KurzgesagtRibbonTag
        text="AÇÚCARES DO LEITE MATERNO"
        bg={BIO.yellowCanary}
        color={BIO.ink}
        top={52}
        left={64}
      />
    </AbsoluteFill>
  );
};

/**
 * Beat 4 (1360..1620): 0 MESES -> 2 ANOS sleek timeline bar + blooming circular microbial garden around a smiling baby!
 */
const TwoYearBloomBeat: React.FC<{ localFrame: number; fps: number }> = ({
  localFrame,
  fps,
}) => {
  const progress = interpolate(localFrame, [24, 200], [0, 1], clampOpt);
  const months = Math.round(progress * 24);
  const babyEnter = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const completePop = spring({
    frame: localFrame - 196,
    fps,
    config: { damping: 10, stiffness: 150 },
  });

  const gardenItems = useMemo(() => {
    const palette = [
      BIO.mintElectric,
      BIO.pinkBright,
      BIO.yellowCanary,
      BIO.cyanSky,
      BIO.tangerine,
      BIO.purpleLavender,
      BIO.coral,
      BIO.tealBright,
    ];
    return Array.from({ length: 16 }, (_, i) => {
      const angle = (i / 16) * Math.PI * 2 - Math.PI / 2;
      const ring = i % 2 === 0 ? 225 : 292;
      return {
        id: i,
        angle,
        ring,
        color: palette[i % palette.length],
        delay: 20 + i * 10,
        isSpiky: i % 3 === 0,
      };
    });
  }, []);

  const barX = 400;
  const barW = 1120;
  const fillW = Math.max(24, barW * progress);

  return (
    <AbsoluteFill style={{ backgroundColor: "#2C0987" }}>
      <MicroConfettiBg seed={204} count={46} opacity={0.48} />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Blooming Circular Microbial Garden centered at (960, 415) */}
        <g transform="translate(960, 415)">
          {/* Expanding concentric rings */}
          <circle r={320 * (0.4 + progress * 0.6)} fill="#4E18C7" opacity={0.42} />
          <circle r={240 * (0.5 + progress * 0.5)} fill="#6C35F5" opacity={0.35} />
          <circle r={155} fill="#8552FF" opacity={0.38} />

          {/* Blooming Microbe Flora */}
          {gardenItems.map((item) => {
            const pop = spring({
              frame: localFrame - item.delay,
              fps,
              config: { damping: 11, stiffness: 140 },
            });
            const rot = item.angle + localFrame * 0.008;
            const mx = Math.cos(rot) * item.ring;
            const my = Math.sin(rot) * item.ring * 0.88;
            return (
              <g key={item.id} transform={`translate(${mx}, ${my}) scale(${pop * 0.62})`}>
                {item.isSpiky ? (
                  <SpikyMicrobe
                    x={0}
                    y={0}
                    radius={54}
                    color={item.color}
                    spikeColor={BIO.purpleDeep}
                    mood="happy"
                    spikes={6}
                    bobPhase={item.id}
                  />
                ) : (
                  <CapsuleMicrobe
                    x={0}
                    y={0}
                    w={66}
                    h={112}
                    color={item.color}
                    shadeColor={BIO.purpleDeep}
                    rotation={(rot * 180) / Math.PI + 90}
                    mood="happy"
                    hasFlagella={false}
                    bobPhase={item.id * 0.7}
                  />
                )}
              </g>
            );
          })}

          {/* Smiling Baby in the heart of the blooming garden */}
          <CuteBaby x={0} y={8} scale={1.35 * babyEnter} variant="pink" />
        </g>

        {/* SLEEK ANIMATED TIMELINE BAR (0 MESES -> 2 ANOS), y = 790 (well above bottom 120px captions!) */}
        <g transform="translate(0, 795)">
          {/* Track */}
          <rect x={barX} y={-20} width={barW} height={40} rx={20} fill="#170654" />
          {/* Gradient active fill */}
          <defs>
            <linearGradient id="s02-timeline-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={BIO.cyanSky} />
              <stop offset="55%" stopColor={BIO.mintElectric} />
              <stop offset="100%" stopColor={BIO.yellowCanary} />
            </linearGradient>
          </defs>
          <rect x={barX} y={-20} width={fillW} height={40} rx={20} fill="url(#s02-timeline-grad)" />
          {/* Specular gleam along bar */}
          <rect x={barX + 12} y={-12} width={Math.max(10, fillW - 24)} height={9} rx={4.5} fill={BIO.white} opacity={0.55} />

          {/* Milestone dots & labels */}
          {[
            { frac: 0, label: "0 MESES" },
            { frac: 0.25, label: "6 MESES" },
            { frac: 0.5, label: "1 ANO" },
            { frac: 0.75, label: "18 MESES" },
            { frac: 1, label: "2 ANOS" },
          ].map((m) => {
            const mx = barX + barW * m.frac;
            const reached = progress >= m.frac - 0.01;
            return (
              <g key={m.label} transform={`translate(${mx}, 0)`}>
                <circle
                  r={18}
                  fill={reached ? BIO.yellowCanary : "#3E1B9E"}
                  stroke={BIO.white}
                  strokeWidth={5}
                />
                <text
                  x={0}
                  y={58}
                  textAnchor="middle"
                  fill={reached ? BIO.white : "rgba(255,255,255,0.52)"}
                  fontFamily={MICRO_FONTS.display}
                  fontSize={28}
                  fontWeight={900}
                  letterSpacing="0.06em"
                >
                  {m.label}
                </text>
              </g>
            );
          })}

          {/* Dynamic Counter Pill riding along the bar head */}
          <g transform={`translate(${barX + fillW}, -62)`}>
            <rect x={-96} y={-28} width={192} height={48} rx={24} fill={BIO.white} />
            <text
              x={0}
              y={6}
              textAnchor="middle"
              fill={BIO.ink}
              fontFamily={MICRO_FONTS.mono}
              fontSize={26}
              fontWeight={700}
            >
              {months < 24 ? `${months} MESES` : "2 ANOS ✓"}
            </text>
          </g>

          {/* Celebration pop halo at 2 ANOS */}
          {completePop > 0.01 && (
            <circle
              cx={barX + barW}
              cy={0}
              r={26 + completePop * 26}
              fill="none"
              stroke={BIO.yellowCanary}
              strokeWidth={6}
              opacity={1 - completePop * 0.75}
            />
          )}
        </g>
      </svg>

      <KurzgesagtRibbonTag
        text="COMUNIDADE SAUDÁVEL"
        bg={BIO.mintElectric}
        color={BIO.ink}
        top={52}
        left={64}
      />
    </AbsoluteFill>
  );
};

export const Scene02BirthAndMilk: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat2Opacity = interpolate(frame, [410, 428], [0, 1], clampOpt);
  const beat3Opacity = interpolate(frame, [870, 888], [0, 1], clampOpt);
  const beat4Opacity = interpolate(frame, [1350, 1368], [0, 1], clampOpt);

  return (
    <AbsoluteFill style={{ backgroundColor: BIO.purpleDeep }}>
      {frame < 432 && <WombPortalBeat frame={frame} fps={fps} />}

      {frame >= 410 && frame < 892 && (
        <AbsoluteFill style={{ opacity: beat2Opacity }}>
          <DeliveryComparisonBeat localFrame={Math.max(0, frame - 420)} fps={fps} />
        </AbsoluteFill>
      )}

      {frame >= 870 && frame < 1372 && (
        <AbsoluteFill style={{ opacity: beat3Opacity }}>
          <BreastMilkFeastBeat localFrame={Math.max(0, frame - 880)} fps={fps} />
        </AbsoluteFill>
      )}

      {frame >= 1350 && (
        <AbsoluteFill style={{ opacity: beat4Opacity }}>
          <TwoYearBloomBeat localFrame={Math.max(0, frame - 1360)} fps={fps} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export default Scene02BirthAndMilk;
