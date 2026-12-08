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
  SpikyMicrobe,
} from "../components/MicrobeKit";
import { MicrobiomeSwarm3D } from "../components/MicrobiomeThree";

const clampOpt = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Beat 1 (0..340): Deep indigo-purple (#1F0973) + MicrobiomeSwarm3D subtle background + iconic glowing Microbe Fingerprint (frame_007) + 3 category badges (1, 2, 3)!
 */
const FingerprintBeat: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const fpEnter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  // Shift fingerprint subtly up when the 3 badges pop in around frame 200
  const shiftUp = interpolate(frame, [185, 225], [0, -78], clampOpt);
  const fpScale = interpolate(frame, [185, 225], [1, 0.84], clampOpt);

  const badge1 = spring({ frame: frame - 205, fps, config: { damping: 11, stiffness: 145 } });
  const badge2 = spring({ frame: frame - 235, fps, config: { damping: 11, stiffness: 145 } });
  const badge3 = spring({ frame: frame - 265, fps, config: { damping: 11, stiffness: 145 } });

  // Deterministic colorful pill & crescent microbes nestled along the concentric fingerprint ridges (frame_007)
  const ridgeMicrobes = useMemo(() => {
    const rng = microRandom(307);
    const colors = [
      BIO.pinkBright,
      BIO.mintElectric,
      BIO.yellowCanary,
      BIO.cyanSky,
      BIO.tangerine,
      BIO.magentaHot,
      BIO.purpleLavender,
      BIO.white,
    ];
    const rings = [78, 134, 190, 246, 302];
    const items: Array<{
      id: number;
      ringIdx: number;
      angle: number;
      color: string;
      isDot: boolean;
      speed: number;
      phase: number;
    }> = [];
    let id = 0;
    rings.forEach((_, ringIdx) => {
      const count = 6 + ringIdx * 4;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + rng() * 0.25;
        items.push({
          id: id++,
          ringIdx,
          angle,
          color: colors[Math.floor(rng() * colors.length)],
          isDot: rng() > 0.65,
          speed: (ringIdx % 2 === 0 ? 1 : -1) * (0.004 + rng() * 0.005),
          phase: rng() * Math.PI * 2,
        });
      }
    });
    return items;
  }, []);

  const categories = [
    { num: "1", title: "SILENCIOSOS", color: BIO.mintElectric, textDark: true, pop: badge1, x: 540 },
    { num: "2", title: "PREJUDICIAIS", color: BIO.magentaHot, textDark: false, pop: badge2, x: 960 },
    { num: "3", title: "AMIGÁVEIS", color: BIO.yellowCanary, textDark: true, pop: badge3, x: 1380 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#1F0973" }}>
      {/* Subtle 3D glossy microbiome swarm in the deep background */}
      <AbsoluteFill style={{ opacity: 0.42 }}>
        <MicrobiomeSwarm3D seed={301} count={28} radius={6.8} speed={0.45} showCoreSphere={false} />
      </AbsoluteFill>

      <MicroConfettiBg seed={305} count={42} opacity={0.38} />

      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* ICONIC GLOWING MICROBE FINGERPRINT (frame_007) */}
        <g
          transform={`translate(960, ${475 + shiftUp}) rotate(-34) scale(${fpEnter * fpScale})`}
        >
          {/* Soft indigo radial core glow */}
          <ellipse cx={0} cy={0} rx={365} ry={290} fill="#4D29C4" opacity={0.28} />

          {/* Concentric rounded fingerprint ridge tracks */}
          {[
            { rx: 52, ry: 95, dash: "155 46", offset: 15 },
            { rx: 108, ry: 152, dash: "210 55 120 45", offset: 40 },
            { rx: 164, ry: 210, dash: "250 60 190 50", offset: 80 },
            { rx: 220, ry: 268, dash: "290 65 210 55", offset: 120 },
            { rx: 276, ry: 326, dash: "320 72 240 60", offset: 170 },
          ].map((arc, idx) => (
            <ellipse
              key={idx}
              cx={0}
              cy={0}
              rx={arc.rx}
              ry={arc.ry}
              fill="none"
              stroke="#7A65E8"
              strokeWidth={38}
              strokeLinecap="round"
              strokeDasharray={arc.dash}
              strokeDashoffset={arc.offset + Math.sin(frame * 0.03 + idx) * 10}
              opacity={0.72}
            />
          ))}

          {/* Inner central fingerprint core capsule */}
          <rect x={-16} y={-68} width={32} height={136} rx={16} fill="#7A65E8" opacity={0.85} />

          {/* Dozens of colorful animated pill & dot microbes riding inside the fingerprint ridges! */}
          {ridgeMicrobes.map((m) => {
            const rx = 52 + m.ringIdx * 56;
            const ry = 95 + m.ringIdx * 58;
            const a = m.angle + frame * m.speed;
            const mx = Math.cos(a) * rx;
            const my = Math.sin(a) * ry;
            const deg = (Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) * 180) / Math.PI;
            const pulse = 0.88 + Math.sin(frame * 0.14 + m.phase) * 0.16;

            if (m.isDot) {
              return (
                <circle
                  key={m.id}
                  cx={mx}
                  cy={my}
                  r={11 * pulse}
                  fill={m.color}
                />
              );
            }
            return (
              <g
                key={m.id}
                transform={`translate(${mx}, ${my}) rotate(${deg}) scale(${pulse})`}
              >
                <rect x={-18} y={-10} width={36} height={20} rx={10} fill={m.color} />
                <circle cx={-6} cy={-2} r={3.5} fill={BIO.white} opacity={0.85} />
              </g>
            );
          })}
        </g>

        {/* 3 GLOWING CATEGORY BADGES (1, 2, 3) popping smoothly at y = 805 (above 120px caption zone) */}
        {categories.map((cat) => (
          <g
            key={cat.num}
            transform={`translate(${cat.x}, 810) scale(${cat.pop})`}
            opacity={cat.pop}
          >
            <rect
              x={-185}
              y={-46}
              width={370}
              height={92}
              rx={46}
              fill="rgba(20, 10, 62, 0.86)"
              stroke={cat.color}
              strokeWidth={5}
            />
            <circle cx={-132} cy={0} r={32} fill={cat.color} />
            <text
              x={-132}
              y={12}
              textAnchor="middle"
              fill={cat.textDark ? BIO.ink : BIO.white}
              fontFamily={MICRO_FONTS.display}
              fontSize={38}
              fontWeight={900}
            >
              {cat.num}
            </text>
            <text
              x={22}
              y={11}
              textAnchor="middle"
              fill={BIO.white}
              fontFamily={MICRO_FONTS.display}
              fontSize={30}
              fontWeight={900}
              letterSpacing="0.06em"
            >
              {cat.title}
            </text>
          </g>
        ))}
      </svg>

      <KurzgesagtRibbonTag
        text="IMPRESSÃO DIGITAL MICROBIANA"
        bg={BIO.purpleBright}
        color={BIO.white}
        top={52}
        left={64}
      />
    </AbsoluteFill>
  );
};

/**
 * Beat 2 (340..640): Golden-yellow wavy skin terrain (frame_008) where cheerful mint spiky microbes lounge and bounce away red intruders!
 */
const SilentGuestsBeat: React.FC<{ localFrame: number; fps: number }> = ({
  localFrame,
  fps,
}) => {
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  // Two dark red intruder microbes swoop down and get bounced right back up!
  const intruder1Cycle = (localFrame - 50) % 130;
  const intruder1Active = localFrame >= 50;
  const intruder1Y = intruder1Active
    ? intruder1Cycle < 55
      ? interpolate(intruder1Cycle, [0, 55], [-120, 415], clampOpt)
      : interpolate(intruder1Cycle, [55, 115], [415, -140], clampOpt)
    : -140;
  const intruder1X = 760 + Math.sin(localFrame * 0.08) * 35;
  const bumpScale1 =
    intruder1Active && intruder1Cycle >= 50 && intruder1Cycle <= 68
      ? 1 + Math.sin(((intruder1Cycle - 50) / 18) * Math.PI) * 0.16
      : 1;

  const intruder2Cycle = (localFrame - 115) % 130;
  const intruder2Active = localFrame >= 115;
  const intruder2Y = intruder2Active
    ? intruder2Cycle < 55
      ? interpolate(intruder2Cycle, [0, 55], [-120, 400], clampOpt)
      : interpolate(intruder2Cycle, [55, 115], [400, -140], clampOpt)
    : -140;
  const intruder2X = 1290 + Math.cos(localFrame * 0.08) * 35;
  const bumpScale2 =
    intruder2Active && intruder2Cycle >= 50 && intruder2Cycle <= 68
      ? 1 + Math.sin(((intruder2Cycle - 50) / 18) * Math.PI) * 0.16
      : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: "#24087E" }}>
      <MicroConfettiBg seed={302} count={46} opacity={0.48} />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Distant purple ridge silhouette behind the golden skin */}
        <path
          d="M 0 650 Q 220 560 440 640 T 920 620 T 1420 650 T 1920 590 L 1920 1080 L 0 1080 Z"
          fill="#3711A3"
          opacity={0.7}
        />

        {/* Wavy Bright Golden-Yellow Skin Terrain (#FFB81C, directly inspired by frame_008) */}
        <g transform={`translate(0, ${(1 - enter) * 260})`}>
          {/* Midground golden hills */}
          <path
            d="M 0 540 Q 170 475 340 595 Q 490 505 640 565 Q 840 495 1040 615 Q 1340 640 1620 545 Q 1780 485 1920 530 L 1920 1080 L 0 1080 Z"
            fill="#FFB81C"
          />

          {/* Cute little cream-stemmed golden skin bulbs/follicles */}
          {[
            { x: 180, y: 630, r: 68, h: 120 },
            { x: 430, y: 720, r: 38, h: 74 },
            { x: 1755, y: 455, r: 72, h: 130 },
          ].map((bulb, idx) => (
            <g key={idx} transform={`translate(${bulb.x}, ${bulb.y})`}>
              <path
                d={`M 0 0 L 0 ${bulb.h} Q 0 ${bulb.h + 24} -26 ${bulb.h + 24}`}
                fill="none"
                stroke="#FFF5CC"
                strokeWidth={22}
                strokeLinecap="round"
              />
              <circle cx={0} cy={-bulb.r * 0.45} r={bulb.r} fill="#FFD646" />
              <path
                d={`M ${-bulb.r * 0.55} ${-bulb.r * 0.85} A ${bulb.r * 0.8} ${bulb.r * 0.8} 0 0 1 ${bulb.r * 0.4} ${-bulb.r * 0.9}`}
                fill="none"
                stroke={BIO.white}
                strokeWidth={10}
                strokeLinecap="round"
                opacity={0.65}
              />
            </g>
          ))}

          {/* Left orange-amber foreground slope */}
          <path d="M 0 590 Q 160 760 440 1080 L 0 1080 Z" fill="#F28A2E" />
          {/* Right bright butter-yellow foreground hill */}
          <path d="M 1920 485 Q 1620 580 1280 1080 L 1920 1080 Z" fill="#FFE675" />

          {/* Ground shadows under lounging microbes */}
          <ellipse cx={760} cy={835} rx={155} ry={34} fill="#E08F12" />
          <ellipse cx={1295} cy={815} rx={140} ry={30} fill="#E08F12" />

          {/* Tiny background lounging mint buddies */}
          <g transform="translate(430, 620) scale(0.42)">
            <SpikyMicrobe x={0} y={0} radius={58} color={BIO.mintElectric} spikeColor={BIO.tealDeep} mood="happy" />
          </g>
          <g transform="translate(1065, 625) scale(0.45)">
            <SpikyMicrobe x={0} y={0} radius={58} color={BIO.tealBright} spikeColor={BIO.tealDeep} mood="wink" />
          </g>

          {/* HERO LOUNGING MINT SPIKY MICROBE 1 (frame_008) */}
          <g transform={`translate(760, 685) scale(${1.48 * bumpScale1})`}>
            <SpikyMicrobe
              x={0}
              y={0}
              radius={82}
              color={BIO.mintElectric}
              spikeColor={BIO.mintDeep}
              mood="happy"
              spikes={8}
              bobPhase={0.5}
            />
          </g>

          {/* HERO LOUNGING MINT SPIKY MICROBE 2 (frame_008, stacked buddy!) */}
          <g transform={`translate(1290, 680) scale(${1.32 * bumpScale2})`}>
            <SpikyMicrobe
              x={0}
              y={0}
              radius={78}
              color="#14E5B8"
              spikeColor={BIO.tealDeep}
              mood="wink"
              spikes={7}
              bobPhase={2.0}
            />
            {/* Tiny cute mint baby microbe perched on its head! */}
            <g transform="translate(8, -118) scale(0.55)">
              <SpikyMicrobe
                x={0}
                y={0}
                radius={68}
                color="#38FFD2"
                spikeColor={BIO.mintDeep}
                mood="happy"
                spikes={0}
                bobPhase={2.6}
              />
            </g>
          </g>
        </g>

        {/* Darker crimson intruder microbes bouncing off the occupied skin territory! */}
        <g transform={`translate(${intruder1X}, ${intruder1Y}) rotate(${localFrame * 3})`}>
          <SpikyMicrobe
            x={0}
            y={0}
            radius={58}
            color="#C91444"
            spikeColor="#7D0828"
            mood="angry"
            spikes={8}
            bobPhase={0.2}
          />
        </g>

        <g transform={`translate(${intruder2X}, ${intruder2Y}) rotate(${-localFrame * 2.6})`}>
          <CapsuleMicrobe
            x={0}
            y={0}
            w={78}
            h={128}
            color="#B81242"
            shadeColor="#6E0624"
            mood="angry"
            bobPhase={1.4}
          />
        </g>

        {/* Comic "BOING!" shield ripple rings when intruders are repelled */}
        {bumpScale1 > 1.01 && (
          <circle
            cx={760}
            cy={535}
            r={85 + (bumpScale1 - 1) * 420}
            fill="none"
            stroke={BIO.cyanIce}
            strokeWidth={9}
            opacity={0.85}
          />
        )}
        {bumpScale2 > 1.01 && (
          <circle
            cx={1290}
            cy={530}
            r={85 + (bumpScale2 - 1) * 420}
            fill="none"
            stroke={BIO.cyanIce}
            strokeWidth={9}
            opacity={0.85}
          />
        )}
      </svg>

      <KurzgesagtRibbonTag
        text="1. HÓSPEDES SILENCIOSOS"
        bg={BIO.mintElectric}
        color={BIO.ink}
        top={52}
        left={64}
      />
    </AbsoluteFill>
  );
};

/**
 * Helper: Mischievous neon-pink triangular tooth bacteria (frame_009).
 */
const TriangleToothMicrobe: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  color?: string;
  shade?: string;
  phase?: number;
}> = ({
  x,
  y,
  scale = 1,
  rotation = 0,
  color = BIO.pinkBright,
  shade = "#C21365",
  phase = 0,
}) => {
  const frame = useCurrentFrame();
  const wiggle = Math.sin(frame * 0.2 + phase) * 6;
  const bob = Math.sin(frame * 0.14 + phase) * 8;

  return (
    <g transform={`translate(${x}, ${y + bob}) rotate(${rotation + wiggle}) scale(${scale})`}>
      {/* Rounded triangle shadow edge */}
      <path
        d="M 8 -105 Q 32 -118 46 -94 L 118 48 Q 130 74 102 82 L -94 82 Q -122 74 -110 48 L -38 -94 Q -24 -118 0 -105 Z"
        fill={shade}
      />
      {/* Main vibrant pink triangle body */}
      <path
        d="M -6 -108 Q 18 -122 32 -98 L 102 44 Q 114 70 86 78 L -98 78 Q -126 70 -114 44 L -44 -98 Q -30 -122 -6 -108 Z"
        fill={color}
      />
      {/* Glossy white specular highlight pills */}
      <rect
        x={-68}
        y={-64}
        width={18}
        height={64}
        rx={9}
        transform="rotate(26 -58 -32)"
        fill={BIO.white}
        opacity={0.92}
      />
      <circle cx={-82} cy={22} r={9} fill={BIO.white} opacity={0.92} />

      {/* Sneaky mischievous face with tiny fangs */}
      <g transform="translate(-4, 16)">
        <rect x={-32} y={-32} width={64} height={11} rx={5.5} fill={shade} opacity={0.7} />
        <path d="M -42 -10 Q -32 -22 -22 -10" fill="none" stroke={BIO.white} strokeWidth={7} strokeLinecap="round" />
        <path d="M 22 -10 Q 32 -22 42 -10" fill="none" stroke={BIO.white} strokeWidth={7} strokeLinecap="round" />
        {/* Rosy cheek dots */}
        <circle cx={-56} cy={4} r={10} fill="#FF8AC2" opacity={0.65} />
        <circle cx={56} cy={4} r={10} fill="#FF8AC2" opacity={0.65} />
        {/* Toothy grinning mouth */}
        <rect x={-26} y={-8} width={52} height={32} rx={16} fill={BIO.ink} />
        <polygon points="-14,-8 -6,6 2,-8" fill={BIO.white} />
        <polygon points="4,-8 12,6 20,-8" fill={BIO.white} />
      </g>
    </g>
  );
};

/**
 * Beat 3 (640..1080): Royal purple backdrop with huge glossy white teeth + neon-pink triangular bacteria fizzing sizzling yellow acid puddles! (frame_009)
 */
const AcidTeethBeat: React.FC<{ localFrame: number; fps: number }> = ({
  localFrame,
  fps,
}) => {
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 105 },
  });
  const acidSpread = interpolate(localFrame, [70, 290], [0, 1], clampOpt);

  const fizzBubbles = useMemo(() => {
    const rng = microRandom(309);
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      x: 240 + rng() * 1440,
      baseY: 640 + rng() * 60,
      r: 8 + rng() * 18,
      speed: 1.8 + rng() * 2.4,
      offset: rng() * 100,
    }));
  }, []);

  return (
    <AbsoluteFill style={{ backgroundColor: "#4A0594" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Soft vertical purple pill-clouds in background (frame_009) */}
        {[
          { x: 180, y: 120, w: 120, h: 380 },
          { x: 520, y: 240, w: 150, h: 360 },
          { x: 980, y: 60, w: 170, h: 340 },
          { x: 1420, y: 190, w: 140, h: 390 },
          { x: 1740, y: 90, w: 130, h: 360 },
        ].map((c, idx) => (
          <rect
            key={idx}
            x={c.x}
            y={c.y + Math.sin(localFrame * 0.04 + idx) * 16}
            width={c.w}
            height={c.h}
            rx={c.w / 2}
            fill="#6010B8"
            opacity={0.48}
          />
        ))}

        {/* Mischievous Neon-Pink Triangular Bacteria peeking & partying on the teeth! */}
        <g transform={`translate(0, ${(1 - enter) * 180})`}>
          <TriangleToothMicrobe
            x={420}
            y={565}
            scale={1.32}
            rotation={-22}
            color="#D90E74"
            shade="#8C054B"
            phase={0.3}
          />
          <TriangleToothMicrobe
            x={950}
            y={530}
            scale={1.18}
            rotation={14}
            color={BIO.pinkBright}
            shade="#BA1360"
            phase={1.5}
          />
          <TriangleToothMicrobe
            x={1450}
            y={560}
            scale={1.38}
            rotation={28}
            color="#FF4A98"
            shade="#C41468"
            phase={2.7}
          />
          <TriangleToothMicrobe
            x={175}
            y={590}
            scale={1.0}
            rotation={16}
            color="#FF3D8B"
            shade="#B5125A"
            phase={3.6}
          />
        </g>

        {/* HUGE GLOSSY WHITE ROUNDED TEETH ALONG THE LOWER HALF (crowns prominent at y=600..900) */}
        <g transform={`translate(0, ${(1 - enter) * 240})`}>
          {/* Left Tooth */}
          <g transform="translate(360, 790)">
            <rect x={-320} y={-165} width={640} height={420} rx={145} fill={BIO.white} />
            <rect x={-225} y={-88} width={450} height={116} rx={58} fill="#EEDDFF" />
          </g>

          {/* Center Tooth */}
          <g transform="translate(1030, 775)">
            <rect x={-330} y={-165} width={660} height={430} rx={150} fill={BIO.white} />
            <rect x={-230} y={-88} width={460} height={116} rx={58} fill="#EEDDFF" />
          </g>

          {/* Right Tooth */}
          <g transform="translate(1690, 795)">
            <rect x={-300} y={-165} width={600} height={420} rx={145} fill={BIO.white} />
            <rect x={-205} y={-88} width={410} height={116} rx={58} fill="#EEDDFF" />
          </g>

          {/* SIZZLING NEON-YELLOW ACID PUDDLES MELTING THE ENAMEL! */}
          {acidSpread > 0.01 && (
            <g opacity={acidSpread}>
              {/* Acid Puddle 1 (Left tooth) */}
              <ellipse
                cx={410}
                cy={642}
                rx={165 * acidSpread}
                ry={34 * acidSpread}
                fill={BIO.yellowCanary}
              />
              <rect
                x={360}
                y={640}
                width={34}
                height={75 * acidSpread}
                rx={17}
                fill={BIO.yellowCanary}
              />
              <rect
                x={445}
                y={640}
                width={26}
                height={54 * acidSpread}
                rx={13}
                fill="#D4FF00"
              />

              {/* Acid Puddle 2 (Center tooth) */}
              <ellipse
                cx={995}
                cy={628}
                rx={210 * acidSpread}
                ry={38 * acidSpread}
                fill="#D8FF00"
              />
              <rect
                x={920}
                y={626}
                width={38}
                height={95 * acidSpread}
                rx={19}
                fill="#D8FF00"
              />
              <rect
                x={1040}
                y={626}
                width={30}
                height={68 * acidSpread}
                rx={15}
                fill={BIO.yellowCanary}
              />

              {/* Acid Puddle 3 (Right tooth) */}
              <ellipse
                cx={1545}
                cy={646}
                rx={155 * acidSpread}
                ry={32 * acidSpread}
                fill={BIO.yellowCanary}
              />
              <rect
                x={1505}
                y={644}
                width={32}
                height={72 * acidSpread}
                rx={16}
                fill="#D4FF00"
              />
            </g>
          )}
        </g>

        {/* Rising Fizzing Acid Vapor Bubbles */}
        {acidSpread > 0.05 &&
          fizzBubbles.map((b) => {
            const cycle = (localFrame * b.speed + b.offset) % 210;
            const by = b.baseY - cycle * 1.35;
            const bx = b.x + Math.sin(localFrame * 0.12 + b.id) * 14;
            const op = interpolate(cycle, [0, 25, 160, 210], [0, 0.9, 0.85, 0], clampOpt) * acidSpread;
            return (
              <g key={b.id} transform={`translate(${bx}, ${by})`} opacity={op}>
                <circle r={b.r} fill="#E5FF00" />
                <circle cx={-b.r * 0.3} cy={-b.r * 0.3} r={b.r * 0.25} fill={BIO.white} />
              </g>
            );
          })}

        {/* Acid warning pill near top-right */}
        <g
          transform={`translate(1575, 88) scale(${interpolate(localFrame, [85, 110], [0, 1], clampOpt)})`}
        >
          <rect x={-165} y={-32} width={330} height={64} rx={32} fill={BIO.yellowCanary} />
          <text
            x={0}
            y={10}
            textAnchor="middle"
            fill={BIO.ink}
            fontFamily={MICRO_FONTS.display}
            fontSize={29}
            fontWeight={900}
            letterSpacing="0.06em"
          >
            ÁCIDO CORROSIVO
          </text>
        </g>
      </svg>

      <KurzgesagtRibbonTag
        text="2. HÓSPEDES PREJUDICIAIS"
        bg={BIO.magentaHot}
        color={BIO.white}
        top={52}
        left={64}
      />
    </AbsoluteFill>
  );
};

/**
 * Beat 4 (1080..1305): Bold tri-band sunset backdrop (coral-pink / hot magenta / warm tangerine, frame_011) + cheerful stacked friendly microbe totem!
 */
const FriendlyTotemBeat: React.FC<{ localFrame: number; fps: number }> = ({
  localFrame,
  fps,
}) => {
  const basePop = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 120 } });
  const midPop = spring({ frame: localFrame - 12, fps, config: { damping: 11, stiffness: 130 } });
  const topPop = spring({ frame: localFrame - 24, fps, config: { damping: 10, stiffness: 140 } });
  const sidePop = spring({ frame: localFrame - 34, fps, config: { damping: 11, stiffness: 130 } });

  const sway = Math.sin(localFrame * 0.12) * 3.5;
  const bounce = Math.abs(Math.sin(localFrame * 0.14)) * 12;

  return (
    <AbsoluteFill>
      {/* BOLD TRI-BAND SUNSET BACKDROP (frame_011) */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <rect x={0} y={0} width={1920} height={350} fill="#E3449C" />
        <rect x={0} y={350} width={1920} height={350} fill="#EE1271" />
        <rect x={0} y={700} width={1920} height={380} fill="#FF9843" />

        {/* Ground shadow beneath the stacked totem (kept well above bottom 120px caption zone) */}
        <rect x={715} y={785} width={490} height={112} rx={56} fill="#DC7A43" opacity={0.75} />

        {/* STACKED CHEERFUL TOTEM OF FRIENDLY MICROBES (frame_011) */}
        <g transform={`translate(960, ${845 - bounce * 0.4}) rotate(${sway})`}>
          {/* TIER 1 (Bottom): Wide glossy electric-violet bell base */}
          <g transform={`scale(${basePop})`}>
            <path
              d="M -178 15 C -222 15 -235 -58 -198 -108 L -142 -192 L 142 -192 L 198 -108 C 235 -58 222 15 178 15 Z"
              fill="#6C35F5"
            />
            <path
              d="M 142 -192 L 198 -108 C 235 -58 222 15 178 15 L 80 15 C 145 -22 145 -105 95 -192 Z"
              fill="#5322D6"
              opacity={0.65}
            />
            {/* Lavender ice upper dome */}
            <path
              d="M -142 -192 A 142 128 0 0 1 142 -192 Z"
              fill="#C7C5FF"
            />
            {/* White specular dots */}
            <circle cx={-168} cy={-62} r={22} fill={BIO.white} />
            <circle cx={-98} cy={-225} r={14} fill={BIO.white} />
          </g>

          {/* TIER 2 (Middle): Rosy pink friendly spherical buddy */}
          <g transform={`translate(0, -352) scale(${midPop})`}>
            <circle r={108} fill="#FF73B4" />
            <path
              d="M 30 -104 A 108 108 0 0 1 30 104 A 84 108 0 0 0 30 -104 Z"
              fill="#E54F95"
              opacity={0.5}
            />
            <circle cx={-66} cy={-44} r={14} fill={BIO.white} />
            {/* Cute waving little pink arms */}
            <path
              d={`M -94 -8 Q -156 ${-45 - Math.sin(localFrame * 0.25) * 24} -170 ${-82 - Math.sin(localFrame * 0.25) * 28}`}
              fill="none"
              stroke="#FF73B4"
              strokeWidth={24}
              strokeLinecap="round"
            />
            <path
              d={`M 94 -8 Q 156 ${-45 + Math.sin(localFrame * 0.25) * 24} 170 ${-82 + Math.sin(localFrame * 0.25) * 28}`}
              fill="none"
              stroke="#FF73B4"
              strokeWidth={24}
              strokeLinecap="round"
            />
          </g>

          {/* TIER 3 (Top Crown): Bright canary-yellow helmet microbe with teal chin & cute purple robot visor (frame_011) */}
          <g transform={`translate(0, ${-552 - bounce * 0.5}) scale(${topPop})`}>
            {/* Cyan-teal chin collar */}
            <path d="M -126 14 A 136 96 0 0 0 126 14 Z" fill="#10B8D4" />
            <circle cx={-82} cy={38} r={11} fill={BIO.white} />
            {/* Canary-yellow helmet dome */}
            <path d="M -132 14 L -132 -52 A 132 122 0 0 1 132 -52 L 132 14 Z" fill={BIO.yellowCanary} />
            {/* Glossy white crown pill */}
            <path
              d="M -68 -118 A 96 96 0 0 1 4 -146"
              fill="none"
              stroke={BIO.white}
              strokeWidth={24}
              strokeLinecap="round"
            />
            {/* Lavender-purple Astronaut/Robot Visor */}
            <rect x={-146} y={-106} width={250} height={134} rx={42} fill="#C2B5FF" />
            <rect x={-122} y={-84} width={202} height={90} rx={26} fill="#6C35F5" />
            {/* Glowing happy visor eyes & smile */}
            <rect x={-96} y={-58} width={24} height={40} rx={12} fill={BIO.white} />
            <rect x={22} y={-58} width={24} height={40} rx={12} fill={BIO.white} />
            <path
              d="M -44 -34 Q -22 -12 0 -34"
              fill="none"
              stroke={BIO.ink}
              strokeWidth={16}
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Cheerful flanking friendly companions waving on left & right */}
        <g transform={`translate(450, 625) scale(${sidePop})`}>
          <CapsuleMicrobe
            x={0}
            y={0}
            w={104}
            h={174}
            color={BIO.mintElectric}
            shadeColor={BIO.mintDeep}
            rotation={-12}
            mood="happy"
            bobPhase={0.6}
          />
        </g>
        <g transform={`translate(1470, 625) scale(${sidePop})`}>
          <SpikyMicrobe
            x={0}
            y={0}
            radius={82}
            color={BIO.cyanSky}
            spikeColor={BIO.blueElectric}
            mood="wink"
            spikes={8}
            bobPhase={1.9}
          />
        </g>
      </svg>

      <KurzgesagtRibbonTag
        text="3. COMPANHEIROS AMIGÁVEIS"
        bg={BIO.yellowCanary}
        color={BIO.ink}
        top={52}
        left={64}
      />
    </AbsoluteFill>
  );
};

export const Scene03MicrobeFingerprint: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat2Opacity = interpolate(frame, [330, 348], [0, 1], clampOpt);
  const beat3Opacity = interpolate(frame, [630, 648], [0, 1], clampOpt);
  const beat4Opacity = interpolate(frame, [1070, 1088], [0, 1], clampOpt);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1F0973" }}>
      {frame < 352 && <FingerprintBeat frame={frame} fps={fps} />}

      {frame >= 330 && frame < 652 && (
        <AbsoluteFill style={{ opacity: beat2Opacity }}>
          <SilentGuestsBeat localFrame={Math.max(0, frame - 340)} fps={fps} />
        </AbsoluteFill>
      )}

      {frame >= 630 && frame < 1092 && (
        <AbsoluteFill style={{ opacity: beat3Opacity }}>
          <AcidTeethBeat localFrame={Math.max(0, frame - 640)} fps={fps} />
        </AbsoluteFill>
      )}

      {frame >= 1070 && (
        <AbsoluteFill style={{ opacity: beat4Opacity }}>
          <FriendlyTotemBeat localFrame={Math.max(0, frame - 1080)} fps={fps} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export default Scene03MicrobeFingerprint;
