import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WindowsDesktop } from "../components/WindowsKit";
import { COLORS, FONTS } from "../theme";

export const Scene8CloseCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const pulse = 1 + 0.035 * Math.sin(frame * 0.16);

  return (
    <WindowsDesktop activeApp="none" dimWallpaper>
      <AbsoluteFill
        style={{
          padding: "100px 140px 150px 140px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
          opacity: pop,
          scale: String(interpolate(pop, [0, 1], [0.9, 1])),
        }}
      >
        <div
          style={{
            padding: "12px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(0, 229, 255, 0.14)",
            border: `2px solid ${COLORS.cyan}`,
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            color: COLORS.cyan,
            letterSpacing: "0.14em",
          }}
        >
          PRÓXIMO EPISÓDIO • O PROMPT EXATO
        </div>

        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 78,
            fontWeight: 700,
            color: COLORS.white,
            textAlign: "center",
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            maxWidth: 1320,
          }}
        >
          Quer ver o prompt completo e as{" "}
          <span style={{ color: COLORS.amber }}>animações avançadas</span>?
        </div>

        {/* Giant Pulsing Comment Pill */}
        <div
          style={{
            padding: "30px 72px",
            borderRadius: 999,
            background: `linear-gradient(135deg, ${COLORS.amber} 0%, ${COLORS.coral} 55%, ${COLORS.purple} 100%)`,
            boxShadow: `0 0 80px ${COLORS.amber}66, 0 24px 60px rgba(0,0,0,0.7)`,
            scale: String(pulse),
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.display,
              fontSize: 64,
              fontWeight: 700,
              color: COLORS.white,
              letterSpacing: "0.03em",
            }}
          >
            COMENTE: PARTE 2
          </span>
        </div>

        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 24,
            color: COLORS.muted,
          }}
        >
          que eu já preparo o próximo vídeo da série!
        </div>
      </AbsoluteFill>
    </WindowsDesktop>
  );
};
