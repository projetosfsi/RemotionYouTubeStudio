import { Box, CrossedOff } from "@remotion/rough-notation";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { VoiceSpectrumBars } from "../components/AudioReactive";
import { StatusPill, TechGridBg } from "../components/SceneOverlays";
import { FONTS, PALETTE, SCENE_TIMING, secToLocalFrame } from "../theme";

const START = SCENE_TIMING.scene5.start; // 2704f = 45.07s

export const Scene5ManifestoCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = START + frame;

  // Exact speech timestamps in local frames
  const fDragSlash = secToLocalFrame(47.4, START); // ~140 ("não é arrastar clipe na timeline")
  const fDirigir = secToLocalFrame(49.7, START); // ~278 ("é dirigir o código")
  const fCta = secToLocalFrame(51.85, START); // ~407 ("Comenta REMOTION...")
  const fRemotionWord = secToLocalFrame(52.36, START); // ~438 ("REMOTION")

  const isCtaPhase = frame >= fCta;

  const dragX = interpolate(frame, [20, fDragSlash], [0, 180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const dirigirPop = spring({
    frame: frame - fDirigir,
    fps,
    config: { damping: 12, stiffness: 220 },
  });

  const ctaPop = spring({
    frame: frame - fCta,
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  const pillPulse =
    frame >= fRemotionWord
      ? 1 + 0.045 * Math.sin((frame - fRemotionWord) * 0.22)
      : 1;

  return (
    <AbsoluteFill>
      <TechGridBg
        bg={PALETTE.cinemaBlack}
        glowA="rgba(255, 184, 0, 0.22)"
        glowB="rgba(0, 229, 255, 0.22)"
      />

      {/* PHASE 1: Manifesto — Old Timeline Crossed Off -> Dirigir o Código */}
      {!isCtaPhase && (
        <AbsoluteFill
          style={{
            padding: "135px 80px 440px 80px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <StatusPill label="O FUTURO DA EDIÇÃO" dotColor={PALETTE.amber} />

          {/* Old Timeline Drag UI getting slashed */}
          <div style={{ width: "100%" }}>
            <CrossedOff
              color={PALETTE.coral}
              strokeWidth={12}
              progress={interpolate(frame, [fDragSlash, fDragSlash + 24], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            >
              <div
                style={{
                  width: 920,
                  boxSizing: "border-box",
                  padding: "30px 32px",
                  borderRadius: 28,
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  border: "2px solid rgba(255, 255, 255, 0.12)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                  opacity: interpolate(
                    frame,
                    [fDragSlash, fDragSlash + 24],
                    [1, 0.4],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                  ),
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 22,
                    color: PALETTE.mutedLight,
                  }}
                >
                  ARRASTAR CLIPE NA TIMELINE
                </div>
                <div
                  style={{
                    height: 64,
                    borderRadius: 14,
                    backgroundColor: "rgba(255,255,255,0.04)",
                    padding: 8,
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      width: 240,
                      height: 48,
                      borderRadius: 10,
                      backgroundColor: "#334155",
                      border: "2px solid #64748B",
                      translate: `${dragX}px 0px`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONTS.mono,
                      fontSize: 20,
                      color: PALETTE.white,
                    }}
                  >
                    clip_final_v9.mp4
                  </div>
                </div>
              </div>
            </CrossedOff>
          </div>

          {/* Punchline: É DIRIGIR O CÓDIGO */}
          {frame >= fDirigir - 4 && (
            <div
              style={{
                textAlign: "center",
                fontFamily: FONTS.display,
                fontSize: 102,
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                color: PALETTE.white,
                scale: String(interpolate(dirigirPop, [0, 1], [0.7, 1])),
                opacity: dirigirPop,
              }}
            >
              É DIRIGIR
              <br />
              <Box
                color={PALETTE.amber}
                strokeWidth={8}
                progress={interpolate(frame, [fDirigir + 16, fDirigir + 46], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}
              >
                <span style={{ color: PALETTE.amber }}>O CÓDIGO.</span>
              </Box>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* PHASE 2: High-Conversion CTA */}
      {isCtaPhase && (
        <AbsoluteFill
          style={{
            padding: "155px 80px 440px 80px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            scale: String(interpolate(ctaPop, [0, 1], [0.88, 1])),
            opacity: ctaPop,
          }}
        >
          <StatusPill label="QUER O PASSO A PASSO?" dotColor={PALETTE.cyan} />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 34,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 72,
                fontWeight: 700,
                color: PALETTE.white,
                letterSpacing: "-0.02em",
              }}
            >
              COMENTA AGORA
            </div>

            {/* Pulsing REMOTION Comment Pill */}
            <div
              style={{
                padding: "36px 76px",
                borderRadius: 999,
                background: `linear-gradient(135deg, ${PALETTE.amber} 0%, ${PALETTE.coral} 55%, ${PALETTE.purple} 100%)`,
                boxShadow: `0 0 80px ${PALETTE.amber}66, 0 24px 50px rgba(0,0,0,0.6)`,
                scale: String(pillPulse),
                display: "flex",
                alignItems: "center",
                gap: 24,
              }}
            >
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
                <path
                  d="M21 11.5C21 16.19 16.97 20 12 20C10.52 20 9.12 19.66 7.89 19.06L3 20.5L4.48 16.25C3.54 14.89 3 13.26 3 11.5C3 6.81 7.03 3 12 3C16.97 3 21 6.81 21 11.5Z"
                  fill="#FFFFFF"
                />
              </svg>
              <span
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 88,
                  fontWeight: 700,
                  color: PALETTE.white,
                  letterSpacing: "0.04em",
                }}
              >
                REMOTION
              </span>
            </div>

            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 28,
                color: PALETTE.cyan,
                letterSpacing: "0.08em",
              }}
            >
              QUE EU TE MOSTRO O FLUXO COMPLETO
            </div>
          </div>

          <VoiceSpectrumBars
            globalFrame={globalFrame}
            width={820}
            height={78}
            barCount={36}
            accentFrom={PALETTE.amber}
            accentTo={PALETTE.cyan}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
