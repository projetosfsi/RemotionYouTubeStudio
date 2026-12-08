import React from "react";
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig } from "remotion";
import { ASTRO, FONT_MONO, FONT_SANS } from "./theme";
import { Scene1SunEarthOrbit } from "./scenes/Scene1SunEarthOrbit";
import { Scene2EarthRotation } from "./scenes/Scene2EarthRotation";
import { Scene3MoonOrbit } from "./scenes/Scene3MoonOrbit";
import { Scene4CompositeDance } from "./scenes/Scene4CompositeDance";

export const SCENE_DURATION = 300;
export const TOTAL_SOLAR_FRAMES = SCENE_DURATION * 4; // 1200 frames = 40s @ 30fps

const CHAPTERS = [
  { id: "01", name: "TRANSLAÇÃO DA TERRA AO REDOR DO SOL" },
  { id: "02", name: "ROTAÇÃO AXIAL & INCLINAÇÃO DE 23,44°" },
  { id: "03", name: "ÓRBITA DA LUA & ACOPLAMENTO DE MARÉ" },
  { id: "04", name: "DANÇA CÓSMICA UNIFICADA NO ESPAÇO" },
];

export const SolarSystemExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentChapterIndex = Math.min(
    Math.floor(frame / SCENE_DURATION),
    CHAPTERS.length - 1
  );
  const currentChapter = CHAPTERS[currentChapterIndex];

  // Seconds format
  const seconds = (frame / fps).toFixed(2);

  return (
    <AbsoluteFill style={{ backgroundColor: ASTRO.bg }}>
      {/* 4 Sequential Scientific Scenes */}
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATION}>
          <Scene1SunEarthOrbit />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATION}>
          <Scene2EarthRotation />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATION}>
          <Scene3MoonOrbit />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATION}>
          <Scene4CompositeDance />
        </Series.Sequence>
      </Series>

      {/* Global Scientific HUD Header Overlay */}
      <div
        style={{
          position: "absolute",
          top: 36,
          left: 48,
          right: 48,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pointerEvents: "none",
          zIndex: 100,
        }}
      >
        {/* Left: Mission / Observatory Title */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: ASTRO.cyan,
              boxShadow: `0 0 10px ${ASTRO.cyan}`,
            }}
          />
          <div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 400,
                letterSpacing: 2.5,
                color: ASTRO.textPrimary,
              }}
            >
              OBSERVATÓRIO ASTROFÍSICO // SISTEMA SOL-TERRA-LUA
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 11,
                fontWeight: 200,
                color: ASTRO.textSecondary,
                letterSpacing: 1,
              }}
            >
              MECÂNICA ORBITAL, ROTAÇÃO SINÓDICA & ACOPLAMENTO GRAVITACIONAL
            </div>
          </div>
        </div>

        {/* Right: Real-time Telemetry & Active Chapter */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            backgroundColor: "rgba(6, 11, 25, 0.75)",
            border: `1px solid ${ASTRO.borderDim}`,
            padding: "8px 18px",
            borderRadius: 4,
          }}
        >
          <div style={{ textAlign: "right" }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 9,
                color: ASTRO.textMuted,
                letterSpacing: 1.5,
              }}
            >
              FASE ATIVA
            </span>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12,
                color: ASTRO.cyan,
                fontWeight: 400,
              }}
            >
              {currentChapter.id} // {currentChapter.name}
            </div>
          </div>

          <div
            style={{
              width: 1,
              height: 24,
              backgroundColor: ASTRO.borderDim,
            }}
          />

          <div style={{ textAlign: "right", minWidth: 70 }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 9,
                color: ASTRO.textMuted,
                letterSpacing: 1.5,
              }}
            >
              TEMPO T+
            </span>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12,
                color: "#ffffff",
                fontWeight: 400,
              }}
            >
              {seconds}s
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Timeline Progress Bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: "100%",
          height: 3,
          backgroundColor: "rgba(56, 189, 248, 0.15)",
          zIndex: 100,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${(frame / TOTAL_SOLAR_FRAMES) * 100}%`,
            backgroundColor: ASTRO.cyan,
            boxShadow: `0 0 12px ${ASTRO.cyan}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
