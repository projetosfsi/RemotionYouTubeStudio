import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BIO, MICRO_FONTS, microRandom } from "../theme";
import { KurzgesagtRibbonTag, MicroConfettiBg } from "../components/MicrobeKit";
import { MicrobiomeSwarm3D } from "../components/MicrobiomeThree";

export const Scene10ScienceAndPeace: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- BEAT TIMING ---
  // Beat 1: Local 0..330 (Mint-aqua science lab + cute purple-haired scientist + glowing petri dish)
  // Beat 2: Local 330..660 (Deep royal cosmic-purple + 3D MicrobiomeSwarm3D + floating title)

  const labOpacity = interpolate(frame, [310, 345], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const labZoom = interpolate(frame, [285, 345], [1, 1.18], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const peaceOpacity = interpolate(frame, [315, 355], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scientistEnter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  const scientistBob = Math.sin(frame * 0.08) * 6;
  const headTilt = Math.sin(frame * 0.06) * 2.5;
  const handInspect = Math.sin(frame * 0.1) * 10;
  const blinkCycle = frame % 120;
  const isBlinking = blinkCycle > 113 && blinkCycle < 119;

  // Title spring entrance in Beat 2
  const titleSpring = spring({
    frame: Math.max(0, frame - 342),
    fps,
    config: { damping: 14, stiffness: 90 },
  });
  const titleY = interpolate(titleSpring, [0, 1], [-70, 0]);

  const orbRevealScale = spring({
    frame: Math.max(0, frame - 322),
    fps,
    config: { damping: 16, stiffness: 65 },
  });

  // Deterministic twinkling microbes inside the glowing purple petri dish
  const dishMicrobes = useMemo(() => {
    const rng = microRandom(1036);
    const palette = ["#FFE100", "#16E8B5", "#FF4A8D", "#4DD4FF", "#FFFFFF"];
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      angle: rng() * Math.PI * 2,
      distX: 18 + rng() * 98,
      distY: 4 + rng() * 20,
      speed: (rng() - 0.5) * 0.04,
      size: 4 + rng() * 7,
      isPill: rng() > 0.45,
      rot: rng() * 180,
      color: palette[Math.floor(rng() * palette.length)],
      twinkleOffset: rng() * Math.PI * 2,
    }));
  }, []);

  // Deterministic cosmic starfield for Beat 2
  const cosmicStars = useMemo(() => {
    const rng = microRandom(1099);
    return Array.from({ length: 58 }, (_, i) => ({
      id: i,
      x: rng() * 1920,
      y: rng() * 940,
      r: 1.8 + rng() * 3.8,
      phase: rng() * Math.PI * 2,
      color: i % 5 === 0 ? "#A8F5FF" : i % 7 === 0 ? "#FF7EB3" : "#FFFFFF",
    }));
  }, []);

  // Live animated ECG heartbeat polyline scrolling continuously
  const ecgPoints = useMemo(() => {
    const pts: string[] = [];
    const scroll = frame * 4.5;
    for (let x = 0; x <= 440; x += 6) {
      const phase = ((x + scroll) % 220) / 220;
      let y = 0;
      if (phase > 0.34 && phase < 0.42) {
        y = -Math.sin(((phase - 0.34) / 0.08) * Math.PI) * 16;
      } else if (phase >= 0.45 && phase < 0.5) {
        y = ((phase - 0.45) / 0.05) * 24;
      } else if (phase >= 0.5 && phase < 0.57) {
        y = 24 - Math.sin(((phase - 0.5) / 0.07) * Math.PI) * 112;
      } else if (phase >= 0.57 && phase < 0.63) {
        y = 32 * Math.sin(((phase - 0.57) / 0.06) * Math.PI);
      } else if (phase >= 0.7 && phase < 0.8) {
        y = -Math.sin(((phase - 0.7) / 0.1) * Math.PI) * 20;
      }
      pts.push(`${x},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  }, [frame]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1B0863", overflow: "hidden" }}>
      {/* =================================================================== */}
      {/* BEAT 1: ELECTRIC MINT-AQUA LAB + PURPLE-HAIRED SCIENTIST (0..330)   */}
      {/* =================================================================== */}
      {labOpacity > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: labOpacity,
            transform: `scale(${labZoom})`,
            transformOrigin: "48% 72%",
          }}
        >
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <defs>
              <radialGradient id="petriGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#A8F5FF" stopOpacity="0.85" />
                <stop offset="45%" stopColor="#8E54FF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#1CE8B5" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Electric mint-aqua lab backdrop */}
            <rect width={1920} height={1080} fill="#1CE8B5" />

            {/* Soft bright mint halo behind scientist */}
            <circle
              cx={1040}
              cy={420}
              r={460 + Math.sin(frame * 0.06) * 18}
              fill="#42F7C8"
              opacity={0.32}
            />

            {/* Background Top-Left Overhead Triple Lab Lamp */}
            <g transform="translate(360, 120) rotate(-22)" opacity={0.85}>
              {[
                { cx: -74, cy: -56 },
                { cx: 58, cy: -42 },
                { cx: 34, cy: 96 },
              ].map((l, idx) => (
                <g key={idx} transform={`translate(${l.cx}, ${l.cy})`}>
                  <ellipse cx={0} cy={0} rx={78} ry={92} fill="#12D6B8" />
                  <ellipse
                    cx={-8}
                    cy={10}
                    rx={50}
                    ry={60}
                    fill="#4CFBE0"
                    opacity={0.75 + Math.sin(frame * 0.08 + idx) * 0.14}
                  />
                </g>
              ))}
            </g>

            {/* Background Left Angled Lab Data Console */}
            <g transform="translate(0, 445)">
              <path
                d="M 0 0 L 420 0 L 580 185 L 580 390 L 0 390 Z"
                fill="#14D8BE"
              />
              <polygon
                points="106,36 390,36 480,175 190,175"
                fill="#29EDD2"
              />
              {[0, 1, 2, 3, 4].map((row) => (
                <rect
                  key={row}
                  x={172 + row * 14}
                  y={58 + row * 22}
                  width={136 + Math.sin(frame * 0.12 + row) * 34}
                  height={10}
                  rx={5}
                  fill="#6BFCE6"
                />
              ))}
              <circle cx={268} cy={262} r={16} fill="#50F5DA" />
              <circle
                cx={342}
                cy={262}
                r={16}
                fill={frame % 32 < 16 ? "#FFE100" : "#50F5DA"}
              />
            </g>

            {/* Background Right Glowing ECG / Biometry Monitor */}
            <g transform="translate(1310, 324)">
              <rect x={0} y={0} width={565} height={630} rx={36} fill="#14D8BC" />
              <rect x={44} y={54} width={452} height={312} rx={32} fill="#12CBB3" />
              {/* Glowing ECG screen inner frame */}
              <defs>
                <clipPath id="ecgScreenClip">
                  <rect x={60} y={70} width={420} height={280} rx={22} />
                </clipPath>
              </defs>
              <g clipPath="url(#ecgScreenClip)">
                <rect x={60} y={70} width={420} height={280} rx={22} fill="#14D6BD" />
                {/* Subtle ECG grid lines */}
                {[120, 180, 240, 300].map((gy) => (
                  <line
                    key={gy}
                    x1={60}
                    y1={gy}
                    x2={480}
                    y2={gy}
                    stroke="#2DF0D4"
                    strokeWidth={2}
                    opacity={0.35}
                  />
                ))}
                {/* Live scrolling glowing ECG waveform */}
                <g transform="translate(55, 224)">
                  <polyline
                    points={ecgPoints}
                    fill="none"
                    stroke="#A8F5FF"
                    strokeWidth={14}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={0.3}
                  />
                  <polyline
                    points={ecgPoints}
                    fill="none"
                    stroke="#69FDE6"
                    strokeWidth={7}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              </g>
              {/* Status indicator button matrix below screen */}
              {[0, 1, 2, 3].map((col) => (
                <g key={col}>
                  <circle
                    cx={112 + col * 68}
                    cy={446}
                    r={17}
                    fill={col === Math.floor(frame / 18) % 4 ? "#69FDE6" : "#24E3C9"}
                  />
                  <circle
                    cx={112 + col * 68}
                    cy={508}
                    r={17}
                    fill="#24E3C9"
                    opacity={0.85}
                  />
                </g>
              ))}
            </g>

            {/* =========================================================== */}
            {/* ADORABLE FLAT-VECTOR SCIENTIST WITH FLUFFY PURPLE HAIR      */}
            {/* =========================================================== */}
            <g
              transform={`translate(1042, ${478 + scientistBob + (1 - scientistEnter) * 140})`}
            >
              {/* Back-right deeper purple hair volume */}
              <circle cx={210} cy={-246} r={112} fill="#4A11BF" />
              <circle cx={335} cy={-292} r={108} fill="#5C1AE0" />
              <circle cx={196} cy={-380} r={130} fill="#5C1AE0" />

              {/* Left arm reaching toward lab table */}
              <path
                d="M -165 -68 C -274 28 -362 152 -420 330 L -258 330 C -222 204 -176 114 -128 52 Z"
                fill="#FFF5BD"
              />
              {/* Left hand resting gently by dish */}
              <ellipse cx={-355} cy={328} rx={58} ry={34} fill="#F74D7E" />

              {/* Lab Coat Main Body */}
              <path
                d="M -168 -88
                   C -168 -134 -94 -158 68 -158
                   C 202 -158 260 -116 272 -24
                   L 336 476
                   L -178 476 Z"
                fill="#FFF2AD"
              />
              {/* Crisp White Inner Shirt V-Neck */}
              <polygon points="-44,-146 138,-146 72,220" fill="#FFFFFF" />
              {/* Warm Golden Coat Lapels */}
              <polygon points="-44,-146 -134,-54 -64,-24 -94,28 72,220" fill="#FFE168" />
              <polygon points="138,-146 218,-36 160,-6 190,46 72,220" fill="#FFE168" />

              {/* Scientist Head Group */}
              <g transform={`translate(46, -280) rotate(${headTilt})`}>
                {/* Cute Pink Neck */}
                <path
                  d="M -78 112 L 82 112 L 74 176 C 36 212 -38 212 -74 176 Z"
                  fill="#EB3B6E"
                />

                {/* Fluffy Purple Hair Back Silhouette */}
                <circle cx={-268} cy={62} r={102} fill="#601CE8" />
                <circle cx={-172} cy={130} r={108} fill="#601CE8" />
                <circle cx={-224} cy={-64} r={126} fill="#601CE8" />
                <circle cx={-94} cy={-168} r={146} fill="#601CE8" />
                <circle cx={88} cy={-158} r={148} fill="#601CE8" />
                <circle cx={236} cy={-62} r={118} fill="#601CE8" />
                <circle cx={292} cy={22} r={104} fill="#601CE8" />

                {/* Rosy Coral-Pink Face */}
                <circle cx={0} cy={14} r={144} fill="#F74D7E" />
                {/* Subtle rosy chin shade */}
                <path
                  d="M -130 68 C -98 138 98 138 130 68 C 100 108 -100 108 -130 68 Z"
                  fill="#DE3667"
                />

                {/* Fluffy Purple Bangs framing forehead */}
                <path
                  d="M -148 -18
                     C -138 -126 -38 -170 76 -144
                     C 134 -130 166 -74 156 -22
                     C 118 -56 88 -94 64 -102
                     C 26 -72 -32 -66 -76 -84
                     C -104 -60 -126 -42 -148 -18 Z"
                  fill="#601CE8"
                />
                {/* Left fluffy lock overlapping cheek */}
                <circle cx={-156} cy={112} r={76} fill="#601CE8" />

                {/* Rosy cheeks */}
                <circle cx={-98} cy={52} r={26} fill="#DC3264" opacity={0.55} />
                <circle cx={104} cy={46} r={26} fill="#DC3264" opacity={0.55} />

                {/* Expressive eyebrows */}
                <rect x={-106} y={-28} width={44} height={16} rx={8} fill="#C42556" />
                <rect x={58} y={-36} width={44} height={16} rx={8} fill="#C42556" />

                {/* Minimalist Navy-Ink Eyes */}
                {isBlinking ? (
                  <>
                    <path
                      d="M -94 26 Q -74 40 -54 26"
                      fill="none"
                      stroke={BIO.ink}
                      strokeWidth={10}
                      strokeLinecap="round"
                    />
                    <path
                      d="M 54 18 Q 74 32 94 18"
                      fill="none"
                      stroke={BIO.ink}
                      strokeWidth={10}
                      strokeLinecap="round"
                    />
                  </>
                ) : (
                  <>
                    <circle cx={-74} cy={22} r={22} fill={BIO.ink} />
                    <circle cx={74} cy={14} r={22} fill={BIO.ink} />
                  </>
                )}

                {/* Warm joyful Kurzgesagt smile */}
                <path
                  d="M -28 36 Q 0 64 28 36"
                  fill="none"
                  stroke="#9C1450"
                  strokeWidth={26}
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* Foreground Electric-Mint Lab Bench (positioned so bottom 120px is clean) */}
            <path
              d="M 0 806 L 1168 806 C 1228 806 1272 840 1316 894 L 1468 1080 L 0 1080 Z"
              fill="#00D49E"
            />
            <rect x={0} y={806} width={1156} height={16} fill="#2CF2BE" opacity={0.5} />

            {/* =========================================================== */}
            {/* GLOWING PURPLE PETRI DISH FULL OF TWINKLING MICROBES        */}
            {/* =========================================================== */}
            <g transform="translate(830, 824)">
              {/* Soft tabletop shadow */}
              <ellipse cx={-6} cy={52} rx={174} ry={34} fill="#00B586" opacity={0.65} />

              {/* Soft radial luminescence rising from dish */}
              <ellipse
                cx={0}
                cy={-26}
                rx={196 + Math.sin(frame * 0.1) * 14}
                ry={118 + Math.sin(frame * 0.1) * 10}
                fill="url(#petriGlow)"
              />

              {/* Glass dish lower rim */}
              <path
                d="M -148 -18 L -148 26 A 148 44 0 0 0 148 26 L 148 -18 Z"
                fill="#7676E8"
                opacity={0.78}
              />

              {/* Deep glowing violet agar pool */}
              <ellipse cx={0} cy={-4} rx={138} ry={38} fill="#5E1AE8" />
              <ellipse cx={0} cy={-8} rx={124} ry={30} fill="#722BFF" />

              {/* Twinkling Microbes inside the Petri Dish */}
              {dishMicrobes.map((m) => {
                const a = m.angle + frame * m.speed;
                const mx = Math.cos(a) * m.distX;
                const my = -8 + Math.sin(a) * m.distY;
                const twinkle = 0.55 + Math.sin(frame * 0.18 + m.twinkleOffset) * 0.45;
                if (m.isPill) {
                  return (
                    <rect
                      key={m.id}
                      x={mx - m.size}
                      y={my - m.size * 0.45}
                      width={m.size * 2}
                      height={m.size * 0.9}
                      rx={m.size * 0.45}
                      fill={m.color}
                      opacity={twinkle}
                      transform={`rotate(${m.rot + frame * 1.2} ${mx} ${my})`}
                    />
                  );
                }
                return (
                  <circle
                    key={m.id}
                    cx={mx}
                    cy={my}
                    r={m.size * 0.65}
                    fill={m.color}
                    opacity={twinkle}
                  />
                );
              })}

              {/* Translucent Ice-Cyan Glass Rim & Specular Pills */}
              <ellipse
                cx={0}
                cy={-16}
                rx={148}
                ry={44}
                fill="none"
                stroke="#B8F6FF"
                strokeWidth={11}
              />
              <path
                d="M -148 22 A 148 44 0 0 0 148 22"
                fill="none"
                stroke="#C4F8FF"
                strokeWidth={9}
                strokeLinecap="round"
              />
              {/* Crisp glossy white rim highlight pill */}
              <path
                d="M -112 -44 C -74 -58 -24 -60 12 -56"
                fill="none"
                stroke={BIO.white}
                strokeWidth={8}
                strokeLinecap="round"
              />
              <line
                x1={-136}
                y1={-12}
                x2={-136}
                y2={18}
                stroke={BIO.white}
                strokeWidth={7}
                strokeLinecap="round"
              />

              {/* Subtle rising glowing bioluminescent spores */}
              {[0, 1, 2, 3, 4].map((i) => {
                const p = (frame * 0.018 + i * 0.21) % 1;
                const sy = -24 - p * 120;
                const sx = Math.sin(frame * 0.08 + i * 1.9) * 85;
                return (
                  <circle
                    key={i}
                    cx={sx}
                    cy={sy}
                    r={4.5 + (i % 2) * 2.5}
                    fill={i % 2 === 0 ? "#A8F5FF" : "#FFE100"}
                    opacity={Math.sin(p * Math.PI) * 0.85}
                  />
                );
              })}
            </g>

            {/* Scientist Right Arm & Hand gently inspecting the Petri Dish */}
            <g
              transform={`translate(${1272 + handInspect * 0.4}, ${445 + scientistBob})`}
            >
              {/* Sweeping cream sleeve */}
              <path
                d="M 28 -108
                   C 98 18 106 160 22 252
                   L -172 372
                   L -240 270
                   L -64 166
                   C -16 116 -24 22 -58 -68 Z"
                fill="#FFF8CC"
              />
              {/* Cute pink hand + cyan-blue tactile fingers */}
              <g transform={`translate(-228, ${362 + handInspect * 0.6})`}>
                <circle cx={42} cy={0} r={78} fill="#F74D7E" />
                {/* Thumb */}
                <rect
                  x={-84}
                  y={-64}
                  width={98}
                  height={44}
                  rx={22}
                  fill="#F74D7E"
                  transform="rotate(14 -35 -42)"
                />
                {/* Curled fingers */}
                <rect x={-96} y={-2} width={108} height={38} rx={19} fill="#F74D7E" />
                <rect x={-82} y={36} width={108} height={38} rx={19} fill="#F74D7E" />
                <rect x={-52} y={70} width={96} height={36} rx={18} fill="#F74D7E" />
                {/* Iconic Kurzgesagt electric-blue finger glow / shadow lines */}
                <rect
                  x={-82}
                  y={-34}
                  width={76}
                  height={16}
                  rx={8}
                  fill="#1C6BFF"
                  transform="rotate(12 -44 -26)"
                />
                <rect
                  x={-68}
                  y={24}
                  width={102}
                  height={17}
                  rx={8.5}
                  fill="#1C6BFF"
                  transform="rotate(8 -17 32)"
                />
                <rect
                  x={-54}
                  y={66}
                  width={104}
                  height={24}
                  rx={12}
                  fill="#1C6BFF"
                  transform="rotate(8 -2 78)"
                />
                <circle cx={-10} cy={-26} r={7} fill="#4DD4FF" />
              </g>
            </g>
          </svg>

          {/* Clean Kurzgesagt slanted ribbon label at top-left */}
          <KurzgesagtRibbonTag
            text="CIÊNCIA & PESQUISA"
            bg="#601CE8"
            color={BIO.white}
            top={52}
            left={60}
          />
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 2: DEEP ROYAL COSMIC-PURPLE + 3D MICROBIOME ECOSYSTEM ORB      */}
      {/* =================================================================== */}
      {frame >= 305 && (
        <AbsoluteFill style={{ opacity: peaceOpacity }}>
          {/* Cosmic radial backdrop + soft glowing nebulae + orbital rings */}
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: "absolute", inset: 0 }}
          >
            <defs>
              <radialGradient id="cosmicPurpleBg" cx="50%" cy="50%" r="72%">
                <stop offset="0%" stopColor="#32119C" />
                <stop offset="48%" stopColor="#1B0863" />
                <stop offset="100%" stopColor="#0D0336" />
              </radialGradient>
              <radialGradient id="nebulaMagenta" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#E82583" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#E82583" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="nebulaCyan" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#16E8B5" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#16E8B5" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width={1920} height={1080} fill="url(#cosmicPurpleBg)" />

            {/* Ambient glowing cosmic nebulae */}
            <circle
              cx={540 + Math.sin(frame * 0.02) * 40}
              cy={480}
              r={440}
              fill="url(#nebulaMagenta)"
            />
            <circle
              cx={1380 + Math.cos(frame * 0.02) * 40}
              cy={560}
              r={460}
              fill="url(#nebulaCyan)"
            />

            {/* Subtle twinkling starfield */}
            {cosmicStars.map((st) => {
              const tw = 0.35 + Math.sin(frame * 0.09 + st.phase) * 0.5;
              return (
                <circle
                  key={st.id}
                  cx={st.x}
                  cy={st.y}
                  r={st.r}
                  fill={st.color}
                  opacity={tw}
                />
              );
            })}

            {/* Translucent Kurzgesagt geometric orbital rings around the 3D orb */}
            <g
              transform={`translate(960, 540) scale(${orbRevealScale})`}
              opacity={0.42}
            >
              <circle
                cx={0}
                cy={0}
                r={315}
                fill="none"
                stroke="#4DD4FF"
                strokeWidth={3}
                strokeDasharray="16 20"
                transform={`rotate(${frame * 0.22})`}
              />
              <circle
                cx={0}
                cy={0}
                r={405}
                fill="none"
                stroke="#FF7EB3"
                strokeWidth={2.5}
                strokeDasharray="10 28"
                transform={`rotate(${-frame * 0.16})`}
              />
              <circle
                cx={0}
                cy={0}
                r={490}
                fill="none"
                stroke="#16E8B5"
                strokeWidth={2}
                strokeDasharray="6 32"
                transform={`rotate(${frame * 0.11})`}
              />
            </g>
          </svg>

          {/* Hero 3D Glossy Microbiome Swarm & Glowing Cellular Ecosystem Orb */}
          <AbsoluteFill
            style={{
              transform: `scale(${interpolate(orbRevealScale, [0, 1], [0.72, 1])})`,
            }}
          >
            <MicrobiomeSwarm3D count={56} showCoreSphere={true} speed={0.65} />
          </AbsoluteFill>

          {/* Subtle floating harmony confetti in foreground */}
          <MicroConfettiBg
            seed={1056}
            count={28}
            colors={["#16E8B5", "#FFE100", "#FF4A8D", "#4DD4FF"]}
            opacity={0.38}
            speed={0.35}
          />

          {/* Clean Floating Kurzgesagt Title (top zone, leaves center 3D orb & bottom 120px clear) */}
          <div
            style={{
              position: "absolute",
              top: 62,
              left: 0,
              right: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transform: `translateY(${titleY}px)`,
              opacity: titleSpring,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(18, 6, 68, 0.72)",
                border: "2.5px solid rgba(168, 245, 255, 0.32)",
                borderRadius: 999,
                padding: "16px 52px",
                boxShadow: "0 16px 44px rgba(0, 0, 0, 0.42)",
                display: "flex",
                alignItems: "center",
                gap: 24,
              }}
            >
              <span
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 40,
                  fontWeight: 900,
                  letterSpacing: "0.08em",
                  color: BIO.white,
                }}
              >
                UM ALIADO PODEROSO
              </span>
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 999,
                  backgroundColor: BIO.yellowCanary,
                  boxShadow: "0 0 18px rgba(255, 225, 0, 0.85)",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 40,
                  fontWeight: 900,
                  letterSpacing: "0.08em",
                  color: BIO.mintElectric,
                }}
              >
                MANTER A PAZ
              </span>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export default Scene10ScienceAndPeace;
