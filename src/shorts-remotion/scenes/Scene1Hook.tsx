import { CrossedOff, Highlight } from "@remotion/rough-notation";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { VoiceOscilloscope, VoiceSpectrumBars } from "../components/AudioReactive";
import { StatusPill, TechGridBg } from "../components/SceneOverlays";
import { FONTS, PALETTE, SCENE_TIMING, secToLocalFrame } from "../theme";

const START = SCENE_TIMING.scene1.start;

const AppSlashCard: React.FC<{
  badge: string;
  name: string;
  badgeBg: string;
  badgeColor: string;
  enterFrame: number;
  slashFrame: number;
}> = ({ badge, name, badgeBg, badgeColor, enterFrame, slashFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  const slashProgress = interpolate(frame, [slashFrame, slashFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shake =
    frame >= slashFrame && frame < slashFrame + 12
      ? Math.sin((frame - slashFrame) * 2.2) * 10 * (1 - (frame - slashFrame) / 12)
      : 0;

  const dimmed = interpolate(frame, [slashFrame + 4, slashFrame + 16], [1, 0.52], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (frame < enterFrame - 2) {
    return null;
  }

  return (
    <div
      style={{
        width: "100%",
        scale: String(interpolate(appear, [0, 1], [0.78, 1])),
        opacity: appear,
        translate: `${shake}px ${interpolate(appear, [0, 1], [48, 0])}px`,
      }}
    >
      <CrossedOff
        color={PALETTE.coral}
        strokeWidth={10}
        progress={slashProgress}
      >
        <div
          style={{
            width: 912,
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            gap: 28,
            padding: "26px 34px",
            borderRadius: 28,
            backgroundColor: "rgba(255, 255, 255, 0.055)",
            border: `2px solid ${
              slashProgress > 0.1
                ? "rgba(255, 59, 92, 0.45)"
                : "rgba(255, 255, 255, 0.14)"
            }`,
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
            opacity: dimmed,
          }}
        >
          <div
            style={{
              width: 92,
              height: 92,
              borderRadius: 22,
              backgroundColor: badgeBg,
              color: badgeColor,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONTS.display,
              fontSize: 42,
              fontWeight: 700,
              flexShrink: 0,
              boxShadow: `0 10px 26px ${badgeBg}66`,
            }}
          >
            {badge}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 48,
                fontWeight: 700,
                color: PALETTE.white,
                letterSpacing: "-0.02em",
              }}
            >
              {name}
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 22,
                color: PALETTE.mutedLight,
                letterSpacing: "0.06em",
              }}
            >
              EDITOR TRADICIONAL
            </div>
          </div>
        </div>
      </CrossedOff>
    </div>
  );
};

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = START + frame;

  // Exact speech timestamps in local frames
  const fPremiere = secToLocalFrame(2.6, START); // ~156
  const fAfter = secToLocalFrame(3.6, START); // ~216
  const fCapCut = secToLocalFrame(4.92, START); // ~295
  const fAudioSnap = secToLocalFrame(5.78, START); // ~347 ("na real, eu só gravei esse áudio")
  const fHighlight = secToLocalFrame(7.2, START); // ~432 ("só gravei esse áudio")

  const titlePop = spring({
    frame: frame - 18,
    fps,
    config: { damping: 16, stiffness: 200 },
  });

  const isAudioReveal = frame >= fAudioSnap;
  const revealSpring = spring({
    frame: frame - fAudioSnap,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  const part1Opacity = interpolate(frame, [fAudioSnap - 10, fAudioSnap], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <TechGridBg
        bg={PALETTE.obsidian}
        glowA={
          isAudioReveal
            ? "rgba(255, 59, 92, 0.28)"
            : "rgba(99, 102, 241, 0.22)"
        }
        glowB={
          isAudioReveal
            ? "rgba(0, 229, 255, 0.22)"
            : "rgba(255, 59, 92, 0.22)"
        }
      />

      {/* PART 1: Traditional editors crossed off */}
      {frame < fAudioSnap + 6 && (
        <AbsoluteFill
          style={{
            padding: "130px 84px 440px 84px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: 44,
            opacity: part1Opacity,
          }}
        >
          <StatusPill label="REC • SEM EDITOR" dotColor={PALETTE.coral} />

          <div
            style={{
              textAlign: "center",
              fontFamily: FONTS.display,
              fontSize: 92,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: PALETTE.white,
              scale: String(interpolate(titlePop, [0, 1], [0.85, 1])),
              opacity: titlePop,
            }}
          >
            ESSE VÍDEO{" "}
            <span style={{ color: PALETTE.coral }}>NÃO</span> FOI EDITADO NO
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 26,
              marginTop: 12,
            }}
          >
            <AppSlashCard
              badge="Pr"
              name="Premiere Pro"
              badgeBg="#1D1645"
              badgeColor="#9999FF"
              enterFrame={fPremiere}
              slashFrame={fPremiere + 12}
            />
            <AppSlashCard
              badge="Ae"
              name="After Effects"
              badgeBg="#161442"
              badgeColor="#A594FF"
              enterFrame={fAfter}
              slashFrame={fAfter + 12}
            />
            <AppSlashCard
              badge="CC"
              name="CapCut"
              badgeBg="#F8FAFC"
              badgeColor="#090B10"
              enterFrame={fCapCut}
              slashFrame={fCapCut + 12}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* PART 2: Pattern interrupt -> Live voice studio reveal */}
      {isAudioReveal && (
        <AbsoluteFill
          style={{
            padding: "145px 84px 450px 84px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            scale: String(interpolate(revealSpring, [0, 1], [1.08, 1])),
            opacity: revealSpring,
          }}
        >
          <StatusPill label="RAW INPUT • 48KHZ MP3" dotColor={PALETTE.cyan} />

          {/* Studio Mic Emblem + Headline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 36,
            }}
          >
            <div
              style={{
                width: 170,
                height: 170,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(255,59,92,0.28) 0%, rgba(255,59,92,0.06) 70%)",
                border: `3px solid ${PALETTE.coral}88`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 60px ${PALETTE.coral}55`,
              }}
            >
              <svg width="82" height="82" viewBox="0 0 24 24" fill="none">
                <rect
                  x="9"
                  y="2.5"
                  width="6"
                  height="11"
                  rx="3"
                  fill={PALETTE.white}
                />
                <path
                  d="M5.5 10.5C5.5 14.09 8.41 17 12 17C15.59 17 18.5 14.09 18.5 10.5"
                  stroke={PALETTE.coral}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M12 17V21.5M8.5 21.5H15.5"
                  stroke={PALETTE.white}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div
              style={{
                textAlign: "center",
                fontFamily: FONTS.display,
                fontSize: 96,
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: PALETTE.white,
              }}
            >
              EU SÓ GRAVEI
              <br />
              <Highlight
                color="rgba(255, 59, 92, 0.82)"
                progress={interpolate(frame, [fHighlight, fHighlight + 28], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                })}
              >
                ESSE ÁUDIO.
              </Highlight>
            </div>
          </div>

          {/* Real-time Audio-Reactive Oscilloscope + Spectrum Card */}
          <div
            style={{
              width: "100%",
              padding: "30px 34px",
              borderRadius: 32,
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: "2px solid rgba(0, 229, 255, 0.28)",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55)",
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: FONTS.mono,
                fontSize: 22,
                color: PALETTE.cyan,
              }}
            >
              <span>ShortsRemotion.mp3</span>
              <span>LIVE WAVEFORM</span>
            </div>
            <VoiceOscilloscope
              globalFrame={globalFrame}
              width={840}
              height={120}
              strokeColor={PALETTE.cyan}
              glowColor="rgba(0, 229, 255, 0.65)"
              strokeWidth={5}
            />
            <VoiceSpectrumBars
              globalFrame={globalFrame}
              width={840}
              height={74}
              barCount={36}
              accentFrom={PALETTE.coral}
              accentTo={PALETTE.cyan}
            />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
