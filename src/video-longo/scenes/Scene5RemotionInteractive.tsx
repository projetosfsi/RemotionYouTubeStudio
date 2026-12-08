import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AnimatedCursor,
  AppWindow,
  CtaBanner,
  StepHud,
  WindowsDesktop,
  typedText,
} from "../components/WindowsKit";
import { COLORS, FONTS, LONGO_SCENES, atSec } from "../theme";

const S = LONGO_SCENES.s5.start; // 6054f = 201.8s

export const Scene5RemotionInteractive: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact speech timestamps in local frames
  const fBrowser = atSec(205.0, S); // "abrir o GitHub ou site oficial do Remotion"
  const fCmdBig = atSec(213.0, S); // "NPX, espaço, create, traço, vídeo, arroba, latest, do jeito que está escrito na tela"
  const fTerminal = atSec(221.7, S); // "Volta para o terminal, cole esse comando e aperta ENTER"
  const fInteractive = atSec(230.0, S); // "O instalador do Remotion é interativo"
  const fProjectName = atSec(235.0, S); // "Primeiro ele vai perguntar o nome do projeto"
  const fTemplate = atSec(239.0, S); // "depois qual template você quer usar. Eu costumo escolher o BLANK"
  const fSkillsQ = atSec(253.5, S); // "ele já te pergunta se você quer instalar as Agent skills"
  const fSkillsYes = atSec(265.5, S); // "É só deixar marcado no Yes e dar um enter"
  const fInstalling = atSec(269.5, S); // "Ele já baixa o projeto e instala automaticamente"
  const fHelpCta = atSec(282.0, S); // "Inclusive, se der algum erro... comenta aqui embaixo"

  const isBrowser = frame < fTerminal;
  const cmdTyped = typedText("npx create-video@latest", frame, fTerminal + 15, 0.9);
  const installPct = Math.round(
    interpolate(frame, [fInstalling, fInstalling + 120], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <WindowsDesktop activeApp={isBrowser ? "browser" : "terminal"}>
      <StepHud step="PASSO 3/5" label="REMOTION + AGENT SKILLS" color={COLORS.cyan} />

      {/* PHASE 1: Simulated Browser on GitHub / Remotion Docs with GIANT Command Highlight */}
      {isBrowser && (
        <>
          <AppWindow
            title="GitHub — remotion-dev/remotion | Navegador"
            badge="GITHUB"
            badgeColor={COLORS.white}
            width={1440}
            height={780}
            x={240}
            y={100}
            enterFrame={0}
          >
            {/* Address Bar */}
            <div
              style={{
                height: 54,
                padding: "0 24px",
                backgroundColor: "rgba(255,255,255,0.04)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <span style={{ color: COLORS.muted, fontFamily: FONTS.mono }}>← → ↻</span>
              <div
                style={{
                  flex: 1,
                  height: 36,
                  borderRadius: 999,
                  backgroundColor: "rgba(0,0,0,0.45)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 18,
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  color: COLORS.cyan,
                }}
              >
                🔒 https://github.com/remotion-dev/remotion
              </div>
            </div>

            <div
              style={{
                padding: "44px 64px",
                display: "flex",
                flexDirection: "column",
                gap: 32,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 16,
                    background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.cyan})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 28,
                    color: COLORS.white,
                  }}
                >
                  ▶
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 40,
                      fontWeight: 700,
                      color: COLORS.white,
                    }}
                  >
                    remotion-dev / remotion
                  </div>
                  <div style={{ fontSize: 20, color: COLORS.muted }}>
                    Make videos programmatically with React
                  </div>
                </div>
              </div>

              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  color: COLORS.muted,
                }}
              >
                README.md — Quick Start
              </div>

              {/* Giant highlighted command box ("do jeito que está escrito na tela") */}
              <div
                style={{
                  padding: "42px 48px",
                  borderRadius: 24,
                  backgroundColor: "#060A14",
                  border: `3px solid ${
                    frame >= fCmdBig ? COLORS.cyan : "rgba(255,255,255,0.16)"
                  }`,
                  boxShadow:
                    frame >= fCmdBig
                      ? `0 24px 70px rgba(0,0,0,0.7), 0 0 55px ${COLORS.cyan}44`
                      : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  scale: String(
                    frame >= fCmdBig
                      ? interpolate(
                          spring({
                            frame: frame - fCmdBig,
                            fps,
                            config: { damping: 14 },
                          }),
                          [0, 1],
                          [0.96, 1.03]
                        )
                      : 1
                  ),
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 52,
                    fontWeight: 700,
                    color: COLORS.white,
                    letterSpacing: "-0.01em",
                  }}
                >
                  <span style={{ color: COLORS.cyan }}>npx</span>{" "}
                  <span style={{ color: COLORS.emerald }}>create-video</span>
                  <span style={{ color: COLORS.amber }}>@latest</span>
                </div>

                <div
                  style={{
                    padding: "16px 30px",
                    borderRadius: 14,
                    backgroundColor:
                      frame >= fCmdBig + 120 ? COLORS.emerald : "rgba(0, 229, 255, 0.18)",
                    border: `2px solid ${
                      frame >= fCmdBig + 120 ? COLORS.emerald : COLORS.cyan
                    }`,
                    fontFamily: FONTS.mono,
                    fontSize: 22,
                    fontWeight: 700,
                    color: frame >= fCmdBig + 120 ? "#05140C" : COLORS.cyan,
                  }}
                >
                  {frame >= fCmdBig + 120 ? "✓ COPIADO!" : "COPIAR"}
                </div>
              </div>

              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 24,
                  color: COLORS.muted,
                }}
              >
                Copie exatamente como está escrito acima — vamos colar no Terminal da pasta{" "}
                <span style={{ fontFamily: FONTS.mono, color: COLORS.amber }}>Remotion</span>.
              </div>
            </div>
          </AppWindow>

          <AnimatedCursor
            waypoints={[
              { frame: fBrowser + 10, x: 960, y: 540 },
              { frame: fCmdBig + 115, x: 1480, y: 525, click: true },
            ]}
          />
        </>
      )}

      {/* PHASE 2: Interactive Terminal Setup (Blank + Agent Skills = Yes!) */}
      {!isBrowser && (
        <AppWindow
          title="Windows Terminal — PowerShell (C:\Users\Andre\Documents\Remotion)"
          badge=">_"
          badgeColor={COLORS.purple}
          width={1480}
          height={800}
          x={220}
          y={95}
          enterFrame={fTerminal}
        >
          <div
            style={{
              padding: "36px 46px",
              fontFamily: FONTS.mono,
              fontSize: 25,
              lineHeight: 1.7,
              color: COLORS.white,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            {/* Command Line */}
            <div>
              <span style={{ color: COLORS.cyan }}>
                PS C:\Users\Andre\Documents\Remotion&gt;
              </span>{" "}
              <span style={{ color: COLORS.amber, fontWeight: 700 }}>{cmdTyped}</span>
            </div>

            {/* Interactive TUI Header */}
            {frame >= fInteractive && (
              <div
                style={{
                  color: COLORS.blue,
                  fontWeight: 700,
                  marginTop: 6,
                }}
              >
                ┌  Create Remotion Video (Setup Interativo)
              </div>
            )}

            {/* Step 1: Project Name */}
            {frame >= fProjectName && (
              <div>
                <span style={{ color: COLORS.emerald }}>✓</span>{" "}
                <span style={{ color: COLORS.muted }}>Project name:</span>{" "}
                <span style={{ color: COLORS.white, fontWeight: 700 }}>meu-video</span>
              </div>
            )}

            {/* Step 2: Template Selection -> Blank */}
            {frame >= fTemplate && (
              <div
                style={{
                  padding: "16px 22px",
                  borderRadius: 16,
                  backgroundColor: "rgba(0, 229, 255, 0.08)",
                  border: `1.5px solid ${
                    frame < fSkillsQ ? COLORS.cyan : "rgba(255,255,255,0.12)"
                  }`,
                }}
              >
                <div style={{ color: COLORS.cyan, fontWeight: 700, marginBottom: 8 }}>
                  ? Choose a template:
                </div>
                <div style={{ color: COLORS.muted, paddingLeft: 22 }}>
                  Hello World
                </div>
                <div
                  style={{
                    color: COLORS.emerald,
                    fontWeight: 700,
                    padding: "6px 14px",
                    borderRadius: 10,
                    backgroundColor: "rgba(0, 255, 163, 0.14)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 16,
                    marginTop: 4,
                  }}
                >
                  <span>❯ Blank</span>
                  <span style={{ fontSize: 18, color: COLORS.white }}>
                    ← Limpo e completo (Recomendado!)
                  </span>
                </div>
                <div style={{ color: COLORS.muted, paddingLeft: 22, marginTop: 4 }}>
                  Next.js / Tailwind / TTS
                </div>
              </div>
            )}

            {/* Step 3: Install Agent Skills? -> Yes! */}
            {frame >= fSkillsQ && (
              <div
                style={{
                  padding: "18px 22px",
                  borderRadius: 16,
                  backgroundColor: "rgba(0, 255, 163, 0.09)",
                  border: `2px solid ${COLORS.emerald}`,
                  boxShadow: `0 0 30px ${COLORS.emerald}26`,
                }}
              >
                <div style={{ color: COLORS.white, fontWeight: 700, marginBottom: 8 }}>
                  ? Install Remotion Agent Skills?{" "}
                  <span style={{ color: COLORS.amber, fontSize: 20 }}>
                    (Integrado no próprio instalador!)
                  </span>
                </div>
                <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
                  <span
                    style={{
                      padding: "6px 22px",
                      borderRadius: 10,
                      backgroundColor:
                        frame >= fSkillsYes ? COLORS.emerald : "rgba(0,255,163,0.22)",
                      color: frame >= fSkillsYes ? "#05140C" : COLORS.emerald,
                      fontWeight: 700,
                    }}
                  >
                    ❯ Yes {frame >= fSkillsYes ? "↵ ENTER" : ""}
                  </span>
                  <span style={{ color: COLORS.muted }}>No</span>
                </div>
              </div>
            )}

            {/* Step 4: Installing Progress */}
            {frame >= fInstalling && (
              <div style={{ marginTop: 6 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 20,
                    color: COLORS.cyan,
                    marginBottom: 8,
                  }}
                >
                  <span>
                    {installPct < 100
                      ? "Instalando projeto + Remotion Agent Skills..."
                      : "✓ Projeto + Agent Skills instalados com sucesso!"}
                  </span>
                  <span>{installPct}%</span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 14,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.1)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${installPct}%`,
                      height: "100%",
                      background: `linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.emerald})`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </AppWindow>
      )}

      {/* Organic Comment CTA right when discussing Windows/Node/PowerShell errors */}
      <CtaBanner
        tag="PRECISA DE AJUDA?"
        title="Deu algum erro no seu Windows?"
        subtitle="Comenta aqui embaixo qual mensagem apareceu que eu leio e te ajudo a destravar!"
        accent={COLORS.amber}
        enterFrame={fHelpCta}
        exitFrame={fHelpCta + 420}
      />
    </WindowsDesktop>
  );
};
