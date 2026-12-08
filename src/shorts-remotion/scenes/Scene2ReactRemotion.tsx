import { Highlight } from "@remotion/rough-notation";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StatusPill, TechGridBg } from "../components/SceneOverlays";
import { FONTS, PALETTE, SCENE_TIMING, secToLocalFrame } from "../theme";

const START = SCENE_TIMING.scene2.start; // 530f = 8.833s

const CODE_LINES = [
  { text: "import { Composition, spring } from 'remotion';", color: "#94A3B8" },
  { text: "", color: "#94A3B8" },
  { text: "export const ShortsRemotion = () => {", color: "#61DAFB" },
  { text: "  const frame = useCurrentFrame();", color: "#E2E8F0" },
  { text: "  const captions = useWhisperGPU();", color: "#00FFA3" },
  { text: "  return (", color: "#C084FC" },
  { text: "    <TransitionSeries>", color: "#F472B6" },
  { text: "      <Scene1Hook audio='ShortsRemotion.mp3' />", color: "#FDE047" },
  { text: "      <KineticCaptions sync='1ms' />", color: "#38BDF8" },
  { text: "    </TransitionSeries>", color: "#F472B6" },
  { text: "  );", color: "#C084FC" },
  { text: "};", color: "#61DAFB" },
];

export const Scene2ReactRemotion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact speech cues in local frames
  const fCorte = secToLocalFrame(9.95, START); // ~67
  const fAnimacao = secToLocalFrame(11.0, START); // ~130
  const fLegenda = secToLocalFrame(12.15, START); // ~199
  const fDarkFlip = secToLocalFrame(15.6, START); // ~406 ("foi gerado com código React")
  const fRemotion = secToLocalFrame(20.0, START); // ~670 ("Remotion")

  const isDarkPhase = frame >= fDarkFlip;

  const corteSpring = spring({
    frame: frame - fCorte,
    fps,
    config: { damping: 15, stiffness: 220 },
  });
  const animSpring = spring({
    frame: frame - fAnimacao,
    fps,
    config: { damping: 15, stiffness: 220 },
  });
  const legSpring = spring({
    frame: frame - fLegenda,
    fps,
    config: { damping: 15, stiffness: 220 },
  });

  // Animated millisecond counter during "sincronizada no milissegundo"
  const audioSecNow = (START + frame) / fps;
  const msFormatted = audioSecNow.toFixed(3).padStart(6, "0");

  // Dark IDE code typing progress
  const codeProgress = interpolate(frame, [fDarkFlip + 6, fRemotion - 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const totalChars = CODE_LINES.reduce((acc, l) => acc + l.text.length, 0);
  const visibleChars = Math.floor(codeProgress * totalChars);

  const remotionSpring = spring({
    frame: frame - fRemotion,
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  // Animated cut gap in Card 1
  const cutGap = interpolate(frame, [fCorte + 18, fCorte + 38], [0, 26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.6)),
  });

  // Animated spring curve stroke in Card 2
  const curveDraw = interpolate(frame, [fAnimacao + 10, fAnimacao + 50], [320, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      {/* PHASE A: Editorial Swiss Light Mode Pattern Interrupt */}
      {!isDarkPhase && (
        <AbsoluteFill style={{ backgroundColor: PALETTE.paper }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "radial-gradient(rgba(15, 23, 42, 0.14) 2px, transparent 2px)",
              backgroundSize: "36px 36px",
            }}
          />

          <AbsoluteFill
            style={{
              padding: "130px 80px 440px 80px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 36,
            }}
          >
            <StatusPill
              label="TODO O RESTO • AUTOMÁTICO"
              dotColor={PALETTE.coral}
              lightMode
            />

            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 84,
                fontWeight: 700,
                lineHeight: 1.04,
                letterSpacing: "-0.03em",
                color: PALETTE.ink,
                textAlign: "center",
              }}
            >
              100% GERADO POR{" "}
              <Highlight
                color="rgba(255, 184, 0, 0.55)"
                progress={interpolate(frame, [10, 40], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}
              >
                CÓDIGO
              </Highlight>
            </div>

            {/* 3 Bento Cards synced to speech */}
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 26,
                marginTop: 10,
              }}
            >
              {/* Card 1: Cada Corte */}
              <div
                style={{
                  padding: "30px 34px",
                  borderRadius: 30,
                  backgroundColor: "#FFFFFF",
                  border: "2px solid rgba(15, 23, 42, 0.1)",
                  boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: corteSpring,
                  translate: `0px ${interpolate(corteSpring, [0, 1], [50, 0])}px`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 22,
                      fontWeight: 700,
                      color: PALETTE.coral,
                    }}
                  >
                    01 / TIMELINE
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 52,
                      fontWeight: 700,
                      color: PALETTE.ink,
                    }}
                  >
                    Cada corte
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: cutGap,
                  }}
                >
                  <div
                    style={{
                      width: 110,
                      height: 62,
                      borderRadius: 14,
                      backgroundColor: PALETTE.ink,
                    }}
                  />
                  <div
                    style={{
                      width: 4,
                      height: 86,
                      borderRadius: 4,
                      backgroundColor: PALETTE.coral,
                      boxShadow: `0 0 14px ${PALETTE.coral}`,
                    }}
                  />
                  <div
                    style={{
                      width: 110,
                      height: 62,
                      borderRadius: 14,
                      backgroundColor: PALETTE.coral,
                    }}
                  />
                </div>
              </div>

              {/* Card 2: Cada Animação */}
              <div
                style={{
                  padding: "30px 34px",
                  borderRadius: 30,
                  backgroundColor: "#FFFFFF",
                  border: "2px solid rgba(15, 23, 42, 0.1)",
                  boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: animSpring,
                  translate: `0px ${interpolate(animSpring, [0, 1], [50, 0])}px`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 22,
                      fontWeight: 700,
                      color: "#6366F1",
                    }}
                  >
                    02 / SPRING PHYSICS
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 52,
                      fontWeight: 700,
                      color: PALETTE.ink,
                    }}
                  >
                    Cada animação
                  </div>
                </div>
                <svg width="240" height="86" viewBox="0 0 240 86">
                  <path
                    d="M 10 74 C 55 74, 60 10, 105 18 C 145 26, 155 46, 230 34"
                    fill="none"
                    stroke="#6366F1"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray="320"
                    strokeDashoffset={curveDraw}
                  />
                </svg>
              </div>

              {/* Card 3: Sincronizada no milissegundo */}
              <div
                style={{
                  padding: "30px 34px",
                  borderRadius: 30,
                  backgroundColor: PALETTE.ink,
                  color: PALETTE.white,
                  boxShadow: "0 22px 46px rgba(15, 23, 42, 0.22)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  opacity: legSpring,
                  translate: `0px ${interpolate(legSpring, [0, 1], [50, 0])}px`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 22,
                      color: PALETTE.cyan,
                    }}
                  >
                    03 / SYNC PRECISION
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 34,
                      fontWeight: 700,
                      color: PALETTE.emerald,
                    }}
                  >
                    00:{msFormatted}s
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 50,
                    fontWeight: 700,
                    lineHeight: 1.1,
                  }}
                >
                  Legenda no{" "}
                  <span style={{ color: PALETTE.cyan }}>milissegundo</span>
                </div>
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* PHASE B: Cyber IDE Dark Mode -> React Code -> Remotion Reveal */}
      {isDarkPhase && (
        <AbsoluteFill>
          <TechGridBg
            bg={PALETTE.ideDark}
            glowA="rgba(97, 218, 251, 0.24)"
            glowB="rgba(168, 85, 247, 0.22)"
          />

          <AbsoluteFill
            style={{
              padding: "130px 76px 440px 76px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <StatusPill label="REACT + TYPESCRIPT" dotColor={PALETTE.reactBlue} />

            {/* Live Code Window */}
            <div
              style={{
                width: "100%",
                borderRadius: 30,
                backgroundColor: "rgba(10, 15, 30, 0.92)",
                border: `2px solid ${PALETTE.reactBlue}44`,
                boxShadow: `0 28px 70px rgba(0, 0, 0, 0.65), 0 0 40px ${PALETTE.reactBlue}22`,
                overflow: "hidden",
                scale: String(
                  interpolate(remotionSpring, [0, 1], [1, 0.88], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                ),
                opacity: interpolate(remotionSpring, [0, 1], [1, 0.14], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              {/* Window Title Bar */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "20px 28px",
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <div style={{ display: "flex", gap: 12 }}>
                  <div
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      backgroundColor: "#FF5F56",
                    }}
                  />
                  <div
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      backgroundColor: "#FFBD2E",
                    }}
                  />
                  <div
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      backgroundColor: "#27C93F",
                    }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 22,
                    color: PALETTE.mutedLight,
                  }}
                >
                  ShortsRemotion.tsx
                </span>
              </div>

              {/* Typed Code Content */}
              <div
                style={{
                  padding: "30px 30px",
                  fontFamily: FONTS.mono,
                  fontSize: 26,
                  lineHeight: 1.62,
                  minHeight: 560,
                }}
              >
                {(() => {
                  let remaining = visibleChars;
                  return CODE_LINES.map((line, idx) => {
                    const take = Math.max(0, Math.min(line.text.length, remaining));
                    remaining -= line.text.length;
                    const slice = line.text.slice(0, take);
                    const showCursor = remaining === 0 && take > 0 && frame % 24 < 12;
                    return (
                      <div key={idx} style={{ color: line.color, whiteSpace: "pre" }}>
                        <span
                          style={{
                            color: "rgba(148,163,184,0.35)",
                            marginRight: 18,
                          }}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        {slice}
                        {showCursor && (
                          <span
                            style={{
                              display: "inline-block",
                              width: 12,
                              height: 28,
                              backgroundColor: PALETTE.cyan,
                              verticalAlign: "middle",
                              marginLeft: 4,
                            }}
                          />
                        )}
                      </div>
                    );
                  });
                })()}
              </div>
            </div>

            {/* Remotion Brand Reveal Overlay */}
            {frame >= fRemotion - 4 && (
              <div
                style={{
                  position: "absolute",
                  inset: "180px 80px 440px 80px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 32,
                  scale: String(interpolate(remotionSpring, [0, 1], [0.55, 1])),
                  opacity: remotionSpring,
                }}
              >
                <div
                  style={{
                    width: 220,
                    height: 220,
                    borderRadius: 56,
                    background:
                      "linear-gradient(135deg, #0B84F3 0%, #00E5FF 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow:
                      "0 0 90px rgba(11, 132, 243, 0.8), 0 24px 60px rgba(0,0,0,0.6)",
                  }}
                >
                  <svg width="110" height="110" viewBox="0 0 100 100" fill="none">
                    <path
                      d="M28 18 L84 50 L28 82 Z"
                      fill="#FFFFFF"
                      stroke="#FFFFFF"
                      strokeWidth="8"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 112,
                    fontWeight: 700,
                    letterSpacing: "-0.04em",
                    color: PALETTE.white,
                    textShadow: "0 0 40px rgba(0, 229, 255, 0.65)",
                  }}
                >
                  REMOTION
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 28,
                    color: PALETTE.cyan,
                    letterSpacing: "0.14em",
                  }}
                >
                  VIDEO AS REACT CODE
                </div>
              </div>
            )}
          </AbsoluteFill>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
