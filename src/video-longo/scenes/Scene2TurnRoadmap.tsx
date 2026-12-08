import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CtaBanner, StepHud, WindowsDesktop } from "../components/WindowsKit";
import { COLORS, FONTS, LONGO_SCENES, atSec } from "../theme";

const S = LONGO_SCENES.s2.start; // 684f = 22.8s

const STEPS = [
  { num: "01", title: "Node.js", desc: "Instalação oficial no Windows", color: COLORS.nodeGreen },
  { num: "02", title: "Pasta & Terminal", desc: "Windows 11 + Plano B PowerShell", color: COLORS.amber },
  { num: "03", title: "Remotion + Skills", desc: "Setup interativo (Blank + Yes)", color: COLORS.cyan },
  { num: "04", title: "IA & Studio", desc: "Áudio → Whisper → Preview vivo", color: COLORS.purple },
  { num: "05", title: "Render 4K", desc: "100% local na GPU", color: COLORS.emerald },
];

export const Scene2TurnRoadmap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fParte1 = atSec(37.5, S); // "Esse vídeo é a parte 1"
  const fParte2 = atSec(39.8, S); // "No próximo eu vou abrir o prompt exato..."
  const fSubscribe = atSec(48.5, S); // "já se inscreve no canal"

  const isSeriesPhase = frame >= fParte1;

  return (
    <WindowsDesktop activeApp="none" dimWallpaper>
      <StepHud step="VISÃO GERAL" label="DO ZERO AO 4K LOCAL" color={COLORS.cyan} />

      {/* PHASE 1: 5-Step Roadmap */}
      {!isSeriesPhase && (
        <AbsoluteFill
          style={{
            padding: "110px 90px 150px 90px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 48,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 22,
                fontWeight: 700,
                color: COLORS.cyan,
                letterSpacing: "0.14em",
                marginBottom: 14,
              }}
            >
              ESTÚDIO DE VÍDEO COM IA + REMOTION
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 70,
                fontWeight: 700,
                color: COLORS.white,
                letterSpacing: "-0.025em",
              }}
            >
              O passo a passo completo em{" "}
              <span style={{ color: COLORS.emerald }}>5 etapas</span>
            </div>
          </div>

          {/* 5 Cards Row */}
          <div
            style={{
              width: "100%",
              display: "flex",
              gap: 24,
              justifyContent: "center",
            }}
          >
            {STEPS.map((st, idx) => {
              const pop = spring({
                frame: frame - (14 + idx * 14),
                fps,
                config: { damping: 16, stiffness: 200 },
              });
              return (
                <div
                  key={st.num}
                  style={{
                    flex: 1,
                    padding: "30px 24px",
                    borderRadius: 24,
                    backgroundColor: COLORS.surfaceGlass,
                    border: `2px solid ${st.color}55`,
                    boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    opacity: pop,
                    translate: `0px ${interpolate(pop, [0, 1], [44, 0])}px`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 22,
                      fontWeight: 700,
                      color: st.color,
                    }}
                  >
                    ETAPA {st.num}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 32,
                      fontWeight: 700,
                      color: COLORS.white,
                      lineHeight: 1.1,
                    }}
                  >
                    {st.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: 20,
                      color: COLORS.muted,
                      lineHeight: 1.35,
                    }}
                  >
                    {st.desc}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Pills */}
          <div style={{ display: "flex", gap: 28 }}>
            {[
              "✓ Sem nuvem paga",
              "✓ Sem arrastar clipe na timeline",
              "✓ 100% no seu PC",
            ].map((badge) => (
              <div
                key={badge}
                style={{
                  padding: "14px 28px",
                  borderRadius: 999,
                  backgroundColor: "rgba(0, 255, 163, 0.1)",
                  border: `1.5px solid ${COLORS.emerald}66`,
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.emerald,
                }}
              >
                {badge}
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 2: Series Tease (Parte 1 vs Parte 2) + Organic Subscribe CTA */}
      {isSeriesPhase && (
        <AbsoluteFill
          style={{
            padding: "110px 120px 150px 120px",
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
              fontSize: 64,
              fontWeight: 700,
              color: COLORS.white,
              textAlign: "center",
            }}
          >
            Série: Estúdio de Vídeo com{" "}
            <span style={{ color: COLORS.cyan }}>IA + Remotion</span>
          </div>

          <div style={{ display: "flex", gap: 44, width: "100%" }}>
            {/* Parte 1 */}
            <div
              style={{
                flex: 1,
                padding: "42px 40px",
                borderRadius: 30,
                backgroundColor: COLORS.surfaceGlass,
                border: `2.5px solid ${COLORS.cyan}`,
                boxShadow: `0 24px 60px rgba(0,0,0,0.6), 0 0 35px ${COLORS.cyan}26`,
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              <span
                style={{
                  alignSelf: "flex-start",
                  padding: "8px 18px",
                  borderRadius: 999,
                  backgroundColor: `${COLORS.cyan}22`,
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.cyan,
                }}
              >
                PARTE 1 • HOJE
              </span>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 44,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                Setup Completo do Zero
              </div>
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 24,
                  color: COLORS.muted,
                  lineHeight: 1.4,
                }}
              >
                Node.js, pasta no Windows, terminal, Remotion Blank + Agent Skills
                e preview ao vivo.
              </div>
            </div>

            {/* Parte 2 */}
            <div
              style={{
                flex: 1,
                padding: "42px 40px",
                borderRadius: 30,
                backgroundColor: COLORS.surfaceGlass,
                border: `2.5px solid ${
                  frame >= fParte2 ? COLORS.amber : "rgba(255,255,255,0.12)"
                }`,
                boxShadow:
                  frame >= fParte2
                    ? `0 24px 60px rgba(0,0,0,0.6), 0 0 40px ${COLORS.amber}33`
                    : "none",
                display: "flex",
                flexDirection: "column",
                gap: 18,
                opacity: frame >= fParte2 ? 1 : 0.45,
              }}
            >
              <span
                style={{
                  alignSelf: "flex-start",
                  padding: "8px 18px",
                  borderRadius: 999,
                  backgroundColor: `${COLORS.amber}22`,
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.amber,
                }}
              >
                PARTE 2 • PRÓXIMO VÍDEO
              </span>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 44,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                O Prompt Exato & Bastidores
              </div>
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 24,
                  color: COLORS.muted,
                  lineHeight: 1.4,
                }}
              >
                Como dirigir animações avançadas, janelas simuladas e retenção
                cinematográfica no Remotion.
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      <CtaBanner
        tag="SÉRIE EM 2 PARTES"
        title="Inscreva-se para não perder a Parte 2"
        subtitle="No próximo vídeo eu abro o prompt exato das animações avançadas."
        accent={COLORS.coral}
        enterFrame={fSubscribe}
        exitFrame={fSubscribe + 200}
      />
    </WindowsDesktop>
  );
};
