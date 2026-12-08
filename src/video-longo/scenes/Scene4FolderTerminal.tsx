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

const S = LONGO_SCENES.s4.start; // 4113f = 137.1s

export const Scene4FolderTerminal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact speech timestamps in local frames
  const fDocs = atSec(143.5, S); // "vai em documentos"
  const fNewFolder = atSec(146.0, S); // "crie uma pasta nova"
  const fFolderName = atSec(147.8, S); // "Eu vou chamar aqui de Remotion"
  const fEnterFolder = atSec(150.5, S); // "Entro dentro dela"
  const fRightClick = atSec(157.5, S); // "clicar com o botão direito num espaço vazio"
  const fPlanB = atSec(166.0, S); // "Ah, e um aviso importante... Windows 10"
  const fStartMenu = atSec(176.5, S); // "clicar no menu iniciar, digitar PowerShell"
  const fCdCmd = atSec(187.5, S); // "digitar CD, dar um espaço e colar o caminho"
  const fCompare = atSec(193.5, S); // "São os dois jeitos diferentes..."

  const isExplorer = frame < fPlanB;
  const isPlanB = frame >= fPlanB && frame < fCompare;
  const isCompare = frame >= fCompare;

  const folderTyped = typedText("Remotion", frame, fFolderName, 0.5);
  const startTyped = typedText("PowerShell", frame, fStartMenu + 15, 0.55);
  const cdTyped = typedText(
    'cd "C:\\Users\\Andre\\Documents\\Remotion"',
    frame,
    fCdCmd,
    0.85
  );

  return (
    <WindowsDesktop
      activeApp={isExplorer ? "explorer" : "terminal"}
    >
      <StepHud step="PASSO 2/5" label="PASTA & TERMINAL" color={COLORS.amber} />

      {/* PHASE 1: Windows 11 File Explorer -> Documentos -> Nova Pasta Remotion -> Abrir no Terminal */}
      {isExplorer && (
        <>
          <AppWindow
            title={
              frame >= fEnterFolder
                ? "Explorador de Arquivos — Documentos > Remotion"
                : "Explorador de Arquivos — Documentos"
            }
            badge="DIR"
            badgeColor={COLORS.amber}
            width={1420}
            height={780}
            x={250}
            y={100}
            enterFrame={0}
          >
            {/* Path Breadcrumb Bar */}
            <div
              style={{
                height: 54,
                padding: "0 28px",
                backgroundColor: "rgba(255,255,255,0.03)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontFamily: FONTS.mono,
                fontSize: 19,
                color: COLORS.muted,
              }}
            >
              <span>Este Computador</span>
              <span>›</span>
              <span style={{ color: frame >= fDocs ? COLORS.amber : COLORS.white }}>
                Documentos
              </span>
              {frame >= fEnterFolder && (
                <>
                  <span>›</span>
                  <span style={{ color: COLORS.cyan, fontWeight: 700 }}>Remotion</span>
                </>
              )}
            </div>

            {/* Explorer Body */}
            <div style={{ display: "flex", height: "100%" }}>
              {/* Left Sidebar */}
              <div
                style={{
                  width: 260,
                  borderRight: "1px solid rgba(255,255,255,0.08)",
                  padding: "24px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  fontSize: 18,
                  color: COLORS.muted,
                }}
              >
                {["Início", "Área de Trabalho", "Downloads", "Documentos", "Imagens"].map(
                  (nav) => {
                    const active = nav === "Documentos";
                    return (
                      <div
                        key={nav}
                        style={{
                          padding: "12px 16px",
                          borderRadius: 10,
                          backgroundColor: active
                            ? "rgba(251, 191, 36, 0.14)"
                            : "transparent",
                          color: active ? COLORS.amber : COLORS.muted,
                          fontWeight: active ? 700 : 500,
                        }}
                      >
                        {nav}
                      </div>
                    );
                  }
                )}
              </div>

              {/* Right Content Area */}
              <div style={{ flex: 1, padding: 40, position: "relative" }}>
                {frame < fEnterFolder ? (
                  <div style={{ display: "flex", gap: 36, flexWrap: "wrap" }}>
                    {["Projetos", "Videos"].map((f) => (
                      <div
                        key={f}
                        style={{
                          width: 170,
                          padding: 20,
                          borderRadius: 16,
                          backgroundColor: "rgba(255,255,255,0.03)",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 12,
                          opacity: 0.65,
                        }}
                      >
                        <div
                          style={{
                            width: 72,
                            height: 54,
                            borderRadius: 10,
                            backgroundColor: "rgba(251, 191, 36, 0.25)",
                            border: "2px solid #FBBF24",
                          }}
                        />
                        <span style={{ fontSize: 19, color: COLORS.white }}>{f}</span>
                      </div>
                    ))}

                    {/* New Folder "Remotion" */}
                    {frame >= fNewFolder && (
                      <div
                        style={{
                          width: 200,
                          padding: 20,
                          borderRadius: 18,
                          backgroundColor: "rgba(0, 229, 255, 0.14)",
                          border: `2.5px solid ${COLORS.cyan}`,
                          boxShadow: `0 0 32px ${COLORS.cyan}33`,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 12,
                          scale: String(
                            interpolate(
                              spring({
                                frame: frame - fNewFolder,
                                fps,
                                config: { damping: 14 },
                              }),
                              [0, 1],
                              [0.7, 1]
                            )
                          ),
                        }}
                      >
                        <div
                          style={{
                            width: 78,
                            height: 58,
                            borderRadius: 10,
                            backgroundColor: "rgba(0, 229, 255, 0.3)",
                            border: `2.5px solid ${COLORS.cyan}`,
                          }}
                        />
                        <span
                          style={{
                            fontFamily: FONTS.mono,
                            fontSize: 22,
                            fontWeight: 700,
                            color: COLORS.white,
                          }}
                        >
                          {folderTyped || "Nova pasta"}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Inside empty Remotion folder */
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 24,
                        color: "rgba(148, 163, 184, 0.45)",
                      }}
                    >
                      Esta pasta está vazia.
                    </div>

                    {/* Windows 11 Right-Click Context Menu */}
                    {frame >= fRightClick && (
                      <div
                        style={{
                          position: "absolute",
                          left: 410,
                          top: 150,
                          width: 390,
                          padding: 12,
                          borderRadius: 18,
                          backgroundColor: "rgba(20, 27, 45, 0.98)",
                          border: "1.5px solid rgba(255,255,255,0.18)",
                          boxShadow: "0 28px 70px rgba(0,0,0,0.8)",
                          display: "flex",
                          flexDirection: "column",
                          gap: 6,
                          scale: String(
                            interpolate(
                              spring({
                                frame: frame - fRightClick,
                                fps,
                                config: { damping: 16, stiffness: 260 },
                              }),
                              [0, 1],
                              [0.85, 1]
                            )
                          ),
                        }}
                      >
                        {["Exibir", "Classificar por", "Atualizar", "Novo"].map((m) => (
                          <div
                            key={m}
                            style={{
                              padding: "11px 16px",
                              borderRadius: 10,
                              fontSize: 19,
                              color: COLORS.muted,
                            }}
                          >
                            {m}
                          </div>
                        ))}
                        <div
                          style={{
                            height: 1,
                            backgroundColor: "rgba(255,255,255,0.1)",
                            margin: "4px 0",
                          }}
                        />
                        <div
                          style={{
                            padding: "15px 18px",
                            borderRadius: 12,
                            backgroundColor: "rgba(0, 229, 255, 0.22)",
                            border: `2px solid ${COLORS.cyan}`,
                            boxShadow: `0 0 26px ${COLORS.cyan}44`,
                            fontFamily: FONTS.display,
                            fontSize: 22,
                            fontWeight: 700,
                            color: COLORS.white,
                            display: "flex",
                            alignItems: "center",
                            gap: 14,
                          }}
                        >
                          <span style={{ fontFamily: FONTS.mono, color: COLORS.cyan }}>
                            &gt;_
                          </span>
                          Abrir no Terminal
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </AppWindow>

          <AnimatedCursor
            waypoints={[
              { frame: 10, x: 960, y: 540 },
              { frame: fDocs, x: 380, y: 380, click: true },
              { frame: fNewFolder, x: 980, y: 330, click: true },
              { frame: fEnterFolder, x: 1010, y: 310, click: true },
              { frame: fRightClick, x: 920, y: 340, click: true },
              { frame: fRightClick + 45, x: 1060, y: 550, click: true },
            ]}
          />
        </>
      )}

      {/* PHASE 2: PowerShell Plan B Disclaimer (Windows 10 / without context menu) */}
      {isPlanB && (
        <AbsoluteFill
          style={{
            padding: "95px 86px 140px 86px",
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <span
              style={{
                padding: "8px 20px",
                borderRadius: 999,
                backgroundColor: "rgba(168, 85, 247, 0.2)",
                border: `1.5px solid ${COLORS.purple}`,
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                color: COLORS.purple,
              }}
            >
              PLANO B • WINDOWS 10 OU SEM ATALHO NO BOTÃO DIREITO
            </span>
          </div>

          <div style={{ display: "flex", gap: 36, flex: 1, alignItems: "center" }}>
            {/* Left: Start Menu Search PowerShell */}
            <div
              style={{
                width: 540,
                padding: 32,
                borderRadius: 24,
                backgroundColor: COLORS.surfaceGlass,
                border: "2px solid rgba(255,255,255,0.14)",
                display: "flex",
                flexDirection: "column",
                gap: 22,
              }}
            >
              <div style={{ fontFamily: FONTS.mono, fontSize: 18, color: COLORS.amber }}>
                1. MENU INICIAR
              </div>
              <div
                style={{
                  padding: "16px 22px",
                  borderRadius: 999,
                  backgroundColor: "rgba(0,0,0,0.5)",
                  border: `2px solid ${COLORS.cyan}`,
                  fontFamily: FONTS.mono,
                  fontSize: 26,
                  color: COLORS.white,
                }}
              >
                🔍 {startTyped || "Pesquisar..."}
              </div>
              {frame >= fStartMenu + 25 && (
                <div
                  style={{
                    padding: "20px 24px",
                    borderRadius: 16,
                    backgroundColor: "rgba(0, 120, 212, 0.22)",
                    border: `2px solid ${COLORS.winBlue}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                  }}
                >
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 12,
                      backgroundColor: COLORS.winBlue,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONTS.mono,
                      fontSize: 24,
                      fontWeight: 700,
                      color: COLORS.white,
                    }}
                  >
                    PS
                  </div>
                  <div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.white }}>
                      Windows PowerShell
                    </div>
                    <div style={{ fontSize: 17, color: COLORS.cyan }}>
                      Melhor terminal do Windows ★
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right: PowerShell typing cd + path */}
            <div
              style={{
                flex: 1,
                padding: 38,
                borderRadius: 24,
                backgroundColor: "#090D18",
                border: `2px solid ${COLORS.purple}`,
                boxShadow: `0 24px 60px rgba(0,0,0,0.6), 0 0 34px ${COLORS.purple}33`,
                display: "flex",
                flexDirection: "column",
                gap: 22,
              }}
            >
              <div style={{ fontFamily: FONTS.mono, fontSize: 18, color: COLORS.purple }}>
                2. DIGITE CD + CAMINHO DA PASTA
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 28,
                  lineHeight: 1.8,
                  color: COLORS.white,
                }}
              >
                <div>
                  <span style={{ color: COLORS.cyan }}>PS C:\Users\Andre&gt;</span>{" "}
                  <span style={{ color: COLORS.amber }}>{cdTyped}</span>
                </div>
                {frame >= fCdCmd + 70 && (
                  <div style={{ color: COLORS.emerald, marginTop: 12 }}>
                    PS C:\Users\Andre\Documents\Remotion&gt; ✓
                  </div>
                )}
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 3: Both ways reach the exact same place */}
      {isCompare && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 44,
            paddingBottom: 70,
          }}
        >
          <div
            style={{
              width: 520,
              padding: "40px 38px",
              borderRadius: 28,
              backgroundColor: COLORS.surfaceGlass,
              border: `2px solid ${COLORS.cyan}`,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 20, color: COLORS.cyan }}>
              ATALHO WINDOWS 11
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 40,
                fontWeight: 700,
                color: COLORS.white,
                marginTop: 10,
              }}
            >
              Botão Direito → Abrir no Terminal
            </div>
          </div>

          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 72,
              fontWeight: 700,
              color: COLORS.emerald,
            }}
          >
            =
          </div>

          <div
            style={{
              width: 520,
              padding: "40px 38px",
              borderRadius: 28,
              backgroundColor: COLORS.surfaceGlass,
              border: `2px solid ${COLORS.purple}`,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 20, color: COLORS.purple }}>
              QUALQUER WINDOWS
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 40,
                fontWeight: 700,
                color: COLORS.white,
                marginTop: 10,
              }}
            >
              PowerShell + <span style={{ color: COLORS.amber }}>cd caminho</span>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </WindowsDesktop>
  );
};
