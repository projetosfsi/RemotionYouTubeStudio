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
  CuteFace,
  KurzgesagtRibbonTag,
  MicroConfettiBg,
  SpikyMicrobe,
} from "../components/MicrobeKit";

/* -------------------------------------------------------------------------- */
/* Beat 1 (0..340): Winding Intestine Tunnel & Golden Gut-Brain Signals       */
/* -------------------------------------------------------------------------- */
const IntestineTunnelBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  // Winding intestine path waypoints for tumbling microbes and rising golden pulses
  const sampleTunnelPoint = (t: number): { x: number; y: number; angle: number } => {
    // t in [0, 1] travels from bottom bend up through 3 sweeping S-bends to top
    if (t < 0.25) {
      const p = t / 0.25;
      return { x: interpolate(p, [0, 1], [1560, 360]), y: 845, angle: 180 };
    }
    if (t < 0.37) {
      const p = (t - 0.25) / 0.12;
      const a = Math.PI * 0.5 + p * Math.PI;
      return {
        x: 360 + Math.cos(a) * 140,
        y: 705 + Math.sin(a) * 140,
        angle: (a * 180) / Math.PI + 90,
      };
    }
    if (t < 0.62) {
      const p = (t - 0.37) / 0.25;
      return { x: interpolate(p, [0, 1], [360, 1520]), y: 565, angle: 0 };
    }
    if (t < 0.74) {
      const p = (t - 0.62) / 0.12;
      const a = Math.PI * 0.5 - p * Math.PI;
      return {
        x: 1520 + Math.cos(a) * 140,
        y: 425 + Math.sin(a) * 140,
        angle: (a * 180) / Math.PI - 90,
      };
    }
    const p = (t - 0.74) / 0.26;
    return { x: interpolate(p, [0, 1], [1520, 320]), y: 285, angle: 180 };
  };

  const tunnelMicrobes = [
    { offset: 0.04, type: "bean", color: BIO.pinkBright, shade: "#C91E63", size: 48, speed: 0.0014 },
    { offset: 0.14, type: "pill", color: BIO.yellowCanary, shade: "#E5A000", size: 46, speed: 0.0015 },
    { offset: 0.24, type: "dot", color: BIO.cyanIce, shade: "#38D6F5", size: 42, speed: 0.0013 },
    { offset: 0.36, type: "bean", color: "#D6B8FF", shade: "#9B6BFF", size: 46, speed: 0.0016 },
    { offset: 0.45, type: "pill", color: BIO.mintElectric, shade: BIO.mintDeep, size: 44, speed: 0.0014 },
    { offset: 0.54, type: "pill", color: BIO.coral, shade: "#CC3B24", size: 46, speed: 0.0015 },
    { offset: 0.68, type: "bean", color: BIO.yellowGold, shade: "#D98A00", size: 44, speed: 0.0013 },
    { offset: 0.80, type: "dot", color: BIO.pinkSoft, shade: BIO.magentaHot, size: 42, speed: 0.0016 },
    { offset: 0.90, type: "pill", color: BIO.cyanSky, shade: BIO.blueElectric, size: 46, speed: 0.0015 },
  ];

  const signalPulses = [0, 0.2, 0.4, 0.6, 0.8];

  return (
    <AbsoluteFill style={{ backgroundColor: "#14DFB8", overflow: "hidden" }}>
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ transform: `scale(${interpolate(enter, [0, 1], [0.94, 1])})` }}
      >
        <defs>
          <filter id="goldGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle mint background depth curves */}
        <circle cx={140} cy={180} r={240} fill="#0CC9A5" opacity={0.45} />
        <circle cx={1800} cy={760} r={280} fill="#0CC9A5" opacity={0.45} />

        {/* Giant Thick Rounded Winding Intestine Tunnel (frame_016) */}
        {/* Outer bright electric-violet wall */}
        <path
          d="M 1820 845 L 360 845 A 140 140 0 0 1 360 565 L 1520 565 A 140 140 0 0 0 1520 285 L 360 285 A 140 140 0 0 1 360 5 L 1650 5"
          fill="none"
          stroke="#5B2FF5"
          strokeWidth={286}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Main deep indigo lumen */}
        <path
          d="M 1820 845 L 360 845 A 140 140 0 0 1 360 565 L 1520 565 A 140 140 0 0 0 1520 285 L 360 285 A 140 140 0 0 1 360 5 L 1650 5"
          fill="none"
          stroke="#250685"
          strokeWidth={228}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner darker lumen shadow groove */}
        <path
          d="M 1780 860 L 365 860 A 140 140 0 0 1 365 580 L 1515 580 A 140 140 0 0 0 1515 300 L 365 300 A 140 140 0 0 1 365 20 L 1620 20"
          fill="none"
          stroke="#190363"
          strokeWidth={112}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.75}
        />

        {/* Crisp electric-violet divider ridges between folds */}
        <line x1={570} y1={705} x2={1480} y2={705} stroke="#5B2FF5" strokeWidth={28} strokeLinecap="round" />
        <line x1={420} y1={425} x2={1350} y2={425} stroke="#5B2FF5" strokeWidth={28} strokeLinecap="round" />
        <line x1={570} y1={145} x2={1480} y2={145} stroke="#5B2FF5" strokeWidth={28} strokeLinecap="round" />

        {/* Glowing golden gut-to-brain signal trail */}
        {signalPulses.map((phase, idx) => {
          const t = (phase + frame * 0.0052) % 1;
          const pt = sampleTunnelPoint(t);
          const pulseScale = 1 + Math.sin(frame * 0.25 + idx) * 0.2;
          return (
            <g key={idx} transform={`translate(${pt.x}, ${pt.y})`} filter="url(#goldGlow)">
              <circle r={32 * pulseScale} fill={BIO.yellowCanary} opacity={0.28} />
              <circle r={17 * pulseScale} fill={BIO.yellowGold} opacity={0.75} />
              <circle r={9} fill={BIO.white} />
            </g>
          );
        })}

        {/* Smiling colorful microbes tumbling inside the intestine */}
        {tunnelMicrobes.map((m, i) => {
          const t = (m.offset + frame * m.speed) % 1;
          const pt = sampleTunnelPoint(t);
          const wobbleY = Math.sin(frame * 0.1 + i * 1.4) * 28;
          const spin = frame * (i % 2 === 0 ? 1.6 : -1.4) + i * 50;

          return (
            <g key={i} transform={`translate(${pt.x}, ${pt.y + wobbleY}) rotate(${spin})`}>
              {m.type === "bean" ? (
                <g>
                  <path
                    d="M -28 -26 C 12 -46 46 -12 26 28 C 12 46 -22 36 -10 10 C 0 -8 -18 -14 -28 -26 Z"
                    fill={m.color}
                  />
                  <rect x={-10} y={-24} width={22} height={8} rx={4} fill={BIO.white} opacity={0.85} />
                  <circle cx={4} cy={4} r={4.5} fill={BIO.ink} />
                  <circle cx={18} cy={8} r={4.5} fill={BIO.ink} />
                </g>
              ) : m.type === "pill" ? (
                <g>
                  <rect x={-m.size} y={-m.size * 0.56} width={m.size * 2} height={m.size * 1.12} rx={m.size * 0.56} fill={m.color} />
                  <rect x={-m.size + 14} y={-m.size * 0.36} width={m.size * 0.62} height={8} rx={4} fill={BIO.white} opacity={0.9} />
                  <CuteFace x={6} y={4} scale={0.62} mood={i % 3 === 0 ? "wink" : "happy"} />
                </g>
              ) : (
                <g>
                  <circle r={m.size * 0.82} fill={m.color} />
                  <circle cx={-m.size * 0.25} cy={-m.size * 0.25} r={m.size * 0.22} fill={BIO.white} opacity={0.85} />
                  <CuteFace y={4} scale={0.58} mood="happy" />
                </g>
              )}
            </g>
          );
        })}

        {/* Floating upward signal arrows toward the brain at top-left exit */}
        {[0, 1, 2].map((i) => {
          const rise = ((frame * 3.5 + i * 55) % 165);
          const alpha = interpolate(rise, [0, 35, 130, 165], [0, 1, 1, 0]);
          return (
            <g
              key={i}
              transform={`translate(${245 + i * 28}, ${210 - rise})`}
              opacity={alpha}
            >
              <path
                d="M -18 14 L 0 -10 L 18 14"
                fill="none"
                stroke={BIO.yellowCanary}
                strokeWidth={9}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          );
        })}
      </svg>

      <KurzgesagtRibbonTag text="EIXO INTESTINO-CÉREBRO" bg={BIO.magentaHot} top={46} left={54} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Reusable Serotonin Chemical Molecule (frame_017)                           */
/* -------------------------------------------------------------------------- */
const SerotoninMolecule: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  opacity?: number;
}> = ({ x, y, scale = 1, rotation = 0, opacity = 1 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`} opacity={opacity}>
    {/* Hexagon (Benzene ring) */}
    <polygon
      points="-48,-28 0,-56 48,-28 48,28 0,56 -48,28"
      fill="none"
      stroke="#E82475"
      strokeWidth={15}
      strokeLinejoin="round"
    />
    {/* Pentagon (Pyrrole ring fused on right) */}
    <polyline
      points="48,-28 102,-12 102,42 48,28"
      fill="none"
      stroke="#E82475"
      strokeWidth={15}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* OH bond going top-left */}
    <line x1={-48} y1={-28} x2={-86} y2={-62} stroke="#E82475" strokeWidth={15} strokeLinecap="round" />
    {/* Ethylamine chain going right-down */}
    <polyline
      points="102,-12 146,-46 192,-24 226,-56"
      fill="none"
      stroke="#FF3D8B"
      strokeWidth={15}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Terminal colorful atom spheres */}
    <circle cx={-88} cy={-64} r={19} fill="#E6DEFF" />
    <circle cx={-94} cy={-70} r={6} fill={BIO.white} />
    <circle cx={-106} cy={-44} r={13} fill={BIO.yellowCanary} />

    <circle cx={102} cy={46} r={19} fill={BIO.cyanSky} />
    <circle cx={120} cy={58} r={14} fill={BIO.yellowCanary} />

    <circle cx={228} cy={-58} r={20} fill={BIO.cyanSky} />
    <circle cx={222} cy={-64} r={6} fill={BIO.white} />
    <circle cx={210} cy={-38} r={14} fill={BIO.yellowCanary} />
    <circle cx={246} cy={-40} r={13} fill={BIO.yellowGold} />
  </g>
);

/* -------------------------------------------------------------------------- */
/* Beat 2 (340..760): Serotonin 90% Split-Screen                              */
/* -------------------------------------------------------------------------- */
const SerotoninSplitBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const splitSlide = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  const microbePop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 13, stiffness: 120 },
  });

  const dividerX = interpolate(splitSlide, [0, 1], [1920, 960]);

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Left half: Electric Purple (#6D00C7) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#6D00C7",
        }}
      />

      {/* Right half: Deep Royal Indigo (#220687) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: dividerX,
          right: 0,
          backgroundColor: "#220687",
        }}
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {/* Left side floating serotonin molecules */}
        <g clipPath="url(#leftSplitClip)">
          <defs>
            <clipPath id="leftSplitClip">
              <rect x={0} y={0} width={dividerX} height={1080} />
            </clipPath>
            <clipPath id="rightSplitClip">
              <rect x={dividerX} y={0} width={1920 - dividerX} height={1080} />
            </clipPath>
          </defs>

          {/* Background smaller molecules */}
          <SerotoninMolecule x={160} y={240 + Math.sin(frame * 0.04) * 16} scale={0.48} rotation={-24 + frame * 0.12} opacity={0.5} />
          <SerotoninMolecule x={740} y={660 + Math.cos(frame * 0.045) * 18} scale={0.46} rotation={32 - frame * 0.1} opacity={0.55} />
          <SerotoninMolecule x={190} y={840 + Math.sin(frame * 0.05) * 14} scale={0.52} rotation={15 + frame * 0.1} opacity={0.5} />

          {/* Hero foreground serotonin molecules */}
          <SerotoninMolecule
            x={250 + Math.sin(frame * 0.03) * 14}
            y={420 + Math.cos(frame * 0.035) * 18}
            scale={0.96}
            rotation={-12 + Math.sin(frame * 0.025) * 8}
          />
          <SerotoninMolecule
            x={645 + Math.cos(frame * 0.032) * 14}
            y={255 + Math.sin(frame * 0.04) * 15}
            scale={0.72}
            rotation={-46 + Math.cos(frame * 0.02) * 10}
          />
          <SerotoninMolecule
            x={475 + Math.sin(frame * 0.028 + 1) * 16}
            y={775 + Math.cos(frame * 0.03 + 1) * 16}
            scale={0.88}
            rotation={14 + Math.sin(frame * 0.022) * 7}
          />
        </g>

        {/* Right side: Deep indigo ambiance + big beaming sunny-yellow SpikyMicrobe */}
        <g clipPath="url(#rightSplitClip)">
          {/* Ambient background bokeh & mini microbes */}
          {[
            [1150, 170, 32],
            [1760, 190, 26],
            [1180, 820, 28],
            [1680, 860, 38],
            [1810, 480, 24],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#310CA8" opacity={0.75} />
          ))}

          {/* Peeking edge microbes like frame_017 */}
          <SpikyMicrobe x={985} y={160} radius={58} color="#F28C28" spikeColor="#C9591A" spikes={7} bobPhase={1.2} />
          <SpikyMicrobe x={1025} y={555} radius={54} color="#4A2CE0" spikeColor="#3418B0" spikes={7} bobPhase={2.5} />
          <SpikyMicrobe x={1795} y={760} radius={62} color="#5438F5" spikeColor="#3821BA" spikes={8} bobPhase={3.7} />

          {/* Vagus nerve signal rings radiating from hero sunny-yellow microbe */}
          {[0, 1, 2].map((ringIdx) => {
            const prog = ((frame * 0.018 + ringIdx * 0.33) % 1);
            const rr = interpolate(prog, [0, 1], [190, 420]);
            const op = interpolate(prog, [0, 0.25, 1], [0, 0.45, 0]);
            return (
              <circle
                key={ringIdx}
                cx={1440}
                cy={490}
                r={rr}
                fill="none"
                stroke={BIO.yellowCanary}
                strokeWidth={8}
                opacity={op}
              />
            );
          })}

          {/* Big beaming sunny-yellow SpikyMicrobe! */}
          <g transform={`translate(1440, 490) scale(${microbePop}) translate(-1440, -490)`}>
            <SpikyMicrobe
              x={1440}
              y={490}
              radius={172}
              color={BIO.yellowCanary}
              spikeColor="#FF9A3C"
              mood="happy"
              spikes={7}
              bobPhase={0}
            />
          </g>

          {/* Subtle "NERVO VAGO" glowing pulse tag near top-right */}
          <g transform={`translate(1440, 128) scale(${badgePop})`}>
            <rect x={-160} y={-30} width={320} height={60} rx={30} fill="#3B12B5" />
            <circle cx={-124} cy={0} r={10} fill={BIO.mintElectric} />
            <text
              x={14}
              y={9}
              textAnchor="middle"
              fill={BIO.white}
              fontFamily={MICRO_FONTS.display}
              fontSize={26}
              fontWeight={800}
              letterSpacing="0.08em"
            >
              NERVO VAGO
            </text>
          </g>
        </g>

        {/* Iconic Split Divider with Central Pointer Notch (frame_017) */}
        <path
          d={`M ${dividerX} 0 L ${dividerX} 445 L ${dividerX + 64} 505 L ${dividerX} 565 L ${dividerX} 1080`}
          fill="#6D00C7"
          stroke="#C24BFF"
          strokeWidth={18}
          strokeLinejoin="round"
        />
      </svg>

      {/* Slanted Ribbon Tag */}
      <KurzgesagtRibbonTag text="SEROTONINA" bg={BIO.magentaHot} top={50} left={54} />

      {/* Bold 90% Badge on left half */}
      <div
        style={{
          position: "absolute",
          top: 390,
          left: 335,
          transform: `scale(${badgePop})`,
          backgroundColor: "#220687",
          borderRadius: 36,
          padding: "22px 44px",
          boxShadow: "0 18px 44px rgba(15, 2, 58, 0.45)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          border: `6px solid ${BIO.yellowCanary}`,
        }}
      >
        <span
          style={{
            fontFamily: MICRO_FONTS.display,
            fontSize: 122,
            fontWeight: 900,
            lineHeight: 0.95,
            color: BIO.yellowCanary,
          }}
        >
          90%
        </span>
        <span
          style={{
            fontFamily: MICRO_FONTS.display,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: "0.09em",
            color: BIO.white,
            marginTop: 8,
          }}
        >
          NO INTESTINO
        </span>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Beat 3 (760..1110): Immune Cell Alarm to Mini Brain                        */
/* -------------------------------------------------------------------------- */
const ImmuneAlarmBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bacSwim = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  const alarmActive = frame > 60;
  const bacX = interpolate(bacSwim, [0, 1], [120, 520]) + Math.sin(frame * 0.14) * 18;
  const bacY = 530 + Math.cos(frame * 0.11) * 16;
  const wave1 = Math.sin(frame * 0.28) * 24;
  const wave2 = Math.cos(frame * 0.26) * 22;

  const cellBounce = alarmActive ? Math.sin((frame - 60) * 0.22) * 10 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#21058A", overflow: "hidden" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Ambient background microbes & bokeh */}
        {[
          [160, 290, 26],
          [320, 770, 22],
          [690, 820, 30],
          [810, 240, 24],
          [240, 620, 18],
          [750, 410, 20],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#310EB0" opacity={0.8} />
        ))}

        <SpikyMicrobe x={210} y={245} radius={44} color="#4A2CE0" spikeColor="#3318B5" spikes={7} bobPhase={0.8} />
        <SpikyMicrobe x={160} y={810} radius={46} color="#4A2CE0" spikeColor="#3318B5" spikes={7} bobPhase={2.2} />
        <CapsuleMicrobe x={600} y={220} w={62} h={108} rotation={88} color="#4628D8" shadeColor="#2C14A6" hasFlagella bobPhase={1.5} />
        <CapsuleMicrobe x={560} y={845} w={60} h={104} rotation={88} color="#4628D8" shadeColor="#2C14A6" hasFlagella bobPhase={3.1} />

        {/* Glowing Cyan Alarm Rings radiating from Immune Cell */}
        {alarmActive &&
          [0, 1, 2].map((i) => {
            const p = ((frame - 60) * 0.024 + i * 0.33) % 1;
            const r = interpolate(p, [0, 1], [180, 680]);
            const op = interpolate(p, [0, 0.2, 1], [0, 0.72, 0]);
            return (
              <circle
                key={i}
                cx={1340}
                cy={520}
                r={r}
                fill="none"
                stroke="#32EEFF"
                strokeWidth={12}
                opacity={op}
              />
            );
          })}

        {/* Signal beam shooting up to Mini Brain Icon in upper center */}
        {alarmActive && (
          <g>
            <path
              d="M 1120 340 Q 980 230 925 185"
              fill="none"
              stroke={BIO.cyanSky}
              strokeWidth={10}
              strokeDasharray="18 16"
              strokeDashoffset={-frame * 5}
              strokeLinecap="round"
            />
            {[0, 1, 2].map((idx) => {
              const t = ((frame - 60) * 0.03 + idx * 0.33) % 1;
              const px = interpolate(t, [0, 1], [1120, 925]);
              const py = interpolate(t, [0, 1], [340, 185]) - Math.sin(t * Math.PI) * 35;
              return <circle key={idx} cx={px} cy={py} r={11} fill={BIO.yellowCanary} />;
            })}
          </g>
        )}

        {/* Mini Cute Pink Brain Alert Icon */}
        <g transform={`translate(880, 150) scale(${alarmActive ? 1 + Math.sin(frame * 0.25) * 0.06 : 0.88})`}>
          <circle r={92} fill="#3610B8" />
          <circle r={76} fill="#4B1FE0" opacity={alarmActive ? 0.9 : 0.4} />
          {/* Mini folded brain */}
          <rect x={-52} y={-34} width={104} height={68} rx={34} fill="#FF4F8B" />
          <rect x={-46} y={-20} width={52} height={20} rx={10} fill="#E02568" />
          <rect x={-8} y={4} width={54} height={18} rx={9} fill="#E02568" />
          <rect x={-34} y={-26} width={22} height={8} rx={4} fill={BIO.white} opacity={0.9} />
          <circle cx={-16} cy={-2} r={5.5} fill={BIO.ink} />
          <circle cx={16} cy={-2} r={5.5} fill={BIO.ink} />
          <circle cx={0} cy={12} r={6} fill={BIO.ink} />
          {/* Exclamation alert sparks */}
          {alarmActive && (
            <g>
              <line x1={0} y1={-105} x2={0} y2={-130} stroke={BIO.yellowCanary} strokeWidth={9} strokeLinecap="round" />
              <line x1={-66} y1={-84} x2={-86} y2={-102} stroke={BIO.cyanSky} strokeWidth={9} strokeLinecap="round" />
              <line x1={66} y1={-84} x2={86} y2={-102} stroke={BIO.cyanSky} strokeWidth={9} strokeLinecap="round" />
            </g>
          )}
        </g>

        {/* Hero Glowing Magenta Capsule Bacteria with waving golden flagella (frame_018) */}
        <g transform={`translate(${bacX}, ${bacY}) rotate(14)`}>
          {/* Waving golden-orange & hot-pink flagella */}
          <path
            d={`M -140 -42 Q ${-220} ${-95 + wave1} ${-300} ${-48 - wave2}`}
            fill="none"
            stroke="#FF9526"
            strokeWidth={12}
            strokeLinecap="round"
          />
          <path
            d={`M -142 2 Q ${-230} ${30 - wave2} ${-310} ${-10 + wave1}`}
            fill="none"
            stroke="#FF9526"
            strokeWidth={12}
            strokeLinecap="round"
          />
          <path
            d={`M -128 -68 Q ${-190} ${-130 - wave1} ${-260} ${-102 + wave2}`}
            fill="none"
            stroke="#E82583"
            strokeWidth={11}
            strokeLinecap="round"
          />
          <path
            d={`M -128 52 Q ${-200} ${118 + wave2} ${-275} ${78 - wave1}`}
            fill="none"
            stroke="#E82583"
            strokeWidth={11}
            strokeLinecap="round"
          />

          {/* Main bright magenta capsule body */}
          <rect x={-165} y={-92} width={330} height={184} rx={84} fill="#E01CF0" />
          {/* Shading bottom edge */}
          <rect x={-165} y={24} width={330} height={68} rx={40} fill="#B812CC" opacity={0.45} />
          {/* Spots on capsule */}
          {[
            [-105, -36], [-42, -40], [18, -36],
            [-105, 34], [-42, 38], [18, 34],
          ].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={19} fill="#B812CC" opacity={0.75} />
          ))}
          {/* White glossy pill highlight */}
          <rect x={-30} y={-72} width={58} height={14} rx={7} fill={BIO.white} />
          {/* Cute pale-pink face visor panel at front */}
          <rect x={68} y={-58} width={72} height={116} rx={36} fill="#FFB8F0" />
          {/* Expressive sideways cute eyes + smiling mouth */}
          <circle cx={106} cy={-26} r={12} fill={BIO.ink} />
          <circle cx={106} cy={14} r={12} fill={BIO.ink} />
          <rect x={88} y={32} width={28} height={10} rx={5} fill={BIO.ink} />
          <circle cx={102} cy={44} r={7} fill="#FF4A8D" />
        </g>

        {/* Huge Pale-Cyan Immune Cell on right (frame_018) */}
        <g transform={`translate(1430, ${530 + cellBounce})`}>
          {/* Perimeter darker-cyan bumps */}
          {[
            [-430, -250, 92], [-465, 10, 94], [-380, 290, 98],
            [-190, -430, 98], [180, -425, 96], [390, 210, 94],
          ].map(([bx, by, br], i) => (
            <circle key={i} cx={bx} cy={by} r={br} fill="#14B5E6" />
          ))}
          {/* Giant smooth pale-cyan body */}
          <rect x={-425} y={-445} width={860} height={910} rx={360} fill="#BCFDFF" />
          {/* Soft translucent cyan internal bubbles */}
          <circle cx={-120} cy={315} r={88} fill="#7CF0FF" opacity={0.75} />
          <circle cx={290} cy={365} r={96} fill="#7CF0FF" opacity={0.75} />
          <circle cx={-260} cy={-400} r={82} fill="#7CF0FF" opacity={0.75} />
          <circle cx={185} cy={-405} r={82} fill="#7CF0FF" opacity={0.75} />
          {/* Thick signature white curved specular highlight */}
          <path
            d="M -365 80 C -360 -130 -325 -260 -240 -355"
            fill="none"
            stroke={BIO.white}
            strokeWidth={46}
            strokeLinecap="round"
          />
          {/* Light-cyan brow bar */}
          <rect
            x={-165}
            y={-210}
            width={410}
            height={58}
            rx={29}
            fill="#7CEFFF"
            transform="rotate(-11 40 -180)"
          />
          {/* Big wide surprised navy eyes */}
          <circle cx={-45} cy={-60} r={58} fill={BIO.ink} />
          <circle cx={210} cy={-105} r={62} fill={BIO.ink} />
          {/* Cute vertical alarmed "O" mouth */}
          <rect
            x={72}
            y={-52}
            width={48}
            height={118}
            rx={24}
            fill={BIO.ink}
            transform="rotate(-11 96 6)"
          />
        </g>
      </svg>

      <KurzgesagtRibbonTag text="INTESTINO" bg={BIO.magentaHot} top={50} left={54} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Beat 4 (1110..1380): Sunny Yellow Girl Happily Holding a Layered Burger    */
/* -------------------------------------------------------------------------- */
const GirlWithBurgerBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 115 },
  });

  const headBob = Math.sin(frame * 0.1) * 10;
  const burgerBob = Math.sin(frame * 0.14 + 0.6) * 14;
  const mouthOpen = 1 + Math.sin(frame * 0.14) * 0.08;

  return (
    <AbsoluteFill style={{ backgroundColor: BIO.yellowCanary, overflow: "hidden" }}>
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ transform: `scale(${interpolate(pop, [0, 1], [0.9, 1])})` }}
      >
        {/* Subtle warm golden sun burst behind girl */}
        <circle cx={980} cy={520} r={520} fill="#FFD500" opacity={0.55} />
        <circle cx={980} cy={520} r={390} fill="#FFCA00" opacity={0.4} />

        {/* Playful sparkles */}
        {[
          [260, 220], [1640, 240], [1560, 620], [210, 560],
        ].map(([sx, sy], i) => {
          const s = 0.7 + Math.sin(frame * 0.15 + i * 1.5) * 0.3;
          return (
            <g key={i} transform={`translate(${sx}, ${sy}) scale(${s})`}>
              <rect x={-6} y={-22} width={12} height={44} rx={6} fill={BIO.white} />
              <rect x={-22} y={-6} width={44} height={12} rx={6} fill={BIO.white} />
            </g>
          );
        })}

        {/* Girl Portrait (matching frame_019, lifted cleanly above bottom 120px) */}
        <g transform={`translate(990, ${495 + headBob})`}>
          {/* Back deep-indigo curly hair volume */}
          <circle cx={-340} cy={220} r={210} fill="#2A0B78" />
          <circle cx={380} cy={240} r={220} fill="#2A0B78" />
          <circle cx={420} cy={70} r={140} fill="#2A0B78" />

          {/* Neck */}
          <rect x={-135} y={240} width={270} height={190} rx={55} fill="#E63B59" />
          <ellipse cx={0} cy={280} rx={135} ry={58} fill="#CC2947" opacity={0.45} />

          {/* Upper wavy deep-purple hair */}
          <path
            d="M -450 85 C -470 -260 -230 -430 40 -425 C 310 -420 455 -220 440 45 C 495 100 500 180 420 210 L -430 180 Z"
            fill="#4318A8"
          />

          {/* Right ear */}
          <circle cx={345} cy={100} r={66} fill="#EC4763" />
          <circle cx={348} cy={102} r={28} fill="#C7264A" />

          {/* Face base */}
          <circle cx={-10} cy={18} r={345} fill="#F75E78" />
          {/* Soft crescent shadow on lower-right of face */}
          <path
            d="M 275 -130 A 345 345 0 0 1 -215 290 A 315 315 0 0 0 275 -130 Z"
            fill="#DF3F5D"
            opacity={0.75}
          />

          {/* Hair bangs sweeping across forehead */}
          <path
            d="M -365 -20 C -260 -15 -180 -105 -115 -190 C -10 -70 145 -25 320 40 C 370 60 445 20 425 -90 C 370 -285 200 -400 10 -395 C -230 -390 -395 -225 -365 -20 Z"
            fill="#4318A8"
          />

          {/* Cute Eyebrows */}
          <rect x={-215} y={-100} width={78} height={26} rx={13} fill="#BF244A" transform="rotate(-6 -176 -87)" />
          <rect x={68} y={-88} width={78} height={26} rx={13} fill="#BF244A" transform="rotate(6 107 -75)" />

          {/* Big rosy cheeks */}
          <circle cx={-230} cy={38} r={54} fill="#DE3558" opacity={0.72} />
          <circle cx={155} cy={48} r={54} fill="#DE3558" opacity={0.72} />

          {/* Big excited navy eyes */}
          <circle cx={-155} cy={-10} r={38} fill={BIO.ink} />
          <circle cx={105} cy={-2} r={38} fill={BIO.ink} />
          <circle cx={-166} cy={-22} r={10} fill={BIO.white} opacity={0.9} />
          <circle cx={94} cy={-14} r={10} fill={BIO.white} opacity={0.9} />

          {/* Wide happy mouth with single iconic white tooth */}
          <g transform={`translate(-22, 80) scale(1, ${mouthOpen})`}>
            <rect x={-64} y={-82} width={128} height={192} rx={64} fill={BIO.ink} />
            <rect x={-24} y={-74} width={48} height={36} rx={16} fill={BIO.white} />
          </g>
        </g>

        {/* Adorable Layered Kurzgesagt Burger held in her pink hand (left-front) */}
        <g transform={`translate(505, ${660 + burgerBob}) rotate(${Math.sin(frame * 0.1) * 4})`}>
          {/* Back thumb */}
          <ellipse cx={-155} cy={45} rx={62} ry={82} transform="rotate(-24 -155 45)" fill="#FF4F8B" />

          {/* Bottom golden bun */}
          <rect x={-165} y={76} width={330} height={66} rx={30} fill="#F29F05" />
          <rect x={-158} y={108} width={316} height={30} rx={15} fill="#CC7700" opacity={0.45} />

          {/* Juicy brown patty */}
          <rect x={-172} y={14} width={344} height={68} rx={34} fill="#8C4842" />
          <rect x={-164} y={48} width={328} height={28} rx={14} fill="#662E2A" opacity={0.55} />

          {/* Lettuce & tomato layer */}
          <rect x={-166} y={-14} width={155} height={32} rx={16} fill="#E61E5A" />
          <rect x={-20} y={-14} width={186} height={32} rx={16} fill="#14DFB8" />
          <rect x={-145} y={-8} width={28} height={20} rx={6} fill={BIO.white} opacity={0.85} />

          {/* Melted sunny-yellow cheese triangle */}
          <path d="M -68 6 L 94 6 L 26 76 Q 12 88 -4 76 Z" fill={BIO.yellowCanary} />

          {/* Top sesame bun */}
          <path
            d="M -165 -14 L 165 -14 C 165 -112 105 -146 0 -146 C -105 -146 -165 -112 -165 -14 Z"
            fill="#F5A105"
          />
          <rect x={-165} y={-32} width={330} height={20} rx={10} fill="#D47E00" opacity={0.45} />
          {/* Crisp white specular pill & sesame seeds */}
          <circle cx={-105} cy={-86} r={24} fill={BIO.white} />
          <circle cx={38} cy={-110} r={9} fill="#FFE8A3" />
          <circle cx={88} cy={-86} r={9} fill="#FFE8A3" />
          <circle cx={126} cy={-56} r={8} fill="#FFE8A3" />

          {/* Front cute pink hand gripping burger */}
          <ellipse cx={-75} cy={148} rx={105} ry={115} transform="rotate(-10 -75 148)" fill="#FF4F8B" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Beat 5 (1380..1740): Iconic Cute Pink Brain + Wind-Up Key + Visor Microbe  */
/* -------------------------------------------------------------------------- */
const CutePinkBrainBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const brainPop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  const brainBob = Math.sin(frame * 0.08) * 14;
  const brainTilt = Math.sin(frame * 0.06) * 2.6;
  const keySpinScaleY = Math.cos(frame * 0.16);
  const keyTick = Math.sin(frame * 0.32) * 3;

  return (
    <AbsoluteFill style={{ backgroundColor: BIO.purpleBright, overflow: "hidden" }}>
      <MicroConfettiBg
        seed={55}
        count={42}
        colors={["#8B5CF6", "#A78BFA", "#FFE100", "#16E8B5", "#FF7EB3"]}
        opacity={0.45}
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Soft concentric violet halos */}
        <circle cx={960} cy={490} r={440} fill="#7B46FF" opacity={0.55} />
        <circle cx={960} cy={490} r={325} fill="#8958FF" opacity={0.45} />

        {/* Entire Hero Brain Assembly */}
        <g transform={`translate(960, ${500 + brainBob}) scale(${brainPop}) rotate(${brainTilt})`}>
          {/* Winding purple brain stem & base cerebellum */}
          <path
            d="M -60 220 C -90 340 95 310 110 430"
            fill="none"
            stroke="#590DA8"
            strokeWidth={76}
            strokeLinecap="round"
          />
          <ellipse cx={-75} cy={235} rx={120} ry={66} fill="#7D12E8" />
          <ellipse cx={-150} cy={205} rx={78} ry={50} fill="#7D12E8" />

          {/* Rotating Mint-Green Wind-Up Key sticking out left side (frame_020) */}
          <g transform={`translate(-415, 45) rotate(${-10 + keyTick})`}>
            {/* Key shaft */}
            <rect x={-18} y={-24} width={96} height={48} rx={18} fill="#0BC296" />
            {/* Turning key wing */}
            <g transform={`translate(-30, 0) scale(1, ${0.32 + Math.abs(keySpinScaleY) * 0.68})`}>
              <rect x={-32} y={-110} width={64} height={220} rx={32} fill={BIO.mintElectric} />
              <rect x={-18} y={-90} width={16} height={58} rx={8} fill={BIO.white} opacity={0.8} />
              <circle cx={0} cy={-62} r={14} fill="#0A7A68" />
              <circle cx={0} cy={62} r={14} fill="#0A7A68" />
            </g>
            {/* Center hub */}
            <rect x={-52} y={-24} width={54} height={48} rx={22} fill="#1DF5C3" />
            <circle cx={-28} cy={0} r={12} fill={BIO.ink} />
            <circle cx={-32} cy={-4} r={4} fill={BIO.white} />
          </g>

          {/* Cheerful Yellow Visor-Microbe perched happily on top-right! */}
          <g transform={`translate(285, -245) rotate(${36 + Math.sin(frame * 0.12) * 5})`}>
            <CapsuleMicrobe
              x={0}
              y={0}
              w={128}
              h={235}
              color={BIO.yellowCanary}
              shadeColor="#F09C00"
              hasFlagella={false}
              hasVisor
              bobPhase={0.4}
            />
          </g>

          {/* ICONIC CUTE PINK BRAIN built from glossy rounded folded coral-pink lobes */}
          <g transform="rotate(-7)">
            {/* Deep rose backing mass */}
            <rect x={-365} y={-225} width={730} height={425} rx={210} fill="#D1175B" />

            {/* Upper-left folded gyrus */}
            <path
              d="M -290 -135 L -115 -135 A 48 48 0 0 1 -115 -39 L -290 -39"
              fill="none"
              stroke="#FF4F89"
              strokeWidth={94}
              strokeLinecap="round"
            />
            <path
              d="M -285 -112 L -115 -112"
              fill="none"
              stroke="#D91E63"
              strokeWidth={18}
              strokeLinecap="round"
            />

            {/* Upper-right folded gyrus */}
            <path
              d="M -15 -162 L 220 -162 A 48 48 0 0 1 220 -66 L 10 -66"
              fill="none"
              stroke="#FF4F89"
              strokeWidth={94}
              strokeLinecap="round"
            />

            {/* Middle sweeping fold */}
            <path
              d="M -320 12 L 265 12 A 54 54 0 0 1 265 120 L -25 120"
              fill="none"
              stroke="#FF568F"
              strokeWidth={102}
              strokeLinecap="round"
            />

            {/* Lower-left U-fold */}
            <path
              d="M -240 165 L -40 165 A 48 48 0 0 0 -40 69 L -185 69"
              fill="none"
              stroke="#FF5C94"
              strokeWidth={96}
              strokeLinecap="round"
            />

            {/* Lower-right curved lobe */}
            <path
              d="M 45 162 L 195 162 A 46 46 0 0 0 240 116"
              fill="none"
              stroke="#FF5C94"
              strokeWidth={92}
              strokeLinecap="round"
            />

            {/* Fold shadow accents for plump 3D Kurzgesagt depth */}
            <path
              d="M -275 -39 L -95 -39 M 15 -66 L 205 -66 M -210 118 L -35 118 M 60 118 L 210 118"
              fill="none"
              stroke="#C91659"
              strokeWidth={16}
              strokeLinecap="round"
              opacity={0.75}
            />

            {/* Crisp white rounded specular highlight pills (frame_020!) */}
            <rect x={-230} y={-194} width={96} height={24} rx={12} fill={BIO.white} />
            <rect x={115} y={-198} width={92} height={24} rx={12} fill={BIO.white} />
            <rect x={215} y={-105} width={76} height={22} rx={11} fill={BIO.white} />
            <rect x={-315} y={-6} width={76} height={22} rx={11} fill={BIO.white} />
            <rect x={-235} y={168} width={145} height={24} rx={12} fill={BIO.white} />
            <path
              d="M 225 60 A 56 56 0 0 1 178 106"
              fill="none"
              stroke={BIO.white}
              strokeWidth={22}
              strokeLinecap="round"
            />
            <path
              d="M 155 130 A 52 52 0 0 1 112 184"
              fill="none"
              stroke={BIO.white}
              strokeWidth={22}
              strokeLinecap="round"
            />

            {/* Big Adorable Brain Face */}
            <rect x={-162} y={-140} width={58} height={22} rx={11} fill={BIO.ink} />
            <rect x={114} y={-136} width={58} height={22} rx={11} fill={BIO.ink} />
            <circle cx={-122} cy={-38} r={46} fill={BIO.ink} />
            <circle cx={146} cy={-36} r={46} fill={BIO.ink} />
            <g transform="translate(12, 16)">
              <rect x={-64} y={-66} width={128} height={138} rx={56} fill={BIO.ink} />
              <rect x={-28} y={-44} width={56} height={32} rx={14} fill={BIO.white} />
            </g>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 05 Root Composition (1740 frames)                                    */
/* -------------------------------------------------------------------------- */
export const Scene05GutBrainSerotonin: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={340}>
        <IntestineTunnelBeat />
      </Sequence>
      <Sequence from={340} durationInFrames={420}>
        <SerotoninSplitBeat />
      </Sequence>
      <Sequence from={760} durationInFrames={350}>
        <ImmuneAlarmBeat />
      </Sequence>
      <Sequence from={1110} durationInFrames={270}>
        <GirlWithBurgerBeat />
      </Sequence>
      <Sequence from={1380} durationInFrames={360}>
        <CutePinkBrainBeat />
      </Sequence>
    </AbsoluteFill>
  );
};

export default Scene05GutBrainSerotonin;
