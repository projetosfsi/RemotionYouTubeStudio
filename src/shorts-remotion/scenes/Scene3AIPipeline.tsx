import { Underline } from "@remotion/rough-notation";
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { VoiceSpectrumBars } from "../components/AudioReactive";
import { StatusPill, TechGridBg } from "../components/SceneOverlays";
import { FONTS, PALETTE, SCENE_TIMING, secToLocalFrame } from "../theme";

const START = SCENE_TIMING.scene3.start; // 1276f = 21.27s

const PipelineNode: React.FC<{
  step: string;
  title: string;
  subtitle: string;
  accent: string;
  activateFrame: number;
  isCurrent: boolean;
  rightWidget: React.ReactNode;
}> = ({ step, title, subtitle, accent, activateFrame, isCurrent, rightWidget }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({
    frame: frame - activateFrame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  if (frame < activateFrame - 2) {
    return (
      <div
        style={{
          width: "100%",
          height: 176,
          borderRadius: 28,
          border: "2px dashed rgba(255,255,255,0.1)",
          backgroundColor: "rgba(255,255,255,0.02)",
        }}
      />
    );
  }

  return (
    <div
      style={{
        width: "100%",
        padding: "26px 30px",
        borderRadius: 28,
        backgroundColor: isCurrent
          ? "rgba(255, 255, 255, 0.09)"
          : "rgba(255, 255, 255, 0.045)",
        border: `2px solid ${isCurrent ? accent : `${accent}44`}`,
        boxShadow: isCurrent
          ? `0 20px 55px rgba(0,0,0,0.5), 0 0 36px ${accent}44`
          : "0 12px 30px rgba(0,0,0,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 20,
        scale: String(
          interpolate(appear, [0, 1], [0.85, isCurrent ? 1.02 : 1])
        ),
        opacity: appear,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            color: accent,
          }}
        >
          <span>{step}</span>
          {isCurrent && (
            <span
              style={{
                padding: "3px 10px",
                borderRadius: 999,
                backgroundColor: `${accent}26`,
                fontSize: 18,
              }}
            >
              ATIVO
            </span>
          )}
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 44,
            fontWeight: 700,
            color: PALETTE.white,
            lineHeight: 1.08,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: 25,
            color: PALETTE.mutedLight,
          }}
        >
          {subtitle}
        </div>
      </div>
      <div style={{ flexShrink: 0 }}>{rightWidget}</div>
    </div>
  );
};

export const Scene3AIPipeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = START + frame;

  // Exact speech timestamps in local frames
  const fNode1 = secToLocalFrame(23.0, START); // ~104 ("Eu mando o áudio bruto pra minha IA")
  const fNode2 = secToLocalFrame(25.2, START); // ~236 ("ela transcreve tudo localmente com Whisper")
  const fNode3 = secToLocalFrame(28.48, START); // ~433 ("cria as cenas em Motion Graphics")
  const fNode4 = secToLocalFrame(30.92, START); // ~579 ("adiciona efeitos sonoros e monta a timeline")

  const introExit = interpolate(frame, [fNode1 - 12, fNode1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const introPop = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  const playheadX = ((frame * 3.5) % 150) + 6;

  return (
    <AbsoluteFill>
      <TechGridBg
        bg={PALETTE.violetDark}
        glowA="rgba(168, 85, 247, 0.28)"
        glowB="rgba(6, 182, 212, 0.22)"
      />

      {/* Short Punchy Opener: "O processo é simples." */}
      {frame < fNode1 + 4 && (
        <AbsoluteFill
          style={{
            padding: "200px 84px 460px 84px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 36,
            opacity: introExit,
            scale: String(interpolate(introPop, [0, 1], [0.85, 1])),
          }}
        >
          <StatusPill label="PIPELINE AUTOMATIZADO" dotColor={PALETTE.purple} />
          <div
            style={{
              textAlign: "center",
              fontFamily: FONTS.display,
              fontSize: 108,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: PALETTE.white,
            }}
          >
            O PROCESSO É
            <br />
            <Underline
              color={PALETTE.purple}
              strokeWidth={10}
              progress={interpolate(frame, [28, 66], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            >
              SIMPLES.
            </Underline>
          </div>
        </AbsoluteFill>
      )}

      {/* 4-Node Vertical AI Pipeline */}
      {frame >= fNode1 - 4 && (
        <AbsoluteFill
          style={{
            padding: "125px 76px 435px 76px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <StatusPill label="FLUXO IA • 4 ETAPAS" dotColor={PALETTE.purple} />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 24,
                color: PALETTE.mutedLight,
              }}
            >
              {frame >= fNode4
                ? "4 / 4"
                : frame >= fNode3
                  ? "3 / 4"
                  : frame >= fNode2
                    ? "2 / 4"
                    : "1 / 4"}
            </span>
          </div>

          <PipelineNode
            step="01 • INPUT"
            title="Áudio Bruto → IA"
            subtitle="Sem cortes manuais"
            accent={PALETTE.coral}
            activateFrame={fNode1}
            isCurrent={frame >= fNode1 && frame < fNode2}
            rightWidget={
              <VoiceSpectrumBars
                globalFrame={globalFrame}
                width={150}
                height={70}
                barCount={14}
                accentFrom={PALETTE.coral}
                accentTo={PALETTE.amber}
              />
            }
          />

          <PipelineNode
            step="02 • WHISPER WEBGPU"
            title="Transcrição Local"
            subtitle="Timestamps palavra por palavra"
            accent={PALETTE.cyan}
            activateFrame={fNode2}
            isCurrent={frame >= fNode2 && frame < fNode3}
            rightWidget={
              <div
                style={{
                  width: 156,
                  padding: "14px 16px",
                  borderRadius: 18,
                  backgroundColor: "rgba(0, 229, 255, 0.12)",
                  border: `1.5px solid ${PALETTE.cyan}66`,
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  color: PALETTE.cyan,
                  textAlign: "center",
                }}
              >
                122 TOKENS
                <br />
                <span style={{ color: PALETTE.emerald }}>GPU OK</span>
              </div>
            }
          />

          <PipelineNode
            step="03 • REMOTION"
            title="Motion Graphics"
            subtitle="Cenas, gráficos & efeitos em React"
            accent={PALETTE.purple}
            activateFrame={fNode3}
            isCurrent={frame >= fNode3 && frame < fNode4}
            rightWidget={
              <div
                style={{
                  width: 156,
                  height: 82,
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {[0, 1, 2].map((layer) => (
                  <div
                    key={layer}
                    style={{
                      position: "absolute",
                      width: 78,
                      height: 52,
                      borderRadius: 14,
                      backgroundColor:
                        layer === 2
                          ? PALETTE.purple
                          : layer === 1
                            ? "rgba(0, 229, 255, 0.75)"
                            : "rgba(255, 59, 92, 0.7)",
                      translate: `${(layer - 1) * 18}px ${
                        Math.sin(frame * 0.1 + layer) * 8 + (layer - 1) * -10
                      }px`,
                      boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
                    }}
                  />
                ))}
              </div>
            }
          />

          <PipelineNode
            step="04 • AUTO-EDIT"
            title="SFX + Timeline"
            subtitle="Montada sozinha, pronta pro render"
            accent={PALETTE.emerald}
            activateFrame={fNode4}
            isCurrent={frame >= fNode4}
            rightWidget={
              <div
                style={{
                  width: 164,
                  height: 82,
                  borderRadius: 16,
                  backgroundColor: "rgba(0, 0, 0, 0.45)",
                  border: "1.5px solid rgba(0, 255, 163, 0.4)",
                  padding: 10,
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", gap: 6 }}>
                  <div
                    style={{
                      width: 58,
                      height: 16,
                      borderRadius: 5,
                      backgroundColor: PALETTE.purple,
                    }}
                  />
                  <div
                    style={{
                      width: 74,
                      height: 16,
                      borderRadius: 5,
                      backgroundColor: PALETTE.cyan,
                    }}
                  />
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <div
                    style={{
                      width: 90,
                      height: 16,
                      borderRadius: 5,
                      backgroundColor: PALETTE.emerald,
                    }}
                  />
                  <div
                    style={{
                      width: 42,
                      height: 16,
                      borderRadius: 5,
                      backgroundColor: PALETTE.coral,
                    }}
                  />
                </div>
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: playheadX,
                    width: 3,
                    backgroundColor: PALETTE.white,
                    boxShadow: "0 0 10px #FFF",
                  }}
                />
              </div>
            }
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
