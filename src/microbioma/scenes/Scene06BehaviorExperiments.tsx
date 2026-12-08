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
  CuteBaby,
  KurzgesagtRibbonTag,
  MicroConfettiBg,
} from "../components/MicrobeKit";

/* -------------------------------------------------------------------------- */
/* Beat 1 (0..350): Lab Mice & Depression Cage (frame_021)                    */
/* -------------------------------------------------------------------------- */
const LabMiceDepressionBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 115 },
  });

  // Left mouse stays playful and bouncy
  const leftHop = Math.abs(Math.sin(frame * 0.14)) * 22;
  const leftTilt = Math.sin(frame * 0.14) * 5;

  // Right mouse transitions from curious to droopy/anxious as dark cloud grows
  const gloomProgress = interpolate(frame, [75, 190], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightDroopY = gloomProgress * 22 + Math.sin(frame * 0.06) * 4;
  const cloudDrift = Math.sin(frame * 0.08) * 14;

  return (
    <AbsoluteFill style={{ backgroundColor: "#6B33FA", overflow: "hidden" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Subtle purple Scientist peeking in background with big round glasses (frame_021) */}
        <g transform={`translate(665, ${325 + Math.sin(frame * 0.04) * 8})`} opacity={0.95}>
          {/* Head & hair silhouette */}
          <ellipse cx={-60} cy={-35} rx={420} ry={400} fill="#4611B8" />
          <ellipse cx={25} cy={30} rx={340} ry={345} fill="#8105DB" />
          {/* Concerned eyebrows */}
          <rect x={-165} y={-145} width={115} height={36} rx={18} fill="#5007A8" transform="rotate(-16 -107 -127)" />
          <rect x={165} y={-145} width={115} height={36} rx={18} fill="#5007A8" transform="rotate(16 222 -127)" />
          {/* Glasses temple strap */}
          <rect x={-410} y={24} width={220} height={40} rx={16} fill="#6F44F5" transform="rotate(8 -300 44)" />
          {/* Left lens */}
          <circle cx={-85} cy={62} r={142} fill="#6F44F5" />
          <circle cx={-85} cy={62} r={106} fill="#8E19E8" />
          <circle cx={-85} cy={62} r={74} fill="#18223C" />
          {/* Right lens */}
          <circle cx={225} cy={62} r={142} fill="#6F44F5" />
          <circle cx={225} cy={62} r={106} fill="#8E19E8" />
          <circle cx={225} cy={62} r={74} fill="#18223C" />
          {/* Nose bridge */}
          <rect x={35} y={40} width={70} height={38} rx={18} fill="#6F44F5" />
        </g>

        {/* Vertical Deep Purple Lab Cage Bars */}
        {[175, 470, 775, 1085, 1385, 1685].map((bx, i) => (
          <g key={i}>
            <rect x={bx} y={0} width={68} height={830} fill="#250670" />
            <rect x={bx + 50} y={0} width={18} height={830} fill="#4616BA" opacity={0.75} />
          </g>
        ))}

        {/* Warm orange & coral undulating lab bedding mounds (elevated above bottom 120px) */}
        <path
          d="M 0 745 Q 250 660 490 735 T 960 725 T 1450 715 T 1920 735 L 1920 1080 L 0 1080 Z"
          fill="#F59B38"
        />
        <path
          d="M 0 820 Q 220 740 460 885 Q 720 825 990 915 Q 1340 875 1620 805 Q 1780 760 1920 815 L 1920 1080 L 0 1080 Z"
          fill="#EE5B6B"
        />

        {/* LEFT PLAYFUL LAVENDER LAB MOUSE */}
        <g
          transform={`translate(${interpolate(intro, [0, 1], [320, 580])}, ${655 - leftHop}) rotate(${leftTilt})`}
        >
          {/* Ground shadow */}
          <ellipse cx={-40} cy={126 + leftHop * 0.7} rx={185} ry={34} fill="#D9761A" opacity={0.65} />
          {/* Curved pink tail */}
          <path
            d="M -185 88 Q -285 115 -340 60"
            fill="none"
            stroke="#EE4C7C"
            strokeWidth={24}
            strokeLinecap="round"
          />
          {/* Rounded mouse rump & body */}
          <path
            d="M -205 110 C -225 -15 -140 -95 -30 -110 L 140 -145 C 185 -150 220 -110 205 -60 L 160 110 Z"
            fill="#AE90F8"
          />
          {/* Body darker lower shade */}
          <path
            d="M -205 110 C -215 35 -155 -10 -70 20 C 10 50 95 45 155 110 Z"
            fill="#9572EE"
          />
          {/* Specular white pill on back */}
          <path
            d="M -150 22 C -145 -22 -125 -46 -102 -62"
            fill="none"
            stroke={BIO.white}
            strokeWidth={18}
            strokeLinecap="round"
          />
          {/* Back ear */}
          <circle cx={200} cy={-145} r={54} fill="#9372EB" />
          {/* Pointed geometric snout */}
          <path d="M 95 -125 L 345 -25 Q 368 -10 340 8 L 110 15 Z" fill="#C6B0FF" />
          <line x1={185} y1={-85} x2={265} y2={-48} stroke={BIO.white} strokeWidth={15} strokeLinecap="round" />
          {/* Glossy coral-red nose */}
          <circle cx={348} cy={-12} r={22} fill="#F24B6A" />
          <circle cx={354} cy={-18} r={7} fill={BIO.white} />
          {/* Cute whiskers/freckles */}
          <circle cx={255} cy={-12} r={6} fill="#9F80ED" />
          <circle cx={278} cy={-2} r={5} fill="#9F80ED" />
          {/* Front ear */}
          <circle cx={125} cy={-128} r={64} fill="#C6B0FF" />
          <circle cx={125} cy={-128} r={34} fill="#9B7BF0" />
          <path d="M 88 -164 A 48 48 0 0 1 138 -174" fill="none" stroke={BIO.white} strokeWidth={13} strokeLinecap="round" />
          {/* Bright curious eye */}
          <circle cx={186} cy={-44} r={26} fill={BIO.ink} />
          <circle cx={194} cy={-52} r={8} fill={BIO.white} />
          {/* Little tucked paws */}
          <path
            d="M 42 -24 C 40 48 115 62 178 44"
            fill="none"
            stroke="#BBA2FA"
            strokeWidth={50}
            strokeLinecap="round"
          />
          {/* Bottom flat feet */}
          <rect x={-215} y={95} width={355} height={42} rx={21} fill="#9472ED" />
        </g>

        {/* RIGHT ANXIOUS/DROOPY LAVENDER LAB MOUSE */}
        <g transform={`translate(${interpolate(intro, [0, 1], [1640, 1410])}, ${645 + rightDroopY})`}>
          {/* Ground shadow */}
          <ellipse cx={25} cy={135 - rightDroopY * 0.4} rx={175} ry={34} fill="#D9761A" opacity={0.65} />
          {/* Curved pink tail draping down */}
          <path
            d="M 165 65 C 245 95 250 165 185 215"
            fill="none"
            stroke="#EE4C7C"
            strokeWidth={24}
            strokeLinecap="round"
          />
          {/* Sitting hunched mouse body */}
          <ellipse cx={30} cy={15} rx={155} ry={130} fill="#9572EE" />
          <ellipse cx={12} cy={-45} rx={120} ry={125} fill="#AE90F8" />
          {/* Specular white pill on right back */}
          <path
            d="M 102 -85 C 138 -25 148 35 142 82"
            fill="none"
            stroke={BIO.white}
            strokeWidth={18}
            strokeLinecap="round"
          />
          {/* Pointed snout angled downward as gloom increases */}
          <g transform={`translate(-35, -135) rotate(${-10 - gloomProgress * 18})`}>
            <path d="M 35 -35 L -165 125 Q -185 142 -152 148 L 65 48 Z" fill="#C6B0FF" />
            <line x1={-60} y1={15} x2={-110} y2={68} stroke={BIO.white} strokeWidth={14} strokeLinecap="round" />
            {/* Nose */}
            <circle cx={-168} cy={134} r={21} fill="#F24B6A" />
            <circle cx={-174} cy={128} r={7} fill={BIO.white} />
            {/* Sad/droopy eye */}
            <circle cx={-22} cy={22} r={24} fill={BIO.ink} />
            <path
              d={`M -48 ${4 - gloomProgress * 8} L 4 ${14 - gloomProgress * 4}`}
              stroke="#7A56D6"
              strokeWidth={14}
              strokeLinecap="round"
            />
          </g>
          {/* Ears */}
          <circle cx={-75} cy={-215} r={54} fill="#9E7DF2" />
          <circle cx={12} cy={-232} r={66} fill="#C6B0FF" />
          <circle cx={12} cy={-232} r={34} fill="#9B7BF0" />
          <path d="M -20 -272 A 48 48 0 0 1 32 -278" fill="none" stroke={BIO.white} strokeWidth={13} strokeLinecap="round" />
          {/* Anxious paw covering cheek */}
          <path
            d="M 65 -110 C 90 -160 32 -185 6 -138 C -15 -102 25 -65 65 -90 Z"
            fill="#C6B0FF"
          />
          {/* Bottom feet */}
          <rect x={-145} y={102} width={340} height={42} rx={21} fill="#9472ED" />
          {/* Front curling tail tip */}
          <path
            d="M -112 125 C -70 155 -30 220 32 252"
            fill="none"
            stroke="#EE4C7C"
            strokeWidth={24}
            strokeLinecap="round"
          />

          {/* Moody Dark-Blue Anxiety Cloud Swirls floating above depressed mouse */}
          <g
            transform={`translate(${-25 + cloudDrift}, -365) scale(${gloomProgress})`}
            opacity={gloomProgress}
          >
            <circle cx={-75} cy={20} r={52} fill="#1B2A7A" />
            <circle cx={0} cy={-8} r={68} fill="#142061" />
            <circle cx={82} cy={18} r={50} fill="#1B2A7A" />
            <rect x={-82} y={16} width={168} height={54} rx={27} fill="#142061" />
            {/* Swirl lines inside cloud */}
            <path
              d="M -36 10 C -36 -18 14 -24 22 4 C 28 24 -8 34 -14 14"
              fill="none"
              stroke="#4C73FF"
              strokeWidth={9}
              strokeLinecap="round"
            />
            <path
              d="M 42 18 C 52 0 78 2 74 22"
              fill="none"
              stroke="#4C73FF"
              strokeWidth={8}
              strokeLinecap="round"
            />
            {/* Tiny animated raindrop/mood drops */}
            {[0, 1, 2].map((d) => {
              const dropY = ((frame * 3.2 + d * 28) % 80);
              const dropOp = interpolate(dropY, [0, 18, 65, 80], [0, 0.9, 0.9, 0]);
              return (
                <rect
                  key={d}
                  x={-55 + d * 55}
                  y={76 + dropY}
                  width={10}
                  height={24}
                  rx={5}
                  fill="#4C73FF"
                  opacity={dropOp}
                />
              );
            })}
          </g>
        </g>
      </svg>

      <KurzgesagtRibbonTag text="DEPRESSÃO & ANSIEDADE" bg="#250670" top={46} left={54} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Beat 2 (350..690): 2017 Intelligence & Babies Split-Screen (frame_022)     */
/* -------------------------------------------------------------------------- */
const BabiesIntelligenceBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const popLeft = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const popRight = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14, stiffness: 120 } });
  const iconsPop = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 12, stiffness: 135 } });

  const gearRot = frame * 1.8;
  const bulbGlow = 0.85 + Math.sin(frame * 0.18) * 0.15;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Left half: Electric Mint-Green (#10F0B8) */}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 960, backgroundColor: "#10F0B8" }} />
      {/* Right half: Electric Sky-Blue (#2EB8FF) */}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 960, width: 960, backgroundColor: "#2EB8FF" }} />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {/* Decorative top arch curves matching frame_022 */}
        <path d="M 0 0 L 455 0 A 185 185 0 0 1 270 185 L 0 185 Z" fill="#0BDCA7" />
        <path d="M 505 0 L 960 0 L 960 185 L 690 185 A 185 185 0 0 1 505 0 Z" fill="#0BDCA7" />

        <path d="M 960 0 L 1415 0 A 185 185 0 0 1 1230 185 L 960 185 Z" fill="#1AA2F0" />
        <path d="M 1465 0 L 1920 0 L 1920 185 L 1650 185 A 185 185 0 0 1 1465 0 Z" fill="#1AA2F0" />

        {/* Soft pill cushions beneath each baby */}
        <rect x={235} y={665} width={490} height={150} rx={75} fill="#08BA93" opacity={0.85} />
        <rect x={1195} y={665} width={490} height={150} rx={75} fill="#148CD6" opacity={0.85} />

        {/* LEFT HALF: Pink Baby + Floating Lightbulb, Speech & Motor Icons */}
        <g transform={`translate(480, 560) scale(${popLeft}) translate(-480, -560)`}>
          <CuteBaby x={480} y={575} scale={2.45} variant="pink" rotation={-18} />
        </g>

        {/* Floating Bright Lightbulb Icon (Intelligence) */}
        <g transform={`translate(215, ${315 + Math.sin(frame * 0.1) * 12}) scale(${iconsPop})`}>
          <circle r={72} fill={BIO.yellowCanary} opacity={0.28 * bulbGlow} />
          <circle r={48} fill={BIO.yellowCanary} />
          <rect x={-22} y={32} width={44} height={24} rx={10} fill="#FF9800" />
          <rect x={-15} y={54} width={30} height={14} rx={7} fill="#4318A8" />
          <path d="M -24 -12 A 28 28 0 0 1 -4 -30" fill="none" stroke={BIO.white} strokeWidth={8} strokeLinecap="round" />
          {/* Light rays */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1={Math.cos((deg * Math.PI) / 180) * 58}
              y1={Math.sin((deg * Math.PI) / 180) * 58}
              x2={Math.cos((deg * Math.PI) / 180) * 74}
              y2={Math.sin((deg * Math.PI) / 180) * 74}
              stroke={BIO.white}
              strokeWidth={7}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Floating Speech Bubble Icon (Linguística) */}
        <g transform={`translate(765, ${295 + Math.cos(frame * 0.11) * 11}) scale(${iconsPop})`}>
          <rect x={-72} y={-46} width={144} height={92} rx={36} fill={BIO.white} />
          <polygon points="-32,42 -58,72 -4,44" fill={BIO.white} />
          <circle cx={-32} cy={0} r={11} fill={BIO.magentaHot} />
          <circle cx={0} cy={0} r={11} fill={BIO.purpleBright} />
          <circle cx={32} cy={0} r={11} fill={BIO.mintDeep} />
        </g>

        {/* Floating Motor Skill Gear Icon (Motora) */}
        <g transform={`translate(780, ${690 + Math.sin(frame * 0.09 + 1.2) * 10}) scale(${iconsPop})`}>
          <g transform={`rotate(${gearRot})`}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect
                key={deg}
                x={-11}
                y={-56}
                width={22}
                height={112}
                rx={8}
                fill={BIO.purpleBright}
                transform={`rotate(${deg})`}
              />
            ))}
            <circle r={42} fill={BIO.purpleBright} />
            <circle r={20} fill="#10F0B8" />
          </g>
        </g>

        {/* RIGHT HALF: Blue Baby */}
        <g transform={`translate(1440, 560) scale(${popRight}) translate(-1440, -560)`}>
          <CuteBaby x={1440} y={575} scale={2.45} variant="blue" rotation={14} />
        </g>

        {/* Subtle comparison indicator icons on right side */}
        <g transform={`translate(1690, ${315 + Math.cos(frame * 0.09) * 10}) scale(${iconsPop})`} opacity={0.85}>
          <circle r={42} fill="#148CD6" />
          <rect x={-16} y={-5} width={32} height={10} rx={5} fill={BIO.cyanIce} />
        </g>

        {/* Clean subtle vertical center seam */}
        <line x1={960} y1={0} x2={960} y2={1080} stroke="rgba(255,255,255,0.35)" strokeWidth={6} />
      </svg>

      {/* Top-Center Study Pill Badge */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: "50%",
          transform: `translateX(-50%) scale(${popLeft})`,
          backgroundColor: BIO.purpleDeep,
          borderRadius: 999,
          padding: "16px 46px",
          boxShadow: "0 14px 36px rgba(15, 10, 55, 0.35)",
          border: `5px solid ${BIO.yellowCanary}`,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <span
          style={{
            fontFamily: MICRO_FONTS.display,
            fontSize: 36,
            fontWeight: 900,
            letterSpacing: "0.08em",
            color: BIO.yellowCanary,
          }}
        >
          2017 • INTELIGÊNCIA
        </span>
      </div>

      {/* Bottom skill tags cleanly above bottom 120px */}
      <div
        style={{
          position: "absolute",
          top: 845,
          left: 140,
          transform: `scale(${iconsPop})`,
          display: "flex",
          gap: 18,
        }}
      >
        {["MOTORA", "LINGUÍSTICA"].map((label) => (
          <div
            key={label}
            style={{
              backgroundColor: BIO.purpleDeep,
              color: BIO.white,
              fontFamily: MICRO_FONTS.display,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "0.08em",
              padding: "10px 26px",
              borderRadius: 999,
            }}
          >
            {label}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Beat 3 (690..1020): Hypnotic Spiral-Eyed Girl + Fruit Flies + Food Bubbles */
/* -------------------------------------------------------------------------- */
const HypnoticSpiralEye: React.FC<{ cx: number; cy: number; spin: number }> = ({
  cx,
  cy,
  spin,
}) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <circle r={92} fill="#7B3BFF" />
    <g transform={`rotate(${spin})`}>
      <path
        d="M 0 0 C 12 -14 34 -6 30 14 C 24 44 -20 52 -42 26 C -68 -6 -52 -62 -8 -74 C 46 -88 86 -34 78 24 C 72 64 34 86 -10 82"
        fill="none"
        stroke={BIO.white}
        strokeWidth={22}
        strokeLinecap="round"
      />
      <path
        d="M 0 0 C -8 10 -22 4 -18 -10 C -12 -28 16 -34 28 -16 C 44 6 32 42 4 50 C -30 60 -58 24 -52 -14"
        fill="none"
        stroke={BIO.ink}
        strokeWidth={11}
        strokeLinecap="round"
        opacity={0.75}
      />
    </g>
  </g>
);

const FruitFly: React.FC<{ x: number; y: number; flip?: boolean; frame: number; phase: number }> = ({
  x,
  y,
  flip = false,
  frame,
  phase,
}) => {
  const wingFlap = Math.sin(frame * 1.15 + phase) * 24;
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -1 : 1}, 1)`}>
      {/* Fluttering translucent cyan-white wings */}
      <ellipse
        cx={-10}
        cy={-28}
        rx={28}
        ry={14}
        fill={BIO.cyanIce}
        opacity={0.78}
        transform={`rotate(${-30 + wingFlap} -10 -28)`}
      />
      <ellipse
        cx={10}
        cy={-24}
        rx={26}
        ry={12}
        fill={BIO.white}
        opacity={0.72}
        transform={`rotate(${-15 - wingFlap} 10 -24)`}
      />
      {/* Striped plump body */}
      <ellipse cx={-6} cy={4} rx={28} ry={18} fill={BIO.yellowGold} />
      <rect x={-20} y={-12} width={8} height={32} rx={4} fill={BIO.ink} />
      <rect x={-4} y={-14} width={8} height={36} rx={4} fill={BIO.ink} />
      {/* Head + bright coral-red fruit fly eyes */}
      <circle cx={24} cy={-2} r={16} fill={BIO.ink} />
      <circle cx={29} cy={-6} r={10} fill="#FF3B5C" />
      <circle cx={32} cy={-9} r={3.5} fill={BIO.white} />
    </g>
  );
};

const HypnoticCravingsBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const headSway = Math.sin(frame * 0.07) * 8;
  const spiralSpin = frame * 7.5;

  // Orbiting food bubbles
  const foodBubbles = [
    { angleOffset: 0.2, rx: 690, ry: 270, type: "pizza" },
    { angleOffset: 1.8, rx: 670, ry: 280, type: "burger" },
    { angleOffset: 3.3, rx: 700, ry: 265, type: "donut" },
    { angleOffset: 4.9, rx: 660, ry: 275, type: "apple" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: BIO.purpleBright, overflow: "hidden" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Hypnotic pulsing concentric background waves */}
        {[0, 1, 2, 3].map((i) => {
          const p = ((frame * 0.015 + i * 0.25) % 1);
          const r = interpolate(p, [0, 1], [220, 960]);
          const op = interpolate(p, [0, 0.25, 1], [0, 0.22, 0]);
          return (
            <circle key={i} cx={960} cy={510} r={r} fill="none" stroke="#9B6BFF" strokeWidth={18} opacity={op} />
          );
        })}

        {/* Adorable Purple-Haired Girl with Spinning Hypnotic Spiral Eyes (frame_023) */}
        <g transform={`translate(960, ${535 + headSway}) scale(${interpolate(pop, [0, 1], [0.88, 1])})`}>
          {/* Back wavy hair curls */}
          <circle cx={-340} cy={230} r={195} fill="#2A0B78" />
          <circle cx={365} cy={240} r={205} fill="#2A0B78" />
          <circle cx={380} cy={95} r={130} fill="#2A0B78" />

          {/* Neck */}
          <rect x={-135} y={240} width={270} height={175} rx={52} fill="#E63B59" />

          {/* Upper purple hair silhouette */}
          <path
            d="M -425 70 C -440 -270 -200 -420 20 -415 C 265 -410 415 -220 405 30 C 460 80 460 150 385 180 L -405 160 Z"
            fill="#4318A8"
          />

          {/* Ears */}
          <circle cx={-320} cy={88} r={54} fill="#EC4763" />
          <circle cx={325} cy={94} r={62} fill="#EC4763" />
          <circle cx={328} cy={96} r={26} fill="#C7264A" />

          {/* Face circle */}
          <circle cx={-10} cy={22} r={332} fill="#F75E78" />
          {/* Lower-right face shadow crescent */}
          <path
            d="M 268 -120 A 332 332 0 0 1 -205 280 A 300 300 0 0 0 268 -120 Z"
            fill="#DF3F5D"
            opacity={0.78}
          />

          {/* Sweeping hair bangs */}
          <path
            d="M -350 -10 C -250 -10 -175 -95 -115 -180 C -15 -65 135 -25 305 32 C 365 55 430 15 410 -95 C 360 -280 190 -395 10 -390 C -215 -385 -380 -215 -350 -10 Z"
            fill="#4318A8"
          />

          {/* SPINNING HYPNOTIC SPIRAL EYES! */}
          <HypnoticSpiralEye cx={-155} cy={12} spin={spiralSpin} />
          <HypnoticSpiralEye cx={125} cy={14} spin={-spiralSpin} />

          {/* Cute trance "ooh" mouth + glistening drool shine pills (frame_023!) */}
          <circle cx={-16} cy={124} r={24} fill={BIO.ink} />
          <rect x={-48} y={168} width={28} height={60} rx={14} fill="#FF9EB5" />
          <rect x={-41} y={178} width={14} height={36} rx={7} fill={BIO.white} />
          <rect x={-10} y={208} width={30} height={88} rx={15} fill="#FF9EB5" />
          <rect x={-2} y={222} width={14} height={54} rx={7} fill={BIO.white} />
        </g>

        {/* Orbiting Food Craving Bubbles */}
        {foodBubbles.map((b, i) => {
          const theta = b.angleOffset + frame * 0.016;
          const bx = 960 + Math.cos(theta) * b.rx;
          const by = 460 + Math.sin(theta) * b.ry;
          const scale = 0.88 + Math.sin(theta) * 0.14;

          return (
            <g key={i} transform={`translate(${bx}, ${by}) scale(${scale * pop})`}>
              <circle r={74} fill="rgba(255, 255, 255, 0.22)" />
              <circle r={62} fill={BIO.white} />
              {b.type === "pizza" && (
                <g transform="translate(0, 6)">
                  <polygon points="0,-38 36,28 -36,28" fill={BIO.yellowCanary} />
                  <rect x={-40} y={22} width={80} height={14} rx={7} fill="#F2951D" />
                  <circle cx={-8} cy={4} r={8} fill="#E62A56" />
                  <circle cx={12} cy={10} r={7} fill="#E62A56" />
                  <circle cx={2} cy={-14} r={6} fill="#14DFB8" />
                </g>
              )}
              {b.type === "burger" && (
                <g>
                  <path d="M -32 -4 L 32 -4 C 32 -32 -32 -32 -32 -4 Z" fill="#F29F05" />
                  <rect x={-34} y={-2} width={68} height={10} rx={5} fill="#14DFB8" />
                  <rect x={-34} y={8} width={68} height={14} rx={7} fill="#8C4842" />
                  <rect x={-32} y={22} width={64} height={12} rx={6} fill="#F29F05" />
                </g>
              )}
              {b.type === "donut" && (
                <g>
                  <circle r={34} fill="#F5A105" />
                  <circle r={28} fill="#FF4A8D" />
                  <circle r={13} fill={BIO.white} />
                  <rect x={-16} y={-22} width={10} height={4} rx={2} fill={BIO.yellowCanary} transform="rotate(-25 -16 -22)" />
                  <rect x={12} y={-14} width={10} height={4} rx={2} fill={BIO.cyanSky} transform="rotate(30 12 -14)" />
                </g>
              )}
              {b.type === "apple" && (
                <g>
                  <circle cx={-10} cy={4} r={24} fill="#14DFB8" />
                  <circle cx={10} cy={4} r={24} fill="#14DFB8" />
                  <line x1={0} y1={-18} x2={4} y2={-34} stroke="#0A8768" strokeWidth={7} strokeLinecap="round" />
                  <circle cx={-16} cy={-6} r={6} fill={BIO.white} />
                </g>
              )}
            </g>
          );
        })}

        {/* Cute Tiny Orbiting Fruit Flies */}
        {[
          { a: 0.9, rx: 560, ry: 310, speed: 0.032 },
          { a: 3.1, rx: 600, ry: 250, speed: -0.028 },
          { a: 5.0, rx: 520, ry: 330, speed: 0.036 },
        ].map((f, i) => {
          const ang = f.a + frame * f.speed;
          const fx = 960 + Math.cos(ang) * f.rx;
          const fy = 450 + Math.sin(ang) * f.ry;
          return (
            <FruitFly
              key={i}
              x={fx}
              y={fy}
              flip={Math.sin(ang) * f.speed > 0}
              frame={frame}
              phase={i * 2}
            />
          );
        })}
      </svg>

      <KurzgesagtRibbonTag text="DESEJO POR COMIDA" bg={BIO.magentaHot} top={46} left={54} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Beat 4 (1020..1350): Exponential Pyramid (1-2-4-8-16) -> Fries Microbe     */
/* -------------------------------------------------------------------------- */
const PyramidToFriesBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase transition at local frame 185
  const swapProgress = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const pyramidRows = [
    { count: 1, y: 120, w: 82, h: 102, startFrame: 0 },
    { count: 2, y: 270, w: 80, h: 106, startFrame: 22 },
    { count: 4, y: 425, w: 76, h: 110, startFrame: 48 },
    { count: 8, y: 590, w: 72, h: 110, startFrame: 78 },
    { count: 16, y: 775, w: 64, h: 106, startFrame: 112 },
  ];

  const getRowXs = (count: number): number[] => {
    if (count === 1) return [960];
    const maxSpan = count === 2 ? 320 : count === 4 ? 760 : count === 8 ? 1320 : 1680;
    const step = maxSpan / (count - 1);
    const startX = 960 - maxSpan / 2;
    return Array.from({ length: count }, (_, i) => startX + i * step);
  };

  const innerColors = [BIO.yellowCanary, BIO.mintElectric, BIO.cyanSky, BIO.pinkBright, BIO.coral];

  const friesBob = Math.sin(frame * 0.1) * 12;
  const microbeWiggle = Math.sin(frame * 0.14) * 5;

  return (
    <AbsoluteFill style={{ backgroundColor: "#260790", overflow: "hidden" }}>
      <MicroConfettiBg seed={64} count={52} opacity={0.55} />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* PHASE A: Exponential Bacterial Population Pyramid (1 -> 2 -> 4 -> 8 -> 16) */}
        <g
          transform={`translate(0, ${interpolate(swapProgress, [0, 1], [0, -980])})`}
          opacity={interpolate(swapProgress, [0, 0.7], [1, 0], { extrapolateRight: "clamp" })}
        >
          {/* Glowing magenta branching connectors between parent & child rows */}
          {pyramidRows.slice(0, -1).map((row, rowIdx) => {
            const nextRow = pyramidRows[rowIdx + 1];
            const parentXs = getRowXs(row.count);
            const childXs = getRowXs(nextRow.count);
            const branchPop = spring({
              frame: Math.max(0, frame - nextRow.startFrame + 8),
              fps,
              config: { damping: 16, stiffness: 130 },
            });
            if (branchPop <= 0.01) return null;

            return (
              <g key={`branches-${rowIdx}`} opacity={branchPop}>
                {parentXs.map((px, pi) => {
                  const leftChild = childXs[pi * 2];
                  const rightChild = childXs[pi * 2 + 1];
                  const midY = (row.y + nextRow.y) / 2;
                  return (
                    <g key={pi} fill="none" stroke="#C71585" strokeWidth={9} strokeLinecap="round">
                      <path d={`M ${px} ${row.y + row.h / 2} C ${px} ${midY} ${leftChild} ${midY} ${leftChild} ${nextRow.y - nextRow.h / 2}`} />
                      <path d={`M ${px} ${row.y + row.h / 2} C ${px} ${midY} ${rightChild} ${midY} ${rightChild} ${nextRow.y - nextRow.h / 2}`} />
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* Capsule Pods filled with colorful tiny squiggling microbes */}
          {pyramidRows.map((row, rowIdx) => {
            const xs = getRowXs(row.count);
            return xs.map((cx, ci) => {
              const podPop = spring({
                frame: Math.max(0, frame - row.startFrame - ci * 1.5),
                fps,
                config: { damping: 13, stiffness: 150 },
              });
              if (podPop <= 0.01) return null;
              const podPulse = 1 + Math.sin(frame * 0.1 + rowIdx + ci) * 0.025;
              const rx = row.w / 2;
              return (
                <g
                  key={`pod-${rowIdx}-${ci}`}
                  transform={`translate(${cx}, ${row.y}) scale(${podPop * podPulse})`}
                >
                  <rect
                    x={-row.w / 2}
                    y={-row.h / 2}
                    width={row.w}
                    height={row.h}
                    rx={rx}
                    fill="#6E20F5"
                  />
                  {/* Glossy pod rim highlight */}
                  <rect
                    x={-row.w / 2 + 8}
                    y={-row.h / 2 + 12}
                    width={8}
                    height={row.h * 0.28}
                    rx={4}
                    fill="#A57BFF"
                    opacity={0.75}
                  />
                  {/* Tiny colorful microbes swimming inside each capsule */}
                  {[0, 1, 2, 3].map((mi) => {
                    const seedAngle = (rowIdx * 37 + ci * 53 + mi * 97) % 360;
                    const mx = Math.cos(seedAngle) * (row.w * 0.24);
                    const my = Math.sin(seedAngle) * (row.h * 0.28) + Math.sin(frame * 0.15 + mi + ci) * 4;
                    const c = innerColors[(rowIdx + ci + mi) % innerColors.length];
                    return (
                      <rect
                        key={mi}
                        x={mx - 9}
                        y={my - 4}
                        width={18}
                        height={8}
                        rx={4}
                        fill={c}
                        transform={`rotate(${seedAngle + frame * (mi % 2 === 0 ? 1.5 : -1.5)} ${mx} ${my})`}
                      />
                    );
                  })}
                </g>
              );
            });
          })}

          {/* Crisp exponential row counters on left margin */}
          {pyramidRows.map((row, i) => {
            const p = spring({
              frame: Math.max(0, frame - row.startFrame),
              fps,
              config: { damping: 14, stiffness: 140 },
            });
            return (
              <g key={`cnt-${i}`} transform={`translate(95, ${row.y}) scale(${p})`} opacity={p}>
                <rect x={-48} y={-24} width={96} height={48} rx={24} fill="#4616C4" />
                <text
                  x={0}
                  y={10}
                  textAnchor="middle"
                  fill={BIO.yellowCanary}
                  fontFamily={MICRO_FONTS.mono}
                  fontSize={28}
                  fontWeight={700}
                >
                  ×{row.count}
                </text>
              </g>
            );
          })}
        </g>

        {/* PHASE B: Mischievous Pink Microbe Clinging to Golden French Fries (frame_025) */}
        <g
          transform={`translate(960, ${interpolate(swapProgress, [0, 1], [1480, 610]) + friesBob})`}
        >
          {/* Soft magenta backlight halo */}
          <circle cx={40} cy={-70} r={340} fill="#4A12B8" opacity={0.55} />

          {/* Tilted French Fries Box & Golden Fries */}
          <g transform="translate(-85, 90) rotate(-32)">
            {/* Back fries */}
            <rect x={-165} y={-255} width={68} height={240} rx={16} fill="#F2B705" transform="rotate(-14 -130 -140)" />
            <rect x={-90} y={-290} width={72} height={275} rx={16} fill={BIO.yellowCanary} transform="rotate(-6 -55 -160)" />
            <rect x={15} y={-275} width={70} height={265} rx={16} fill="#FFC700" transform="rotate(12 50 -150)" />
            <rect x={95} y={-240} width={68} height={230} rx={16} fill="#F5A600" transform="rotate(24 130 -130)" />
            {/* Front hero golden fry */}
            <rect x={-32} y={-255} width={70} height={250} rx={16} fill="#FFF04D" transform="rotate(6 0 -130)" />
            <rect x={-14} y={-232} width={14} height={95} rx={7} fill={BIO.white} opacity={0.85} transform="rotate(6 0 -130)" />

            {/* White-lavender tilted fries carton */}
            <path d="M -200 -20 L 200 -20 L 165 270 L -165 270 Z" fill="#F2DEFF" />
            <path d="M 35 -20 L 200 -20 L 165 270 L 35 270 Z" fill="#DEC2F5" />
            {/* Purple-magenta sauce drips over carton */}
            <path
              d="M -140 -145 C -175 -145 -180 -65 -140 -60 C -110 -56 -112 20 -82 22 C -50 24 -52 -72 -85 -80 C -60 -98 -68 -165 -112 -152 Z"
              fill="#B80C76"
            />
            <rect x={-152} y={-105} width={14} height={38} rx={7} fill={BIO.white} opacity={0.85} />
          </g>

          {/* Mischievous Glossy Hot-Pink Blob Microbe Clinging to the Fries! */}
          <g transform={`translate(175, -135) rotate(${24 + microbeWiggle})`}>
            {/* Clinging back arm */}
            <rect x={-235} y={-32} width={145} height={58} rx={29} fill="#FF3378" transform="rotate(18 -160 -4)" />
            {/* Plump glossy magenta-pink body */}
            <path
              d="M -120 120 C -145 -85 -75 -175 18 -175 C 118 -175 162 -65 148 115 C 142 185 88 215 18 205 C -68 195 -112 178 -120 120 Z"
              fill="#FF2E78"
            />
            {/* Darker pink belly shade */}
            <path
              d="M -110 95 C -65 160 75 170 144 98 C 138 175 88 210 18 202 C -65 194 -105 172 -110 95 Z"
              fill="#D4135C"
              opacity={0.55}
            />
            {/* Plump front clinging paw */}
            <ellipse cx={68} cy={148} rx={74} ry={58} fill="#FF5490" />
            <path d="M 88 122 A 42 42 0 0 1 114 168" fill="none" stroke={BIO.white} strokeWidth={14} strokeLinecap="round" />

            {/* Signature white glossy specular pills */}
            <path d="M 32 -142 A 105 105 0 0 1 92 -92" fill="none" stroke={BIO.white} strokeWidth={18} strokeLinecap="round" />
            <rect x={98} y={-48} width={18} height={52} rx={9} fill={BIO.white} />
            <rect x={102} y={24} width={18} height={74} rx={9} fill={BIO.white} />

            {/* Delighted mischievous dark-navy face */}
            <circle cx={-38} cy={-48} r={14} fill={BIO.ink} />
            <circle cx={42} cy={-38} r={14} fill={BIO.ink} />
            <rect x={-18} y={-44} width={44} height={28} rx={14} fill={BIO.ink} transform="rotate(8 4 -30)" />
            <path d="M -24 2 Q 2 22 28 8" fill="none" stroke="#B80D52" strokeWidth={9} strokeLinecap="round" />
            <circle cx={-56} cy={-26} r={14} fill="#D4135C" opacity={0.55} />
            <circle cx={58} cy={-16} r={14} fill="#D4135C" opacity={0.55} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 06 Root Composition (1350 frames)                                    */
/* -------------------------------------------------------------------------- */
export const Scene06BehaviorExperiments: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={350}>
        <LabMiceDepressionBeat />
      </Sequence>
      <Sequence from={350} durationInFrames={340}>
        <BabiesIntelligenceBeat />
      </Sequence>
      <Sequence from={690} durationInFrames={330}>
        <HypnoticCravingsBeat />
      </Sequence>
      <Sequence from={1020} durationInFrames={330}>
        <PyramidToFriesBeat />
      </Sequence>
    </AbsoluteFill>
  );
};

export default Scene06BehaviorExperiments;
