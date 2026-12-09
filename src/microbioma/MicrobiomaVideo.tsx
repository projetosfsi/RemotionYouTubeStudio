import React from "react";
import { AbsoluteFill, Series, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { BIO, MICRO_SCENES, TOTAL_MICRO_FRAMES } from "./theme";
import { MicrobiomeCaptionsOverlay } from "./components/MicrobeKit";
import { Scene01MicrobesEverywhere } from "./scenes/Scene01MicrobesEverywhere";
import { Scene02BirthAndMilk } from "./scenes/Scene02BirthAndMilk";
import { Scene03MicrobeFingerprint } from "./scenes/Scene03MicrobeFingerprint";
import { Scene04GutAndImmuneGym } from "./scenes/Scene04GutAndImmuneGym";
import { Scene05GutBrainSerotonin } from "./scenes/Scene05GutBrainSerotonin";
import { Scene06BehaviorExperiments } from "./scenes/Scene06BehaviorExperiments";
import { Scene07GutGardenDiet } from "./scenes/Scene07GutGardenDiet";
import { Scene08HealthAndDisease } from "./scenes/Scene08HealthAndDisease";
import { Scene09FecalTransplant } from "./scenes/Scene09FecalTransplant";
import { Scene10ScienceAndPeace } from "./scenes/Scene10ScienceAndPeace";
import { Scene11NatureOutro } from "./scenes/Scene11NatureOutro";

export type MicrobiomaVideoProps = {
  showCaptions?: boolean;
};

const MicrobiomeProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (frame / TOTAL_MICRO_FRAMES) * 100);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        bottom: 0,
        width: "100%",
        height: 4,
        backgroundColor: "rgba(255, 255, 255, 0.12)",
        zIndex: 80,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${pct}%`,
          background: `linear-gradient(90deg, ${BIO.magentaHot}, ${BIO.yellowCanary}, ${BIO.mintElectric})`,
        }}
      />
    </div>
  );
};

export const MicrobiomaVideo: React.FC<MicrobiomaVideoProps> = ({
  showCaptions = true,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: BIO.purpleDeep }}>
      {/* Original Portuguese Audio from Reference Video */}
      <Audio src={staticFile("projetos/microbioma/audio/microbioma-original.mp3")} />

      {/* 11 Synchronized Chapters covering the full 8m13s (14,800 frames @ 30fps) */}
      <Series>
        <Series.Sequence name="01. Micróbios em Todo Lugar" durationInFrames={MICRO_SCENES.s01.duration}>
          <Scene01MicrobesEverywhere />
        </Series.Sequence>
        <Series.Sequence name="02. Nascimento & Leite Materno" durationInFrames={MICRO_SCENES.s02.duration}>
          <Scene02BirthAndMilk />
        </Series.Sequence>
        <Series.Sequence name="03. Impressão Digital & 3 Categorias" durationInFrames={MICRO_SCENES.s03.duration}>
          <Scene03MicrobeFingerprint />
        </Series.Sequence>
        <Series.Sequence name="04. Intestino & Academia Imunológica" durationInFrames={MICRO_SCENES.s04.duration}>
          <Scene04GutAndImmuneGym />
        </Series.Sequence>
        <Series.Sequence name="05. Eixo Intestino-Cérebro & Serotonina" durationInFrames={MICRO_SCENES.s05.duration}>
          <Scene05GutBrainSerotonin />
        </Series.Sequence>
        <Series.Sequence name="06. Comportamento, Ratos & Desejos" durationInFrames={MICRO_SCENES.s06.duration}>
          <Scene06BehaviorExperiments />
        </Series.Sequence>
        <Series.Sequence name="07. Jardim Intestinal & Ciclo Fast Food" durationInFrames={MICRO_SCENES.s07.duration}>
          <Scene07GutGardenDiet />
        </Series.Sequence>
        <Series.Sequence name="08. Reversão & Doenças Associadas" durationInFrames={MICRO_SCENES.s08.duration}>
          <Scene08HealthAndDisease />
        </Series.Sequence>
        <Series.Sequence name="09. Transplante Fecal & Profecias" durationInFrames={MICRO_SCENES.s09.duration}>
          <Scene09FecalTransplant />
        </Series.Sequence>
        <Series.Sequence name="10. Ciência & Aliança de Paz" durationInFrames={MICRO_SCENES.s10.duration}>
          <Scene10ScienceAndPeace />
        </Series.Sequence>
        <Series.Sequence name="11. Natureza & Encerramento" durationInFrames={MICRO_SCENES.s11.duration}>
          <Scene11NatureOutro />
        </Series.Sequence>
      </Series>

      {/* Word-synced Portuguese Captions (toggleable in Studio) */}
      <MicrobiomeCaptionsOverlay show={showCaptions} />

      {/* Subtle Bottom Progress Bar */}
      <MicrobiomeProgressBar />
    </AbsoluteFill>
  );
};
