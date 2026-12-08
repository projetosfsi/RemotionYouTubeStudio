import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions } from "@remotion/captions";
import { BIO, MICRO_FONTS, microRandom } from "../theme";
import { MICROBIOMA_CAPTIONS } from "../captionsData";

/**
 * Floating Kurzgesagt microbiome confetti particles (tiny rotated pills, dots, diamonds).
 */
export const MicroConfettiBg: React.FC<{
  seed?: number;
  count?: number;
  colors?: string[];
  opacity?: number;
  speed?: number;
}> = ({
  seed = 11,
  count = 55,
  colors = ["#5B2BE0", "#FF4A8D", "#16E8B5", "#FFE100", "#4DD4FF", "#FF8A2B"],
  opacity = 0.55,
  speed = 0.5,
}) => {
  const frame = useCurrentFrame();

  const items = useMemo(() => {
    const rng = microRandom(seed);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: rng() * 1920,
      y: rng() * 1080,
      w: 10 + rng() * 20,
      h: 6 + rng() * 9,
      rot: rng() * 360,
      rotSpeed: (rng() - 0.5) * 0.6,
      isDot: rng() > 0.62,
      driftX: (rng() - 0.5) * 0.7,
      driftY: -0.25 - rng() * 0.65,
      color: colors[Math.floor(rng() * colors.length)],
    }));
  }, [seed, count, colors]);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity }}
    >
      {items.map((p) => {
        const px = (((p.x + frame * p.driftX * speed) % 1960) + 1960) % 1960 - 20;
        const py = (((p.y + frame * p.driftY * speed) % 1120) + 1120) % 1120 - 20;
        const r = p.rot + frame * p.rotSpeed;
        if (p.isDot) {
          return <circle key={p.id} cx={px} cy={py} r={p.h * 0.68} fill={p.color} />;
        }
        return (
          <rect
            key={p.id}
            x={px - p.w / 2}
            y={py - p.h / 2}
            width={p.w}
            height={p.h}
            rx={p.h / 2}
            fill={p.color}
            transform={`rotate(${r} ${px} ${py})`}
          />
        );
      })}
    </svg>
  );
};

/**
 * Signature Kurzgesagt minimalist expressive face:
 * Deep navy ink eyes, single cute white tooth mouth, rosy cheeks.
 */
export const CuteFace: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  mood?: "happy" | "wink" | "shocked" | "angry" | "dizzy" | "sleepy" | "smirk";
  cheekColor?: string;
}> = ({
  x = 0,
  y = 0,
  scale = 1,
  mood = "happy",
  cheekColor = "rgba(255, 74, 141, 0.45)",
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Rosy cheeks */}
    <circle cx={-26} cy={8} r={7.5} fill={cheekColor} />
    <circle cx={26} cy={8} r={7.5} fill={cheekColor} />

    {/* Eyes */}
    {mood === "wink" ? (
      <>
        <circle cx={-18} cy={-2} r={7.5} fill={BIO.ink} />
        <path d="M 10 -2 Q 18 -10 26 -2" fill="none" stroke={BIO.ink} strokeWidth={5} strokeLinecap="round" />
      </>
    ) : mood === "sleepy" ? (
      <>
        <path d="M -25 0 Q -18 7 -11 0" fill="none" stroke={BIO.ink} strokeWidth={4.5} strokeLinecap="round" />
        <path d="M 11 0 Q 18 7 25 0" fill="none" stroke={BIO.ink} strokeWidth={4.5} strokeLinecap="round" />
      </>
    ) : mood === "dizzy" ? (
      <>
        <circle cx={-18} cy={-2} r={10} fill="none" stroke={BIO.white} strokeWidth={3} />
        <circle cx={-18} cy={-2} r={5} fill="none" stroke={BIO.ink} strokeWidth={3} />
        <circle cx={18} cy={-2} r={10} fill="none" stroke={BIO.white} strokeWidth={3} />
        <circle cx={18} cy={-2} r={5} fill="none" stroke={BIO.ink} strokeWidth={3} />
      </>
    ) : (
      <>
        <circle cx={-18} cy={-2} r={7.8} fill={BIO.ink} />
        <circle cx={18} cy={-2} r={7.8} fill={BIO.ink} />
      </>
    )}

    {/* Angry eyebrows */}
    {mood === "angry" && (
      <>
        <line x1={-28} y1={-15} x2={-10} y2={-9} stroke={BIO.ink} strokeWidth={5} strokeLinecap="round" />
        <line x1={28} y1={-15} x2={10} y2={-9} stroke={BIO.ink} strokeWidth={5} strokeLinecap="round" />
      </>
    )}

    {/* Mouth */}
    {mood === "shocked" ? (
      <g>
        <rect x={-11} y={2} width={22} height={22} rx={11} fill={BIO.ink} />
        <rect x={-5} y={5} width={10} height={6} rx={3} fill={BIO.white} />
      </g>
    ) : mood === "angry" ? (
      <path d="M -9 14 Q 0 6 9 14" fill="none" stroke={BIO.ink} strokeWidth={5} strokeLinecap="round" />
    ) : mood === "smirk" ? (
      <path d="M -8 8 Q 4 16 14 6" fill="none" stroke={BIO.ink} strokeWidth={4.8} strokeLinecap="round" />
    ) : (
      <g>
        <rect x={-13} y={0} width={26} height={18} rx={9} fill={BIO.ink} />
        <rect x={-6} y={2} width={12} height={6} rx={3} fill={BIO.white} />
      </g>
    )}
  </g>
);

/**
 * Glossy Kurzgesagt Capsule/Bacillus Microbe with white highlight pill & waving flagella!
 */
export const CapsuleMicrobe: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  color?: string;
  shadeColor?: string;
  rotation?: number;
  mood?: "happy" | "wink" | "shocked" | "angry" | "smirk";
  hasFlagella?: boolean;
  hasVisor?: boolean;
  bobPhase?: number;
}> = ({
  x,
  y,
  w = 88,
  h = 148,
  color = BIO.pinkBright,
  shadeColor = "#C91E63",
  rotation = 0,
  mood = "happy",
  hasFlagella = true,
  hasVisor = false,
  bobPhase = 0,
}) => {
  const frame = useCurrentFrame();
  const bobY = Math.sin(frame * 0.08 + bobPhase) * 9;
  const wobble = Math.sin(frame * 0.06 + bobPhase) * 4;
  const tailWave = Math.sin(frame * 0.24 + bobPhase) * 14;
  const r = w / 2;

  return (
    <g transform={`translate(${x}, ${y + bobY}) rotate(${rotation + wobble})`}>
      {/* Waving flagella tails */}
      {hasFlagella && (
        <g stroke={color} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.85}>
          <path d={`M ${-w * 0.22} ${h * 0.45} Q ${-w * 0.35 + tailWave} ${h * 0.7} ${-w * 0.18 - tailWave * 0.7} ${h * 0.92}`} />
          <path d={`M ${w * 0.22} ${h * 0.45} Q ${w * 0.35 - tailWave} ${h * 0.72} ${w * 0.16 + tailWave * 0.7} ${h * 0.94}`} />
        </g>
      )}

      {/* Main glossy capsule body */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={color} />
      {/* Bottom-right shade band */}
      <path
        d={`M 0 ${-h / 2} L ${w / 2 - r} ${-h / 2} A ${r} ${r} 0 0 1 ${w / 2} ${-h / 2 + r} L ${w / 2} ${h / 2 - r} A ${r} ${r} 0 0 1 0 ${h / 2} Z`}
        fill={shadeColor}
        opacity={0.32}
      />
      {/* Signature white specular highlight pill */}
      <rect
        x={-w / 2 + 12}
        y={-h / 2 + 18}
        width={11}
        height={h * 0.32}
        rx={5.5}
        fill={BIO.white}
        opacity={0.88}
      />

      {/* Optional cute robot/astronaut visor like frame_001 & frame_020 */}
      {hasVisor ? (
        <g transform="translate(0, -14)">
          <rect x={-w * 0.36} y={-22} width={w * 0.72} height={42} rx={12} fill={BIO.white} />
          <rect x={-w * 0.28} y={-15} width={w * 0.56} height={28} rx={8} fill="#4F29B7" />
          <circle cx={-10} cy={-2} r={4.5} fill={BIO.white} />
          <circle cx={10} cy={-2} r={4.5} fill={BIO.white} />
          <path d="M -5 4 Q 0 9 5 4" fill="none" stroke={BIO.white} strokeWidth={3} strokeLinecap="round" />
        </g>
      ) : (
        <CuteFace y={-8} scale={Math.min(1, w / 86)} mood={mood} />
      )}
    </g>
  );
};

/**
 * Cute Spiky Round Microbe / Cell (like frame_008 & frame_017)
 */
export const SpikyMicrobe: React.FC<{
  x: number;
  y: number;
  radius?: number;
  color?: string;
  spikeColor?: string;
  mood?: "happy" | "wink" | "shocked" | "angry";
  spikes?: number;
  bobPhase?: number;
}> = ({
  x,
  y,
  radius = 74,
  color = BIO.mintElectric,
  spikeColor = BIO.mintDeep,
  mood = "happy",
  spikes = 8,
  bobPhase = 0,
}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.09 + bobPhase) * 8;
  const rot = Math.sin(frame * 0.04 + bobPhase) * 8;

  return (
    <g transform={`translate(${x}, ${y + bob}) rotate(${rot})`}>
      {/* Receptor spikes around perimeter */}
      {Array.from({ length: spikes }, (_, i) => {
        const deg = (i * 360) / spikes;
        return (
          <g key={i} transform={`rotate(${deg})`}>
            <rect x={-7} y={-radius - 22} width={14} height={28} rx={7} fill={spikeColor} />
            <rect x={-14} y={-radius - 26} width={28} height={11} rx={5.5} fill={spikeColor} />
          </g>
        );
      })}
      {/* Main body */}
      <circle r={radius} fill={color} />
      {/* Subtle darker inner spots */}
      <circle cx={-radius * 0.45} cy={radius * 0.35} r={radius * 0.16} fill={spikeColor} opacity={0.45} />
      <circle cx={radius * 0.48} cy={-radius * 0.25} r={radius * 0.14} fill={spikeColor} opacity={0.4} />
      {/* White glossy specular arc */}
      <path
        d={`M ${-radius * 0.62} ${-radius * 0.25} A ${radius * 0.72} ${radius * 0.72} 0 0 1 ${-radius * 0.15} ${-radius * 0.68}`}
        fill="none"
        stroke={BIO.white}
        strokeWidth={10}
        strokeLinecap="round"
        opacity={0.92}
      />
      <CuteFace scale={radius / 74} mood={mood} />
    </g>
  );
};

/**
 * Iconic Buff Cyan Immune Cell (Macrophage) with pink muscular arms (like frame_014!)
 */
export const MuscleImmuneCell: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flex?: number;
  mood?: "angry" | "happy" | "shocked";
}> = ({ x, y, scale = 1, flex = 0, mood = "angry" }) => {
  const frame = useCurrentFrame();
  const breathe = 1 + Math.sin(frame * 0.12) * 0.03;
  const armLift = Math.sin(frame * 0.15) * 12 + flex * 18;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * breathe}, ${scale / breathe})`}>
      {/* Soft shadow */}
      <ellipse cx={0} cy={135} rx={115} ry={22} fill="rgba(0, 0, 0, 0.2)" />

      {/* Left Muscular Pink Arm */}
      <g transform={`translate(-92, 10) rotate(${-15 - armLift})`}>
        <ellipse cx={-34} cy={-10} rx={42} ry={28} fill={BIO.pinkSoft} />
        <ellipse cx={-48} cy={28} rx={30} ry={40} fill={BIO.pinkBright} />
        <path d="M -52 -24 A 24 24 0 0 1 -22 -22" fill="none" stroke={BIO.white} strokeWidth={8} strokeLinecap="round" opacity={0.8} />
      </g>

      {/* Right Muscular Pink Arm */}
      <g transform={`translate(92, 10) rotate(${15 + armLift})`}>
        <ellipse cx={34} cy={-10} rx={42} ry={28} fill={BIO.pinkSoft} />
        <ellipse cx={48} cy={28} rx={30} ry={40} fill={BIO.pinkBright} />
      </g>

      {/* Bumpy Cyan Cell Body */}
      <rect x={-96} y={-122} width={192} height={246} rx={96} fill={BIO.cyanIce} />
      {/* Perimeter bumps */}
      {[
        [-84, -76], [-32, -120], [42, -114], [92, -60],
        [94, 48], [46, 114], [-42, 118], [-90, 56],
      ].map(([bx, by], i) => (
        <circle key={i} cx={bx} cy={by} r={20} fill="#72E5FF" />
      ))}
      <rect x={-92} y={-118} width={184} height={238} rx={92} fill={BIO.cyanIce} />

      {/* Inner translucent dots */}
      <circle cx={-38} cy={52} r={18} fill="#72E5FF" opacity={0.6} />
      <circle cx={42} cy={78} r={22} fill="#72E5FF" opacity={0.55} />
      <circle cx={48} cy={-64} r={14} fill="#72E5FF" opacity={0.55} />

      {/* Glossy white arc */}
      <path
        d="M -68 -48 C -66 -90 -36 -104 -14 -104"
        fill="none"
        stroke={BIO.white}
        strokeWidth={12}
        strokeLinecap="round"
        opacity={0.95}
      />

      {/* Face */}
      <CuteFace y={-18} scale={1.15} mood={mood} />
    </g>
  );
};

/**
 * Cute geometric Kurzgesagt Baby (pink or sterile sky-blue, like frame_004 & frame_005)
 */
export const CuteBaby: React.FC<{
  x: number;
  y: number;
  scale?: number;
  variant?: "pink" | "blue";
  rotation?: number;
}> = ({ x, y, scale = 1, variant = "pink", rotation = 0 }) => {
  const frame = useCurrentFrame();
  const wiggle = Math.sin(frame * 0.08 + (variant === "pink" ? 0 : 2)) * 4;
  const main = variant === "pink" ? "#FF6B9D" : "#59D2FE";
  const light = variant === "pink" ? "#FF94BA" : "#8EE3FF";
  const dark = variant === "pink" ? "#E0447D" : "#2AA7E1";

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation + wiggle}) scale(${scale})`}>
      {/* Little arms & legs */}
      <ellipse cx={-32} cy={42} rx={18} ry={34} transform="rotate(28 -32 42)" fill={dark} />
      <ellipse cx={36} cy={46} rx={18} ry={32} transform="rotate(-24 36 46)" fill={dark} />
      {/* Chubby torso */}
      <ellipse cx={0} cy={38} rx={44} ry={52} fill={main} />
      <ellipse cx={-12} cy={30} rx={24} ry={32} fill={light} opacity={0.55} />
      {/* Big round baby head */}
      <circle cx={0} cy={-38} r={54} fill={main} />
      <circle cx={-12} cy={-46} r={34} fill={light} opacity={0.45} />
      {/* Glossy white highlight */}
      <path d="M -34 -62 A 40 40 0 0 1 -8 -78" fill="none" stroke={BIO.white} strokeWidth={9} strokeLinecap="round" opacity={0.85} />
      {/* Peaceful closed/cute baby eyes */}
      <circle cx={-16} cy={-34} r={5.5} fill={BIO.ink} />
      <circle cx={16} cy={-34} r={5.5} fill={BIO.ink} />
      <path d="M -6 -22 Q 0 -16 6 -22" fill="none" stroke={BIO.ink} strokeWidth={4} strokeLinecap="round" />
      <circle cx={-28} cy={-26} r={6} fill={dark} opacity={0.45} />
      <circle cx={28} cy={-26} r={6} fill={dark} opacity={0.45} />
    </g>
  );
};

/**
 * Iconic Slanted Ribbon Label Tag (like "SEROTONINA" and "INTESTINO" in frame_017 & frame_018)
 */
export const KurzgesagtRibbonTag: React.FC<{
  text: string;
  bg?: string;
  color?: string;
  top?: number;
  left?: number;
}> = ({ text, bg = BIO.magentaHot, color = BIO.white, top = 54, left = 64 }) => (
  <div
    style={{
      position: "absolute",
      top,
      left,
      backgroundColor: bg,
      padding: "12px 56px 12px 28px",
      clipPath: "polygon(0 0, calc(100% - 28px) 0, 100% 100%, 0% 100%)",
      boxShadow: "0 10px 28px rgba(0, 0, 0, 0.28)",
      zIndex: 30,
    }}
  >
    <span
      style={{
        fontFamily: MICRO_FONTS.display,
        fontSize: 32,
        fontWeight: 900,
        letterSpacing: "0.08em",
        color,
      }}
    >
      {text}
    </span>
  </div>
);

/**
 * Crisp Portuguese Captions Overlay synced word-by-word to the original audio.
 */
export const MicrobiomeCaptionsOverlay: React.FC<{
  show?: boolean;
}> = ({ show = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions: MICROBIOMA_CAPTIONS,
        combineTokensWithinMilliseconds: 2500,
      }),
    [],
  );

  if (!show) return null;

  const currentMs = (frame / fps) * 1000;
  const activePage = pages.find((page, idx) => {
    const nextStart = pages[idx + 1]?.startMs ?? Infinity;
    const endMs = Math.min(page.startMs + page.durationMs + 260, nextStart);
    return currentMs >= page.startMs - 80 && currentMs <= endMs;
  });

  if (!activePage) return null;

  const entryOpacity = interpolate(
    currentMs,
    [activePage.startMs - 80, activePage.startMs + 100],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 40,
        pointerEvents: "none",
        zIndex: 60,
      }}
    >
      <div
        style={{
          opacity: entryOpacity,
          backgroundColor: "rgba(20, 10, 56, 0.80)",
          backdropFilter: "blur(10px)",
          border: "2px solid rgba(255, 255, 255, 0.18)",
          borderRadius: 999,
          padding: "13px 34px",
          maxWidth: 1420,
          textAlign: "center",
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.42)",
        }}
      >
        <span
          style={{
            fontFamily: MICRO_FONTS.body,
            fontSize: 34,
            fontWeight: 800,
            lineHeight: 1.25,
            color: BIO.white,
          }}
        >
          {activePage.tokens.map((token, i) => {
            const isCurrent =
              currentMs >= token.fromMs && currentMs <= token.toMs + 70;
            const isPast = currentMs > token.toMs + 70;
            return (
              <span
                key={`${token.fromMs}-${i}`}
                style={{
                  color: isCurrent
                    ? BIO.yellowCanary
                    : isPast
                      ? BIO.white
                      : "rgba(230, 232, 255, 0.72)",
                  textShadow: isCurrent ? "0 0 18px rgba(255, 225, 0, 0.55)" : "none",
                }}
              >
                {token.text}
              </span>
            );
          })}
        </span>
      </div>
    </AbsoluteFill>
  );
};
