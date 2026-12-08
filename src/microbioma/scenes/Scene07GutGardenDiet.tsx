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
/* Reusable Flat-Vector Food Icons for Beat 1 Grid (frame_026)                */
/* -------------------------------------------------------------------------- */
type FoodKind =
  | "broccoli"
  | "leaf"
  | "carrot"
  | "apple"
  | "donut"
  | "chocolate"
  | "lollipop"
  | "candy"
  | "fries"
  | "butter"
  | "burger"
  | "cheese";

const FoodVectorIcon: React.FC<{ kind: FoodKind }> = ({ kind }) => {
  switch (kind) {
    case "broccoli":
      return (
        <g>
          <rect x={-18} y={8} width={36} height={58} rx={14} fill="#14C992" />
          <circle cx={-30} cy={-10} r={28} fill="#0FE3A4" />
          <circle cx={30} cy={-10} r={28} fill="#0FE3A4" />
          <circle cx={0} cy={-26} r={34} fill="#1CF2B3" />
          <path d="M -18 -42 A 22 22 0 0 1 8 -46" fill="none" stroke={BIO.white} strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    case "leaf":
      return (
        <g transform="rotate(-18)">
          <path d="M 0 -58 C 48 -42 54 18 0 52 C -54 18 -48 -42 0 -58 Z" fill="#16E8B5" />
          <path d="M 0 -58 C 48 -42 54 18 0 52 Z" fill="#09B896" opacity={0.4} />
          <line x1={0} y1={-40} x2={0} y2={62} stroke="#07856C" strokeWidth={8} strokeLinecap="round" />
          <rect x={-26} y={-28} width={10} height={28} rx={5} fill={BIO.white} opacity={0.85} />
        </g>
      );
    case "carrot":
      return (
        <g transform="rotate(28)">
          <rect x={-16} y={-64} width={12} height={28} rx={6} fill="#16E8B5" transform="rotate(-20 -10 -50)" />
          <rect x={4} y={-64} width={12} height={28} rx={6} fill="#16E8B5" transform="rotate(20 10 -50)" />
          <path d="M -30 -38 Q 0 -46 30 -38 L 8 56 Q 0 68 -8 56 Z" fill="#FF7B24" />
          <rect x={-16} y={-26} width={10} height={36} rx={5} fill={BIO.white} opacity={0.85} />
          <line x1={-12} y1={14} x2={12} y2={14} stroke="#D9530A" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case "apple":
      return (
        <g>
          <path d="M 0 -40 Q 8 -60 22 -56" fill="none" stroke="#16E8B5" strokeWidth={10} strokeLinecap="round" />
          <circle cx={-20} cy={4} r={38} fill="#16E8B5" />
          <circle cx={20} cy={4} r={38} fill="#16E8B5" />
          <circle cx={20} cy={8} r={32} fill="#09B896" opacity={0.35} />
          <path d="M -38 -12 A 28 28 0 0 1 -18 -26" fill="none" stroke={BIO.white} strokeWidth={9} strokeLinecap="round" />
        </g>
      );
    case "donut":
      return (
        <g transform="rotate(-24)">
          <rect x={-60} y={-44} width={120} height={88} rx={44} fill="#F5A623" />
          <rect x={-56} y={-44} width={112} height={74} rx={37} fill="#7B4652" />
          <rect x={-22} y={-12} width={44} height={24} rx={12} fill="#290898" />
          {/* Glossy icing highlight */}
          <path d="M -34 -32 L 18 -32" stroke={BIO.white} strokeWidth={9} strokeLinecap="round" />
          <circle cx={34} cy={-26} r={5} fill={BIO.white} />
          {/* Drips */}
          <rect x={28} y={14} width={14} height={24} rx={7} fill="#7B4652" />
          <rect x={-26} y={18} width={12} height={20} rx={6} fill="#7B4652" />
        </g>
      );
    case "chocolate":
      return (
        <g>
          <rect x={-56} y={-42} width={112} height={84} rx={12} fill="#8D4E59" />
          <rect x={-56} y={-42} width={46} height={84} rx={10} fill="#6E3943" />
          <polygon points="8,-26 42,-26 42,10" fill="#E37B8F" />
          <rect x={-44} y={-28} width={22} height={56} rx={6} fill="#5C2D36" opacity={0.5} />
        </g>
      );
    case "lollipop":
      return (
        <g>
          <line x1={18} y1={18} x2={58} y2={58} stroke={BIO.white} strokeWidth={13} strokeLinecap="round" />
          <circle cx={-6} cy={-6} r={50} fill="#8E4E6E" />
          <circle cx={-8} cy={-8} r={44} fill="#F5A623" />
          {/* Swirl stripes */}
          <path
            d="M -8 -8 C 8 -22 30 -14 26 8 C 22 30 -14 38 -32 16 C -46 -4 -34 -40 -2 -44"
            fill="none"
            stroke="#8E4E6E"
            strokeWidth={13}
            strokeLinecap="round"
          />
          <path d="M -30 -30 A 34 34 0 0 1 6 -40" fill="none" stroke={BIO.white} strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    case "candy":
      return (
        <g transform="rotate(34)">
          <polygon points="-64,-18 -26,0 -64,18" fill="#F5A623" />
          <polygon points="64,-18 26,0 64,18" fill="#E36D88" />
          <circle cx={0} cy={0} r={34} fill="#F59B23" />
          <path d="M -28 10 A 34 34 0 0 0 28 10 Z" fill="#B55B75" opacity={0.75} />
          <circle cx={-10} cy={-12} r={11} fill={BIO.white} />
        </g>
      );
    case "fries":
      return (
        <g>
          <rect x={-58} y={-10} width={116} height={32} rx={10} fill="#FFB81C" />
          <rect x={-44} y={-46} width={96} height={32} rx={10} fill="#FF7B1C" transform="rotate(-38 0 -30)" />
          <rect x={-36} y={-18} width={104} height={34} rx={10} fill="#FF8C1A" transform="rotate(36 16 -2)" />
          <rect x={-34} y={-2} width={36} height={10} rx={5} fill={BIO.white} opacity={0.7} />
        </g>
      );
    case "butter":
      return (
        <g>
          <rect x={-52} y={-26} width={104} height={52} rx={14} fill="#FFE866" />
          <rect x={-52} y={4} width={104} height={22} rx={10} fill="#FFAE2B" />
          <rect x={-38} y={-16} width={44} height={10} rx={5} fill={BIO.white} opacity={0.9} />
        </g>
      );
    case "burger":
      return (
        <g>
          <path d="M -48 -8 L 48 -8 C 48 -46 -48 -46 -48 -8 Z" fill="#F5A105" />
          <circle cx={-26} cy={-26} r={7} fill={BIO.white} />
          <rect x={-52} y={-4} width={104} height={14} rx={7} fill="#16E8B5" />
          <rect x={-52} y={10} width={104} height={20} rx={10} fill="#8C4842" />
          <rect x={-48} y={30} width={96} height={18} rx={9} fill="#F5A105" />
        </g>
      );
    case "cheese":
      return (
        <g>
          <polygon points="-54,28 54,28 38,-34 -34,-12" fill={BIO.yellowCanary} />
          <rect x={-54} y={16} width={108} height={24} rx={10} fill="#F5A105" />
          <circle cx={-12} cy={4} r={10} fill="#E88D00" />
          <circle cx={24} cy={-4} r={8} fill="#E88D00" />
          <rect x={-26} y={-16} width={36} height={8} rx={4} fill={BIO.white} opacity={0.85} />
        </g>
      );
  }
};

/* -------------------------------------------------------------------------- */
/* Beat 1 (0..420): 4x3 Kurzgesagt Food Icon Grid (frame_026)                 */
/* -------------------------------------------------------------------------- */
const FoodGridBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items: Array<{ kind: FoodKind; col: number; row: number; group: number; popAt: number }> = [
    // Group 0: Fibras e folhas verdes (0..140)
    { kind: "broccoli", col: 0, row: 0, group: 0, popAt: 10 },
    { kind: "leaf", col: 0, row: 1, group: 0, popAt: 32 },
    { kind: "carrot", col: 0, row: 2, group: 0, popAt: 54 },
    { kind: "apple", col: 1, row: 0, group: 0, popAt: 76 },
    // Group 1: Açúcares e amidos (140..280)
    { kind: "donut", col: 1, row: 1, group: 1, popAt: 140 },
    { kind: "chocolate", col: 1, row: 2, group: 1, popAt: 168 },
    { kind: "lollipop", col: 2, row: 0, group: 1, popAt: 196 },
    { kind: "candy", col: 2, row: 1, group: 1, popAt: 224 },
    // Group 2: Batata frita gordurosa e manteiga (280..420)
    { kind: "fries", col: 2, row: 2, group: 2, popAt: 278 },
    { kind: "butter", col: 3, row: 0, group: 2, popAt: 304 },
    { kind: "burger", col: 3, row: 1, group: 2, popAt: 332 },
    { kind: "cheese", col: 3, row: 2, group: 2, popAt: 358 },
  ];

  const activeGroup = frame < 138 ? 0 : frame < 275 ? 1 : 2;
  const groupLabels = [
    { text: "FIBRAS & FOLHAS VERDES", bg: BIO.mintDeep },
    { text: "AÇÚCARES & AMIDOS", bg: BIO.magentaHot },
    { text: "BATATA FRITA & MANTEIGA", bg: "#F57C00" },
  ];

  const colXs = [360, 760, 1160, 1560];
  const rowYs = [290, 535, 780];

  return (
    <AbsoluteFill style={{ backgroundColor: "#280896", overflow: "hidden" }}>
      <MicroConfettiBg seed={71} count={58} opacity={0.6} />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {items.map((item, idx) => {
          const pop = spring({
            frame: Math.max(0, frame - item.popAt),
            fps,
            config: { damping: 12, stiffness: 155 },
          });
          if (pop <= 0.01) return null;

          const cx = colXs[item.col];
          const cy = rowYs[item.row];
          const isHighlighted = item.group === activeGroup;
          const bob = Math.sin(frame * 0.09 + idx * 1.1) * 7;
          const scale = pop * (isHighlighted ? 1.12 : 0.94);

          return (
            <g key={idx} transform={`translate(${cx}, ${cy + bob}) scale(${scale})`}>
              {/* White radial burst lines like frame_026 on active group */}
              {isHighlighted && (
                <g opacity={0.85}>
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const pulse = 74 + Math.sin(frame * 0.25 + idx) * 8;
                    return (
                      <line
                        key={deg}
                        x1={Math.cos(rad) * pulse}
                        y1={Math.sin(rad) * pulse}
                        x2={Math.cos(rad) * (pulse + 22)}
                        y2={Math.sin(rad) * (pulse + 22)}
                        stroke={BIO.white}
                        strokeWidth={9}
                        strokeLinecap="round"
                      />
                    );
                  })}
                </g>
              )}
              <FoodVectorIcon kind={item.kind} />
            </g>
          );
        })}
      </svg>

      {/* Active Category Ribbon Tag */}
      <KurzgesagtRibbonTag
        text={groupLabels[activeGroup].text}
        bg={groupLabels[activeGroup].bg}
        top={48}
        left={54}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Beat 2 (420..880): Vibrant Gut Garden (Healthy Left vs Fast Food Right)    */
/* -------------------------------------------------------------------------- */
const GutGardenBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const growLeft = spring({ frame, fps, config: { damping: 14, stiffness: 95 } });
  const growRight = spring({ frame: Math.max(0, frame - 35), fps, config: { damping: 14, stiffness: 95 } });
  const sway = Math.sin(frame * 0.07) * 5;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Split garden sky */}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 960, backgroundColor: "#0CA8B8" }} />
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 960, width: 960, backgroundColor: "#3D0A8C" }} />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {/* Left Garden Soft Hills & Soil */}
        <path d="M 0 650 Q 260 540 520 630 T 960 615 L 960 1080 L 0 1080 Z" fill="#0BC29D" />
        <path d="M 0 770 Q 320 700 640 770 T 960 750 L 960 1080 L 0 1080 Z" fill="#088F77" />

        {/* Right Garden Soft Hills & Soil */}
        <path d="M 960 615 Q 1240 525 1480 620 T 1920 630 L 1920 1080 L 960 1080 Z" fill="#6F14A8" />
        <path d="M 960 750 Q 1260 695 1580 765 T 1920 755 L 1920 1080 L 960 1080 Z" fill="#4D0A75" />

        {/* LEFT: Healthy Broccoli Trees & Sprouts Blooming Cheerful Mint Microbes */}
        {[
          { x: 220, y: 740, h: 250, scale: 1.0 },
          { x: 485, y: 715, h: 310, scale: 1.25 },
          { x: 750, y: 745, h: 235, scale: 0.95 },
        ].map((tree, idx) => {
          const sprout = spring({
            frame: Math.max(0, frame - idx * 14),
            fps,
            config: { damping: 13, stiffness: 110 },
          });
          return (
            <g
              key={idx}
              transform={`translate(${tree.x}, ${tree.y}) scale(${sprout}) rotate(${sway * (idx === 1 ? 0.6 : -0.8)})`}
            >
              {/* Thick green stem */}
              <rect x={-26} y={-tree.h} width={52} height={tree.h + 24} rx={24} fill="#14C992" />
              {/* Leaf blades */}
              <ellipse cx={-56} cy={-tree.h * 0.45} rx={44} ry={20} fill="#1CF2B3" transform="rotate(-24 -56 -110)" />
              <ellipse cx={56} cy={-tree.h * 0.52} rx={44} ry={20} fill="#1CF2B3" transform="rotate(24 56 -125)" />
              {/* Lush broccoli canopy */}
              <circle cx={-66} cy={-tree.h - 8} r={54 * tree.scale} fill="#0FE3A4" />
              <circle cx={66} cy={-tree.h - 8} r={54 * tree.scale} fill="#0FE3A4" />
              <circle cx={0} cy={-tree.h - 46} r={66 * tree.scale} fill="#25FFBF" />
              <path
                d={`M -34 ${-tree.h - 76} A 42 42 0 0 1 18 ${-tree.h - 82}`}
                fill="none"
                stroke={BIO.white}
                strokeWidth={12}
                strokeLinecap="round"
              />
            </g>
          );
        })}

        {/* Blooming Cheerful Mint & Sunny-Yellow Friendly Microbes (Left) */}
        <g transform={`scale(${growLeft})`} style={{ transformOrigin: "480px 440px" }}>
          <SpikyMicrobe x={250} y={320} radius={66} color={BIO.mintElectric} spikeColor={BIO.mintDeep} mood="happy" bobPhase={0.3} />
          <CapsuleMicrobe x={495} y={240} w={78} h={134} color={BIO.yellowCanary} shadeColor="#E09B00" rotation={-10} mood="wink" bobPhase={1.4} />
          <SpikyMicrobe x={735} y={345} radius={60} color="#54FFE0" spikeColor="#0BB896" mood="happy" bobPhase={2.4} />
          <CapsuleMicrobe x={370} y={530} w={68} h={114} color={BIO.cyanSky} shadeColor={BIO.blueElectric} rotation={12} mood="happy" bobPhase={3.2} />
        </g>

        {/* RIGHT: Fast Food Plants Blooming Bouncy Neon-Pink Microbes */}
        {[
          { x: 1185, y: 745, kind: "fries" },
          { x: 1455, y: 715, kind: "burger" },
          { x: 1720, y: 745, kind: "donut" },
        ].map((plant, idx) => {
          const sprout = spring({
            frame: Math.max(0, frame - 30 - idx * 14),
            fps,
            config: { damping: 13, stiffness: 110 },
          });
          return (
            <g key={idx} transform={`translate(${plant.x}, ${plant.y}) scale(${sprout})`}>
              {/* Stalk */}
              <rect x={-18} y={-230} width={36} height={250} rx={18} fill="#B8167A" />
              {/* Fast food blossom */}
              <g transform={`translate(0, ${-245 + Math.sin(frame * 0.1 + idx) * 8}) scale(1.45)`}>
                <FoodVectorIcon kind={plant.kind as FoodKind} />
              </g>
            </g>
          );
        })}

        {/* Bouncy Neon-Pink Fast-Food Microbes (Right) */}
        <g transform={`scale(${growRight})`} style={{ transformOrigin: "1440px 440px" }}>
          <SpikyMicrobe x={1220} y={310} radius={68} color={BIO.pinkBright} spikeColor={BIO.magentaHot} mood="happy" bobPhase={0.6} />
          <CapsuleMicrobe x={1465} y={245} w={84} h={142} color={BIO.magentaHot} shadeColor="#A30B58" rotation={12} mood="smirk" bobPhase={1.9} />
          <SpikyMicrobe x={1695} y={335} radius={62} color="#FF6BB3" spikeColor={BIO.magentaHot} mood="wink" bobPhase={2.8} />
          <CapsuleMicrobe x={1330} y={535} w={70} h={118} color={BIO.coral} shadeColor="#C7341C" rotation={-14} mood="happy" bobPhase={3.6} />
        </g>

        {/* Center vertical divider */}
        <line x1={960} y1={0} x2={960} y2={1080} stroke="rgba(255,255,255,0.35)" strokeWidth={8} />
      </svg>

      {/* Top Labels */}
      <KurzgesagtRibbonTag text="JARDIM SAUDÁVEL" bg={BIO.mintDeep} top={48} left={54} />
      <KurzgesagtRibbonTag text="FAST FOOD" bg={BIO.magentaHot} top={48} left={1014} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Reusable Yellow-Skinned Boy Character (frame_027 & frame_028)              */
/* -------------------------------------------------------------------------- */
const YellowBoy: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mode: "munching" | "entranced";
  frame: number;
}> = ({ x, y, scale = 1, mode, frame }) => {
  const chew = mode === "munching" ? Math.sin(frame * 0.28) * 14 : 0;
  const headTilt = mode === "entranced" ? -14 + Math.sin(frame * 0.08) * 3 : Math.sin(frame * 0.14) * 2;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Purple T-shirt Torso */}
      <path d="M -255 245 C -255 65 -145 20 0 20 C 145 20 255 65 255 245 Z" fill="#5D32EB" />
      <ellipse cx={-215} cy={145} rx={78} ry={88} transform="rotate(-14 -215 145)" fill="#6C42F5" />
      <ellipse cx={215} cy={145} rx={78} ry={88} transform="rotate(14 215 145)" fill="#6C42F5" />

      {/* Neck shadow */}
      <ellipse cx={0} cy={38} rx={72} ry={48} fill="#F29F05" />

      {/* Head Assembly */}
      <g transform={`translate(0, -85) rotate(${headTilt})`}>
        {/* Ears */}
        <circle cx={-152} cy={42} r={34} fill="#F29F05" />
        <circle cx={-152} cy={42} r={14} fill="#C77400" />
        <circle cx={152} cy={42} r={34} fill="#FFE100" />
        <circle cx={152} cy={42} r={14} fill="#D98200" />

        {/* Back dark-navy hair */}
        <circle cx={0} cy={-26} r={155} fill="#172442" />
        <ellipse cx={32} cy={-148} rx={88} ry={58} fill="#172442" />

        {/* Yellow round face */}
        <circle cx={0} cy={22} r={136} fill={BIO.yellowCanary} />
        {/* Warm orange-gold left/bottom shading */}
        <path
          d="M -112 -48 A 136 136 0 0 0 84 134 A 128 128 0 0 1 -112 -48 Z"
          fill="#F5A600"
          opacity={0.78}
        />

        {/* Hair bangs & glossy white specular pills (frame_027) */}
        <path
          d="M -146 6 C -140 -105 -55 -168 38 -164 C 122 -160 156 -88 148 4 C 118 -20 96 -70 72 -90 C 12 -45 -68 -65 -105 -95 C -124 -68 -134 -32 -146 6 Z"
          fill="#172442"
        />
        <path d="M -18 -155 A 78 52 0 0 1 65 -146" fill="none" stroke={BIO.white} strokeWidth={13} strokeLinecap="round" />
        <path d="M 84 -128 A 54 44 0 0 1 106 -96" fill="none" stroke={BIO.white} strokeWidth={13} strokeLinecap="round" />

        {/* Eyebrows */}
        <rect x={-96} y={-44} width={52} height={19} rx={9.5} fill="#172442" transform="rotate(-24 -70 -34)" />
        <rect x={44} y={-44} width={52} height={19} rx={9.5} fill="#172442" transform="rotate(24 70 -34)" />

        {/* Eyes & Mouth based on mode */}
        {mode === "munching" ? (
          <>
            {/* Stressed tired closed/squinting eyes */}
            <path d="M -88 12 Q -68 24 -48 12" fill="none" stroke={BIO.ink} strokeWidth={13} strokeLinecap="round" />
            <path d="M 48 12 Q 68 24 88 12" fill="none" stroke={BIO.ink} strokeWidth={13} strokeLinecap="round" />
            {/* Munching mouth */}
            <rect x={-24} y={56} width={48} height={24 + Math.abs(chew) * 0.6} rx={12} fill={BIO.ink} />
          </>
        ) : (
          <>
            {/* Wide glowing entranced white eyes (frame_028!) */}
            <circle cx={-66} cy={12} r={22} fill={BIO.white} />
            <circle cx={66} cy={12} r={22} fill={BIO.white} />
            {/* Open yearning mouth */}
            <rect x={-32} y={58} width={64} height={32} rx={16} fill={BIO.ink} transform="rotate(-8 0 74)" />
          </>
        )}
      </g>

      {/* Arms */}
      {mode === "munching" ? (
        <g>
          {/* Left arm lifting pizza slice up to mouth */}
          <path
            d={`M -230 165 C -235 280 -120 295 -75 ${175 - chew}`}
            fill="none"
            stroke="#F5AA00"
            strokeWidth={74}
            strokeLinecap="round"
          />
          {/* Pizza slice being munched */}
          <g transform={`translate(-22, ${78 - chew}) rotate(-10)`}>
            <polygon points="-44,34 44,-36 52,58" fill="#FFF066" />
            <rect x={42} y={-40} width={16} height={102} rx={8} fill="#F2951D" />
            <circle cx={8} cy={18} r={14} fill="#E62A56" />
            <circle cx={24} cy={42} r={12} fill="#14DFB8" />
          </g>
          {/* Left yellow hand */}
          <circle cx={-70} cy={165 - chew} r={54} fill={BIO.yellowCanary} />

          {/* Right resting curved arm on table */}
          <path
            d="M 230 165 C 265 285 165 345 42 330"
            fill="none"
            stroke="#F5AA00"
            strokeWidth={74}
            strokeLinecap="round"
          />
          <circle cx={36} cy={330} r={56} fill={BIO.yellowCanary} />
        </g>
      ) : (
        <g>
          {/* Both arms resting eagerly on table (frame_028) */}
          <path
            d="M -228 165 C -260 280 -175 330 -68 320"
            fill="none"
            stroke="#F5AA00"
            strokeWidth={70}
            strokeLinecap="round"
          />
          <circle cx={-62} cy={320} r={52} fill={BIO.yellowCanary} />
          <path
            d="M 228 165 C 260 280 175 330 68 320"
            fill="none"
            stroke="#F5AA00"
            strokeWidth={70}
            strokeLinecap="round"
          />
          <circle cx={62} cy={320} r={52} fill={BIO.yellowCanary} />
        </g>
      )}
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* Beat 3 (880..1240): Stressed Boy Munching Fast Food (frame_027)            */
/* -------------------------------------------------------------------------- */
const StressedBoyBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 115 } });
  const scrollOffset = (frame * 1.1) % 340;

  return (
    <AbsoluteFill style={{ backgroundColor: "#CE6BFF", overflow: "hidden" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Repeating floating lavender-violet Pizza Slice background pattern (frame_027) */}
        {[0, 1, 2, 3, 4].map((col) =>
          [0, 1, 2].map((row) => {
            const px = col * 470 - 120 + (row % 2) * 180 + scrollOffset * 0.5;
            const py = row * 340 + 80;
            return (
              <g key={`${col}-${row}`} transform={`translate(${px}, ${py}) rotate(-26)`} opacity={0.55}>
                <polygon points="0,-90 85,78 -85,78" fill="#E3A8FF" />
                <rect x={-94} y={66} width={188} height={26} rx={13} fill="#A34AE8" />
                <circle cx={-18} cy={14} r={18} fill="#B35CF0" />
                <circle cx={26} cy={30} r={16} fill="#B35CF0" />
                <circle cx={6} cy={-26} r={15} fill="#B35CF0" />
              </g>
            );
          }),
        )}

        {/* Purple Tabletop positioned comfortably above bottom 120px */}
        <rect x={0} y={760} width={1920} height={320} fill="#B44CF2" />
        <ellipse cx={960} cy={835} rx={420} ry={66} fill="#9A36DB" opacity={0.65} />

        {/* Extra Fast Food sitting on table (Burger & Fries) */}
        <g transform="translate(360, 725) scale(1.35)">
          <FoodVectorIcon kind="burger" />
        </g>
        <g transform="translate(1555, 720) scale(1.35)">
          <FoodVectorIcon kind="fries" />
        </g>

        {/* Stressed Boy Munching Pizza */}
        <g transform={`translate(960, 560) scale(${pop}) translate(-960, -560)`}>
          <YellowBoy x={960} y={535} scale={1.06} mode="munching" frame={frame} />
        </g>

        {/* Animated comic stress waves pulsing near his temples */}
        {[
          { x: 705, y: 310, rot: -25 },
          { x: 1215, y: 310, rot: 25 },
        ].map((s, idx) => {
          const pulse = 0.85 + Math.sin(frame * 0.25 + idx) * 0.2;
          return (
            <g key={idx} transform={`translate(${s.x}, ${s.y}) rotate(${s.rot}) scale(${pulse})`}>
              <path d="M -26 0 L -8 -18 L 10 0 L 28 -18" fill="none" stroke="#4318A8" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
      </svg>

      <KurzgesagtRibbonTag text="ESTRESSE & FAST FOOD" bg={BIO.purpleRoyal} top={46} left={54} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Beat 4 (1240..1620): Split-Screen Craving Signal + Ciclo Vicioso (frame_028) */
/* -------------------------------------------------------------------------- */
const ViciousCycleSplitBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const bubblePop = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 12, stiffness: 140 } });
  const blobSquish = 1 + Math.sin(frame * 0.14) * 0.045;
  const loopSpin = frame * 1.6;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Left Lavender Half */}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 960, backgroundColor: "#CE6BFF" }} />
      {/* Right Blazing Canary Yellow Half */}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 960, width: 960, backgroundColor: BIO.yellowCanary }} />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {/* Left faint pizza background */}
        <g opacity={0.4}>
          <g transform="translate(170, 260) rotate(-25)">
            <polygon points="0,-75 70,65 -70,65" fill="#E3A8FF" />
            <rect x={-78} y={56} width={156} height={22} rx={11} fill="#A34AE8" />
          </g>
          <g transform="translate(720, 200) rotate(-25)">
            <polygon points="0,-75 70,65 -70,65" fill="#E3A8FF" />
            <rect x={-78} y={56} width={156} height={22} rx={11} fill="#A34AE8" />
          </g>
        </g>

        {/* Left purple table */}
        <rect x={0} y={770} width={960} height={310} fill="#B44CF2" />

        {/* Right golden floor & confetti dots */}
        <rect x={1020} y={845} width={840} height={42} rx={21} fill="#F2B705" />
        {[
          [1160, 140, BIO.tangerine],
          [1480, 110, "#FF4A8D"],
          [1740, 195, "#D98A00"],
          [1810, 420, "#FF6B4A"],
          [1120, 310, "#F59B23"],
        ].map(([cx, cy, fill], i) => (
          <circle key={i} cx={cx as number} cy={cy as number} r={14} fill={fill as string} opacity={0.75} />
        ))}

        {/* Boy on Left Half dreaming entranced (frame_028) */}
        <g transform={`translate(475, 575) scale(${pop * 0.94}) translate(-475, -575)`}>
          <YellowBoy x={475} y={560} scale={0.96} mode="entranced" frame={frame} />
        </g>

        {/* Expanding Pink Radio Waves traveling from Fast-Food Microbe leftward to Boy! */}
        {[0, 1, 2, 3].map((idx) => {
          const p = ((frame * 0.022 + idx * 0.25) % 1);
          const radius = interpolate(p, [0, 1], [110, 620]);
          const op = interpolate(p, [0, 0.2, 0.85, 1], [0, 0.85, 0.5, 0]);
          return (
            <path
              key={idx}
              d={`M ${1320 - radius} ${640 - radius * 0.42} A ${radius} ${radius} 0 0 0 ${1320 - radius} ${640 + radius * 0.42}`}
              fill="none"
              stroke={BIO.magentaHot}
              strokeWidth={14}
              strokeLinecap="round"
              opacity={op}
            />
          );
        })}

        {/* Giant Chubby Glossy Magenta Fast-Food Microbe on Right Half (frame_028!) */}
        <g
          transform={`translate(1450, 665) scale(${pop * blobSquish}, ${pop / blobSquish})`}
        >
          {/* Base melted puddle skirts */}
          <rect x={-390} y={125} width={780} height={82} rx={41} fill="#D90F64" />
          {/* Main massive chubby glossy magenta dome */}
          <path
            d="M -315 155 C -360 -85 -225 -255 -40 -255 C 145 -255 245 -105 335 125 L 335 170 L -315 170 Z"
            fill="#E31068"
          />
          {/* Glossy front pink belly roll */}
          <path
            d="M -115 185 C -65 35 115 -65 225 -35 C 325 -10 345 125 275 185 Z"
            fill="#FF3884"
          />
          <ellipse cx={-22} cy={156} rx={118} ry={58} fill="#FF599B" />

          {/* Crisp white specular pills */}
          <path d="M -275 45 C -268 -65 -215 -140 -145 -185" fill="none" stroke={BIO.white} strokeWidth={24} strokeLinecap="round" />
          <path d="M -92 -214 A 180 180 0 0 1 -55 -222" fill="none" stroke={BIO.white} strokeWidth={22} strokeLinecap="round" />
          <path d="M -18 -222 A 180 180 0 0 1 56 -208" fill="none" stroke={BIO.white} strokeWidth={22} strokeLinecap="round" />
          <line x1={185} y1={-95} x2={252} y2={-22} stroke={BIO.white} strokeWidth={22} strokeLinecap="round" />
          <line x1={48} y1={72} x2={98} y2={38} stroke={BIO.white} strokeWidth={20} strokeLinecap="round" />
          <line x1={126} y1={18} x2={164} y2={-6} stroke={BIO.white} strokeWidth={20} strokeLinecap="round" />
          <path d="M -96 142 A 54 54 0 0 1 -52 114" fill="none" stroke={BIO.white} strokeWidth={18} strokeLinecap="round" />

          {/* Beaming mischievous face */}
          <circle cx={-168} cy={-38} r={22} fill={BIO.ink} />
          <circle cx={105} cy={-38} r={22} fill={BIO.ink} />
          <rect x={-76} y={-62} width={104} height={46} rx={23} fill={BIO.ink} />
          <path d="M -85 26 Q -22 68 42 26" fill="none" stroke="#B00A4F" strokeWidth={16} strokeLinecap="round" />
          <path d="M -204 -18 Q -188 -38 -204 -58" fill="none" stroke="#B00A4F" strokeWidth={12} strokeLinecap="round" />
          <path d="M 142 -18 Q 126 -38 142 -58" fill="none" stroke="#B00A4F" strokeWidth={12} strokeLinecap="round" />
        </g>

        {/* Giant White Thought Bubble with Delicious Pizza Slice (frame_028) */}
        <g transform={`translate(960, 240) scale(${bubblePop})`}>
          <rect x={-260} y={-175} width={520} height={350} rx={175} fill={BIO.white} />
          <polygon points="185,120 278,162 220,68" fill={BIO.white} />
          {/* Crisp Giant Pizza Slice inside bubble */}
          <g transform="translate(8, 12)">
            {/* Crust */}
            <path d="M -165 65 C -145 -35 -60 -115 22 -135" fill="none" stroke="#F59B14" strokeWidth={46} strokeLinecap="round" />
            {/* Cheesy slice */}
            <polygon points="-148,74 168,74 16,-116" fill={BIO.yellowCanary} />
            {/* Melted cheese drips */}
            <rect x={-112} y={56} width={22} height={40} rx={11} fill={BIO.yellowCanary} />
            <rect x={38} y={60} width={26} height={46} rx={13} fill={BIO.yellowCanary} />
            {/* Tomato sauce triangles */}
            <polygon points="-132,62 146,62 16,-98" fill="#FF6B2B" opacity={0.65} />
            {/* Pepperoni, olives, basil leaves */}
            <circle cx={-48} cy={22} r={24} fill="#E81E5A" />
            <circle cx={38} cy={-38} r={22} fill="#E81E5A" />
            <circle cx={88} cy={26} r={24} fill="#E81E5A" />
            <circle cx={-4} cy={46} r={20} fill="#E81E5A" />
            <circle cx={-12} cy={-16} r={14} fill="#5C2DF5" />
            <circle cx={42} cy={22} r={14} fill="#5C2DF5" />
            <ellipse cx={-68} cy={42} rx={22} ry={11} transform="rotate(-35 -68 42)" fill="#0FD69B" />
            <ellipse cx={16} cy={-56} rx={22} ry={11} transform="rotate(28 16 -56)" fill="#0FD69B" />
            <ellipse cx={64} cy={48} rx={20} ry={10} transform="rotate(-20 64 48)" fill="#0FD69B" />
          </g>
        </g>

        {/* Rotating Glowing "CICLO VICIOSO" Loop Emblem */}
        <g transform={`translate(960, 560) scale(${bubblePop})`}>
          <circle r={96} fill={BIO.purpleDeep} />
          <g transform={`rotate(${loopSpin})`}>
            <path d="M -52 -52 A 74 74 0 0 1 68 -24" fill="none" stroke={BIO.mintElectric} strokeWidth={13} strokeLinecap="round" />
            <polygon points="78,-14 48,-20 72,-44" fill={BIO.mintElectric} />
            <path d="M 52 52 A 74 74 0 0 1 -68 24" fill="none" stroke={BIO.pinkBright} strokeWidth={13} strokeLinecap="round" />
            <polygon points="-78,14 -48,20 -72,44" fill={BIO.pinkBright} />
          </g>
          <text
            x={0}
            y={-4}
            textAnchor="middle"
            fill={BIO.white}
            fontFamily={MICRO_FONTS.display}
            fontSize={22}
            fontWeight={900}
            letterSpacing="0.06em"
          >
            CICLO
          </text>
          <text
            x={0}
            y={22}
            textAnchor="middle"
            fill={BIO.yellowCanary}
            fontFamily={MICRO_FONTS.display}
            fontSize={21}
            fontWeight={900}
            letterSpacing="0.06em"
          >
            VICIOSO
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Beat 5 (1620..1830): Obesity Weighing Scale & Flopping Pink Microbe (f029) */
/* -------------------------------------------------------------------------- */
const ObesityScaleBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Microbe drops onto scale at frame 18 with juicy spring impact
  const dropProgress = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 10, stiffness: 125 },
  });

  // Scale needle rockets from -130deg (left/low) up to +135deg (red zone!)
  const needleSpring = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 8, stiffness: 140 },
  });
  const needleAngle = interpolate(needleSpring, [0, 1], [-125, 132]) + Math.sin(frame * 0.25) * 3;

  const impactSquishX = interpolate(dropProgress, [0, 0.85, 1], [0.78, 1.12, 1.0]);
  const impactSquishY = interpolate(dropProgress, [0, 0.85, 1], [1.26, 0.86, 1.0]);
  const microbeY = interpolate(dropProgress, [0, 1], [-280, 685]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#F57C00", overflow: "hidden" }}>
      <MicroConfettiBg
        seed={79}
        count={36}
        colors={["#FFB84D", "#FF5252", "#FFE100", "#D96000"]}
        opacity={0.55}
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Layered warm golden-orange rolling hills (frame_029) */}
        <path
          d="M 0 510 Q 165 340 370 480 T 820 510 T 1340 430 T 1740 410 T 1920 490 L 1920 1080 L 0 1080 Z"
          fill="#FF9833"
        />
        <path
          d="M 0 680 L 1920 680 L 1920 1080 L 0 1080 Z"
          fill="#FFB547"
        />
        <path
          d="M 0 590 Q 250 760 440 940 L 0 940 Z"
          fill="#FFA326"
        />
        <path
          d="M 1920 530 Q 1680 650 1520 940 L 1920 940 Z"
          fill="#FFA326"
        />

        {/* Cute cream-white & golden gut stalks on left & right (frame_029) */}
        <g transform="translate(185, 650)">
          <path d="M 18 115 L 18 195 Q 18 228 -22 228" fill="none" stroke="#FFF4DE" strokeWidth={46} strokeLinecap="round" />
          <circle cx={18} cy={55} r={88} fill="#FFB338" />
        </g>
        <g transform="translate(1735, 570)">
          <path d="M -8 75 L -8 165 Q -8 200 32 200" fill="none" stroke="#FFF4DE" strokeWidth={46} strokeLinecap="round" />
          <circle cx={-8} cy={20} r={90} fill="#FFB338" />
        </g>

        {/* Soft coral ground shadow under weighing scale (above bottom 120px) */}
        <rect x={605} y={790} width={710} height={105} rx={52} fill="#EA8E73" opacity={0.85} />

        {/* Cute Stylized Purple & White Weighing Scale (frame_029) */}
        <g transform="translate(960, 0)">
          {/* Deep purple vertical neck column */}
          <path d="M -98 445 L 98 445 L 138 785 L -138 785 Z" fill="#5216BA" />
          <path d="M -62 445 L 62 445 L 88 785 L -88 785 Z" fill="#6322D9" />

          {/* Circular purple dial housing */}
          <circle cx={0} cy={285} r={202} fill="#5C2DF5" />
          <circle cx={0} cy={285} r={170} fill="#4618BD" opacity={0.55} />
          {/* Crisp white specular arcs on purple housing */}
          <path d="M -135 422 A 182 182 0 0 1 -156 205" fill="none" stroke={BIO.white} strokeWidth={20} strokeLinecap="round" />
          <path d="M -10 106 A 182 182 0 0 1 28 110" fill="none" stroke={BIO.white} strokeWidth={20} strokeLinecap="round" />
          <path d="M 80 128 A 182 182 0 0 1 178 275" fill="none" stroke={BIO.white} strokeWidth={20} strokeLinecap="round" />

          {/* White dial face */}
          <circle cx={0} cy={285} r={150} fill={BIO.white} />

          {/* Colorful rainbow gauge arc inside dial */}
          <g transform="translate(0, 285)">
            <path d="M -92 78 A 120 120 0 0 1 -116 -28" fill="none" stroke="#A638E8" strokeWidth={26} />
            <path d="M -116 -28 A 120 120 0 0 1 -44 -112" fill="none" stroke="#1E9EF5" strokeWidth={26} />
            <path d="M -44 -112 A 120 120 0 0 1 52 -108" fill="none" stroke="#16E8B5" strokeWidth={26} />
            <path d="M 52 -108 A 120 120 0 0 1 118 -24" fill="none" stroke={BIO.yellowCanary} strokeWidth={26} />
            <path d="M 118 -24 A 120 120 0 0 1 92 78" fill="none" stroke="#FF4A6E" strokeWidth={26} />

            {/* Swinging Purple Dial Needle */}
            <g transform={`rotate(${needleAngle})`}>
              <polygon points="-14,12 0,-102 14,12" fill="#4B1AC9" />
              <circle r={24} fill="#5C2DF5" />
              <circle r={10} fill="#9B6BFF" />
            </g>
          </g>

          {/* Scale horizontal base platform */}
          <rect x={-246} y={780} width={492} height={30} rx={12} fill="#DCD8FF" />
          <rect x={-264} y={794} width={528} height={70} rx={24} fill="#5C2DF5" />
          <rect x={-264} y={836} width={528} height={28} rx={14} fill="#4416C4" />
        </g>

        {/* Chubby Glossy Pink Microbe Flopping Onto the Scale! */}
        <g transform={`translate(960, ${microbeY}) scale(${impactSquishX}, ${impactSquishY})`}>
          {/* Back plump lobe */}
          <circle cx={-265} cy={-38} r={62} fill="#F23878" />
          <circle cx={-165} cy={-20} r={88} fill="#FF4785" />
          {/* Main squishy chubby blob */}
          <path
            d="M -275 88 C -295 -40 -120 -110 25 -105 C 145 -100 185 -15 225 40 C 265 45 275 95 225 95 L -245 95 Z"
            fill="#FF3B7E"
          />
          <rect x={-265} y={48} width={490} height={48} rx={24} fill="#E02468" opacity={0.5} />
          {/* Crisp white specular pills */}
          <path d="M -302 -68 A 42 42 0 0 1 -285 -22" fill="none" stroke={BIO.white} strokeWidth={15} strokeLinecap="round" />
          <path d="M -230 -64 A 62 62 0 0 1 -208 -2" fill="none" stroke={BIO.white} strokeWidth={18} strokeLinecap="round" />
          <line x1={-152} y1={16} x2={-92} y2={-32} stroke={BIO.white} strokeWidth={24} strokeLinecap="round" />
          <circle cx={102} cy={12} r={22} fill={BIO.white} />
          <path d="M 225 14 A 24 24 0 0 1 245 48" fill="none" stroke={BIO.white} strokeWidth={11} strokeLinecap="round" />

          {/* Cute squished face */}
          <rect x={-32} y={-44} width={28} height={16} rx={8} fill={BIO.ink} />
          <rect x={68} y={-42} width={28} height={16} rx={8} fill={BIO.ink} />
          <path d="M 18 -54 C 46 -54 46 -12 18 -12" fill="none" stroke={BIO.ink} strokeWidth={16} strokeLinecap="round" />
        </g>
      </svg>

      <KurzgesagtRibbonTag text="OBESIDADE" bg={BIO.purpleDeep} top={48} left={54} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 07 Root Composition (1830 frames)                                    */
/* -------------------------------------------------------------------------- */
export const Scene07GutGardenDiet: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={420}>
        <FoodGridBeat />
      </Sequence>
      <Sequence from={420} durationInFrames={460}>
        <GutGardenBeat />
      </Sequence>
      <Sequence from={880} durationInFrames={360}>
        <StressedBoyBeat />
      </Sequence>
      <Sequence from={1240} durationInFrames={380}>
        <ViciousCycleSplitBeat />
      </Sequence>
      <Sequence from={1620} durationInFrames={210}>
        <ObesityScaleBeat />
      </Sequence>
    </AbsoluteFill>
  );
};

export default Scene07GutGardenDiet;
