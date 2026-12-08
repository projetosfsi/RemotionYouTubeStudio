import { CrossedOff } from "@remotion/rough-notation";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedCursor, AppWindow, WindowsDesktop } from "../components/WindowsKit";
import { COLORS, FONTS, LONGO_SCENES, atSec } from "../theme";

const S = LONGO_SCENES.s1.start; // 0

const REACT_PEEK_LINES = [
  "export const FakeWindowsDesktop = () => {",
  "  const frame = useCurrentFrame();",
  "  return (",
  "    <WindowsDesktop wallpaper='win11-bloom'>",
  "      <FileExplorer path='Documentos/Remotion' />",
  "      <AnimatedCursor clickAt={frame} />",
  "      <TerminalWindow cmd='npx create-video@latest' />",
  "    </WindowsDesktop>",
  "  );",
  "};",
];

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fPremiere = atSec(2.0, S);
  const fCapCut = atSec(3.1, S);
  const fFolder = atSec(4.2, S);
  const f4K = atSec(8.3, S);
  const fCodeReveal = atSec(11.6, S); // "Essa área de trabalho nem é gravação de tela"
  const fSplitEnd = atSec(16.7, S); // "Cada janela, cada clique... gerada em código"

  const isPhase2 = frame >= fFolder && frame < fCodeReveal;
  const isCodePhase = frame >= fCodeReveal;

  const folderPop = spring({
    frame: frame - fFolder,
    fps,
    config: { damping: 14, stiffness: 200 },
  });
  const fourKPop = spring({
    frame: frame - f4K,
    fps,
    config: { damping: 12, stiffness: 220 },
  });

  // 3D-feel layer separation when revealing that the Windows desktop is React code
  const splitShift = interpolate(frame, [fCodeReveal, fCodeReveal + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <WindowsDesktop activeApp={isCodePhase ? "studio" : "explorer"}>
      {/* PHASE 1 (0s - 4.2s): Premiere & CapCut crossed off */}
      {frame < fFolder + 8 && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 40,
            paddingBottom: 80,
            opacity: interpolate(frame, [fFolder - 6, fFolder + 4], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 68,
              fontWeight: 700,
              color: COLORS.white,
              letterSpacing: "-0.02em",
              textShadow: "0 10px 30px rgba(0,0,0,0.7)",
            }}
          >
            AINDA PERDENDO HORAS EDITANDO NO...
          </div>

          <div style={{ display: "flex", gap: 48 }}>
            {[
              {
                badge: "Pr",
                name: "Premiere Pro",
                bg: "#1D1645",
                color: "#9999FF",
                slash: fPremiere,
              },
              {
                badge: "CC",
                name: "CapCut",
                bg: "#F8FAFC",
                color: "#090B10",
                slash: fCapCut,
              },
            ].map((app) => (
              <CrossedOff
                key={app.name}
                color={COLORS.coral}
                strokeWidth={11}
                progress={interpolate(frame, [app.slash, app.slash + 16], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}
              >
                <div
                  style={{
                    width: 440,
                    padding: "32px 38px",
                    borderRadius: 26,
                    backgroundColor: "rgba(15, 22, 41, 0.92)",
                    border: "2px solid rgba(255,255,255,0.14)",
                    display: "flex",
                    alignItems: "center",
                    gap: 26,
                    boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
                  }}
                >
                  <div
                    style={{
                      width: 84,
                      height: 84,
                      borderRadius: 20,
                      backgroundColor: app.bg,
                      color: app.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONTS.display,
                      fontSize: 38,
                      fontWeight: 700,
                    }}
                  >
                    {app.badge}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 42,
                      fontWeight: 700,
                      color: COLORS.white,
                    }}
                  >
                    {app.name}
                  </div>
                </div>
              </CrossedOff>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 2 (4.2s - 11.6s): Empty Windows Folder + Voice -> 4K Video */}
      {isPhase2 && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 54,
            paddingBottom: 70,
            opacity: folderPop,
            scale: String(interpolate(folderPop, [0, 1], [0.88, 1])),
          }}
        >
          {/* Empty Folder Card */}
          <div
            style={{
              width: 380,
              padding: "38px 34px",
              borderRadius: 28,
              backgroundColor: COLORS.surfaceGlass,
              border: "2px solid rgba(251, 191, 36, 0.5)",
              boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
            }}
          >
            <svg width="110" height="86" viewBox="0 0 110 86" fill="none">
              <path
                d="M8 18C8 11.4 13.4 6 20 6H42L52 18H90C96.6 18 102 23.4 102 30V70C102 76.6 96.6 82 90 82H20C13.4 82 8 76.6 8 70V18Z"
                fill="#FBBF24"
                fillOpacity="0.22"
                stroke="#FBBF24"
                strokeWidth="4"
              />
            </svg>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 38,
                fontWeight: 700,
                color: COLORS.white,
              }}
            >
              Pasta Vazia
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 20,
                color: COLORS.amber,
              }}
            >
              Documentos\Remotion
            </div>
          </div>

          {/* Plus / Arrow */}
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 64,
              fontWeight: 700,
              color: COLORS.cyan,
            }}
          >
            +
          </div>

          {/* Voice Input Card */}
          <div
            style={{
              width: 340,
              padding: "38px 30px",
              borderRadius: 28,
              backgroundColor: COLORS.surfaceGlass,
              border: `2px solid ${COLORS.cyan}66`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                width: 86,
                height: 86,
                borderRadius: "50%",
                backgroundColor: "rgba(0, 229, 255, 0.16)",
                border: `2px solid ${COLORS.cyan}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONTS.mono,
                fontSize: 28,
                fontWeight: 700,
                color: COLORS.cyan,
              }}
            >
              MP3
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 38,
                fontWeight: 700,
                color: COLORS.white,
              }}
            >
              Sua Voz
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 20, color: COLORS.cyan }}>
              ÁUDIO BRUTO
            </div>
          </div>

          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 64,
              fontWeight: 700,
              color: COLORS.emerald,
            }}
          >
            →
          </div>

          {/* 4K Output Card */}
          <div
            style={{
              width: 380,
              padding: "38px 34px",
              borderRadius: 28,
              backgroundColor: "rgba(5, 22, 16, 0.92)",
              border: `2px solid ${COLORS.emerald}`,
              boxShadow: `0 24px 70px rgba(0,0,0,0.65), 0 0 44px ${COLORS.emerald}33`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              scale: String(
                frame >= f4K ? interpolate(fourKPop, [0, 1], [0.7, 1.04]) : 0.95
              ),
            }}
          >
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 102,
                fontWeight: 700,
                lineHeight: 0.95,
                color: COLORS.emerald,
              }}
            >
              4K
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 34,
                fontWeight: 700,
                color: COLORS.white,
              }}
            >
              VÍDEO PRONTO
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 19, color: COLORS.muted }}>
              3840 × 2160 • LOCAL GPU
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 3 (11.6s - 22.8s): Desktop splits open revealing React code underneath! */}
      {isCodePhase && (
        <>
          {/* Left shifted simulated Windows Explorer */}
          <AppWindow
            title="Explorador de Arquivos — Windows 11 (Simulado)"
            badge="UI LAYER"
            badgeColor={COLORS.amber}
            width={820}
            height={640}
            x={Math.round(550 - splitShift * 420)}
            y={140}
            enterFrame={fCodeReveal}
          >
            <div
              style={{
                padding: 36,
                display: "flex",
                flexDirection: "column",
                gap: 22,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignSelf: "flex-start",
                  padding: "8px 18px",
                  borderRadius: 999,
                  backgroundColor: "rgba(255, 59, 92, 0.16)",
                  border: `1.5px solid ${COLORS.coral}`,
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: COLORS.coral,
                }}
              >
                NÃO É GRAVAÇÃO DE TELA
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 52,
                  fontWeight: 700,
                  color: COLORS.white,
                  lineHeight: 1.12,
                }}
              >
                Cada janela, clique e menu aqui é{" "}
                <span style={{ color: COLORS.cyan }}>Motion Graphics</span>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  marginTop: 12,
                }}
              >
                {["Janela em React", "Cursor Animado", "Terminal Vivo"].map((pill) => (
                  <div
                    key={pill}
                    style={{
                      padding: "12px 20px",
                      borderRadius: 14,
                      backgroundColor: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      fontFamily: FONTS.mono,
                      fontSize: 18,
                      color: COLORS.white,
                    }}
                  >
                    {pill}
                  </div>
                ))}
              </div>
            </div>
          </AppWindow>

          {/* Right revealed React Source Code Window */}
          <AppWindow
            title="VideoLongoRemotion.tsx — Código React"
            badge="REACT"
            badgeColor={COLORS.cyan}
            width={830}
            height={640}
            x={Math.round(550 + splitShift * 430)}
            y={180}
            enterFrame={fCodeReveal + 10}
          >
            <div
              style={{
                padding: "30px 32px",
                fontFamily: FONTS.mono,
                fontSize: 22,
                lineHeight: 1.65,
                color: COLORS.white,
              }}
            >
              {REACT_PEEK_LINES.map((line, i) => (
                <div key={i} style={{ whiteSpace: "pre" }}>
                  <span style={{ color: "#475569", marginRight: 18 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    style={{
                      color:
                        line.includes("<") || line.includes("/>")
                          ? COLORS.cyan
                          : line.includes("export") || line.includes("return")
                            ? COLORS.purple
                            : COLORS.emerald,
                    }}
                  >
                    {line}
                  </span>
                </div>
              ))}
              {frame >= fSplitEnd && (
                <div
                  style={{
                    marginTop: 28,
                    padding: "14px 22px",
                    borderRadius: 14,
                    backgroundColor: "rgba(0, 255, 163, 0.14)",
                    border: `1.5px solid ${COLORS.emerald}`,
                    color: COLORS.emerald,
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  ✓ 100% GERADO EM CÓDIGO COM REMOTION
                </div>
              )}
            </div>
          </AppWindow>

          <AnimatedCursor
            waypoints={[
              { frame: fCodeReveal + 10, x: 960, y: 540 },
              { frame: fCodeReveal + 55, x: 420, y: 380, click: true },
              { frame: fSplitEnd + 10, x: 1320, y: 420, click: true },
            ]}
          />
        </>
      )}
    </WindowsDesktop>
  );
};
