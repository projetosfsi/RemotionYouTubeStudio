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
import { StatusPill, TechGridBg } from "../components/SceneOverlays";
import { FONTS, PALETTE, SCENE_TIMING, secToLocalFrame } from "../theme";

const START = SCENE_TIMING.scene4.start; // 2160f = 36.00s

export const Scene4GpuPower: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact speech timestamps in local frames
  const fCloudSlash = secToLocalFrame(37.1, START); // ~66 ("nuvem paga")
  const fLocalHud = secToLocalFrame(38.45, START); // ~147 ("tudo renderizado direto no meu PC")
  const f4K = secToLocalFrame(41.25, START); // ~315 ("em 4K")
  const fGpu = secToLocalFrame(42.45, START); // ~387 ("usando aceleração de GPU")

  const cloudPop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  const isHudPhase = frame >= fLocalHud;
  const hudPop = spring({
    frame: frame - fLocalHud,
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  const fourKPop = spring({
    frame: frame - f4K,
    fps,
    config: { damping: 11, stiffness: 240 },
  });

  const gpuMeter = interpolate(frame, [fGpu, fGpu + 55], [12, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <TechGridBg
        bg={PALETTE.nvidiaDark}
        glowA="rgba(0, 255, 163, 0.24)"
        glowB="rgba(118, 185, 0, 0.22)"
      />

      {/* PHASE 1: "Sem depender de nuvem paga" */}
      {!isHudPhase && (
        <AbsoluteFill
          style={{
            padding: "160px 84px 450px 84px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 44,
            scale: String(interpolate(cloudPop, [0, 1], [0.85, 1])),
          }}
        >
          <StatusPill label="ZERO ASSINATURA DE RENDER" dotColor={PALETTE.coral} />

          <CrossedOff
            color={PALETTE.coral}
            strokeWidth={14}
            progress={interpolate(frame, [fCloudSlash, fCloudSlash + 24], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          >
            <div
              style={{
                width: 780,
                padding: "56px 48px",
                borderRadius: 40,
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                border: "2px solid rgba(255, 255, 255, 0.16)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 24,
              }}
            >
              <svg width="132" height="96" viewBox="0 0 120 84" fill="none">
                <path
                  d="M32 74H92C104 74 114 64.5 114 53C114 42.3 105.8 33.5 95.3 32.2C91.8 17.8 78.9 7 63.5 7C46.5 7 32.6 20.1 31.1 36.8C18.2 38.2 8 49.1 8 62.3C8 68.8 18.5 74 32 74Z"
                  fill="rgba(148, 163, 184, 0.25)"
                  stroke="#94A3B8"
                  strokeWidth="5"
                />
              </svg>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 72,
                  fontWeight: 700,
                  color: PALETTE.white,
                }}
              >
                NUVEM PAGA
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 40,
                  fontWeight: 700,
                  color: PALETTE.coral,
                }}
              >
                $$$ / MÊS
              </div>
            </div>
          </CrossedOff>
        </AbsoluteFill>
      )}

      {/* PHASE 2: Local 4K GPU Telemetry HUD */}
      {isHudPhase && (
        <AbsoluteFill
          style={{
            padding: "130px 76px 440px 76px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: hudPop,
          }}
        >
          <StatusPill label="100% LOCAL • WORKSTATION" dotColor={PALETTE.emerald} />

          {/* Giant 4K Hero Block */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              scale: String(
                frame >= f4K
                  ? interpolate(fourKPop, [0, 1], [0.5, 1])
                  : 0.92
              ),
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: "0.2em",
                color: PALETTE.emerald,
              }}
            >
              ULTRA HD EXPORT
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 240,
                fontWeight: 700,
                lineHeight: 0.9,
                letterSpacing: "-0.05em",
                background: `linear-gradient(135deg, ${PALETTE.white} 15%, ${PALETTE.emerald} 65%, ${PALETTE.nvidiaGreen} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 50px rgba(0, 255, 163, 0.45))",
              }}
            >
              4K
            </div>
            <div
              style={{
                padding: "10px 26px",
                borderRadius: 999,
                backgroundColor: "rgba(0, 255, 163, 0.12)",
                border: `1.5px solid ${PALETTE.emerald}66`,
                fontFamily: FONTS.mono,
                fontSize: 28,
                fontWeight: 700,
                color: PALETTE.white,
              }}
            >
              2160 × 3840 • 60 FPS
            </div>
          </div>

          {/* GPU NVENC Hardware Telemetry Card */}
          <div
            style={{
              width: "100%",
              padding: "32px 34px",
              borderRadius: 32,
              backgroundColor: "rgba(10, 22, 16, 0.85)",
              border: `2px solid ${
                frame >= fGpu ? PALETTE.emerald : "rgba(0, 255, 163, 0.25)"
              }`,
              boxShadow:
                frame >= fGpu
                  ? "0 24px 60px rgba(0,0,0,0.6), 0 0 44px rgba(0, 255, 163, 0.28)"
                  : "0 18px 40px rgba(0,0,0,0.45)",
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 16,
                    backgroundColor: "rgba(118, 185, 0, 0.2)",
                    border: `2px solid ${PALETTE.nvidiaGreen}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONTS.mono,
                    fontSize: 22,
                    fontWeight: 700,
                    color: PALETTE.emerald,
                  }}
                >
                  GPU
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 38,
                      fontWeight: 700,
                      color: PALETTE.white,
                    }}
                  >
                    Aceleração NVENC
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 22,
                      color: PALETTE.mutedLight,
                    }}
                  >
                    RENDER LOCAL • ZERO LATÊNCIA
                  </div>
                </div>
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 40,
                  fontWeight: 700,
                  color: PALETTE.emerald,
                }}
              >
                {Math.round(gpuMeter)}%
              </div>
            </div>

            {/* Animated GPU Acceleration Bar */}
            <div
              style={{
                width: "100%",
                height: 22,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.08)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${gpuMeter}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${PALETTE.nvidiaGreen}, ${PALETTE.emerald}, ${PALETTE.cyan})`,
                  boxShadow: `0 0 24px ${PALETTE.emerald}`,
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONTS.mono,
                fontSize: 22,
                color: PALETTE.emerald,
              }}
            >
              <span>ANGLE D3D11</span>
              <span>HEVC / H264 NVENC</span>
              <span>LOCAL PC</span>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
