import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  AppWindow,
  CtaBanner,
  StepHud,
  WindowsDesktop,
} from "../components/WindowsKit";
import { COLORS, FONTS, LONGO_SCENES, atSec } from "../theme";

const S = LONGO_SCENES.s6.start; // 8925f = 297.5s

export const Scene6AudioStudioShare: React.FC = () => {
  const frame = useCurrentFrame();

  // Exact speech timestamps in local frames
  const fAudioPublic = atSec(311.5, S); // "joga o arquivo dentro da pasta public"
  const fWhisper = atSec(318.0, S); // "transcreve o seu áudio localmente com o Whisper"
  const fMotion = atSec(326.0, S); // "Escreve as cenas em Motion Graphics"
  const fStudioOpen = atSec(330.0, S); // "e abre o Remotion Studio direto no seu navegador"
  const fShareCta = atSec(347.5, S); // "Se você conhece algum amigo editor, dev ou criador..."

  const isStudio = frame >= fStudioOpen;
  const playheadPct = ((frame * 0.45) % 88) + 4;

  return (
    <WindowsDesktop activeApp={isStudio ? "studio" : "explorer"}>
      <StepHud step="PASSO 4/5" label="IA + REMOTION STUDIO" color={COLORS.purple} />

      {/* PHASE 1: Audio in public/ -> Whisper Local -> Motion Graphics */}
      {!isStudio && (
        <AbsoluteFill
          style={{
            padding: "110px 96px 140px 96px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 44,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 62,
              fontWeight: 700,
              color: COLORS.white,
              textAlign: "center",
            }}
          >
            Do áudio bruto ao{" "}
            <span style={{ color: COLORS.purple }}>Motion Graphics</span> automático
          </div>

          <div style={{ display: "flex", gap: 36, width: "100%" }}>
            {/* Card 1: public/meu-audio.mp3 */}
            <div
              style={{
                flex: 1,
                padding: "36px 32px",
                borderRadius: 28,
                backgroundColor: COLORS.surfaceGlass,
                border: `2.5px solid ${
                  frame >= fAudioPublic ? COLORS.amber : "rgba(255,255,255,0.14)"
                }`,
                boxShadow:
                  frame >= fAudioPublic ? `0 0 36px ${COLORS.amber}33` : "none",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <span style={{ fontFamily: FONTS.mono, fontSize: 19, color: COLORS.amber }}>
                1. PASTA PUBLIC/
              </span>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 38,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                Só o seu áudio
              </div>
              <div
                style={{
                  padding: "16px 20px",
                  borderRadius: 14,
                  backgroundColor: "rgba(251, 191, 36, 0.14)",
                  border: `1.5px solid ${COLORS.amber}66`,
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  color: COLORS.amber,
                }}
              >
                public/meu-audio.mp3
              </div>
            </div>

            {/* Card 2: Whisper WebGPU */}
            <div
              style={{
                flex: 1,
                padding: "36px 32px",
                borderRadius: 28,
                backgroundColor: COLORS.surfaceGlass,
                border: `2.5px solid ${
                  frame >= fWhisper ? COLORS.cyan : "rgba(255,255,255,0.14)"
                }`,
                boxShadow:
                  frame >= fWhisper ? `0 0 36px ${COLORS.cyan}33` : "none",
                opacity: frame >= fWhisper ? 1 : 0.45,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <span style={{ fontFamily: FONTS.mono, fontSize: 19, color: COLORS.cyan }}>
                2. WHISPER LOCAL (GPU)
              </span>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 38,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                Timestamps 1ms
              </div>
              <div
                style={{
                  padding: "16px 20px",
                  borderRadius: 14,
                  backgroundColor: "rgba(0, 229, 255, 0.12)",
                  fontFamily: FONTS.mono,
                  fontSize: 19,
                  color: COLORS.cyan,
                  lineHeight: 1.5,
                }}
              >
                00:01.240 → "Premiere"
                <br />
                00:05.720 → "Windows"
              </div>
            </div>

            {/* Card 3: Motion Graphics React */}
            <div
              style={{
                flex: 1,
                padding: "36px 32px",
                borderRadius: 28,
                backgroundColor: COLORS.surfaceGlass,
                border: `2.5px solid ${
                  frame >= fMotion ? COLORS.purple : "rgba(255,255,255,0.14)"
                }`,
                boxShadow:
                  frame >= fMotion ? `0 0 36px ${COLORS.purple}33` : "none",
                opacity: frame >= fMotion ? 1 : 0.45,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <span style={{ fontFamily: FONTS.mono, fontSize: 19, color: COLORS.purple }}>
                3. AGENTE + SKILLS
              </span>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 38,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                Cenas em React
              </div>
              <div
                style={{
                  padding: "16px 20px",
                  borderRadius: 14,
                  backgroundColor: "rgba(168, 85, 247, 0.14)",
                  fontFamily: FONTS.mono,
                  fontSize: 19,
                  color: COLORS.white,
                  lineHeight: 1.5,
                }}
              >
                Scene1Hook.tsx ✓
                <br />
                Scene2Studio.tsx ✓
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 2: Live Simulated Remotion Studio (localhost:3000) */}
      {isStudio && (
        <AppWindow
          title="Remotion Studio — http://localhost:3000/VideoLongoRemotion"
          badge="STUDIO"
          badgeColor={COLORS.blue}
          width={1540}
          height={820}
          x={190}
          y={85}
          enterFrame={fStudioOpen}
        >
          <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
            {/* Top Studio Bar */}
            <div
              style={{
                height: 50,
                padding: "0 24px",
                backgroundColor: "rgba(255,255,255,0.03)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: FONTS.mono,
                fontSize: 17,
              }}
            >
              <span style={{ color: COLORS.cyan }}>
                ▶ VideoLongoRemotion • 1920×1080 • 30fps
              </span>
              <span
                style={{
                  padding: "6px 18px",
                  borderRadius: 8,
                  backgroundColor: COLORS.blue,
                  color: COLORS.white,
                  fontWeight: 700,
                }}
              >
                PREVIEW AO VIVO
              </span>
            </div>

            {/* Middle Area: Left Tree + Center Preview + Right Inspector */}
            <div style={{ flex: 1, display: "flex" }}>
              {/* Left Composition Sidebar */}
              <div
                style={{
                  width: 250,
                  borderRight: "1px solid rgba(255,255,255,0.08)",
                  padding: 18,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                }}
              >
                <span style={{ color: COLORS.muted, fontSize: 14 }}>COMPOSITIONS</span>
                <div
                  style={{
                    padding: "10px 12px",
                    borderRadius: 10,
                    backgroundColor: "rgba(11, 132, 243, 0.22)",
                    border: `1px solid ${COLORS.blue}`,
                    color: COLORS.white,
                    fontWeight: 700,
                  }}
                >
                  ▶ VideoLongoRemotion
                </div>
                <div style={{ padding: "8px 12px", color: COLORS.muted }}>
                  ShortsRemotion
                </div>
              </div>

              {/* Center Live Canvas Preview */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#050810",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 26,
                }}
              >
                <div
                  style={{
                    width: "92%",
                    height: "92%",
                    borderRadius: 16,
                    background:
                      "radial-gradient(circle at 30% 30%, rgba(11,132,243,0.32), rgba(168,85,247,0.18), #070B14)",
                    border: `2px solid ${COLORS.cyan}66`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 18,
                      color: COLORS.emerald,
                    }}
                  >
                    ● LIVE PREVIEW • AJUSTE COR, TEXTO E RITMO EM SEGUNDOS
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 54,
                      fontWeight: 700,
                      color: COLORS.white,
                      scale: String(
                        1 + Math.sin(frame * 0.08) * 0.03
                      ),
                    }}
                  >
                    REMOTION STUDIO
                  </div>
                </div>
              </div>

              {/* Right Props Inspector */}
              <div
                style={{
                  width: 260,
                  borderLeft: "1px solid rgba(255,255,255,0.08)",
                  padding: 18,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  color: COLORS.muted,
                }}
              >
                <span style={{ color: COLORS.cyan }}>INSPECTOR</span>
                <div style={{ color: COLORS.white }}>showCaptions: true</div>
                <div style={{ color: COLORS.emerald }}>accent: #00E5FF</div>
                <div style={{ color: COLORS.amber }}>resolution: 4K UHD</div>
              </div>
            </div>

            {/* Bottom Multi-Track Timeline with Moving Playhead */}
            <div
              style={{
                height: 195,
                backgroundColor: "#090D18",
                borderTop: "1px solid rgba(255,255,255,0.12)",
                padding: "16px 24px",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {[
                { label: "SCENES", blocks: [24, 22, 26, 20], color: COLORS.blue },
                { label: "CAPTIONS", blocks: [92], color: COLORS.purple },
                { label: "AUDIO + SFX", blocks: [92], color: COLORS.emerald },
              ].map((track) => (
                <div
                  key={track.label}
                  style={{ display: "flex", alignItems: "center", gap: 16 }}
                >
                  <span
                    style={{
                      width: 110,
                      fontFamily: FONTS.mono,
                      fontSize: 14,
                      color: COLORS.muted,
                    }}
                  >
                    {track.label}
                  </span>
                  <div style={{ flex: 1, display: "flex", gap: 8 }}>
                    {track.blocks.map((w, i) => (
                      <div
                        key={i}
                        style={{
                          width: `${w}%`,
                          height: 36,
                          borderRadius: 8,
                          backgroundColor: `${track.color}33`,
                          border: `1.5px solid ${track.color}`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}

              {/* Moving Red Playhead */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: `${12 + playheadPct * 0.85}%`,
                  width: 3,
                  backgroundColor: COLORS.coral,
                  boxShadow: `0 0 12px ${COLORS.coral}`,
                }}
              />
            </div>
          </div>
        </AppWindow>
      )}

      {/* Organic Share CTA at the exact "manda esse vídeo para ele agora" beat */}
      <CtaBanner
        tag="COMPARTILHE ESTE VÍDEO"
        title="Mande para um amigo editor, dev ou criador"
        subtitle="Você vai salvar o fim de semana (ou o mês inteiro!) de quem ainda sofre na timeline."
        accent={COLORS.emerald}
        enterFrame={fShareCta}
        exitFrame={fShareCta + 430}
      />
    </WindowsDesktop>
  );
};
