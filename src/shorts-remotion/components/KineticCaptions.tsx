import { createTikTokStyleCaptions } from "@remotion/captions";
import React, { useMemo } from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SHORTS_CAPTIONS } from "../captionsData";
import { FONTS, PALETTE } from "../theme";

export const KineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  // Light editorial mode runs during Scene 2 first half (~8.83s to ~15.6s)
  const isLightBg = frame >= 530 && frame < 936;

  // Accent color dynamically matches each scene's vibe
  const accentColor =
    frame < 530
      ? PALETTE.coral
      : frame < 936
        ? PALETTE.coral
        : frame < 1276
          ? PALETTE.cyan
          : frame < 2160
            ? PALETTE.purple
            : frame < 2704
              ? PALETTE.emerald
              : PALETTE.amber;

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions: SHORTS_CAPTIONS,
        combineTokensWithinMilliseconds: 950,
      }),
    []
  );

  const activePage = pages.find((page, idx) => {
    const nextStart = pages[idx + 1]?.startMs ?? page.startMs + 2500;
    const endMs = Math.min(nextStart, page.startMs + page.durationMs + 320);
    return currentMs >= page.startMs && currentMs < endMs;
  });

  if (!activePage) {
    return null;
  }

  const pageAgeFrames = Math.max(0, ((currentMs - activePage.startMs) / 1000) * fps);
  const pageScale = interpolate(pageAgeFrames, [0, 8], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 16, stiffness: 260 }),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom: 280, // Shorts safe area (above YouTube/Reels bottom HUD)
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      <div
        style={{
          maxWidth: 920,
          padding: "20px 34px",
          borderRadius: 28,
          backgroundColor: isLightBg
            ? "rgba(15, 23, 42, 0.90)"
            : "rgba(6, 9, 18, 0.78)",
          border: `2px solid ${accentColor}55`,
          boxShadow: `0 18px 50px rgba(0,0,0,0.45), 0 0 28px ${accentColor}26`,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          rowGap: 8,
          scale: String(pageScale),
        }}
      >
        {activePage.tokens.map((token, i) => {
          const isActive = currentMs >= token.fromMs && currentMs <= token.toMs;
          const isPast = currentMs > token.toMs;
          const wordAge = Math.max(0, ((currentMs - token.fromMs) / 1000) * fps);
          const popScale = isActive
            ? interpolate(wordAge, [0, 6], [1.14, 1.04], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              })
            : 1;

          return (
            <span
              key={`${token.fromMs}-${i}`}
              style={{
                display: "inline-block",
                whiteSpace: "pre",
                fontFamily: FONTS.display,
                fontSize: 52,
                fontWeight: 700,
                lineHeight: 1.18,
                letterSpacing: "-0.015em",
                color: isActive
                  ? accentColor
                  : isPast
                    ? PALETTE.white
                    : "rgba(248, 250, 252, 0.65)",
                scale: String(popScale),
                textShadow: isActive ? `0 0 24px ${accentColor}88` : "none",
                padding: "0 2px",
              }}
            >
              {token.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
