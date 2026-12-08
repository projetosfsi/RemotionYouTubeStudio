import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { KineticCaptions } from "./components/KineticCaptions";
import { LightLeakOverlay, RetentionProgressBar } from "./components/SceneOverlays";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2ReactRemotion } from "./scenes/Scene2ReactRemotion";
import { Scene3AIPipeline } from "./scenes/Scene3AIPipeline";
import { Scene4GpuPower } from "./scenes/Scene4GpuPower";
import { Scene5ManifestoCta } from "./scenes/Scene5ManifestoCta";
import { AUDIO_SRC, FPS, SCENE_TIMING, SFX } from "./theme";

const SFX_CUES: Array<{ sec: number; src: string; volume: number }> = [
  // Scene 1: app slashes + audio studio snap
  { sec: 2.75, src: SFX.whip, volume: 0.24 },
  { sec: 3.75, src: SFX.whip, volume: 0.24 },
  { sec: 5.05, src: SFX.whip, volume: 0.24 },
  { sec: 5.78, src: SFX.whoosh, volume: 0.28 },
  // Scene 1 -> 2 transition
  { sec: 8.83, src: SFX.whoosh, volume: 0.28 },
  // Scene 2: bento beats + dark IDE flip + Remotion reveal
  { sec: 9.95, src: SFX.switch, volume: 0.22 },
  { sec: 11.0, src: SFX.switch, volume: 0.22 },
  { sec: 12.15, src: SFX.switch, volume: 0.22 },
  { sec: 15.6, src: SFX.shutter, volume: 0.26 },
  { sec: 20.0, src: SFX.ding, volume: 0.24 },
  // Scene 2 -> 3 transition
  { sec: 21.27, src: SFX.whoosh, volume: 0.28 },
  // Scene 3: 4 pipeline nodes
  { sec: 23.0, src: SFX.click, volume: 0.24 },
  { sec: 25.2, src: SFX.click, volume: 0.24 },
  { sec: 28.48, src: SFX.click, volume: 0.24 },
  { sec: 30.92, src: SFX.ding, volume: 0.2 },
  // Scene 3 -> 4 transition + cloud slash + 4K slam
  { sec: 36.0, src: SFX.whoosh, volume: 0.28 },
  { sec: 37.1, src: SFX.whip, volume: 0.24 },
  { sec: 41.25, src: SFX.shutter, volume: 0.28 },
  // Scene 4 -> 5 transition + manifesto + CTA
  { sec: 45.07, src: SFX.whoosh, volume: 0.26 },
  { sec: 47.4, src: SFX.whip, volume: 0.22 },
  { sec: 49.7, src: SFX.ding, volume: 0.24 },
  { sec: 52.36, src: SFX.ding, volume: 0.26 },
];

export const ShortsRemotionVideo: React.FC<{
  showCaptions?: boolean;
}> = ({ showCaptions = true }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#040508" }}>
      {/* Main Voice Narration */}
      <Audio src={staticFile(AUDIO_SRC)} volume={1} />

      {/* Subtle Tactile SFX Layer */}
      {SFX_CUES.map((cue, idx) => (
        <Sequence
          key={idx}
          from={Math.round(cue.sec * FPS)}
          durationInFrames={90}
          name={`SFX ${idx + 1}`}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      {/* 5-Scene High-Retention Timeline with Motion-Blurred Transitions */}
      <TransitionSeries>
        <TransitionSeries.Sequence
          name="01 Hook & Live Audio"
          durationInFrames={SCENE_TIMING.scene1.duration}
        >
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: SCENE_TIMING.t12,
          })}
          motionBlur={{ shutterAngle: 180, samples: 12 }}
        />

        <TransitionSeries.Sequence
          name="02 React & Remotion"
          durationInFrames={SCENE_TIMING.scene2.duration}
        >
          <Scene2ReactRemotion />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: SCENE_TIMING.t23 })}
          motionBlur={{ shutterAngle: 180, samples: 12 }}
        />

        <TransitionSeries.Sequence
          name="03 AI Pipeline"
          durationInFrames={SCENE_TIMING.scene3.duration}
        >
          <Scene3AIPipeline />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: SCENE_TIMING.t34,
          })}
          motionBlur={{ shutterAngle: 180, samples: 12 }}
        />

        <TransitionSeries.Sequence
          name="04 4K Local GPU"
          durationInFrames={SCENE_TIMING.scene4.duration}
        >
          <Scene4GpuPower />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: SCENE_TIMING.t45 })}
        />

        <TransitionSeries.Sequence
          name="05 Manifesto & CTA"
          durationInFrames={SCENE_TIMING.scene5.duration}
        >
          <Scene5ManifestoCta />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Cinematic GPU Light-Leak Flashes on Key Transitions */}
      <Sequence from={1266} durationInFrames={28} name="LightLeak 2->3">
        <LightLeakOverlay seed={7} />
      </Sequence>
      <Sequence from={2694} durationInFrames={30} name="LightLeak 4->5">
        <LightLeakOverlay seed={12} />
      </Sequence>

      {/* Kinetic Word-by-Word Captions (Shorts Safe Area) */}
      {showCaptions && <KineticCaptions />}

      {/* Top Retention Progress Bar */}
      <RetentionProgressBar />
    </AbsoluteFill>
  );
};
