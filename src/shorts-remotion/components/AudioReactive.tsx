import {
  createSmoothSvgPath,
  useWindowedAudioData,
  visualizeAudio,
  visualizeAudioWaveform,
} from "@remotion/media-utils";
import React from "react";
import { staticFile, useVideoConfig } from "remotion";
import { AUDIO_SRC } from "../theme";

export const VoiceOscilloscope: React.FC<{
  globalFrame: number;
  width: number;
  height: number;
  strokeColor?: string;
  glowColor?: string;
  strokeWidth?: number;
}> = ({
  globalFrame,
  width,
  height,
  strokeColor = "#00E5FF",
  glowColor = "rgba(0, 229, 255, 0.55)",
  strokeWidth = 5,
}) => {
  const { fps } = useVideoConfig();
  const { audioData, dataOffsetInSeconds } = useWindowedAudioData({
    src: staticFile(AUDIO_SRC),
    frame: globalFrame,
    fps,
    windowInSeconds: 20,
  });

  if (!audioData) {
    return <div style={{ width, height }} />;
  }

  const waveform = visualizeAudioWaveform({
    fps,
    frame: globalFrame,
    audioData,
    numberOfSamples: 128,
    windowInSeconds: 0.12,
    dataOffsetInSeconds,
  });

  const path = createSmoothSvgPath({
    points: waveform.map((y, i) => ({
      x: (i / (waveform.length - 1)) * width,
      y: height / 2 + y * height * 1.45,
    })),
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ overflow: "visible" }}
    >
      <defs>
        <filter id="wave-glow" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d={path}
        fill="none"
        stroke={glowColor}
        strokeWidth={strokeWidth * 2.4}
        strokeLinecap="round"
        filter="url(#wave-glow)"
        opacity={0.7}
      />
      <path
        d={path}
        fill="none"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
};

export const VoiceSpectrumBars: React.FC<{
  globalFrame: number;
  barCount?: number;
  width: number;
  height: number;
  accentFrom?: string;
  accentTo?: string;
  mirror?: boolean;
}> = ({
  globalFrame,
  barCount = 36,
  width,
  height,
  accentFrom = "#FF3B5C",
  accentTo = "#00E5FF",
  mirror = true,
}) => {
  const { fps } = useVideoConfig();
  const { audioData, dataOffsetInSeconds } = useWindowedAudioData({
    src: staticFile(AUDIO_SRC),
    frame: globalFrame,
    fps,
    windowInSeconds: 20,
  });

  if (!audioData) {
    return <div style={{ width, height }} />;
  }

  const frequencies = visualizeAudio({
    fps,
    frame: globalFrame,
    audioData,
    numberOfSamples: 128,
    optimizeFor: "speed",
    dataOffsetInSeconds,
  });

  // Focus on voice frequency band (bins 1..40) and mirror symmetrically for sleek look
  const half = mirror ? Math.floor(barCount / 2) : barCount;
  const usable = frequencies.slice(1, 1 + half);
  const bars = mirror ? [...usable.slice().reverse(), ...usable] : usable;

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 6,
      }}
    >
      {bars.map((v, i) => {
        const boosted = Math.min(1, Math.pow(v * 3.8, 0.72));
        const barH = Math.max(10, boosted * height);
        const t = i / Math.max(1, bars.length - 1);
        return (
          <div
            key={i}
            style={{
              flex: 1,
              height: barH,
              borderRadius: 999,
              background: `linear-gradient(180deg, ${accentFrom}, ${accentTo})`,
              opacity: 0.45 + boosted * 0.55,
              boxShadow:
                boosted > 0.35
                  ? `0 0 18px ${t < 0.5 ? accentFrom : accentTo}88`
                  : "none",
            }}
          />
        );
      })}
    </div>
  );
};
