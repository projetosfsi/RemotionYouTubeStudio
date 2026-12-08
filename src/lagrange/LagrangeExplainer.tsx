import React from "react";
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig } from "remotion";
import { ASTRO, FONT_MONO, FONT_SANS } from "../solar/theme";
import { Scene1FivePoints } from "./scenes/Scene1FivePoints";
import { Scene2JamesWebb } from "./scenes/Scene2JamesWebb";
import { Scene3Trojans } from "./scenes/Scene3Trojans";

export const LAGRANGE_SCENE_DURATION = 300;
export const TOTAL_LAGRANGE_FRAMES = LAGRANGE_SCENE_DURATION * 3; // 900 frames = 30s @ 30fps

const CHAPTERS = [
  { id: "01", name: "OS 5 PONTOS DE LAGRANGE DO SISTEMA" },
  { id: "02", name: "O TELESCÓPIO JAMES WEBB EM L2" },
  { id: "03", name: "ESTABILIDADE GIROSCÓPICA & TROIANOS" },
];

export const LagrangeExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentChapterIndex = Math.min(
    Math.floor(frame / LAGRANGE_SCENE_DURATION),
    CHAPTERS.length - 1
  );
  const currentChapter = CHAPTERS[currentChapterIndex];
  const seconds = (frame / fps).toFixed(2);

  return (
    <AbsoluteFill style={{ backgroundColor: ASTRO.bg }}>
      <Series>
        <Series.Sequence durationInFrames={LAGRANGE_SCENE_DURATION}>
          <Scene1FivePoints />
        </Series.Sequence>
        <Series.Sequence durationInFrames={LAGRANGE_SCENE_DURATION}>
          <Scene2JamesWebb />
        </Series.Sequence>
        <Series.Sequence durationInFrames={LAGRANGE_SCENE_DURATION}>
          <Scene3Trojans />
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
              OBSERVATÓRIO ASTROFÍSICO // OS PONTOS DE LAGRANGE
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
              MECÂNICA CELESTE, ÓRBITAS DE HALO & O EQUILÍBRIO GRAVITACIONAL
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
            <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: ASTRO.cyan, fontWeight: 400 }}>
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
          backgroundColor: "rgba(56, 189, 248, 0.15)",
          zIndex: 100,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${(frame / TOTAL_LAGRANGE_FRAMES) * 100}%`,
            backgroundColor: ASTRO.cyan,
            boxShadow: `0 0 12px ${ASTRO.cyan}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
