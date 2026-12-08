import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AppWindow, StepHud, WindowsDesktop } from "../components/WindowsKit";
import { COLORS, FONTS, LONGO_SCENES, atSec } from "../theme";

const S = LONGO_SCENES.s7.start; // 10920f = 364.0s

export const Scene7Render4kMeta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f4kPop = atSec(372.0, S); // "em 4K, direto na placa de vídeo"
  const fMetaReveal = atSec(381.5, S); // "Esse é exatamente o fluxo... que gerou este vídeo"
  const fDescLinks = atSec(393.5, S); // "Os links oficiais e todos os comandos estão na descrição"

  const renderPct = Math.round(
    interpolate(frame, [15, fMetaReveal - 30], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    })
  );

  const isMeta = frame >= fMetaReveal;
  const metaPull = spring({
    frame: frame - fMetaReveal,
    fps,
    config: { damping: 16, stiffness: 160 },
  });

  return (
    <WindowsDesktop activeApp={isMeta ? "studio" : "terminal"} dimWallpaper>
      <StepHud step="PASSO 5/5" label="RENDER 4K LOCAL NA GPU" color={COLORS.emerald} />

      {/* PHASE 1: 4K NVENC GPU Render Terminal */}
      {!isMeta && (
        <AppWindow
          title="Windows Terminal — Render 4K NVENC"
          badge="4K GPU"
          badgeColor={COLORS.emerald}
          width={1480}
          height={760}
          x={220}
          y={110}
          enterFrame={0}
        >
          <div
            style={{
              padding: "46px 56px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              boxSizing: "border-box",
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 26, color: COLORS.white }}>
              <span style={{ color: COLORS.cyan }}>PS C:\...\Remotion&gt;</span>{" "}
              <span style={{ color: COLORS.amber }}>
                npx remotion render VideoLongoRemotion out/video-4k.mp4 --scale=2
              </span>
            </div>

            {/* Center 4K + GPU Telemetry */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "36px 46px",
                borderRadius: 26,
                backgroundColor: "rgba(0, 255, 163, 0.08)",
                border: `2px solid ${COLORS.emerald}`,
                boxShadow: `0 0 50px ${COLORS.emerald}26`,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 22,
                    color: COLORS.emerald,
                    letterSpacing: "0.14em",
                  }}
                >
                  HARDWARE ACCELERATION • NVENC
                </div>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 120,
                    fontWeight: 700,
                    lineHeight: 0.95,
                    color: COLORS.white,
                    scale: String(
                      frame >= f4kPop
                        ? interpolate(
                            spring({ frame: frame - f4kPop, fps, config: { damping: 12 } }),
                            [0, 1],
                            [0.85, 1]
                          )
                        : 1
                    ),
                  }}
                >
                  4K <span style={{ color: COLORS.emerald }}>UHD</span>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  fontFamily: FONTS.mono,
                  fontSize: 24,
                  color: COLORS.white,
                }}
              >
                <div>✓ Sem fila de servidor</div>
                <div>✓ Sem marca d&apos;água</div>
                <div>✓ Sem mensalidade em nuvem</div>
              </div>
            </div>

            {/* Render Progress Bar */}
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: FONTS.mono,
                  fontSize: 26,
                  fontWeight: 700,
                  color: COLORS.emerald,
                  marginBottom: 12,
                }}
              >
                <span>
                  {renderPct < 100
                    ? "Renderizando frames na placa de vídeo..."
                    : "✓ out/video-4k.mp4 pronto!"}
                </span>
                <span>{renderPct}%</span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 22,
                  borderRadius: 999,
                  backgroundColor: "rgba(255,255,255,0.1)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${renderPct}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.emerald})`,
                    boxShadow: `0 0 24px ${COLORS.emerald}`,
                  }}
                />
              </div>
            </div>
          </div>
        </AppWindow>
      )}

      {/* PHASE 2: META REVEAL — This entire video lives in this exact Remotion timeline! */}
      {isMeta && (
        <AbsoluteFill
          style={{
            padding: "95px 100px 140px 100px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 34,
            scale: String(interpolate(metaPull, [0, 1], [1.1, 1])),
            opacity: metaPull,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 58,
              fontWeight: 700,
              color: COLORS.white,
              textAlign: "center",
            }}
          >
            Este vídeo inteiro foi gerado por{" "}
            <span style={{ color: COLORS.emerald }}>este exato fluxo</span>
          </div>

          {/* Meta Timeline showing all 8 scenes of THIS video */}
          <div
            style={{
              width: "100%",
              padding: "34px 36px",
              borderRadius: 28,
              backgroundColor: COLORS.surfaceGlass,
              border: `2px solid ${COLORS.cyan}66`,
              boxShadow: "0 28px 80px rgba(0,0,0,0.7)",
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 19, color: COLORS.cyan }}>
              TIMELINE REAL • VideoLongoRemotion.tsx (3840×2160 • 4K UHD)
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              {[
                { label: "01 Hook", color: COLORS.coral },
                { label: "02 Mapa", color: COLORS.cyan },
                { label: "03 Node.js", color: COLORS.nodeGreen },
                { label: "04 Pasta", color: COLORS.amber },
                { label: "05 Remotion", color: COLORS.blue },
                { label: "06 Studio", color: COLORS.purple },
                { label: "07 4K GPU", color: COLORS.emerald },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    flex: 1,
                    padding: "20px 12px",
                    borderRadius: 14,
                    backgroundColor: `${s.color}22`,
                    border: `2px solid ${s.color}`,
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    color: COLORS.white,
                    textAlign: "center",
                  }}
                >
                  {s.label}
                </div>
              ))}
            </div>
          </div>

          {frame >= fDescLinks && (
            <div
              style={{
                padding: "18px 36px",
                borderRadius: 999,
                backgroundColor: "rgba(255, 184, 0, 0.16)",
                border: `2px solid ${COLORS.amber}`,
                fontFamily: FONTS.display,
                fontSize: 30,
                fontWeight: 700,
                color: COLORS.amber,
              }}
            >
              ↓ Links oficiais e comandos exatos na descrição ↓
            </div>
          )}
        </AbsoluteFill>
      )}
    </WindowsDesktop>
  );
};
