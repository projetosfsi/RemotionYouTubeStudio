import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { CaptionsBar } from "./components/CaptionsBar";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2TurnRoadmap } from "./scenes/Scene2TurnRoadmap";
import { Scene3NodeInstall } from "./scenes/Scene3NodeInstall";
import { Scene4FolderTerminal } from "./scenes/Scene4FolderTerminal";
import { Scene5RemotionInteractive } from "./scenes/Scene5RemotionInteractive";
import { Scene6AudioStudioShare } from "./scenes/Scene6AudioStudioShare";
import { Scene7Render4kMeta } from "./scenes/Scene7Render4kMeta";
import { Scene8CloseCta } from "./scenes/Scene8CloseCta";
import {
  LONGO_AUDIO_SRC,
  LONGO_FPS,
  LONGO_SCENES,
  SFX,
  TRANSITION_FRAMES,
} from "./theme";

// Subtle, tastefully mixed SFX cues on key transitions & clicks
const LONGO_SFX: Array<{ sec: number; src: string; volume: number }> = [
  { sec: 2.0, src: SFX.whip, volume: 0.2 },
  { sec: 3.1, src: SFX.whip, volume: 0.2 },
  { sec: 11.6, src: SFX.whoosh, volume: 0.24 },
  { sec: 22.8, src: SFX.whoosh, volume: 0.24 },
  { sec: 48.5, src: SFX.ding, volume: 0.18 },
  { sec: 55.8, src: SFX.whoosh, volume: 0.24 },
  { sec: 73.8, src: SFX.click, volume: 0.22 },
  { sec: 79.5, src: SFX.click, volume: 0.22 },
  { sec: 83.2, src: SFX.click, volume: 0.22 },
  { sec: 132.5, src: SFX.ding, volume: 0.2 },
  { sec: 137.1, src: SFX.whoosh, volume: 0.24 },
  { sec: 146.0, src: SFX.click, volume: 0.22 },
  { sec: 157.5, src: SFX.click, volume: 0.22 },
  { sec: 201.8, src: SFX.whoosh, volume: 0.24 },
  { sec: 217.0, src: SFX.click, volume: 0.22 },
  { sec: 242.5, src: SFX.switch, volume: 0.2 },
  { sec: 265.5, src: SFX.ding, volume: 0.2 },
  { sec: 297.5, src: SFX.whoosh, volume: 0.24 },
  { sec: 330.0, src: SFX.shutter, volume: 0.22 },
  { sec: 347.5, src: SFX.ding, volume: 0.18 },
  { sec: 364.0, src: SFX.whoosh, volume: 0.24 },
  { sec: 381.5, src: SFX.shutter, volume: 0.22 },
  { sec: 402.5, src: SFX.ding, volume: 0.22 },
];

export const VideoLongoRemotionVideo: React.FC<{
  showCaptions?: boolean;
}> = ({ showCaptions = true }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#060A14" }}>
      {/* Mastered -14 LUFS Voice Narration */}
      <Audio src={staticFile(LONGO_AUDIO_SRC)} volume={1} />

      {/* Subtle Tactile SFX */}
      {LONGO_SFX.map((cue, i) => (
        <Sequence
          key={i}
          from={Math.round(cue.sec * LONGO_FPS)}
          durationInFrames={60}
          name={`SFX ${i + 1}`}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      <TransitionSeries>
        <TransitionSeries.Sequence
          name="01 Hook Desktop React"
          durationInFrames={LONGO_SCENES.s1.duration}
        >
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="02 Turn & Roadmap"
          durationInFrames={LONGO_SCENES.s2.duration}
        >
          <Scene2TurnRoadmap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: TRANSITION_FRAMES,
          })}
        />

        <TransitionSeries.Sequence
          name="03 Node.js Install"
          durationInFrames={LONGO_SCENES.s3.duration}
        >
          <Scene3NodeInstall />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="04 Folder & Terminal"
          durationInFrames={LONGO_SCENES.s4.duration}
        >
          <Scene4FolderTerminal />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: TRANSITION_FRAMES,
          })}
        />

        <TransitionSeries.Sequence
          name="05 Remotion Interactive"
          durationInFrames={LONGO_SCENES.s5.duration}
        >
          <Scene5RemotionInteractive />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="06 Audio & Studio"
          durationInFrames={LONGO_SCENES.s6.duration}
        >
          <Scene6AudioStudioShare />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: TRANSITION_FRAMES,
          })}
        />

        <TransitionSeries.Sequence
          name="07 4K GPU & Meta Reveal"
          durationInFrames={LONGO_SCENES.s7.duration}
        >
          <Scene7Render4kMeta />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="08 Close CTA Parte 2"
          durationInFrames={LONGO_SCENES.s8.duration}
        >
          <Scene8CloseCta />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {showCaptions && <CaptionsBar />}
    </AbsoluteFill>
  );
};
