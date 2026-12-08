import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BIO, MICRO_FONTS } from "../theme";
import { MicroConfettiBg } from "../components/MicrobeKit";

/**
 * Reusable Patient lying on the clinic table (used seamlessly across Beat 1 & Beat 2).
 */
const ClinicPatient: React.FC<{
  frame: number;
  happyBoost?: number;
}> = ({ frame, happyBoost = 0 }) => {
  const breathe = Math.sin(frame * 0.08) * 3;
  const blinkCycle = frame % 115;
  const isBlinking = blinkCycle > 108 && blinkCycle < 114;
  const eyebrowLift = happyBoost * 6;

  return (
    <g transform={`translate(0, ${breathe * 0.4})`}>
      {/* Cobalt clinic mattress pad */}
      <rect x={430} y={760} width={1140} height={86} rx={43} fill="#1486D4" />
      <rect x={925} y={778} width={665} height={92} rx={46} fill="#117AC4" />

      {/* Back far leg peek */}
      <ellipse cx={715} cy={712} rx={52} ry={22} fill="#F28500" />

      {/* Purple transplant funnel seated cleanly on the patient's hip */}
      <g transform="translate(1068, 535)">
        {/* Funnel stem */}
        <rect x={-16} y={42} width={32} height={68} rx={12} fill="#5022D9" />
        <rect x={2} y={42} width={14} height={68} rx={7} fill="#3B15B0" />
        {/* Funnel cone */}
        <path
          d="M -72 0 Q -76 -16 -56 -16 L 56 -16 Q 76 -16 72 0 L 18 56 L -18 56 Z"
          fill="#6938F5"
        />
        <path
          d="M 4 -16 L 56 -16 Q 76 -16 72 0 L 18 56 L 4 56 Z"
          fill="#4A1FD1"
        />
        {/* Crisp white specular pill on funnel */}
        <path
          d="M -52 0 L -24 34"
          stroke={BIO.white}
          strokeWidth={10}
          strokeLinecap="round"
        />
      </g>

      {/* Main yellow body silhouette (legs + hip curve + torso) */}
      <path
        d="M 490 792
           C 464 792 464 756 496 742
           L 590 694
           C 614 682 642 692 666 704
           L 908 656
           C 942 586 1018 568 1078 574
           C 1138 580 1168 606 1188 614
           L 1396 544
           C 1468 524 1524 570 1538 640
           L 1554 736
           C 1562 778 1528 806 1480 806
           L 490 806 Z"
        fill="#FFD400"
      />

      {/* Warm golden-orange underside & hip contour shading */}
      <path
        d="M 500 794
           L 1480 794
           C 1524 794 1554 768 1548 730
           L 1522 624
           C 1492 644 1460 688 1392 710
           L 1190 734
           C 1132 742 1068 758 980 760
           L 500 766 Z"
        fill="#F89F00"
      />

      {/* Hip contour shading & glossy white specular highlight pills */}
      <path
        d="M 946 638 C 986 588 1054 574 1118 594"
        fill="none"
        stroke="#FFA800"
        strokeWidth={18}
        strokeLinecap="round"
        opacity={0.45}
      />
      <path
        d="M 948 638 C 966 608 994 594 1022 590"
        fill="none"
        stroke={BIO.white}
        strokeWidth={12}
        strokeLinecap="round"
      />
      <circle cx={1054} cy={592} r={7.5} fill={BIO.white} />

      {/* Back arm (amber-orange) */}
      <path
        d="M 1498 580
           C 1584 612 1648 666 1642 732
           C 1636 786 1562 818 1456 818
           L 1430 744
           C 1498 738 1546 720 1548 696
           C 1550 676 1510 648 1470 636 Z"
        fill="#FA9400"
      />

      {/* Front arm resting comfortably */}
      <path
        d="M 1340 584
           C 1244 620 1164 684 1166 746
           C 1168 806 1258 836 1412 838
           C 1468 838 1514 812 1514 776
           C 1514 736 1466 716 1410 722
           L 1326 730
           C 1298 730 1288 712 1304 692
           L 1378 624 Z"
        fill="#FFE000"
      />
      {/* Cute subtle hand roundness */}
      <ellipse cx={1432} cy={782} rx={86} ry={58} fill="#FFE000" />
      <rect x={1354} y={702} width={38} height={14} rx={7} fill="#EE8300" />
      <rect x={1474} y={702} width={38} height={14} rx={7} fill="#EE8300" />

      {/* Head Group */}
      <g transform={`translate(1505, 512) rotate(${16 - happyBoost * 6})`}>
        {/* Ears */}
        <circle cx={-122} cy={46} r={24} fill="#FFBE00" />
        <circle cx={-122} cy={46} r={10} fill="#E85A00" />
        <circle cx={120} cy={46} r={24} fill="#FF9800" />
        <circle cx={120} cy={46} r={10} fill="#D94800" />

        {/* Navy Hair Back & Top Puff */}
        <path
          d="M -126 30
             C -140 -68 -66 -136 22 -136
             C 104 -136 154 -76 138 30
             C 126 52 96 62 72 50
             L -96 50 Z"
          fill="#172447"
        />
        <ellipse cx={64} cy={-106} rx={68} ry={44} fill="#172447" />
        {/* Crisp white specular hair pills */}
        <path
          d="M 36 -124 C 54 -132 76 -130 92 -118"
          fill="none"
          stroke={BIO.white}
          strokeWidth={11}
          strokeLinecap="round"
        />
        <path
          d="M 110 -100 C 122 -84 126 -62 122 -44"
          fill="none"
          stroke={BIO.white}
          strokeWidth={11}
          strokeLinecap="round"
        />

        {/* Yellow Face Circle */}
        <circle cx={0} cy={38} r={116} fill="#FFE000" />
        {/* Hair Bangs swooping over forehead */}
        <path
          d="M -112 22
             C -104 -42 -66 -80 -36 -54
             C -12 -18 46 4 114 -12
             C 118 -56 80 -106 0 -106
             C -76 -106 -124 -52 -112 22 Z"
          fill="#172447"
        />

        {/* Eyebrows */}
        <rect
          x={-68}
          y={-6 - eyebrowLift}
          width={38}
          height={14}
          rx={7}
          fill="#172447"
          transform="rotate(-8 -49 1)"
        />
        <rect
          x={32}
          y={-6 - eyebrowLift}
          width={38}
          height={14}
          rx={7}
          fill="#172447"
          transform="rotate(8 51 1)"
        />

        {/* Eyes */}
        {isBlinking ? (
          <>
            <path
              d="M -62 34 Q -46 44 -30 34"
              fill="none"
              stroke="#172447"
              strokeWidth={8}
              strokeLinecap="round"
            />
            <path
              d="M 30 34 Q 46 44 62 34"
              fill="none"
              stroke="#172447"
              strokeWidth={8}
              strokeLinecap="round"
            />
          </>
        ) : happyBoost > 0.35 ? (
          <>
            <circle cx={-46} cy={32} r={14} fill="#172447" />
            <circle cx={46} cy={32} r={14} fill="#172447" />
          </>
        ) : (
          <>
            <circle cx={-46} cy={32} r={14} fill="#172447" />
            <path
              d="M 32 34 Q 48 24 62 34"
              fill="none"
              stroke="#172447"
              strokeWidth={8.5}
              strokeLinecap="round"
            />
          </>
        )}

        {/* Cute cheerful smile */}
        <path
          d={
            happyBoost > 0.4
              ? "M -24 56 Q 0 88 24 56 Z"
              : "M -20 56 Q 0 78 20 56"
          }
          fill="#172447"
          stroke="#172447"
          strokeWidth={10}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {happyBoost > 0.4 && (
          <rect x={-9} y={58} width={18} height={8} rx={4} fill={BIO.white} />
        )}
      </g>
    </g>
  );
};

/**
 * Smiling glossy pink poop-shaped friendly microbe colony held by the mechanical claw.
 */
const FriendlyPinkMicrobeColony: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const squish = 1 + Math.sin(frame * 0.14) * 0.025;
  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale * squish}, ${scale / squish})`}
    >
      {/* Bottom tier */}
      <rect x={-114} y={24} width={228} height={82} rx={41} fill="#F23E8B" />
      <rect x={-114} y={24} width={228} height={68} rx={34} fill="#FF5FA3" />
      {/* Middle tier */}
      <rect x={-90} y={-36} width={180} height={74} rx={37} fill="#F23E8B" />
      <rect x={-90} y={-36} width={180} height={62} rx={31} fill="#FF5FA3" />
      {/* Top swirl tier */}
      <path
        d="M -60 -32
           C -64 -78 -26 -104 2 -118
           C 2 -92 48 -84 58 -40
           C 62 -24 44 -14 0 -14
           C -44 -14 -58 -18 -60 -32 Z"
        fill="#FF5FA3"
      />
      {/* Crisp white glossy specular highlights on left curves */}
      <path
        d="M -40 -62 C -34 -78 -20 -88 -6 -92"
        fill="none"
        stroke={BIO.white}
        strokeWidth={9}
        strokeLinecap="round"
      />
      <path
        d="M -74 0 C -74 -16 -64 -26 -50 -28"
        fill="none"
        stroke={BIO.white}
        strokeWidth={9}
        strokeLinecap="round"
      />
      <path
        d="M -98 62 C -98 46 -88 38 -74 36"
        fill="none"
        stroke={BIO.white}
        strokeWidth={10}
        strokeLinecap="round"
      />

      {/* Rosy cheeks */}
      <rect x={-68} y={36} width={26} height={12} rx={6} fill="#D92072" />
      <rect x={42} y={36} width={26} height={12} rx={6} fill="#D92072" />

      {/* Cute arched eyebrows */}
      <path
        d="M -42 -4 Q -32 -16 -22 -4"
        fill="none"
        stroke={BIO.ink}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <path
        d="M 22 -4 Q 32 -16 42 -4"
        fill="none"
        stroke={BIO.ink}
        strokeWidth={6}
        strokeLinecap="round"
      />

      {/* Navy-ink eyes */}
      <circle cx={-32} cy={18} r={10.5} fill={BIO.ink} />
      <circle cx={32} cy={18} r={10.5} fill={BIO.ink} />

      {/* Cute happy O mouth + chin dimple */}
      <circle cx={0} cy={46} r={11.5} fill={BIO.ink} />
      <path
        d="M -24 62 Q 0 92 24 62"
        fill="none"
        stroke="#D92072"
        strokeWidth={7}
        strokeLinecap="round"
      />
    </g>
  );
};

export const Scene09FecalTransplant: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- BEAT TIMING ---
  // Beat 1: 0..420 (Clinic + Mechanical Claw)
  // Beat 2: 420..680 (Slide right -> Escala de Fezes clipboard)
  // Beat 3: 680..1040 (Newspaper: Profecias Científicas)
  // Beat 4: 1040..1365 (Magenta intestine + yellow cloud & blue sweatband microbe + OLÁ!)

  const clinicOpacity = interpolate(frame, [660, 692], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Camera pan from Beat 1 into Beat 2 (410..465)
  const panProgress = interpolate(frame, [408, 468], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clinicShiftX = -715 * panProgress;

  // Claw lowering & gentle hover during Beat 1
  const clawEnter = spring({
    frame: frame - 14,
    fps,
    config: { damping: 14, stiffness: 65 },
  });
  const clawLower = interpolate(frame, [130, 320], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clawRetract = interpolate(frame, [370, 425], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clawY =
    interpolate(clawEnter, [0, 1], [-240, 0]) +
    clawLower * 82 -
    clawRetract * 340 +
    Math.sin(frame * 0.09) * 8;
  const clawJawOpen =
    interpolate(frame, [260, 330], [0, 18], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    (1 - clawRetract);

  // Beat 2 Gauge pointer slides smoothly from Warning Red (top) down to Healthy Green (bottom)
  const gaugeProgress = interpolate(frame, [478, 598], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pointerY = interpolate(gaugeProgress, [0, 1], [356, 754]);
  const greenHighlight = interpolate(frame, [575, 610], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 3 Newspaper (680..1040)
  const newsOpacity = interpolate(
    frame,
    [665, 698, 1020, 1052],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const newsSpring = spring({
    frame: Math.max(0, frame - 682),
    fps,
    config: { damping: 14, stiffness: 88 },
  });
  const newsY = interpolate(newsSpring, [0, 1], [820, 0]);
  const newsTilt = interpolate(newsSpring, [0, 1], [-5.5, 0]);
  const bubblePop = spring({
    frame: Math.max(0, frame - 758),
    fps,
    config: { damping: 11, stiffness: 145 },
  });

  // Beat 4 Friendly Microbes in Magenta Intestine (1040..1365)
  const beat4Opacity = interpolate(frame, [1028, 1062], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const yellowEnter = spring({
    frame: Math.max(0, frame - 1055),
    fps,
    config: { damping: 12, stiffness: 95 },
  });
  const blueEnter = spring({
    frame: Math.max(0, frame - 1075),
    fps,
    config: { damping: 12, stiffness: 95 },
  });
  const olaPop = spring({
    frame: Math.max(0, frame - 1120),
    fps,
    config: { damping: 10, stiffness: 140 },
  });

  const yellowBob = Math.sin(frame * 0.1) * 12;
  const blueBob = Math.sin(frame * 0.11 + 1.4) * 13;
  const blueWave = Math.sin(frame * 0.18) * 7;

  return (
    <AbsoluteFill style={{ backgroundColor: BIO.mintElectric, overflow: "hidden" }}>
      {/* ===================================================================== */}
      {/* BEATS 1 & 2: ELECTRIC MINT CLINIC + CLAW + ESCALA DE FEZES PANEL      */}
      {/* ===================================================================== */}
      {clinicOpacity > 0.001 && (
        <AbsoluteFill style={{ opacity: clinicOpacity }}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            {/* Mint-green clinic wall & teal floor/table band */}
            <rect width={1920} height={1080} fill="#16E8B5" />
            <rect x={0} y={718} width={1920} height={362} fill="#0CB4C6" />

            {/* Subtle pulsing ambient wall glow */}
            <circle
              cx={960}
              cy={340}
              r={420 + Math.sin(frame * 0.05) * 18}
              fill="#38F7C9"
              opacity={0.28}
            />

            {/* Panning clinic layer */}
            <g transform={`translate(${clinicShiftX}, 0)`}>
              {/* Background Left Medical Monitor Console */}
              <g transform="translate(0, 388)">
                <path
                  d="M 0 0 L 345 0 L 420 148 L 420 278 L 0 278 Z"
                  fill="#12C4D4"
                />
                <rect x={112} y={248} width={220} height={82} fill="#18DAC8" />
                <polygon
                  points="132,34 316,34 366,136 178,136"
                  fill="#18E2CC"
                />
                {/* Animated data readout bars */}
                {[0, 1, 2, 3].map((row) => (
                  <rect
                    key={row}
                    x={168 + row * 12}
                    y={52 + row * 18}
                    width={90 + Math.sin(frame * 0.12 + row * 1.3) * 28}
                    height={9}
                    rx={4.5}
                    fill="#67FBE6"
                  />
                ))}
                {/* Status LEDs */}
                <circle cx={230} cy={204} r={12} fill="#46F5DA" />
                <circle
                  cx={276}
                  cy={204}
                  r={12}
                  fill={frame % 36 < 18 ? "#FFE100" : "#18E2CC"}
                />
              </g>

              {/* Background Overhead Triple Surgical Lamp */}
              <g transform="translate(425, 0)">
                <rect x={0} y={0} width={52} height={128} fill="#19DABF" />
                <rect x={-16} y={114} width={84} height={34} rx={17} fill="#1AE3C8" />
                <line
                  x1={38}
                  y1={142}
                  x2={106}
                  y2={188}
                  stroke="#17D0C4"
                  strokeWidth={22}
                  strokeLinecap="round"
                />
                <line
                  x1={106}
                  y1={188}
                  x2={200}
                  y2={58}
                  stroke="#18D8C8"
                  strokeWidth={18}
                  strokeLinecap="round"
                />
                <line
                  x1={200}
                  y1={58}
                  x2={280}
                  y2={198}
                  stroke="#14C4C8"
                  strokeWidth={22}
                  strokeLinecap="round"
                />
                {/* Three glowing lamp heads */}
                {[
                  { cx: 204, cy: 215, rot: -26 },
                  { cx: 306, cy: 206, rot: -18 },
                  { cx: 314, cy: 316, rot: -24 },
                ].map((lamp, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${lamp.cx}, ${lamp.cy}) rotate(${lamp.rot})`}
                  >
                    <ellipse cx={0} cy={0} rx={68} ry={84} fill="#12BDD0" />
                    <ellipse
                      cx={-8}
                      cy={12}
                      rx={44}
                      ry={56}
                      fill="#3EFBE0"
                      opacity={0.78 + Math.sin(frame * 0.08 + idx) * 0.14}
                    />
                  </g>
                ))}
              </g>

              {/* Background Right Medical Stand */}
              <g transform="translate(1735, 300)">
                <rect x={0} y={208} width={185} height={210} rx={26} fill="#2CF2CA" />
                <rect x={110} y={0} width={160} height={210} rx={30} fill="#13C8D4" />
                <rect x={134} y={28} width={116} height={154} rx={16} fill="#25E4D4" />
              </g>

              {/* Hero Yellow Patient lying comfortably */}
              <ClinicPatient frame={frame} happyBoost={greenHighlight} />

              {/* Playful Magenta Mechanical Claw + Smiling Pink Microbe Colony */}
              <g transform={`translate(972, ${clawY})`}>
                {/* Upper magenta housing */}
                <rect x={-56} y={-260} width={112} height={362} rx={52} fill="#E61E7E" />
                <rect x={-32} y={-260} width={64} height={306} rx={32} fill="#FF3E94" />
                {/* Cute indicator bolts */}
                <circle cx={-28} cy={70} r={11} fill="#8D58F5" />
                <circle cx={28} cy={70} r={11} fill="#8D58F5" />
                {/* Yellow mechanical collar */}
                <rect x={-44} y={102} width={88} height={32} rx={10} fill="#FFE100" />
                {/* Central pivot knuckle */}
                <rect x={-22} y={128} width={44} height={54} rx={22} fill="#E61E7E" />
                <circle cx={0} cy={156} r={11} fill="#FFA81B" />

                {/* Left Curved Orange Pincer Jaw */}
                <g transform={`translate(0, 152) rotate(${clawJawOpen})`}>
                  <path
                    d="M -18 -8 C -98 -8 -108 118 -56 154"
                    fill="none"
                    stroke="#FF9E1B"
                    strokeWidth={26}
                    strokeLinecap="round"
                  />
                </g>
                {/* Right Curved Orange Pincer Jaw */}
                <g transform={`translate(0, 152) rotate(${-clawJawOpen})`}>
                  <path
                    d="M 18 -8 C 98 -8 108 118 56 154"
                    fill="none"
                    stroke="#FF9E1B"
                    strokeWidth={26}
                    strokeLinecap="round"
                  />
                </g>

                {/* Smiling Pink Poop-Shaped Friendly Microbe Colony */}
                <FriendlyPinkMicrobeColony
                  x={0}
                  y={274 + clawJawOpen * 2.2}
                  scale={1}
                  frame={frame}
                />

                {/* Tiny joyful sparkles drifting down toward the funnel */}
                {[0, 1, 2, 3, 4].map((i) => {
                  const p = ((frame * 0.025 + i * 0.2) % 1);
                  const sy = 385 + p * 125;
                  const sx = Math.sin(frame * 0.1 + i * 2.2) * 32;
                  const op = Math.sin(p * Math.PI) * (1 - clawRetract);
                  return (
                    <circle
                      key={i}
                      cx={sx}
                      cy={sy}
                      r={6 + (i % 2) * 3}
                      fill={i % 2 === 0 ? "#FFE100" : "#FF7EB3"}
                      opacity={op * 0.9}
                    />
                  );
                })}
              </g>

              {/* Celebratory stars near patient when gauge reaches healthy green */}
              {greenHighlight > 0.05 && (
                <g
                  transform="translate(1520, 290)"
                  opacity={greenHighlight}
                >
                  {[
                    { x: -110, y: 20, r: 16, c: "#FFE100" },
                    { x: 95, y: -15, r: 14, c: "#FFFFFF" },
                    { x: 145, y: 70, r: 11, c: "#FF5FA3" },
                  ].map((s, idx) => {
                    const pulse = 1 + Math.sin(frame * 0.2 + idx * 1.7) * 0.22;
                    return (
                      <g
                        key={idx}
                        transform={`translate(${s.x}, ${s.y}) scale(${pulse})`}
                      >
                        <path
                          d={`M 0 ${-s.r} Q 0 0 ${s.r} 0 Q 0 0 0 ${s.r} Q 0 0 ${-s.r} 0 Q 0 0 0 ${-s.r} Z`}
                          fill={s.c}
                        />
                      </g>
                    );
                  })}
                </g>
              )}
            </g>

            {/* ============================================================= */}
            {/* BEAT 2 RIGHT-HAND MEDICAL CLIPBOARD: ESCALA DE FEZES          */}
            {/* ============================================================= */}
            <g transform={`translate(${1920 - panProgress * 955}, 136)`}>
              {/* Horizontal mounting struts connecting to right wall */}
              <rect x={850} y={230} width={140} height={42} fill="#C8C9FA" />
              <rect x={850} y={244} width={140} height={28} fill="#B2B5F2" />
              <rect x={850} y={552} width={140} height={42} fill="#C8C9FA" />
              <rect x={850} y={566} width={140} height={28} fill="#B2B5F2" />

              {/* Soft shadow on teal table */}
              <ellipse cx={440} cy={796} rx={425} ry={34} fill="#089BB0" opacity={0.6} />

              {/* Rounded Outer Lavender Medical Frame */}
              <rect x={16} y={0} width={864} height={796} rx={62} fill="#C6C8F8" />
              <rect x={0} y={0} width={844} height={796} rx={62} fill="#D8DAFF" />
              {/* Inner Crisp White Display Area */}
              <rect x={54} y={44} width={736} height={708} rx={38} fill="#FFFFFF" />

              {/* Header Text: ESCALA DE FEZES */}
              <text
                x={422}
                y={136}
                textAnchor="middle"
                fill="#7CD4E6"
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 58,
                  fontWeight: 900,
                  letterSpacing: "0.05em",
                }}
              >
                ESCALA DE FEZES
              </text>

              {/* Vertical 3-Zone Color Gauge Bar */}
              {/* Warning Red / Crimson top */}
              <rect x={176} y={190} width={34} height={172} fill="#E61E7A" />
              {/* Caution Amber middle */}
              <rect x={176} y={362} width={34} height={172} fill="#FFA014" />
              {/* Healthy Green bottom */}
              <rect x={176} y={534} width={34} height={172} fill="#3FE07A" />

              {/* Row 1 (Top - Unhealthy Red Zone): Loose Splatter */}
              <g
                transform="translate(462, 266)"
                opacity={interpolate(gaugeProgress, [0, 0.5], [1, 0.45], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}
              >
                <path
                  d="M -146 -40
                     C -168 -40 -168 -10 -140 -10
                     L -86 -10
                     C -64 -10 -56 14 -72 28
                     C -82 36 -74 52 -54 52
                     L 18 52
                     C 42 52 46 28 24 22
                     C 8 18 16 -4 44 -4
                     L 98 -4
                     C 122 -4 122 -32 100 -34
                     C 86 -36 86 -52 106 -52
                     L 132 -52
                     C 156 -52 156 -80 128 -80
                     L -70 -80
                     C -96 -80 -96 -52 -118 -46 Z"
                  fill="#BDC4F5"
                />
                <rect x={106} y={12} width={66} height={28} rx={14} fill="#BDC4F5" />
                <circle cx={-144} cy={22} r={14} fill="#BDC4F5" />
              </g>

              {/* Row 2 (Middle - Caution Zone): Fragmented Blobs */}
              <g
                transform="translate(462, 444)"
                opacity={interpolate(
                  gaugeProgress,
                  [0, 0.45, 0.85],
                  [0.5, 1, 0.5],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                )}
              >
                <path
                  d="M -140 -26 L -54 -26 C -30 -26 -24 6 -46 12 C -26 22 -34 46 -64 46 L -112 46 C -134 46 -136 22 -116 14 L -142 14 C -164 14 -164 -26 -140 -26 Z"
                  fill="#BDC4F5"
                />
                <path
                  d="M 16 -48 L 114 -48 C 142 -48 148 -14 126 -6 C 148 4 142 32 114 32 L 38 32 C 12 32 12 8 28 0 L 14 0 C -12 0 -10 -48 16 -48 Z"
                  fill="#BDC4F5"
                />
                <circle cx={-8} cy={52} r={13} fill="#BDC4F5" />
                <rect x={68} y={44} width={54} height={22} rx={11} fill="#BDC4F5" />
              </g>

              {/* Row 3 (Bottom - Healthy Green Zone): Glossy Healthy Coiled Icon */}
              <g
                transform={`translate(462, 628) scale(${0.92 + greenHighlight * 0.12})`}
              >
                {/* Celebratory soft green aura when selected */}
                <ellipse
                  cx={0}
                  cy={14}
                  rx={165}
                  ry={72}
                  fill="#3FE07A"
                  opacity={greenHighlight * 0.22}
                />
                {/* Bottom coil */}
                <rect x={-124} y={10} width={248} height={62} rx={31} fill="#25BE5F" />
                <rect x={-124} y={6} width={248} height={54} rx={27} fill="#44E882" />
                {/* Top swirl */}
                <path
                  d="M -86 12
                     C -86 -26 -54 -36 -18 -36
                     L 48 -36
                     C 66 -36 74 -58 84 -68
                     C 98 -44 102 -12 96 12 Z"
                  fill="#44E882"
                />
                {/* Glossy white specular pills */}
                <path
                  d="M -78 2 L -46 -22"
                  stroke={BIO.white}
                  strokeWidth={9}
                  strokeLinecap="round"
                />
                <rect x={-26} y={-22} width={38} height={9} rx={4.5} fill={BIO.white} />
                <path
                  d="M -104 38 C -104 24 -94 18 -80 18"
                  fill="none"
                  stroke={BIO.white}
                  strokeWidth={9}
                  strokeLinecap="round"
                />
                <rect x={-52} y={14} width={44} height={9} rx={4.5} fill={BIO.white} />
                <circle cx={14} cy={18.5} r={5} fill={BIO.white} />
              </g>

              {/* Animated Glossy Indigo Pointer Triangle */}
              <g transform={`translate(154, ${pointerY - 136})`}>
                {/* Shadow */}
                <path
                  d="M -42 -26 L 34 8 C 46 14 46 26 34 32 L -42 66 C -54 70 -62 62 -62 50 L -62 -10 C -62 -22 -54 -30 -42 -26 Z"
                  fill="#2935B8"
                  transform="translate(0, 8)"
                />
                {/* Main glossy pointer */}
                <path
                  d="M -42 -26 L 34 8 C 46 14 46 26 34 32 L -42 66 C -54 70 -62 62 -62 50 L -62 -10 C -62 -22 -54 -30 -42 -26 Z"
                  fill="#5A66FA"
                />
                {/* Crisp white specular pill */}
                <line
                  x1={-40}
                  y1={-12}
                  x2={10}
                  y2={10}
                  stroke={BIO.white}
                  strokeWidth={9}
                  strokeLinecap="round"
                />
              </g>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* BEAT 3: KURZGESAGT NEWSPAPER FRONT PAGE ("PROFECIAS CIENTÍFICAS")     */}
      {/* ===================================================================== */}
      {newsOpacity > 0.001 && (
        <AbsoluteFill style={{ opacity: newsOpacity }}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            {/* Vibrant swirling royal-purple backdrop */}
            <rect width={1920} height={1080} fill="#7B1BA8" />
            <circle cx={160} cy={220} r={460} fill="none" stroke="#9D29C4" strokeWidth={110} opacity={0.7} />
            <circle cx={1820} cy={880} r={520} fill="none" stroke="#A632CE" strokeWidth={120} opacity={0.65} />
            <circle cx={1840} cy={140} r={280} fill="none" stroke="#9A28C0" strokeWidth={70} opacity={0.55} />
            <circle cx={120} cy={920} r={240} fill="#9323B8" opacity={0.5} />

            {/* Newspaper Front Page Container (clears bottom 120px cleanly) */}
            <g
              transform={`translate(960, ${505 + newsY}) rotate(${newsTilt})`}
            >
              {/* Layered stacked paper sheets behind right edge */}
              <rect x={-710} y={-448} width={1470} height={876} rx={10} fill="#F4C284" />
              <rect x={-724} y={-460} width={1460} height={884} rx={10} fill="#FBE0B4" />

              {/* Main Cream Newspaper Sheet with Scalloped Top Edge */}
              <path
                d="M -738 -446
                   Q -708 -476 -678 -446 Q -648 -416 -618 -446
                   Q -588 -476 -558 -446 Q -528 -416 -498 -446
                   Q -468 -476 -438 -446 Q -408 -416 -378 -446
                   Q -348 -476 -318 -446 Q -288 -416 -258 -446
                   Q -228 -476 -198 -446 Q -168 -416 -138 -446
                   Q -108 -476 -78 -446 Q -48 -416 -18 -446
                   Q 12 -476 42 -446 Q 72 -416 102 -446
                   Q 132 -476 162 -446 Q 192 -416 222 -446
                   Q 252 -476 282 -446 Q 312 -416 342 -446
                   Q 372 -476 402 -446 Q 432 -416 462 -446
                   Q 492 -476 522 -446 Q 552 -416 582 -446
                   Q 612 -476 642 -446 Q 672 -416 702 -446
                   L 720 -454 L 720 434 L -738 434 Z"
                fill="#FFFDF5"
              />

              {/* Top & Bottom Masthead Rules */}
              <rect x={-636} y={-392} width={1272} height={10} rx={5} fill="#FDE0C8" />
              <rect x={-636} y={-204} width={1272} height={10} rx={5} fill="#FDE0C8" />

              {/* Masthead Title: PROFECIAS CIENTÍFICAS */}
              <text
                x={0}
                y={-284}
                textAnchor="middle"
                fill="#F59B56"
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 82,
                  fontWeight: 900,
                  letterSpacing: "0.04em",
                }}
              >
                PROFECIAS CIENTÍFICAS
              </text>

              {/* Newspaper Metadata Line */}
              <text
                x={-636}
                y={-224}
                textAnchor="start"
                fill="#F2D7C2"
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 34,
                  fontWeight: 800,
                }}
              >
                1º ano + N
              </text>
              <text
                x={0}
                y={-224}
                textAnchor="middle"
                fill="#F2D7C2"
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 34,
                  fontWeight: 800,
                }}
              >
                11 de fevereiro de 2015
              </text>
              <text
                x={636}
                y={-224}
                textAnchor="end"
                fill="#F2D7C2"
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 34,
                  fontWeight: 800,
                }}
              >
                226 kg
              </text>

              {/* Main Illustration Frame (Warm Sunny Gold Backdrop) */}
              <defs>
                <clipPath id="newsPhotoClip">
                  <rect x={-636} y={-158} width={920} height={448} rx={12} />
                </clipPath>
              </defs>
              <g clipPath="url(#newsPhotoClip)">
                <rect x={-636} y={-158} width={920} height={448} fill="#FBC92B" />

                {/* Doctor on left holding dropper */}
                <g transform={`translate(-486, 86) rotate(${Math.sin(frame * 0.08) * 1.8})`}>
                  {/* Raised right arm holding purple dropper */}
                  <g transform={`translate(115, -36) rotate(${Math.sin(frame * 0.14) * 8})`}>
                    <path
                      d="M -20 50 C 44 24 88 -24 82 -92"
                      fill="none"
                      stroke="#7AD3E6"
                      strokeWidth={74}
                      strokeLinecap="round"
                    />
                    {/* Hand */}
                    <circle cx={78} cy={-106} r={34} fill="#D96B2B" />
                    {/* Purple pipette/dropper */}
                    <g transform="translate(64, -148) rotate(-18)">
                      <rect x={-16} y={-36} width={32} height={58} rx={16} fill="#8C48CE" />
                      <rect x={-8} y={-78} width={16} height={48} rx={8} fill="#FFFDF5" />
                      <circle cx={-5} cy={-16} r={5} fill="#C694F8" />
                    </g>
                  </g>

                  {/* Doctor coat & shirt */}
                  <path
                    d="M -146 218 L -116 40 C -106 -6 -58 -24 0 -24 C 58 -24 106 -6 116 40 L 146 218 Z"
                    fill="#7AD3E6"
                  />
                  {/* White inner shirt */}
                  <polygon points="-46,-24 46,-24 16,120" fill="#FFF8EE" />
                  {/* Coat lapels */}
                  <polygon points="-46,-24 -86,36 -40,60 16,120" fill="#9EE6F5" />
                  <polygon points="46,-24 86,36 44,60 16,120" fill="#9EE6F5" />

                  {/* Doctor head & ponytail */}
                  <circle cx={-92} cy={-44} r={38} fill="#4A446E" />
                  <circle cx={-12} cy={-86} r={88} fill="#5C5682" />
                  {/* Hair specular pills */}
                  <path
                    d="M -68 -134 A 64 64 0 0 1 -14 -162"
                    fill="none"
                    stroke={BIO.white}
                    strokeWidth={8}
                    strokeLinecap="round"
                  />
                  {/* Face */}
                  <circle cx={-4} cy={-74} r={76} fill="#D96B2B" />
                  {/* Hair bangs */}
                  <path
                    d="M -82 -80 C -74 -138 -20 -164 46 -136 C 68 -124 78 -98 76 -84 C 34 -96 -20 -106 -82 -80 Z"
                    fill="#5C5682"
                  />
                  {/* Doctor head mirror strap & shiny reflector */}
                  <line
                    x1={-82}
                    y1={-104}
                    x2={44}
                    y2={-158}
                    stroke="#A699E8"
                    strokeWidth={22}
                    strokeLinecap="round"
                  />
                  <circle cx={32} cy={-146} r={34} fill="#D6D4FC" />
                  <circle cx={32} cy={-146} r={20} fill="#FFFFFF" />
                  <circle cx={32} cy={-146} r={7} fill="#B8B4F2" />

                  {/* Surprised / apologetic doctor face */}
                  <circle cx={-26} cy={-64} r={10} fill="#36284F" />
                  <circle cx={32} cy={-80} r={10} fill="#36284F" />
                  <path
                    d="M -8 -44 Q 8 -60 22 -44"
                    fill="none"
                    stroke="#36284F"
                    strokeWidth={9}
                    strokeLinecap="round"
                  />
                  <circle cx={-48} cy={-44} r={10} fill="#B94B1C" opacity={0.55} />
                  <circle cx={52} cy={-64} r={10} fill="#B94B1C" opacity={0.55} />
                </g>

                {/* Cute Patient on right with coral-red fluffy hair & polka-dot mint gown */}
                <g transform={`translate(76, 108) translate(0, ${Math.sin(frame * 0.08 + 1) * 4})`}>
                  {/* Fluffy coral-red hair lobes */}
                  <circle cx={-106} cy={-56} r={54} fill="#DF505C" />
                  <circle cx={106} cy={-56} r={54} fill="#DF505C" />
                  <circle cx={0} cy={-114} r={96} fill="#DF505C" />
                  {/* Crisp white specular highlights on hair */}
                  <path
                    d="M -62 -168 A 76 76 0 0 1 -6 -196"
                    fill="none"
                    stroke={BIO.white}
                    strokeWidth={9}
                    strokeLinecap="round"
                  />
                  <circle cx={-74} cy={-148} r={5.5} fill={BIO.white} />

                  {/* Shoulders & rounded polka-dot hospital gown */}
                  <ellipse cx={-122} cy={70} rx={82} ry={64} fill="#96DCE0" />
                  <ellipse cx={122} cy={70} rx={82} ry={64} fill="#96DCE0" />
                  <path
                    d="M -176 198 C -176 48 -98 -6 0 -6 C 98 -6 176 48 176 198 Z"
                    fill="#B9F0DA"
                  />
                  {/* Polka dots on gown */}
                  {[
                    [-80, 56], [-18, 42], [44, 52], [96, 78],
                    [-106, 118], [-44, 104], [24, 108], [88, 134],
                    [-64, 162], [6, 160], [64, 174],
                  ].map(([dx, dy], idx) => (
                    <circle key={idx} cx={dx} cy={dy} r={11} fill="#88DEC0" />
                  ))}

                  {/* Chubby rosy face */}
                  <circle cx={0} cy={-64} r={84} fill="#FA8973" />
                  <ellipse cx={0} cy={-30} rx={94} ry={58} fill="#FA8973" />
                  {/* Hair bangs */}
                  <path
                    d="M -84 -92 C -60 -158 60 -158 84 -92 C 54 -116 26 -104 0 -122 C -26 -104 -54 -116 -84 -92 Z"
                    fill="#DF505C"
                  />
                  {/* Rosy cheeks */}
                  <circle cx={-56} cy={-34} r={18} fill="#F26666" opacity={0.65} />
                  <circle cx={56} cy={-34} r={18} fill="#F26666" opacity={0.65} />
                  {/* Eyes & cute neutral mouth */}
                  <circle cx={-32} cy={-58} r={8.5} fill="#36284F" />
                  <circle cx={32} cy={-58} r={8.5} fill="#36284F" />
                  <rect x={-14} y={-40} width={28} height={11} rx={5.5} fill="#36284F" />
                </g>
              </g>

              {/* Right Column: Comic Speech Bubble "Opa, desculpe!" + Placeholder Text Lines */}
              <g transform="translate(476, -86)">
                {/* Pop-in comic speech bubble */}
                <g transform={`scale(${bubblePop})`}>
                  <rect
                    x={-166}
                    y={-72}
                    width={326}
                    height={138}
                    rx={26}
                    fill="#FCE4F2"
                  />
                  {/* Speech pointer tail toward doctor */}
                  <polygon points="-156,12 -208,26 -156,42" fill="#FCE4F2" />
                  <text
                    x={-4}
                    y={-10}
                    textAnchor="middle"
                    fill="#C91668"
                    style={{
                      fontFamily: MICRO_FONTS.display,
                      fontSize: 42,
                      fontWeight: 900,
                    }}
                  >
                    &ldquo;Opa,
                  </text>
                  <text
                    x={-4}
                    y={42}
                    textAnchor="middle"
                    fill="#C91668"
                    style={{
                      fontFamily: MICRO_FONTS.display,
                      fontSize: 42,
                      fontWeight: 900,
                    }}
                  >
                    desculpe!&rdquo;
                  </text>
                </g>

                {/* Crisp newspaper placeholder article lines */}
                {[0, 1, 2, 3, 4, 5].map((lineIdx) => (
                  <rect
                    key={lineIdx}
                    x={-158}
                    y={104 + lineIdx * 44}
                    width={lineIdx === 5 ? 210 : 318}
                    height={22}
                    rx={6}
                    fill="#FBE2CE"
                  />
                ))}
              </g>

              {/* Bold Purple Headline */}
              <text
                x={0}
                y={370}
                textAnchor="middle"
                fill="#71129B"
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 60,
                  fontWeight: 900,
                  letterSpacing: "-0.01em",
                }}
              >
                Será o transplante de fezes uma borrada?
              </text>

              {/* Bottom subtle newspaper footer bar */}
              <rect x={-636} y={404} width={1272} height={14} rx={7} fill="#FDE0C8" />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* BEAT 4: HOT-MAGENTA INTESTINE + YELLOW CLOUD & BLUE SWEATBAND MICROBE */}
      {/* ===================================================================== */}
      {beat4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: beat4Opacity }}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            {/* Deep purple outer intestine backdrop */}
            <rect width={1920} height={1080} fill="#7A18A8" />

            {/* Vibrant Hot-Magenta Flowing Intestinal Curves (frame_035) */}
            <path
              d="M -120 -80
                 C 60 220 -80 620 260 880
                 C 660 1180 1440 1120 1860 920
                 C 2020 840 2060 540 1860 440
                 C 1720 370 1560 360 1440 350
                 C 1620 310 1860 220 1960 -40
                 L -120 -80 Z"
              fill="#D81B7E"
            />

            {/* Soft pink inner curved intestinal folds */}
            <path
              d="M 80 -60 C -40 280 20 680 340 880 C 120 900 -40 960 -120 1080"
              fill="none"
              stroke="#F76FB6"
              strokeWidth={46}
              strokeLinecap="round"
              opacity={0.78}
            />
            <path
              d="M 280 -60 C 140 120 110 380 280 540"
              fill="none"
              stroke="#F2439C"
              strokeWidth={110}
              strokeLinecap="round"
              opacity={0.55}
            />
            <path
              d="M 1960 -20 C 1820 210 1620 320 1370 352 C 1620 390 1820 480 1960 720"
              fill="none"
              stroke="#F76FB6"
              strokeWidth={42}
              strokeLinecap="round"
              opacity={0.72}
            />
            <path
              d="M 1340 480 C 1540 480 1700 540 1740 620"
              fill="none"
              stroke="#F25A7B"
              strokeWidth={84}
              strokeLinecap="round"
              opacity={0.62}
            />
            <rect x={1780} y={845} width={118} height={158} rx={59} fill="#F25A7B" opacity={0.68} />

            {/* Subtle floating dark microbe orb between the two characters */}
            <circle
              cx={962}
              cy={512 + Math.sin(frame * 0.13) * 14}
              r={58}
              fill="#220A6E"
            />
            <circle
              cx={942}
              cy={492 + Math.sin(frame * 0.13) * 14}
              r={12}
              fill="#4E26B8"
              opacity={0.55}
            />

            {/* LEFT HERO: Fluffy Sunny-Yellow Cloud Microbe */}
            <g
              transform={`translate(${548 + (1 - yellowEnter) * -320}, ${398 + yellowBob}) rotate(${Math.sin(frame * 0.08) * 3.5}) scale(${yellowEnter})`}
            >
              {/* Warm amber bottom depth layer */}
              <g transform="translate(0, 22)" fill="#FFA800">
                <circle cx={-218} cy={8} r={116} />
                <circle cx={-124} cy={86} r={112} />
                <circle cx={0} cy={108} r={114} />
                <circle cx={128} cy={86} r={110} />
                <circle cx={216} cy={8} r={116} />
                <rect x={-215} y={-110} width={410} height={190} rx={84} />
              </g>

              {/* Main bright canary-yellow cloud body */}
              <g fill="#FFE600">
                <circle cx={-218} cy={0} r={116} />
                <circle cx={-124} cy={76} r={110} />
                <circle cx={0} cy={96} r={112} />
                <circle cx={128} cy={76} r={108} />
                <circle cx={216} cy={0} r={114} />
                <circle cx={-158} cy={-112} r={84} />
                <rect x={-168} y={-190} width={348} height={240} rx={82} />
                {/* Iconic swirled peak on top-right */}
                <path d="M 102 -184 Q 168 -204 188 -258 Q 222 -192 210 -122 Z" />
              </g>

              {/* Crisp white glossy specular highlights */}
              <path
                d="M -292 22 C -298 -28 -270 -72 -224 -84"
                fill="none"
                stroke={BIO.white}
                strokeWidth={24}
                strokeLinecap="round"
              />
              <path
                d="M -222 -128 C -218 -158 -192 -174 -156 -174"
                fill="none"
                stroke={BIO.white}
                strokeWidth={22}
                strokeLinecap="round"
              />
              <rect x={-106} y={-184} width={56} height={22} rx={11} fill={BIO.white} />

              {/* Expressive cute face */}
              {/* Arched happy eyebrows */}
              <path
                d="M -148 -98 Q -126 -130 -104 -98"
                fill="none"
                stroke={BIO.ink}
                strokeWidth={14}
                strokeLinecap="round"
              />
              <path
                d="M 104 -98 Q 126 -130 148 -98"
                fill="none"
                stroke={BIO.ink}
                strokeWidth={14}
                strokeLinecap="round"
              />
              {/* Eyes */}
              <circle cx={-126} cy={-14} r={22} fill={BIO.ink} />
              <circle cx={126} cy={-14} r={22} fill={BIO.ink} />
              {/* Cute cheek smile creases */}
              <path
                d="M -172 6 Q -146 6 -136 30"
                fill="none"
                stroke="#F79B00"
                strokeWidth={13}
                strokeLinecap="round"
              />
              <path
                d="M 172 6 Q 146 6 136 30"
                fill="none"
                stroke="#F79B00"
                strokeWidth={13}
                strokeLinecap="round"
              />
              {/* Delighted O mouth with white tooth sparkle */}
              <ellipse cx={0} cy={-12} rx={44} ry={48} fill={BIO.ink} />
              <circle cx={0} cy={-32} r={15} fill={BIO.white} />
              {/* Chin smile dimple */}
              <path
                d="M -46 66 Q 0 100 46 66"
                fill="none"
                stroke="#F79B00"
                strokeWidth={16}
                strokeLinecap="round"
              />
            </g>

            {/* RIGHT HERO: Bright Sky-Blue Curved Microbe with Mint Sweatband */}
            <g
              transform={`translate(${1295 + (1 - blueEnter) * 320}, ${560 + blueBob}) rotate(${blueWave}) scale(${blueEnter})`}
            >
              {/* Curved J-shaped sky-blue body */}
              <path
                d="M -18 -134
                   L -18 118
                   C -18 228 52 290 132 290
                   C 192 290 226 248 226 202
                   C 226 156 186 128 134 128
                   C 102 128 84 104 84 62
                   L 84 -134 Z"
                fill="#14B8FF"
              />
              {/* Deeper cyan inner underside shading */}
              <path
                d="M -18 118
                   C -18 232 54 294 134 294
                   C 188 294 220 262 226 226
                   C 194 260 156 268 122 268
                   C 48 268 6 204 6 118 Z"
                fill="#0D96F2"
                opacity={0.75}
              />

              {/* Crisp white specular highlights on curved tail */}
              <path
                d="M 118 158 C 166 158 192 184 192 214"
                fill="none"
                stroke={BIO.white}
                strokeWidth={22}
                strokeLinecap="round"
              />
              <circle cx={182} cy={248} r={10} fill={BIO.white} />

              {/* Mint & White Sporty Sweatband */}
              <rect x={-32} y={-148} width={206} height={116} rx={16} fill="#FFFFFF" />
              <rect x={-32} y={-122} width={206} height={64} fill="#18EBB6" />

              {/* Fluffy Turquoise Swirl Top above Sweatband */}
              <path
                d="M -42 -128
                   C -104 -128 -126 -178 -114 -232
                   C -104 -280 -76 -312 -58 -350
                   C -40 -308 -12 -282 54 -282
                   C 122 -282 162 -232 162 -176
                   C 162 -140 138 -122 104 -122
                   L -42 -122 Z"
                fill="#4FF2FF"
              />
              {/* Subtle cyan shadow under swirl */}
              <path
                d="M -110 -216 C -114 -160 -78 -126 -24 -126 L 84 -126 C 86 -144 64 -156 28 -156 C -42 -156 -82 -172 -110 -216 Z"
                fill="#19C5FF"
                opacity={0.65}
              />
              {/* White glossy specular highlights on turquoise swirl */}
              <path
                d="M 96 -250 C 122 -232 134 -206 134 -184"
                fill="none"
                stroke={BIO.white}
                strokeWidth={22}
                strokeLinecap="round"
              />
              <rect x={16} y={-266} width={38} height={20} rx={10} fill={BIO.white} />

              {/* Cute confident microbe face */}
              <rect x={2} y={-14} width={34} height={14} rx={7} fill={BIO.ink} />
              <rect
                x={100}
                y={-26}
                width={38}
                height={14}
                rx={7}
                fill={BIO.ink}
                transform="rotate(34 119 -19)"
              />
              {/* Vertical pill eyes */}
              <rect x={10} y={14} width={26} height={46} rx={13} fill={BIO.ink} />
              <rect x={104} y={14} width={26} height={46} rx={13} fill={BIO.ink} />
              {/* Cheerful U smile */}
              <path
                d="M 52 84 Q 70 116 88 84"
                fill="none"
                stroke={BIO.ink}
                strokeWidth={14}
                strokeLinecap="round"
              />
              {/* Cute chin dimple */}
              <path
                d="M 38 118 Q 70 144 102 118"
                fill="none"
                stroke="#0D96F2"
                strokeWidth={10}
                strokeLinecap="round"
              />
            </g>

            {/* Cute Cream Speech Bubble saying OLÁ! (positioned cleanly above bottom 120px) */}
            <g transform={`translate(768, 772) scale(${olaPop})`}>
              {/* Soft shadow */}
              <g transform="translate(0, 12)" opacity={0.18}>
                <rect x={-166} y={-16} width={332} height={116} rx={58} fill="#141A3B" />
              </g>
              {/* Cloud-swirl cream bubble */}
              <rect x={-168} y={-18} width={336} height={114} rx={57} fill="#FFFDE8" />
              <rect x={-142} y={-88} width={290} height={96} rx={48} fill="#FFFDE8" />
              {/* Top left comic peak */}
              <path d="M -140 -62 C -144 -102 -118 -126 -104 -146 C -90 -116 -64 -92 -28 -88 Z" fill="#FFFDE8" />
              {/* Crisp white highlight pills */}
              <rect x={-48} y={-76} width={78} height={12} rx={6} fill={BIO.white} />
              <path
                d="M 88 -74 C 118 -70 132 -54 134 -38"
                fill="none"
                stroke={BIO.white}
                strokeWidth={12}
                strokeLinecap="round"
              />

              {/* Bold Navy-Ink "OLÁ!" */}
              <text
                x={0}
                y={34}
                textAnchor="middle"
                fill={BIO.ink}
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 72,
                  fontWeight: 900,
                  letterSpacing: "0.04em",
                }}
              >
                OLÁ!
              </text>
            </g>
          </svg>

          {/* Subtle floating joyful particles */}
          <MicroConfettiBg
            seed={904}
            count={30}
            colors={["#FFE100", "#4FF2FF", "#FFFDE8", "#FF7EB3"]}
            opacity={0.45}
            speed={0.45}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export default Scene09FecalTransplant;
