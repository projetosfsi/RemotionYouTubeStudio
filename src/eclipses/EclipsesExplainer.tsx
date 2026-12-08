import React from "react";
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig } from "remotion";
import { ASTRO, FONT_MONO, FONT_SANS } from "../solar/theme";
import { Scene1OrbitalTilt } from "./scenes/Scene1OrbitalTilt";
import { Scene2ShadowCones } from "./scenes/Scene2ShadowCones";
import { Scene3TidalForces } from "./scenes/Scene3TidalForces";

export const ECLIPSES_SCENE_DURATION = 300;
export const TOTAL_ECLIPSES_FRAMES = ECLIPSES_SCENE_DURATION * 3; // 900 frames = 30s @ 30fps

const CHAPTERS = [
  { id: "01", name: "A INCLINAÇÃO DE 5,14° & LINHA DOS NODOS" },
  { id: "02", name: "CONES DE SOMBRA: UMBRA & PENUMBRA" },
  { id: "03", name: "FORÇAS DE MARÉ: SIZÍGIA VS QUADRATURA" },
];

export const EclipsesExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentChapterIndex = Math.min(
    Math.floor(frame / ECLIPSES_SCENE_DURATION),
    CHAPTERS.length - 1
  );
  const currentChapter = CHAPTERS[currentChapterIndex];
  const seconds = (frame / fps).toFixed(2);

  return (
    <AbsoluteFill style={{ backgroundColor: ASTRO.bg }}>
      <Series>
        <Series.Sequence durationInFrames={ECLIPSES_SCENE_DURATION}>
          <Scene1OrbitalTilt />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ECLIPSES_SCENE_DURATION}>
          <Scene2ShadowCones />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ECLIPSES_SCENE_DURATION}>
          <Scene3TidalForces />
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
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: ASTRO.goldBright,
              boxShadow: `0 0 10px ${ASTRO.goldBright}`,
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
              OBSERVATÓRIO ASTROFÍSICO // ECLIPSES & MARÉS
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
              ALINHAMENTO EM SIZÍGIA, CONES ÓPTICOS & GRAVIDADE DIFERENCIAL
            </div>
          </div>
        </div>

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
            <span style={{ fontFamily: FONT_MONO, fontSize: 9, color: ASTRO.textMuted, letterSpacing: 1.5 }}>
              FASE ATIVA
            </span>
            <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: ASTRO.goldBright, fontWeight: 400 }}>
              {currentChapter.id} // {currentChapter.name}
            </div>
          </div>

          <div style={{ width: 1, height: 24, backgroundColor: ASTRO.borderDim }} />

          <div style={{ textAlign: "right", minWidth: 70 }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 9, color: ASTRO.textMuted, letterSpacing: 1.5 }}>
              TEMPO T+
            </span>
            <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#ffffff", fontWeight: 400 }}>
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
          backgroundColor: "rgba(245, 158, 11, 0.15)",
          zIndex: 100,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${(frame / TOTAL_ECLIPSES_FRAMES) * 100}%`,
            backgroundColor: ASTRO.goldBright,
            boxShadow: `0 0 12px ${ASTRO.goldBright}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
