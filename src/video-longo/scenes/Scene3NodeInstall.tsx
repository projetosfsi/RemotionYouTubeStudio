import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AnimatedCursor,
  AppWindow,
  StepHud,
  WindowsDesktop,
  typedText,
} from "../components/WindowsKit";
import { COLORS, FONTS, LONGO_SCENES, atSec } from "../theme";

const S = LONGO_SCENES.s3.start; // 1674f = 55.8s

export const Scene3NodeInstall: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact speech timestamps in local frames
  const fBrowserOpen = atSec(68.0, S); // "Você abre o navegador, entra no site oficial nodejs.org"
  const fClickDownload = atSec(73.8, S); // "e clica em download"
  const fSelectWin = atSec(79.5, S); // "a gente está no Windows"
  const fSelectLts = atSec(83.2, S); // "sempre prefere a versão LTS"
  const fTwoPaths = atSec(88.5, S); // "Você tem dois caminhos. Ou baixa o .msi..."
  const fTerminalCmd = atSec(105.5, S); // "Ou então, copia o comando..."
  const fReopenWarn = atSec(113.0, S); // "Um detalhe importante... feche qualquer terminal"
  const fVerifyTerm = atSec(127.0, S); // "Para conferir se deu certo é só digitar node -v"
  const fVersionOut = atSec(132.5, S); // "Apareceu o número da versão? Tá pronto."

  const isIntro = frame < fBrowserOpen;
  const isBrowser = frame >= fBrowserOpen && frame < fTwoPaths;
  const isTwoPaths = frame >= fTwoPaths && frame < fReopenWarn;
  const isReopen = frame >= fReopenWarn && frame < fVerifyTerm;
  const isVerify = frame >= fVerifyTerm;

  const urlTyped = typedText("https://nodejs.org/pt/download", frame, fBrowserOpen + 12, 1.1);
  const nodeCmdTyped = typedText("node -v", frame, fVerifyTerm + 18, 0.45);

  return (
    <WindowsDesktop
      activeApp={isVerify ? "terminal" : isBrowser ? "browser" : "none"}
    >
      <StepHud step="PASSO 1/5" label="INSTALANDO O NODE.JS" color={COLORS.nodeGreen} />

      {/* 1. Intro Card (55.8s - 68s) */}
      {isIntro && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 70,
          }}
        >
          <div
            style={{
              width: 960,
              padding: "56px 64px",
              borderRadius: 34,
              backgroundColor: COLORS.surfaceGlass,
              border: `2.5px solid ${COLORS.nodeGreen}`,
              boxShadow: `0 30px 80px rgba(0,0,0,0.65), 0 0 50px ${COLORS.nodeGreen}28`,
              display: "flex",
              alignItems: "center",
              gap: 44,
            }}
          >
            <div
              style={{
                width: 150,
                height: 150,
                borderRadius: 34,
                backgroundColor: "rgba(95, 160, 78, 0.18)",
                border: `3px solid ${COLORS.nodeGreen}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONTS.mono,
                fontSize: 44,
                fontWeight: 700,
                color: COLORS.nodeGreen,
                flexShrink: 0,
              }}
            >
              JS
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.nodeGreen,
                  letterSpacing: "0.1em",
                }}
              >
                ÚNICO PRÉ-REQUISITO
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 66,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                Node.js (LTS)
              </div>
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 26,
                  color: COLORS.muted,
                }}
              >
                É ele que permite rodar o Remotion localmente no seu Windows.
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* 2. Simulated Browser on nodejs.org/pt/download (68s - 88.5s) */}
      {isBrowser && (
        <>
          <AppWindow
            title="Node.js — Download | Navegador"
            badge="WEB"
            badgeColor={COLORS.cyan}
            width={1440}
            height={800}
            x={240}
            y={95}
            enterFrame={fBrowserOpen}
          >
            {/* Address bar */}
            <div
              style={{
                height: 58,
                padding: "0 24px",
                backgroundColor: "rgba(255,255,255,0.04)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <span style={{ color: COLORS.muted, fontFamily: FONTS.mono, fontSize: 18 }}>
                ← → ↻
              </span>
              <div
                style={{
                  flex: 1,
                  height: 38,
                  borderRadius: 999,
                  backgroundColor: "rgba(0,0,0,0.45)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 20,
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  color: COLORS.emerald,
                }}
              >
                🔒 {urlTyped}
              </div>
            </div>

            {/* Simulated nodejs.org Download Page */}
            <div
              style={{
                padding: "46px 64px",
                display: "flex",
                flexDirection: "column",
                gap: 34,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <div
                    style={{
                      padding: "10px 18px",
                      borderRadius: 12,
                      backgroundColor: COLORS.nodeGreen,
                      fontFamily: FONTS.display,
                      fontSize: 28,
                      fontWeight: 700,
                      color: "#061108",
                    }}
                  >
                    Node.js
                  </div>
                  <span style={{ fontSize: 22, color: COLORS.muted }}>Docs</span>
                  <span
                    style={{
                      fontSize: 22,
                      fontWeight: 700,
                      color:
                        frame >= fClickDownload ? COLORS.emerald : COLORS.white,
                      borderBottom:
                        frame >= fClickDownload
                          ? `3px solid ${COLORS.emerald}`
                          : "none",
                      paddingBottom: 4,
                    }}
                  >
                    Download
                  </span>
                </div>
                <span style={{ fontFamily: FONTS.mono, fontSize: 18, color: COLORS.muted }}>
                  Site Oficial
                </span>
              </div>

              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 52,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                Baixar o Node.js®
              </div>

              {/* OS & Version Selectors */}
              <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
                <div
                  style={{
                    padding: "18px 30px",
                    borderRadius: 16,
                    backgroundColor:
                      frame >= fSelectWin
                        ? "rgba(0, 120, 212, 0.25)"
                        : "rgba(255,255,255,0.06)",
                    border: `2.5px solid ${
                      frame >= fSelectWin ? COLORS.cyan : "rgba(255,255,255,0.14)"
                    }`,
                    boxShadow:
                      frame >= fSelectWin ? `0 0 28px ${COLORS.cyan}44` : "none",
                    fontFamily: FONTS.mono,
                    fontSize: 24,
                    fontWeight: 700,
                    color: COLORS.white,
                  }}
                >
                  Sistema: <span style={{ color: COLORS.cyan }}>Windows (x64) ▾</span>
                </div>

                <div
                  style={{
                    padding: "18px 30px",
                    borderRadius: 16,
                    backgroundColor:
                      frame >= fSelectLts
                        ? "rgba(95, 160, 78, 0.28)"
                        : "rgba(255,255,255,0.06)",
                    border: `2.5px solid ${
                      frame >= fSelectLts ? COLORS.emerald : "rgba(255,255,255,0.14)"
                    }`,
                    boxShadow:
                      frame >= fSelectLts ? `0 0 28px ${COLORS.emerald}44` : "none",
                    fontFamily: FONTS.mono,
                    fontSize: 24,
                    fontWeight: 700,
                    color: COLORS.white,
                  }}
                >
                  Versão:{" "}
                  <span style={{ color: COLORS.emerald }}>v22 LTS (Recomendado) ★</span>
                </div>
              </div>

              {/* Download Button + Terminal Command preview */}
              <div
                style={{
                  padding: "30px 36px",
                  borderRadius: 22,
                  backgroundColor: "rgba(0,0,0,0.45)",
                  border: "1.5px solid rgba(255,255,255,0.12)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 18, color: COLORS.muted }}>
                    WINDOWS INSTALLER (.MSI)
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 32,
                      fontWeight: 700,
                      color: COLORS.white,
                    }}
                  >
                    node-v22-x64.msi
                  </span>
                </div>
                <div
                  style={{
                    padding: "18px 38px",
                    borderRadius: 14,
                    backgroundColor: COLORS.nodeGreen,
                    fontFamily: FONTS.display,
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#061108",
                    boxShadow: `0 0 30px ${COLORS.nodeGreen}66`,
                  }}
                >
                  ⬇ Baixar Instalador (.msi)
                </div>
              </div>
            </div>
          </AppWindow>

          <AnimatedCursor
            waypoints={[
              { frame: fBrowserOpen + 10, x: 960, y: 540 },
              { frame: fClickDownload, x: 560, y: 245, click: true },
              { frame: fSelectWin, x: 520, y: 465, click: true },
              { frame: fSelectLts, x: 960, y: 465, click: true },
            ]}
          />
        </>
      )}

      {/* 3. Two Paths: .MSI Wizard vs Winget Command (88.5s - 113s) */}
      {isTwoPaths && (
        <AbsoluteFill
          style={{
            padding: "105px 96px 140px 96px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 36,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 58,
              fontWeight: 700,
              color: COLORS.white,
            }}
          >
            2 Caminhos para Instalar no{" "}
            <span style={{ color: COLORS.nodeGreen }}>Windows</span>
          </div>

          <div style={{ display: "flex", gap: 40, width: "100%" }}>
            {/* Path A: .MSI */}
            <div
              style={{
                flex: 1,
                padding: "38px 38px",
                borderRadius: 28,
                backgroundColor: COLORS.surfaceGlass,
                border: `2.5px solid ${
                  frame < fTerminalCmd ? COLORS.emerald : "rgba(255,255,255,0.14)"
                }`,
                opacity: frame < fTerminalCmd ? 1 : 0.65,
                display: "flex",
                flexDirection: "column",
                gap: 22,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.emerald,
                }}
              >
                CAMINHO 1 • INSTALADOR GRÁFICO (.MSI)
              </span>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 38,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                Dois cliques → Avançar
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { label: "✓  Node.js runtime", ok: true },
                  { label: "✓  npm package manager (manter marcado!)", ok: true },
                  { label: "✓  Add to PATH (manter marcado!)", ok: true },
                ].map((opt) => (
                  <div
                    key={opt.label}
                    style={{
                      padding: "14px 20px",
                      borderRadius: 14,
                      backgroundColor: "rgba(0, 255, 163, 0.12)",
                      border: `1.5px solid ${COLORS.emerald}55`,
                      fontFamily: FONTS.mono,
                      fontSize: 21,
                      color: COLORS.white,
                    }}
                  >
                    {opt.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Path B: Winget Terminal */}
            <div
              style={{
                flex: 1,
                padding: "38px 38px",
                borderRadius: 28,
                backgroundColor: COLORS.surfaceGlass,
                border: `2.5px solid ${
                  frame >= fTerminalCmd ? COLORS.cyan : "rgba(255,255,255,0.14)"
                }`,
                boxShadow:
                  frame >= fTerminalCmd ? `0 0 40px ${COLORS.cyan}33` : "none",
                opacity: frame >= fTerminalCmd ? 1 : 0.5,
                display: "flex",
                flexDirection: "column",
                gap: 22,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.cyan,
                }}
              >
                CAMINHO 2 • COMANDO NO TERMINAL
              </span>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 38,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                Copiar e colar no PowerShell
              </div>
              <div
                style={{
                  padding: "24px 26px",
                  borderRadius: 16,
                  backgroundColor: "#060913",
                  border: `1.5px solid ${COLORS.cyan}66`,
                  fontFamily: FONTS.mono,
                  fontSize: 24,
                  color: COLORS.cyan,
                  lineHeight: 1.5,
                }}
              >
                winget install OpenJS.NodeJS.LTS
              </div>
              <div style={{ fontSize: 21, color: COLORS.muted }}>
                Instala automaticamente sem precisar clicar no assistente.
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* 4. Important Warning: Close & Reopen Terminal (113s - 127s) */}
      {isReopen && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 70,
          }}
        >
          <div
            style={{
              width: 1120,
              padding: "56px 64px",
              borderRadius: 34,
              backgroundColor: "rgba(25, 16, 8, 0.94)",
              border: `3px solid ${COLORS.amber}`,
              boxShadow: `0 30px 80px rgba(0,0,0,0.7), 0 0 50px ${COLORS.amber}33`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                padding: "10px 24px",
                borderRadius: 999,
                backgroundColor: `${COLORS.amber}22`,
                fontFamily: FONTS.mono,
                fontSize: 22,
                fontWeight: 700,
                color: COLORS.amber,
              }}
            >
              ⚠ DETALHE IMPORTANTE
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 64,
                fontWeight: 700,
                color: COLORS.white,
                lineHeight: 1.1,
              }}
            >
              Feche o terminal antigo e{" "}
              <span style={{ color: COLORS.amber }}>abra um novo</span>
            </div>
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 28,
                color: COLORS.muted,
                maxWidth: 860,
              }}
            >
              Assim o Windows recarrega o PATH e passa a reconhecer o comando{" "}
              <span style={{ fontFamily: FONTS.mono, color: COLORS.cyan }}>node</span>.
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* 5. Verify with `node -v` (127s - 137.1s) */}
      {isVerify && (
        <AppWindow
          title="Windows PowerShell — Verificando instalação"
          badge=">_"
          badgeColor={COLORS.purple}
          width={1260}
          height={560}
          x={330}
          y={190}
          enterFrame={fVerifyTerm}
        >
          <div
            style={{
              padding: "46px 52px",
              fontFamily: FONTS.mono,
              fontSize: 34,
              lineHeight: 1.8,
              color: COLORS.white,
            }}
          >
            <div>
              <span style={{ color: COLORS.cyan }}>PS C:\Users\Andre&gt;</span>{" "}
              <span style={{ color: COLORS.amber }}>{nodeCmdTyped}</span>
              {frame < fVersionOut && (
                <span
                  style={{
                    display: "inline-block",
                    width: 16,
                    height: 36,
                    backgroundColor: COLORS.white,
                    verticalAlign: "middle",
                    marginLeft: 6,
                    opacity: frame % 20 < 10 ? 1 : 0,
                  }}
                />
              )}
            </div>

            {frame >= fVersionOut && (
              <div
                style={{
                  marginTop: 22,
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                  scale: String(
                    interpolate(
                      spring({ frame: frame - fVersionOut, fps, config: { damping: 14 } }),
                      [0, 1],
                      [0.85, 1]
                    )
                  ),
                }}
              >
                <span style={{ color: COLORS.emerald, fontSize: 48, fontWeight: 700 }}>
                  v22.14.0
                </span>
                <span
                  style={{
                    padding: "10px 24px",
                    borderRadius: 999,
                    backgroundColor: "rgba(0, 255, 163, 0.16)",
                    border: `2px solid ${COLORS.emerald}`,
                    fontSize: 24,
                    fontWeight: 700,
                    color: COLORS.emerald,
                  }}
                >
                  ✓ NODE.JS PRONTO!
                </span>
              </div>
            )}
          </div>
        </AppWindow>
      )}
    </WindowsDesktop>
  );
};
