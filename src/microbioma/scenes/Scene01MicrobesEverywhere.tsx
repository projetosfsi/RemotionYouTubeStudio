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
  CuteFace,
  KurzgesagtRibbonTag,
  MicroConfettiBg,
  SpikyMicrobe,
} from "../components/MicrobeKit";

const clampOpt = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Beat 1 (0..160): Smartphone covered in cute waving microbes.
 */
const PhoneBeat: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const phoneEnter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const phoneFloat = Math.sin(frame * 0.08) * 10;
  const phoneTilt = -8 + Math.sin(frame * 0.05) * 2.5;

  const pop1 = spring({ frame: frame - 14, fps, config: { damping: 10, stiffness: 150 } });
  const pop2 = spring({ frame: frame - 26, fps, config: { damping: 10, stiffness: 150 } });
  const pop3 = spring({ frame: frame - 38, fps, config: { damping: 10, stiffness: 150 } });
  const pop4 = spring({ frame: frame - 50, fps, config: { damping: 10, stiffness: 150 } });
  const pop5 = spring({ frame: frame - 64, fps, config: { damping: 11, stiffness: 140 } });

  const exitScale = interpolate(frame, [142, 162], [1, 0.86], clampOpt);

  return (
    <AbsoluteFill style={{ backgroundColor: BIO.purpleDeep }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="s01-phone-glow" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#6C35F5" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#25087A" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#s01-phone-glow)" />
      </svg>

      <MicroConfettiBg seed={101} count={60} opacity={0.6} />

      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Stylized floating smartphone */}
        <g
          transform={`translate(960, ${475 + phoneFloat + (1 - phoneEnter) * 240}) rotate(${phoneTilt}) scale(${phoneEnter * exitScale})`}
        >
          {/* Soft ambient shadow */}
          <ellipse cx={16} cy={355} rx={210} ry={34} fill="rgba(10, 4, 42, 0.45)" />

          {/* Phone outer chassis */}
          <rect x={-198} y={-330} width={396} height={660} rx={54} fill="#170C4D" />
          {/* Right edge highlight bevel */}
          <rect x={-186} y={-318} width={372} height={636} rx={44} fill="#2B197A" />
          {/* Luminous screen */}
          <rect x={-168} y={-284} width={336} height={568} rx={28} fill="#1E7DF5" />
          {/* Screen inner bottom gradient band */}
          <rect x={-168} y={40} width={336} height={244} rx={28} fill="#1557C9" opacity={0.55} />

          {/* Speaker notch & home indicator */}
          <rect x={-44} y={-306} width={88} height={10} rx={5} fill="#110738" />
          <rect x={-56} y={298} width={112} height={10} rx={5} fill="#5E46C2" />

          {/* Stylized flat app icon tiles */}
          {[
            { cx: -102, cy: -186, c: BIO.pinkBright },
            { cx: -34, cy: -186, c: BIO.yellowCanary },
            { cx: 34, cy: -186, c: BIO.mintElectric },
            { cx: 102, cy: -186, c: BIO.coral },
            { cx: -102, cy: -106, c: BIO.purpleBright },
            { cx: -34, cy: -106, c: BIO.cyanSky },
            { cx: 34, cy: -106, c: BIO.tangerine },
            { cx: 102, cy: -106, c: BIO.pinkSoft },
          ].map((tile, idx) => (
            <g key={idx} transform={`translate(${tile.cx}, ${tile.cy})`}>
              <rect x={-24} y={-24} width={48} height={48} rx={14} fill={tile.c} opacity={0.9} />
              <rect x={-15} y={-15} width={12} height={7} rx={3.5} fill={BIO.white} opacity={0.7} />
            </g>
          ))}

          {/* Screen notification bars */}
          <rect x={-130} y={-34} width={260} height={68} rx={20} fill="#46A6FF" opacity={0.7} />
          <rect x={-106} y={-10} width={140} height={18} rx={9} fill={BIO.white} opacity={0.8} />
          <rect x={-130} y={58} width={260} height={68} rx={20} fill="#46A6FF" opacity={0.55} />
          <rect x={-106} y={82} width={180} height={18} rx={9} fill={BIO.white} opacity={0.65} />

          {/* Diagonal glass reflection pills */}
          <rect
            x={-146}
            y={-255}
            width={16}
            height={145}
            rx={8}
            fill={BIO.white}
            opacity={0.42}
          />
          <rect
            x={-146}
            y={-92}
            width={16}
            height={36}
            rx={8}
            fill={BIO.white}
            opacity={0.42}
          />
        </g>

        {/* Cute waving microbes popping all over the smartphone! */}
        <g transform={`translate(740, 310) scale(${pop1})`}>
          <CapsuleMicrobe
            x={0}
            y={0}
            w={92}
            h={154}
            color={BIO.pinkBright}
            shadeColor="#B81259"
            rotation={-22}
            mood="happy"
            bobPhase={0.4}
          />
        </g>

        <g transform={`translate(1150, 295) scale(${pop2})`}>
          <SpikyMicrobe
            x={0}
            y={0}
            radius={72}
            color={BIO.mintElectric}
            spikeColor={BIO.mintDeep}
            mood="wink"
            spikes={8}
            bobPhase={1.5}
          />
        </g>

        <g transform={`translate(955, 515) scale(${pop3})`}>
          <CapsuleMicrobe
            x={0}
            y={0}
            w={98}
            h={162}
            color={BIO.yellowCanary}
            shadeColor="#E5A200"
            rotation={14}
            mood="smirk"
            bobPhase={2.4}
          />
        </g>

        <g transform={`translate(765, 650) scale(${pop4})`}>
          <CapsuleMicrobe
            x={0}
            y={0}
            w={86}
            h={144}
            color={BIO.purpleBright}
            shadeColor="#3D12B5"
            rotation={-12}
            hasVisor
            bobPhase={3.2}
          />
        </g>

        <g transform={`translate(1165, 620) scale(${pop5})`}>
          <SpikyMicrobe
            x={0}
            y={0}
            radius={58}
            color={BIO.coral}
            spikeColor="#C7381D"
            mood="happy"
            spikes={7}
            bobPhase={4.1}
          />
        </g>
      </svg>

      <KurzgesagtRibbonTag text="EM TODO LUGAR" bg={BIO.pinkBright} top={52} left={64} />
    </AbsoluteFill>
  );
};

/**
 * Beat 2A (160..248): Glossy tilted water bottle (frame_001) filled with happy microbes.
 * Beat 2B (242..320): Geometric hands washing with soap bubbles -> microbes pop right back!
 */
const BottleAndHandsBeat: React.FC<{ localFrame: number; fps: number }> = ({
  localFrame,
  fps,
}) => {
  const showHandsProgress = interpolate(localFrame, [78, 96], [0, 1], clampOpt);
  const bottleEnter = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 120 },
  });
  const bottleBob = Math.sin(localFrame * 0.09) * 10;
  const bottleRot = -42 + Math.sin(localFrame * 0.06) * 3;
  const waveShift = Math.sin(localFrame * 0.14) * 14;

  // Hands animation (localFrame 80..160)
  const handFrame = Math.max(0, localFrame - 80);
  const handsEnter = spring({
    frame: handFrame,
    fps,
    config: { damping: 14, stiffness: 130 },
  });
  const scrubX = Math.sin(handFrame * 0.32) * 18;
  // Microbes duck during soap wash (handFrame 18..42) then POP right back!
  const microbeBounceBack =
    handFrame < 26
      ? interpolate(handFrame, [10, 25], [1, 0.2], clampOpt)
      : spring({
          frame: handFrame - 28,
          fps,
          config: { damping: 9, stiffness: 170 },
        });

  const bubbles = useMemo(() => {
    const rng = microRandom(1024);
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: 560 + rng() * 800,
      baseY: 760 - rng() * 240,
      r: 18 + rng() * 34,
      speed: 2.2 + rng() * 2.8,
      drift: (rng() - 0.5) * 1.4,
    }));
  }, []);

  return (
    <AbsoluteFill style={{ backgroundColor: "#310796" }}>
      <MicroConfettiBg seed={102} count={52} opacity={0.55} />

      {/* SUB-BEAT 2A: Water Bottle (frame_001) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 1 - showHandsProgress,
          transform: `translateX(${-showHandsProgress * 220}px)`,
        }}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Big peeking pink bi-lobed microbe bottom-left (like frame_001, kept clear above captions) */}
          <g transform={`translate(210, ${770 + Math.sin(localFrame * 0.08) * 10})`}>
            <ellipse cx={-95} cy={30} rx={150} ry={130} fill={BIO.pinkBright} />
            <ellipse cx={95} cy={30} rx={150} ry={130} fill={BIO.pinkBright} />
            <ellipse cx={0} cy={70} rx={210} ry={115} fill={BIO.pinkBright} />
            <path
              d="M 35 -60 A 110 110 0 0 1 140 -52"
              fill="none"
              stroke={BIO.white}
              strokeWidth={22}
              strokeLinecap="round"
            />
            <circle cx={0} cy={12} r={26} fill={BIO.ink} />
            <circle cx={-108} cy={14} r={16} fill={BIO.white} />
            <rect x={88} y={6} width={34} height={14} rx={7} fill={BIO.white} />
          </g>

          {/* Big peeking orange microbe on right edge (like frame_001) */}
          <g transform={`translate(1745, ${560 + Math.sin(localFrame * 0.07 + 1.2) * 14})`}>
            <circle cx={25} cy={220} r={165} fill={BIO.coral} />
            <circle cx={0} cy={-30} r={175} fill="#F2784B" />
            <path
              d="M -92 -130 A 120 120 0 0 1 -15 -166"
              fill="none"
              stroke={BIO.white}
              strokeWidth={20}
              strokeLinecap="round"
            />
            <rect x={-105} y={-56} width={115} height={18} rx={9} fill="#C84E24" />
            <circle cx={-122} cy={-16} r={19} fill={BIO.ink} />
            <circle cx={14} cy={-16} r={19} fill={BIO.ink} />
            <rect x={-86} y={-28} width={64} height={36} rx={18} fill={BIO.ink} />
            <rect x={-64} y={-24} width={22} height={12} rx={6} fill={BIO.white} />
          </g>

          {/* Pink tentacle microbe peeking behind the right shoulder of the bottle */}
          <g transform={`translate(1200, ${340 + Math.sin(localFrame * 0.1 + 2) * 12})`}>
            <g stroke={BIO.magentaHot} strokeWidth={12} strokeLinecap="round" fill="none">
              <path d={`M 50 -40 Q ${120 + waveShift} -70 155 -30`} />
              <path d={`M 55 10 Q ${135 - waveShift} 20 165 60`} />
              <path d={`M 45 55 Q ${120 + waveShift} 80 150 115`} />
            </g>
            <rect x={-72} y={-88} width={144} height={176} rx={28} fill={BIO.pinkBright} />
            <circle cx={0} cy={-10} r={44} fill={BIO.yellowCanary} />
            <circle cx={0} cy={-10} r={16} fill={BIO.ink} />
          </g>

          {/* Main Glossy Tilted Water Bottle */}
          <g
            transform={`translate(950, ${465 + bottleBob}) rotate(${bottleRot}) scale(${bottleEnter})`}
          >
            {/* Outer white glass shell */}
            <rect x={-178} y={-290} width={356} height={630} rx={105} fill={BIO.white} />
            {/* Translucent lavender-white upper air cavity */}
            <rect x={-152} y={-264} width={304} height={578} rx={84} fill="#D9D7FF" />

            {/* Sloshing Aqua Water Inside */}
            <clipPath id="s01-bottle-clip">
              <rect x={-152} y={-264} width={304} height={578} rx={84} />
            </clipPath>
            <g clipPath="url(#s01-bottle-clip)">
              <path
                d={`M -260 ${-15 + waveShift * 0.4} Q -80 ${-65 - waveShift * 0.6} 60 ${-15 + waveShift * 0.4} T 300 ${-15} L 300 380 L -260 380 Z`}
                fill="#15DFDE"
              />
              <path
                d={`M -260 ${25 - waveShift * 0.3} Q -60 ${-15 + waveShift * 0.5} 90 ${30 - waveShift * 0.3} T 300 20 L 300 380 L -260 380 Z`}
                fill="#0CC7D4"
                opacity={0.45}
              />

              {/* Microbes swimming INSIDE the water bottle */}
              {/* 1. Purple astronaut-visor microbe */}
              <g transform={`translate(-38, -58) rotate(36)`}>
                <CapsuleMicrobe
                  x={0}
                  y={0}
                  w={82}
                  h={136}
                  color="#9C1269"
                  shadeColor="#630843"
                  hasVisor
                  hasFlagella
                  bobPhase={0.5}
                />
              </g>

              {/* 2. Winking sunny-yellow round microbe */}
              <g transform={`translate(76, -12) rotate(32)`}>
                <circle r={66} fill={BIO.yellowCanary} />
                <path
                  d="M -40 -26 A 46 46 0 0 1 -8 -48"
                  fill="none"
                  stroke={BIO.white}
                  strokeWidth={11}
                  strokeLinecap="round"
                />
                <CuteFace scale={0.9} mood="wink" />
              </g>

              {/* 3. Lavender-violet spiky microbe floating at the bottom */}
              <g transform={`translate(8, 178) rotate(42)`}>
                <SpikyMicrobe
                  x={0}
                  y={0}
                  radius={56}
                  color="#8C6FF7"
                  spikeColor="#6849D9"
                  mood="happy"
                  spikes={7}
                  bobPhase={2.2}
                />
              </g>
            </g>

            {/* Bottle Neck & Mint Cap */}
            <rect x={-72} y={-346} width={144} height={74} rx={22} fill={BIO.white} />
            <rect x={-92} y={-408} width={184} height={90} rx={26} fill={BIO.mintElectric} />
            <rect x={-92} y={-350} width={184} height={32} rx={12} fill={BIO.tealBright} opacity={0.65} />
            <rect x={-64} y={-392} width={52} height={14} rx={7} fill={BIO.white} opacity={0.55} />

            {/* Crisp White Specular Glass Pills */}
            <rect x={92} y={-215} width={22} height={115} rx={11} fill={BIO.white} opacity={0.92} />
            <rect x={92} y={-76} width={22} height={34} rx={11} fill={BIO.white} opacity={0.92} />
            <rect x={92} y={145} width={22} height={86} rx={11} fill={BIO.white} opacity={0.85} />
          </g>

          {/* Cute sky-blue microbe perched on top of the bottle shoulder */}
          <g transform={`translate(875, ${205 + bottleBob * 0.9})`}>
            <rect x={-66} y={-42} width={132} height={84} rx={42} fill={BIO.cyanSky} />
            <rect x={-46} y={-32} width={44} height={12} rx={6} fill={BIO.white} opacity={0.85} />
            <CuteFace y={4} scale={0.78} mood="happy" />
          </g>
        </svg>
      </div>

      {/* SUB-BEAT 2B: Geometric Hands & Soap Bubbles */}
      {showHandsProgress > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: showHandsProgress,
            transform: `translateX(${(1 - showHandsProgress) * 240}px)`,
          }}
        >
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            {/* Soft cyan water splash halo */}
            <circle cx={960} cy={470} r={340 * handsEnter} fill="#14D2D8" opacity={0.16} />
            <circle cx={960} cy={470} r={240 * handsEnter} fill="#16E8B5" opacity={0.18} />

            {/* Left stylized geometric hand */}
            <g transform={`translate(${765 + scrubX}, 540) rotate(-14) scale(${handsEnter})`}>
              {/* Forearm */}
              <rect x={-260} y={70} width={240} height={116} rx={58} fill="#FF9270" />
              {/* Palm */}
              <rect x={-85} y={-68} width={195} height={215} rx={66} fill="#FFA585" />
              {/* Fingers */}
              <rect x={68} y={-110} width={138} height={42} rx={21} fill="#FFA585" />
              <rect x={84} y={-56} width={152} height={42} rx={21} fill="#FFB499" />
              <rect x={80} y={-2} width={144} height={42} rx={21} fill="#FFA585" />
              <rect x={54} y={52} width={118} height={40} rx={20} fill="#FF9270" />
              {/* Thumb */}
              <rect
                x={-30}
                y={-136}
                width={46}
                height={110}
                rx={23}
                transform="rotate(24 -10 -80)"
                fill="#FFB499"
              />
              {/* Specular pill */}
              <rect x={-52} y={-36} width={18} height={80} rx={9} fill={BIO.white} opacity={0.45} />
            </g>

            {/* Right stylized geometric hand */}
            <g transform={`translate(${1155 - scrubX}, 510) rotate(14) scale(${handsEnter})`}>
              {/* Forearm */}
              <rect x={20} y={70} width={240} height={116} rx={58} fill="#FF8663" />
              {/* Palm */}
              <rect x={-110} y={-68} width={195} height={215} rx={66} fill="#FF997A" />
              {/* Fingers */}
              <rect x={-206} y={-110} width={138} height={42} rx={21} fill="#FF997A" />
              <rect x={-236} y={-56} width={152} height={42} rx={21} fill="#FFAD91" />
              <rect x={-224} y={-2} width={144} height={42} rx={21} fill="#FF997A" />
              <rect x={-172} y={52} width={118} height={40} rx={20} fill="#FF8663" />
              <rect x={32} y={-36} width={18} height={80} rx={9} fill={BIO.white} opacity={0.42} />
            </g>

            {/* Rising iridescent soap bubbles */}
            {bubbles.map((b) => {
              const by = b.baseY - handFrame * b.speed;
              const bx = b.x + Math.sin(handFrame * 0.1 + b.id) * 18 + handFrame * b.drift;
              const op = interpolate(by, [120, 260, 740], [0, 0.85, 0.85], clampOpt);
              return (
                <g key={b.id} transform={`translate(${bx}, ${by})`} opacity={op}>
                  <circle r={b.r} fill={BIO.cyanIce} opacity={0.42} />
                  <circle r={b.r * 0.85} fill="none" stroke={BIO.white} strokeWidth={4} opacity={0.8} />
                  <circle cx={-b.r * 0.34} cy={-b.r * 0.34} r={b.r * 0.18} fill={BIO.white} />
                </g>
              );
            })}

            {/* Cheeky microbes that POP RIGHT BACK on the hands! */}
            <g transform={`translate(780, 320) scale(${microbeBounceBack})`}>
              <SpikyMicrobe
                x={0}
                y={0}
                radius={60}
                color={BIO.mintElectric}
                spikeColor={BIO.mintDeep}
                mood="wink"
                bobPhase={0.3}
              />
            </g>
            <g transform={`translate(970, 290) scale(${microbeBounceBack})`}>
              <CapsuleMicrobe
                x={0}
                y={0}
                w={78}
                h={132}
                color={BIO.yellowCanary}
                shadeColor="#DE9E00"
                rotation={10}
                mood="happy"
                bobPhase={1.4}
              />
            </g>
            <g transform={`translate(1155, 340) scale(${microbeBounceBack})`}>
              <CapsuleMicrobe
                x={0}
                y={0}
                w={74}
                h={124}
                color={BIO.pinkBright}
                shadeColor="#BA185A"
                rotation={-18}
                mood="smirk"
                bobPhase={2.5}
              />
            </g>
          </svg>

          <KurzgesagtRibbonTag
            text={handFrame < 26 ? "ANTES DE LAVAR..." : "...E DEPOIS TAMBÉM!"}
            bg={handFrame < 26 ? BIO.cyanSky : BIO.yellowCanary}
            color={BIO.ink}
            top={52}
            left={64}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};

/**
 * Beat 3 (320..580): Rich plum-magenta backdrop with giant stylized pink Heart & body halo filled with swimming microbes (frame_002).
 */
const HeartBeat: React.FC<{ localFrame: number; fps: number }> = ({ localFrame, fps }) => {
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 105 },
  });
  const pulse = 1 + Math.sin(localFrame * 0.18) * 0.045;
  const ringPulse = 1 + Math.sin(localFrame * 0.18 - 0.5) * 0.06;
  const swim = Math.sin(localFrame * 0.09);

  return (
    <AbsoluteFill style={{ backgroundColor: "#8A0864" }}>
      <MicroConfettiBg
        seed={103}
        count={48}
        colors={[BIO.yellowCanary, BIO.mintElectric, BIO.cyanIce, BIO.pinkSoft, BIO.purpleBright]}
        opacity={0.55}
      />

      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Subtle geometric human torso aura behind */}
        <g transform={`translate(960, 495) scale(${enter * ringPulse})`} opacity={0.22}>
          <circle cx={0} cy={-260} r={112} fill="#460587" />
          <rect x={-230} y={-125} width={460} height={540} rx={180} fill="#460587" />
        </g>

        {/* Deep violet twin-lobed halo (directly inspired by frame_002) */}
        <g transform={`translate(960, 465) scale(${enter * ringPulse})`}>
          <circle cx={-275} cy={-55} r={260} fill="#46088F" />
          <circle cx={275} cy={-55} r={260} fill="#46088F" />
          <ellipse cx={0} cy={70} rx={360} ry={240} fill="#46088F" />
        </g>

        {/* Giant Stylized Geometric Pink Heart (frame_002) */}
        <g transform={`translate(960, 520) scale(${enter * pulse})`}>
          <path
            d="M 0 315 C -235 235 -360 75 -345 -78 C -332 -208 -212 -275 -100 -240 C -40 -220 -12 -180 0 -145 C 12 -180 40 -220 100 -240 C 212 -275 332 -208 345 -78 C 360 75 235 235 0 315 Z"
            fill="#E32B6A"
          />
          {/* Inner glossy highlight arc on left lobe */}
          <path
            d="M -265 -115 A 135 135 0 0 1 -150 -202"
            fill="none"
            stroke="#FF6BA3"
            strokeWidth={24}
            strokeLinecap="round"
            opacity={0.7}
          />

          {/* Swimming colorful microbes INSIDE the heart (like frame_002) */}
          {/* Golden Y/L microbe */}
          <g transform={`translate(${-165 + swim * 14}, ${10 - swim * 10}) rotate(${-28 + swim * 8})`}>
            <rect x={-32} y={-74} width={64} height={148} rx={32} fill={BIO.yellowGold} />
            <rect x={-32} y={-24} width={108} height={54} rx={27} fill={BIO.yellowGold} />
            <rect x={-16} y={-50} width={14} height={54} rx={7} fill="#FFE873" />
          </g>

          {/* Soft pink bent capsule */}
          <g transform={`translate(${125 - swim * 12}, ${-12 + swim * 12}) rotate(${36 - swim * 6})`}>
            <rect x={-36} y={-88} width={72} height={176} rx={36} fill="#FF7EC4" />
            <rect x={-36} y={-88} width={118} height={64} rx={32} fill="#FF7EC4" />
            <circle cx={42} cy={-56} r={18} fill="#E652A3" opacity={0.45} />
          </g>

          {/* Deep violet capsule microbe */}
          <g transform={`translate(${-45 + swim * 10}, ${145 + swim * 8}) rotate(${-18 + localFrame * 0.4})`}>
            <rect x={-34} y={-58} width={68} height={116} rx={34} fill="#6E29D9" />
            <circle cx={0} cy={-16} r={18} fill="#44129E" />
          </g>

          {/* Cute yellow L-microbe peeking happily over the heart notch */}
          <g transform={`translate(${115 + swim * 8}, ${-225 + Math.sin(localFrame * 0.16) * 10}) rotate(10)`}>
            <rect x={-34} y={-76} width={68} height={138} rx={34} fill={BIO.yellowCanary} />
            <rect x={-34} y={2} width={114} height={64} rx={32} fill={BIO.yellowCanary} />
            <circle cx={-12} cy={-26} r={7} fill="#D97300" />
            <circle cx={14} cy={-20} r={7} fill="#D97300" />
          </g>
        </g>

        {/* Orbiting microbes in the deep-violet halo around the heart */}
        <g transform={`translate(${640 + Math.cos(localFrame * 0.06) * 24}, ${300 + Math.sin(localFrame * 0.08) * 18})`}>
          <CapsuleMicrobe
            x={0}
            y={0}
            w={78}
            h={126}
            color="#6B4EF6"
            shadeColor="#4124B8"
            rotation={42}
            hasVisor
            bobPhase={0.7}
          />
        </g>
        <g transform={`translate(${1295 + Math.sin(localFrame * 0.07) * 22}, ${335 + Math.cos(localFrame * 0.07) * 18})`}>
          <SpikyMicrobe
            x={0}
            y={0}
            radius={58}
            color={BIO.cyanIce}
            spikeColor={BIO.tealBright}
            mood="happy"
            spikes={7}
            bobPhase={1.9}
          />
        </g>
        <g transform={`translate(${545 + Math.sin(localFrame * 0.08) * 16}, ${535 + Math.cos(localFrame * 0.09) * 16})`}>
          <SpikyMicrobe
            x={0}
            y={0}
            radius={52}
            color={BIO.mintElectric}
            spikeColor={BIO.mintDeep}
            mood="wink"
            spikes={6}
            bobPhase={2.8}
          />
        </g>
        <g transform={`translate(${1360 + Math.cos(localFrame * 0.08) * 18}, ${575 + Math.sin(localFrame * 0.07) * 16})`}>
          <CapsuleMicrobe
            x={0}
            y={0}
            w={70}
            h={118}
            color={BIO.tangerine}
            shadeColor="#C75400"
            rotation={-28}
            mood="happy"
            bobPhase={3.4}
          />
        </g>
      </svg>

      <KurzgesagtRibbonTag text="ONIPRESENTES NO SEU CORPO" bg={BIO.yellowCanary} color={BIO.ink} top={52} left={64} />
    </AbsoluteFill>
  );
};

/**
 * Beat 4 (580..1020): Ancient evolutionary pact (frame_003) -> "O MICROBIOMA: UMA GUERRA FRIA" title badge!
 */
const PactAndTitleBeat: React.FC<{ localFrame: number; fps: number }> = ({
  localFrame,
  fps,
}) => {
  const stageEnter = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  const pactPop = spring({
    frame: localFrame - 65,
    fps,
    config: { damping: 12, stiffness: 130 },
  });
  const titlePop = spring({
    frame: localFrame - 260,
    fps,
    config: { damping: 11, stiffness: 130 },
  });

  const orbFloat = Math.sin(localFrame * 0.08) * 14;
  const orbPulse = 1 + Math.sin(localFrame * 0.14) * 0.06;
  const primateBreathe = Math.sin(localFrame * 0.09) * 5;
  const titleBackdropDim = interpolate(localFrame, [245, 285], [0, 0.56], clampOpt);

  return (
    <AbsoluteFill style={{ backgroundColor: "#420585" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* Layered organic cliff silhouettes in background (inspired by frame_003) */}
        <path
          d="M 0 360 Q 110 240 220 350 T 460 310 T 720 370 T 980 280 T 1260 340 T 1560 270 T 1920 340 L 1920 820 L 0 820 Z"
          fill="#630880"
          opacity={0.68}
        />
        <path
          d="M 0 540 Q 180 420 350 540 T 760 490 T 1180 560 T 1620 470 T 1920 550 L 1920 860 L 0 860 Z"
          fill="#7D0B74"
          opacity={0.78}
        />

        {/* Magenta ground floor stage */}
        <rect x={0} y={760} width={1920} height={320} fill="#A30D68" />
        <ellipse cx={520} cy={800} rx={245} ry={42} fill="#720755" />
        <ellipse cx={1360} cy={800} rx={250} ry={44} fill="#BD1478" />
        <ellipse cx={1360} cy={800} rx={135} ry={22} fill="#D41B88" />

        {/* LEFT: Stylized Geometric Golden-Orange Primate / Human Ancestor (frame_003) */}
        <g
          transform={`translate(${515 - (1 - stageEnter) * 260}, ${520 + primateBreathe}) scale(${stageEnter})`}
        >
          {/* Back legs & feet */}
          <rect x={-110} y={120} width={94} height={145} rx={44} transform="rotate(10 -60 180)" fill="#C94E00" />
          <rect x={28} y={120} width={94} height={140} rx={44} transform="rotate(-10 70 180)" fill="#C94E00" />
          <ellipse cx={-78} cy={262} rx={68} ry={34} fill="#FFD100" />
          <ellipse cx={82} cy={262} rx={68} ry={34} fill="#FFD100" />

          {/* Main sturdy rounded torso */}
          <rect x={-136} y={-92} width={272} height={264} rx={118} fill="#DF5D00" />

          {/* Glowing colorful coiled intestines inside the chest/belly window */}
          <clipPath id="s01-gut-window">
            <ellipse cx={0} cy={46} rx={78} ry={86} />
          </clipPath>
          <ellipse cx={0} cy={46} rx={80} ry={88} fill="#4B148C" />
          <g clipPath="url(#s01-gut-window)" fill="none" strokeWidth={24} strokeLinecap="round">
            <path d="M -55 -10 H 45 Q 65 -10 65 14 Q 65 36 35 36 H -35 Q -60 36 -60 60 Q -60 84 -20 84 H 50" stroke={BIO.pinkBright} />
            <path d="M -40 16 H 32 Q 52 16 52 46 Q 52 72 10 72 H -45" stroke={BIO.yellowCanary} strokeWidth={18} />
          </g>

          {/* Left hanging arm */}
          <rect x={-210} y={-54} width={86} height={212} rx={43} transform="rotate(14 -165 40)" fill="#EE6F00" />
          <ellipse cx={-186} cy={156} rx={46} ry={52} fill="#FFD100" />

          {/* Right outstretched arm offering the ancient pact */}
          <g transform={`translate(110, -28) rotate(${-18 + Math.sin(localFrame * 0.1) * 5})`}>
            <rect x={-12} y={-38} width={182} height={78} rx={39} fill="#EE6F00" />
            <circle cx={166} cy={2} r={44} fill="#FFD100" />
          </g>

          {/* Geometric Primate Head */}
          <g transform="translate(0, -164)">
            {/* Ears */}
            <circle cx={-106} cy={-8} r={28} fill="#FFD100" />
            <circle cx={-106} cy={-8} r={12} fill="#DF5D00" />
            <circle cx={106} cy={-8} r={28} fill="#FFD100" />
            {/* Skull */}
            <circle cx={0} cy={-16} r={104} fill="#DF5D00" />
            {/* Crisp white specular arc on head */}
            <path
              d="M -70 -62 A 84 84 0 0 1 -8 -94"
              fill="none"
              stroke={BIO.white}
              strokeWidth={18}
              strokeLinecap="round"
            />
            {/* Golden-yellow face mask */}
            <rect x={-78} y={-54} width={156} height={126} rx={58} fill="#FFD100" />
            <ellipse cx={16} cy={24} rx={78} ry={46} fill="#FFD100" />
            {/* Minimalist focused brow & eyes */}
            <rect x={-56} y={-34} width={126} height={20} rx={10} fill="#F2B800" />
            <circle cx={-26} cy={-10} r={11} fill={BIO.ink} />
            <circle cx={34} cy={-10} r={11} fill={BIO.ink} />
            <line x1={-22} y1={32} x2={52} y2={30} stroke="#D97300" strokeWidth={8} strokeLinecap="round" />
          </g>
        </g>

        {/* RIGHT: Glowing Mint-Cyan Microbe Orb (frame_003) */}
        <g
          transform={`translate(${1360 + (1 - stageEnter) * 260}, ${465 + orbFloat}) scale(${stageEnter})`}
        >
          {/* Layered luminous concentric aura rings */}
          <circle r={245 * orbPulse} fill="#4DD4FF" opacity={0.18} />
          <circle r={190 * orbPulse} fill="#16E8B5" opacity={0.24} />
          <circle r={136 * orbPulse} fill="#16E8B5" opacity={0.34} />

          {/* Glowing clustered mint microbes inside the orb */}
          <g transform={`rotate(${localFrame * 0.5})`}>
            <circle cx={-34} cy={-26} r={54} fill={BIO.mintElectric} />
            <circle cx={42} cy={-12} r={46} fill="#36FFD1" />
            <circle cx={6} cy={44} r={52} fill="#0ED6A6" />
            <circle cx={-48} cy={38} r={34} fill="#72FFE0" />
            {/* Specular white pills */}
            <circle cx={-50} cy={-44} r={12} fill={BIO.white} />
            <circle cx={48} cy={-28} r={10} fill={BIO.white} />
            <circle cx={20} cy={48} r={11} fill={BIO.white} />
          </g>

          {/* Cute friendly microbe face glowing in the core */}
          <CuteFace y={4} scale={1.05} mood="happy" />

          {/* Orbiting tiny energy droplets */}
          {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
            const rad = ((deg + localFrame * 1.4) * Math.PI) / 180;
            const ox = Math.cos(rad) * 165;
            const oy = Math.sin(rad) * 165;
            return (
              <circle
                key={idx}
                cx={ox}
                cy={oy}
                r={idx % 2 === 0 ? 13 : 9}
                fill={idx % 2 === 0 ? BIO.cyanIce : BIO.yellowCanary}
              />
            );
          })}
        </g>

        {/* CENTER PACT ARROWS: "ABRIGO & COMIDA <-> PROTEÇÃO" */}
        <g opacity={pactPop} transform={`translate(960, 470) scale(${0.85 + pactPop * 0.15})`}>
          {/* Top curved golden arrow (Primate -> Microbes) */}
          <path
            d="M -175 -78 Q 0 -145 175 -78"
            fill="none"
            stroke={BIO.yellowCanary}
            strokeWidth={11}
            strokeLinecap="round"
            strokeDasharray="18 14"
            strokeDashoffset={-localFrame * 2.5}
          />
          <polygon points="184,-75 156,-98 160,-60" fill={BIO.yellowCanary} />

          {/* Bottom curved mint arrow (Microbes -> Primate) */}
          <path
            d="M 175 78 Q 0 145 -175 78"
            fill="none"
            stroke={BIO.mintElectric}
            strokeWidth={11}
            strokeLinecap="round"
            strokeDasharray="18 14"
            strokeDashoffset={-localFrame * 2.5}
          />
          <polygon points="-184,75 -156,98 -160,60" fill={BIO.mintElectric} />

          {/* Pact Pill Badges */}
          <g transform="translate(0, -135)">
            <rect x={-165} y={-28} width={330} height={56} rx={28} fill={BIO.yellowCanary} />
            <text
              x={0}
              y={10}
              textAnchor="middle"
              fill={BIO.ink}
              fontFamily={MICRO_FONTS.display}
              fontSize={28}
              fontWeight={900}
              letterSpacing="0.06em"
            >
              ABRIGO &amp; COMIDA
            </text>
          </g>

          <g transform="translate(0, 138)">
            <rect x={-125} y={-28} width={250} height={56} rx={28} fill={BIO.mintElectric} />
            <text
              x={0}
              y={10}
              textAnchor="middle"
              fill={BIO.ink}
              fontFamily={MICRO_FONTS.display}
              fontSize={28}
              fontWeight={900}
              letterSpacing="0.06em"
            >
              PROTEÇÃO
            </text>
          </g>
        </g>

        {/* Subtle dim layer when title badge arrives */}
        {titleBackdropDim > 0 && (
          <rect
            width={1920}
            height={1080}
            fill="#140542"
            opacity={titleBackdropDim}
          />
        )}
      </svg>

      {/* CLIMAX KURZGESAGT TITLE BADGE: "O MICROBIOMA: UMA GUERRA FRIA" */}
      {titlePop > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingBottom: 110,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              transform: `scale(${0.65 + titlePop * 0.35}) translateY(${(1 - titlePop) * 50}px)`,
              opacity: titlePop,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                backgroundColor: BIO.purpleDeep,
                border: `6px solid ${BIO.cyanIce}`,
                borderRadius: 36,
                padding: "26px 76px",
                boxShadow: "0 24px 70px rgba(0, 0, 0, 0.55)",
              }}
            >
              <div
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 102,
                  fontWeight: 900,
                  letterSpacing: "0.05em",
                  color: BIO.white,
                  lineHeight: 1.05,
                  textAlign: "center",
                }}
              >
                O MICROBIOMA
              </div>
            </div>

            <div
              style={{
                backgroundColor: BIO.magentaHot,
                padding: "16px 56px",
                borderRadius: 999,
                boxShadow: "0 14px 40px rgba(232, 37, 131, 0.5)",
              }}
            >
              <span
                style={{
                  fontFamily: MICRO_FONTS.display,
                  fontSize: 44,
                  fontWeight: 900,
                  letterSpacing: "0.1em",
                  color: BIO.yellowCanary,
                }}
              >
                UMA GUERRA FRIA
              </span>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const Scene01MicrobesEverywhere: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth crossfades between the 4 beats
  const beat2Opacity = interpolate(frame, [150, 166], [0, 1], clampOpt);
  const beat3Opacity = interpolate(frame, [310, 328], [0, 1], clampOpt);
  const beat4Opacity = interpolate(frame, [570, 588], [0, 1], clampOpt);

  return (
    <AbsoluteFill style={{ backgroundColor: BIO.purpleDeep }}>
      {frame < 170 && <PhoneBeat frame={frame} fps={fps} />}

      {frame >= 150 && frame < 332 && (
        <AbsoluteFill style={{ opacity: beat2Opacity }}>
          <BottleAndHandsBeat localFrame={Math.max(0, frame - 160)} fps={fps} />
        </AbsoluteFill>
      )}

      {frame >= 310 && frame < 592 && (
        <AbsoluteFill style={{ opacity: beat3Opacity }}>
          <HeartBeat localFrame={Math.max(0, frame - 320)} fps={fps} />
        </AbsoluteFill>
      )}

      {frame >= 570 && (
        <AbsoluteFill style={{ opacity: beat4Opacity }}>
          <PactAndTitleBeat localFrame={Math.max(0, frame - 580)} fps={fps} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export default Scene01MicrobesEverywhere;
