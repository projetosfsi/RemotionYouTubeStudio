import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import {
  KURZ,
  SCENE_DURATIONS,
  TOTAL_VIDEO_FRAMES,
  TRANSITION_FRAMES,
} from "./theme";
import { KurzgesagtCaptionsOverlay } from "./components/KurzgesagtPrimitives";
import { Scene1SolarExtinction } from "./scenes/Scene1SolarExtinction";
import { Scene2EightMinutes } from "./scenes/Scene2EightMinutes";
import { Scene3DarknessVanish } from "./scenes/Scene3DarknessVanish";
import { Scene4GreatFreeze } from "./scenes/Scene4GreatFreeze";
import { Scene5DeepOceanVents } from "./scenes/Scene5DeepOceanVents";
import { Scene6GravityAndSunshine } from "./scenes/Scene6GravityAndSunshine";

export type SunGoesOutProps = {
  showCaptions?: boolean;
};

const ProgressRibbon: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (frame / TOTAL_VIDEO_FRAMES) * 100);
  const color =
    frame < 588
      ? KURZ.sunYellow
      : frame < 1170
        ? KURZ.iceCyan
        : frame < 1479
          ? KURZ.sunOrange
          : frame < 1640
            ? KURZ.neonViolet
            : KURZ.sunYellow;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        bottom: 0,
        width: "100%",
        height: 4,
        backgroundColor: "rgba(255, 255, 255, 0.08)",
        zIndex: 80,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${pct}%`,
          backgroundColor: color,
          boxShadow: `0 0 14px ${color}`,
        }}
      />
    </div>
  );
};

export const SunGoesOutVideo: React.FC<SunGoesOutProps> = ({
  showCaptions = true,
}) => {
  const transitionTiming = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <AbsoluteFill style={{ backgroundColor: KURZ.obsidian }}>
      {/* Master Narration & Soundtrack */}
      <Audio src={staticFile("projetos/sun-goes-out/audio/flat-cartoon-explainer-v1.mp3")} />

      {/* 6 Choreographed Kurzgesagt-Style 3D + Vector Scenes */}
      <TransitionSeries>
        <TransitionSeries.Sequence
          name="1. Solar Extinction"
          durationInFrames={SCENE_DURATIONS.scene1}
        >
          <Scene1SolarExtinction />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="2. Eight Minute Delay"
          durationInFrames={SCENE_DURATIONS.scene2}
        >
          <Scene2EightMinutes />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="3. Darkness & Vanishing Worlds"
          durationInFrames={SCENE_DURATIONS.scene3}
        >
          <Scene3DarknessVanish />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="4. The Great Freeze"
          durationInFrames={SCENE_DURATIONS.scene4}
        >
          <Scene4GreatFreeze />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="5. Deep Ocean Hydrothermal Sanctuary"
          durationInFrames={SCENE_DURATIONS.scene5}
        >
          <Scene5DeepOceanVents />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="6. Gravity & Enjoy the Sunshine"
          durationInFrames={SCENE_DURATIONS.scene6}
        >
          <Scene6GravityAndSunshine />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Word-synced Kurzgesagt Captions (cleaned of audio watermark) */}
      <KurzgesagtCaptionsOverlay show={showCaptions} />

      {/* Subtle Bottom Narrative Progress Ribbon */}
      <ProgressRibbon />
    </AbsoluteFill>
  );
};
