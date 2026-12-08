import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions } from "@remotion/captions";
import { FONTS, KURZ, seededRandom } from "../theme";
import { SUN_GOES_OUT_CAPTIONS } from "../captionsData";

/**
 * Kurzgesagt-style deep space backdrop with layered soft nebula clouds,
 * twinkling 4-point diamond stars, and circular dust particles.
 */
export const KurzgesagtStarfield: React.FC<{
  seed?: number;
  starCount?: number;
  driftX?: number;
  driftY?: number;
  nebulaTintA?: string;
  nebulaTintB?: string;
  opacity?: number;
}> = ({
  seed = 42,
  starCount = 95,
  driftX = 0,
  driftY = 0,
  nebulaTintA = "#3B1F78",
  nebulaTintB = "#0E4F8A",
  opacity = 1,
}) => {
  const frame = useCurrentFrame();

  const stars = useMemo(() => {
    const rng = seededRandom(seed);
    return Array.from({ length: starCount }, (_, i) => ({
      id: i,
      x: rng() * 1920,
      y: rng() * 1080,
      r: 1.5 + rng() * 3.8,
      isDiamond: rng() > 0.72,
      phase: rng() * Math.PI * 2,
      speed: 0.05 + rng() * 0.09,
      depth: 0.3 + rng() * 0.9,
      color:
        rng() > 0.85
          ? "#FFE082"
          : rng() > 0.65
            ? "#90E0FF"
            : rng() > 0.5
              ? "#F5B8FF"
              : "#FFFFFF",
    }));
  }, [seed, starCount]);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        pointerEvents: "none",
      }}
    >
      <defs>
        <radialGradient id={`nebA-${seed}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={nebulaTintA} stopOpacity="0.42" />
          <stop offset="55%" stopColor={nebulaTintA} stopOpacity="0.14" />
          <stop offset="100%" stopColor={nebulaTintA} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`nebB-${seed}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={nebulaTintB} stopOpacity="0.38" />
          <stop offset="60%" stopColor={nebulaTintB} stopOpacity="0.12" />
          <stop offset="100%" stopColor={nebulaTintB} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft cosmic nebula clouds */}
      <ellipse
        cx={420 + driftX * 0.15}
        cy={260 + driftY * 0.15}
        rx={620}
        ry={380}
        fill={`url(#nebA-${seed})`}
      />
      <ellipse
        cx={1520 + driftX * 0.12}
        cy={780 + driftY * 0.12}
        rx={700}
        ry={440}
        fill={`url(#nebB-${seed})`}
      />

      {/* Twinkling stars */}
      {stars.map((s) => {
        const twinkle = 0.45 + 0.55 * Math.sin(frame * s.speed + s.phase);
        const sx = ((s.x + driftX * s.depth) % 1920 + 1920) % 1920;
        const sy = ((s.y + driftY * s.depth) % 1080 + 1080) % 1080;

        if (s.isDiamond) {
          const size = s.r * (1.8 + 0.4 * twinkle);
          const d = `M ${sx} ${sy - size} Q ${sx} ${sy} ${sx + size} ${sy} Q ${sx} ${sy} ${sx} ${sy + size} Q ${sx} ${sy} ${sx - size} ${sy} Q ${sx} ${sy} ${sx} ${sy - size} Z`;
          return (
            <path
              key={s.id}
              d={d}
              fill={s.color}
              opacity={0.35 + 0.65 * twinkle}
            />
          );
        }

        return (
          <circle
            key={s.id}
            cx={sx}
            cy={sy}
            r={s.r}
            fill={s.color}
            opacity={0.3 + 0.7 * twinkle}
          />
        );
      })}
    </svg>
  );
};

/**
 * Iconic Kurzgesagt geometric bird character!
 * Supports "happy" | "shocked" | "shivering" | "sunbathing" moods.
 */
export const KurzgesagtBird: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood?: "happy" | "shocked" | "shivering" | "sunbathing";
  bodyColor?: string;
  wingColor?: string;
  bellyColor?: string;
  frameOffset?: number;
}> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  mood = "happy",
  bodyColor = "#FF6B4A",
  wingColor = "#E63950",
  bellyColor = "#FFD166",
  frameOffset = 0,
}) => {
  const frame = useCurrentFrame() + frameOffset;
  const bob =
    mood === "shivering"
      ? Math.sin(frame * 1.9) * 3
      : mood === "shocked"
        ? -Math.abs(Math.sin(frame * 0.45)) * 10
        : Math.sin(frame * 0.16) * 4;
  const shiverX = mood === "shivering" ? Math.cos(frame * 2.3) * 2.5 : 0;
  const wingFlap =
    mood === "shocked"
      ? -38 + Math.sin(frame * 0.8) * 14
      : mood === "sunbathing"
        ? -12 + Math.sin(frame * 0.14) * 6
        : Math.sin(frame * 0.18) * 10;
  const blink = mood !== "shocked" && frame % 95 > 90;
  const dir = flipX ? -1 : 1;

  return (
    <g
      transform={`translate(${x + shiverX}, ${y + bob}) scale(${dir * scale}, ${scale})`}
    >
      {/* Shadow beneath feet */}
      <ellipse cx={0} cy={46} rx={24} ry={6} fill="rgba(0,0,0,0.22)" />

      {/* Cute stick legs */}
      <path
        d="M -8 24 L -10 43 M -10 43 L -16 45 M -10 43 L -4 45"
        stroke="#FF9F1C"
        strokeWidth={4.2}
        strokeLinecap="round"
      />
      <path
        d="M 8 24 L 10 43 M 10 43 L 4 45 M 10 43 L 16 45"
        stroke="#FF9F1C"
        strokeWidth={4.2}
        strokeLinecap="round"
      />

      {/* Tail feathers */}
      <path
        d="M -24 6 L -44 -6 L -40 10 L -46 18 L -22 18 Z"
        fill={wingColor}
      />

      {/* Rounded capsule body */}
      <rect x={-28} y={-38} width={56} height={66} rx={28} fill={bodyColor} />

      {/* Crest tuft */}
      <path
        d="M -6 -36 Q -14 -52 -2 -48 Q 4 -58 10 -44 Q 16 -50 14 -36 Z"
        fill={wingColor}
      />

      {/* Bright belly patch */}
      <path
        d="M -6 -4 C 14 -4 26 8 24 22 C 20 28 2 28 -8 24 C -14 16 -14 2 -6 -4 Z"
        fill={bellyColor}
      />

      {/* Animated wing */}
      <g transform={`translate(-6, 0) rotate(${wingFlap})`}>
        <path
          d="M -16 -6 C -26 8 -18 28 2 24 C 12 22 14 6 6 -4 C 0 -10 -10 -12 -16 -6 Z"
          fill={wingColor}
        />
      </g>

      {/* Beak */}
      {mood === "shocked" ? (
        <g>
          <path d="M 24 -18 L 42 -24 L 26 -10 Z" fill="#FFB830" />
          <path d="M 24 -8 L 40 0 L 26 -12 Z" fill="#FF8A1E" />
        </g>
      ) : (
        <path d="M 24 -16 L 42 -10 L 24 -3 Z" fill="#FFB830" />
      )}

      {/* Expressive eye */}
      {mood === "shocked" ? (
        <g>
          <circle cx={12} cy={-16} r={10.5} fill="#FFFFFF" />
          <circle cx={14} cy={-16} r={3.8} fill="#0A0E24" />
        </g>
      ) : mood === "sunbathing" ? (
        <g>
          {/* Cool sunglasses */}
          <rect x={1} y={-24} width={22} height={11} rx={4} fill="#0F172A" />
          <rect x={4} y={-22} width={16} height={4} rx={2} fill="#38BDF8" opacity={0.65} />
          <line x1={-12} y1={-19} x2={2} y2={-19} stroke="#0F172A" strokeWidth={2.5} />
        </g>
      ) : blink ? (
        <path
          d="M 6 -16 Q 12 -12 18 -16"
          fill="none"
          stroke="#0A0E24"
          strokeWidth={3.2}
          strokeLinecap="round"
        />
      ) : (
        <g>
          <circle cx={12} cy={-16} r={7.5} fill="#FFFFFF" />
          <circle cx={14} cy={-16} r={4.2} fill="#0A0E24" />
          <circle cx={15.5} cy={-18} r={1.6} fill="#FFFFFF" />
        </g>
      )}
    </g>
  );
};

/**
 * Rounded Kurzgesagt pill cloud with layered pastel highlight
 */
export const PillCloud: React.FC<{
  x: number;
  y: number;
  scale?: number;
  color?: string;
  highlightColor?: string;
  opacity?: number;
}> = ({
  x,
  y,
  scale = 1,
  color = "#FFFFFF",
  highlightColor = "#E0F4FF",
  opacity = 0.92,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
    <rect x={-72} y={-10} width={144} height={36} rx={18} fill={highlightColor} />
    <circle cx={-32} cy={-14} r={26} fill={color} />
    <circle cx={6} cy={-24} r={34} fill={color} />
    <circle cx={42} cy={-10} r={22} fill={color} />
    <rect x={-66} y={-12} width={132} height={30} rx={15} fill={color} />
  </g>
);

/**
 * Geometric layered Kurzgesagt tree (pine or rounded lollipop)
 */
export const StylizedTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  variant?: "pine" | "round";
  frozen?: number; // 0 = lush green, 1 = icy crystalline blue
  swayOffset?: number;
}> = ({
  x,
  y,
  scale = 1,
  variant = "pine",
  frozen = 0,
  swayOffset = 0,
}) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.06 + swayOffset) * (2.6 * (1 - frozen * 0.85));

  const foliageA = frozen > 0.5 ? "#7DD3FC" : "#2AD382";
  const foliageB = frozen > 0.5 ? "#38BDF8" : "#14B368";
  const foliageC = frozen > 0.5 ? "#0284C7" : "#0B8A53";
  const trunk = frozen > 0.5 ? "#334155" : "#7C4A2D";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}) rotate(${sway})`}>
      {/* Trunk */}
      <rect x={-7} y={-24} width={14} height={36} rx={5} fill={trunk} />
      {variant === "pine" ? (
        <>
          <path d="M 0 -116 L 38 -52 Q 41 -46 34 -46 L -34 -46 Q -41 -46 -38 -52 Z" fill={foliageC} />
          <path d="M 0 -138 L 31 -82 Q 34 -76 27 -76 L -27 -76 Q -34 -76 -31 -82 Z" fill={foliageB} />
          <path d="M 0 -158 L 23 -110 Q 26 -104 19 -104 L -19 -104 Q -26 -104 -23 -110 Z" fill={foliageA} />
          {/* Right-side flat terminator shade */}
          <path d="M 0 -158 L 23 -110 Q 26 -104 19 -104 L 0 -104 Z" fill="rgba(0,0,0,0.12)" />
        </>
      ) : (
        <>
          <circle cx={0} cy={-74} r={44} fill={foliageB} />
          <circle cx={-16} cy={-86} r={28} fill={foliageA} />
          <circle cx={18} cy={-64} r={26} fill={foliageC} />
          <path
            d="M 0 -118 A 44 44 0 0 1 0 -30 Z"
            fill="rgba(0,0,0,0.1)"
          />
        </>
      )}
    </g>
  );
};

/**
 * Radiant multi-layered Kurzgesagt 2D Sun with rotating wavy corona
 */
export const StylizedSun2D: React.FC<{
  x: number;
  y: number;
  radius: number;
  alive?: number; // 1 = blazing, 0 = extinguished dead orb
  pulseSpeed?: number;
}> = ({ x, y, radius, alive = 1, pulseSpeed = 0.05 }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * pulseSpeed) * 0.035 * alive;
  const rot = frame * 0.35;

  const rayCount = 16;
  const rays = useMemo(() => {
    return Array.from({ length: rayCount }, (_, i) => (i * 360) / rayCount);
  }, []);

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Outer luminous ambient halo */}
      {alive > 0.02 && (
        <>
          <circle
            r={radius * 2.4 * pulse}
            fill={KURZ.sunOrange}
            opacity={0.14 * alive}
          />
          <circle
            r={radius * 1.75 * pulse}
            fill={KURZ.sunAmber}
            opacity={0.22 * alive}
          />
          <circle
            r={radius * 1.32 * pulse}
            fill={KURZ.sunYellow}
            opacity={0.34 * alive}
          />
        </>
      )}

      {/* Rotating geometric corona spikes */}
      {alive > 0.05 && (
        <g transform={`rotate(${rot}) scale(${pulse})`} opacity={alive}>
          {rays.map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <rect
                x={-radius * 0.14}
                y={-radius * 1.28}
                width={radius * 0.28}
                height={radius * 0.48}
                rx={radius * 0.14}
                fill={KURZ.sunAmber}
              />
            </g>
          ))}
        </g>
      )}

      {/* Main body: switches smoothly between radiant orange-gold and dead slate */}
      <circle
        r={radius}
        fill={alive > 0.1 ? KURZ.sunOrange : "#1A1E36"}
      />
      {alive > 0.05 && (
        <>
          <circle r={radius * 0.86} fill={KURZ.sunAmber} opacity={alive} />
          <circle r={radius * 0.68} fill={KURZ.sunYellow} opacity={alive} />
          <circle r={radius * 0.42} fill={KURZ.sunCore} opacity={0.9 * alive} />
        </>
      )}

      {/* Extinguished ghost ring */}
      {alive < 0.3 && (
        <circle
          r={radius * 1.08}
          fill="none"
          stroke="#475580"
          strokeWidth={3}
          strokeDasharray="10 10"
          opacity={1 - alive * 3}
        />
      )}
    </g>
  );
};

/**
 * High-contrast Kurzgesagt-style animated subtitle overlay synced to global frame.
 * Highlights the active spoken word in vibrant solar-gold or arctic-cyan.
 */
export const KurzgesagtCaptionsOverlay: React.FC<{
  show?: boolean;
}> = ({ show = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions: SUN_GOES_OUT_CAPTIONS,
        combineTokensWithinMilliseconds: 2600,
      }),
    [],
  );

  if (!show) return null;

  const currentMs = (frame / fps) * 1000;

  // Dynamic accent color matching the emotional arc of the video
  const highlightColor =
    currentMs < 19600
      ? KURZ.sunYellow
      : currentMs < 39000
        ? KURZ.iceCyan
        : currentMs < 49300
          ? "#FF8C42"
          : currentMs < 54700
            ? "#A78BFA"
            : KURZ.sunYellow;

  const activePage = pages.find((page, idx) => {
    const nextStart = pages[idx + 1]?.startMs ?? Infinity;
    const endMs = Math.min(page.startMs + page.durationMs + 280, nextStart);
    return currentMs >= page.startMs - 80 && currentMs <= endMs;
  });

  if (!activePage) return null;

  const entryOpacity = interpolate(
    currentMs,
    [activePage.startMs - 80, activePage.startMs + 120],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 46,
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          opacity: entryOpacity,
          backgroundColor: "rgba(6, 10, 26, 0.72)",
          backdropFilter: "blur(10px)",
          border: "1.5px solid rgba(255, 255, 255, 0.14)",
          borderRadius: 999,
          padding: "14px 36px",
          maxWidth: 1360,
          textAlign: "center",
          boxShadow: "0 14px 40px rgba(0, 0, 0, 0.45)",
        }}
      >
        <span
          style={{
            fontFamily: FONTS.body,
            fontSize: 36,
            fontWeight: 800,
            letterSpacing: "-0.01em",
            lineHeight: 1.25,
            color: "#FFFFFF",
          }}
        >
          {activePage.tokens.map((token, i) => {
            const isCurrent =
              currentMs >= token.fromMs && currentMs <= token.toMs + 60;
            const isPast = currentMs > token.toMs + 60;
            return (
              <span
                key={`${token.fromMs}-${i}`}
                style={{
                  color: isCurrent
                    ? highlightColor
                    : isPast
                      ? "#FFFFFF"
                      : "rgba(226, 232, 255, 0.72)",
                  textShadow: isCurrent
                    ? `0 0 18px ${highlightColor}88`
                    : "none",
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
