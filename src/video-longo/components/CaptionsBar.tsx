import { createTikTokStyleCaptions } from "@remotion/captions";
import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { VIDEO_LONGO_CAPTIONS } from "../captionsData";
import { COLORS, FONTS } from "../theme";

export const CaptionsBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions: VIDEO_LONGO_CAPTIONS,
        combineTokensWithinMilliseconds: 2400,
      }),
    []
  );

  const activePage = pages.find((page, idx) => {
    const nextStart = pages[idx + 1]?.startMs ?? page.startMs + 3000;
    const endMs = Math.min(nextStart, page.startMs + page.durationMs + 250);
    return currentMs >= page.startMs && currentMs < endMs;
  });

  if (!activePage) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 140,
        right: 140,
        bottom: 66, // cleanly above the 54px Windows 11 taskbar
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 65,
      }}
    >
      <div
        style={{
          maxWidth: 1420,
          padding: "10px 26px",
          borderRadius: 16,
          backgroundColor: "rgba(6, 10, 20, 0.86)",
          border: "1.5px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.55)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          lineHeight: 1.3,
        }}
      >
        {activePage.tokens.map((tok, i) => {
          const isActive = currentMs >= tok.fromMs && currentMs <= tok.toMs;
          return (
            <span
              key={`${tok.fromMs}-${i}`}
              style={{
                whiteSpace: "pre",
                fontFamily: FONTS.body,
                fontSize: 30,
                fontWeight: isActive ? 800 : 600,
                color: isActive ? COLORS.cyan : COLORS.white,
                textShadow: isActive ? "0 0 16px rgba(0, 229, 255, 0.55)" : "none",
              }}
            >
              {tok.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
