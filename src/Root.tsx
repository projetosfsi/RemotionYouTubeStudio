import { QUADROS, VideoOpus56 } from "./projetos/como-usar-claude-opus-5-6/Video";
import { DEMO2_FRAMES, DemoEstetica2 } from "./projetos/como-usar-claude-opus-5-6/estetica2/Demo";
import { DEMO_FRAMES, DemoEstetica } from "./projetos/como-usar-claude-opus-5-6/estetica/Demo";
import { AbsoluteFill, Composition, Series, Still } from "remotion";
import { Background } from "./kit";
import { Caches, Dns, Intro, Tcp, Tls, UrlAnatomy } from "./scenesA";
import { Recap, Render, Request, Response, Server } from "./scenesB";
import { VBackground } from "./vkit";
import {
  VEmbeddings,
  VIndexing,
  VProblem,
  VRag,
  VSearch,
  VTitle,
} from "./vscenesA";
import { VCompare, VCube, VSummary } from "./vscenesB";
import { LAttention, LEmbed, LPrompt, LTitle, LTokens } from "./lscenesA";
import { LCube, LLayers, LLoop, LMlp, LOutput, LSummary } from "./lscenesB";
import {
  SolarSystemExplainer,
  TOTAL_SOLAR_FRAMES,
} from "./solar/SolarSystemExplainer";
import {
  EclipsesExplainer,
  TOTAL_ECLIPSES_FRAMES,
} from "./eclipses/EclipsesExplainer";
import {
  SeasonsExplainer,
  TOTAL_SEASONS_FRAMES,
} from "./seasons/SeasonsExplainer";
import {
  LagrangeExplainer,
  TOTAL_LAGRANGE_FRAMES,
} from "./lagrange/LagrangeExplainer";
import { SunGoesOutVideo } from "./sun-goes-out/SunGoesOutVideo";
import { TOTAL_VIDEO_FRAMES } from "./sun-goes-out/theme";
import { MicrobiomaVideo } from "./microbioma/MicrobiomaVideo";
import { TOTAL_MICRO_FRAMES } from "./microbioma/theme";
import { ShortsRemotionVideo } from "./shorts-remotion/ShortsRemotionVideo";
import {
  FPS as SHORTS_FPS,
  HEIGHT as SHORTS_HEIGHT,
  TOTAL_SHORTS_FRAMES,
  WIDTH as SHORTS_WIDTH,
} from "./shorts-remotion/theme";
import { WindowsDemo, WINDOWS_DEMO_FRAMES, BrowserDemo, BROWSER_DEMO_FRAMES } from "./templates/windows";
import { StyleBoardEditorial, StyleBoardBrutal, StyleBoardBlueprint } from "./video-v2/StyleBoard";
import { Thumb, thumbDefaults } from "./thumbnails/Thumb";
import { Capa, capaDefaults } from "./templates/fabricando/Capa";
import { VideoV2 } from "./video-v2/VideoV2";
import { TOTAL_V2_FRAMES } from "./video-v2/theme";
import { VideoLongoRemotionVideo } from "./video-longo/VideoLongoRemotionVideo";
import {
  LONGO_FPS,
  LONGO_HEIGHT,
  LONGO_WIDTH,
  TOTAL_LONGO_FRAMES,
} from "./video-longo/theme";

const scenes = [
  { C: Intro, d: 190 },
  { C: UrlAnatomy, d: 220 },
  { C: Caches, d: 200 },
  { C: Dns, d: 350 },
  { C: Tcp, d: 190 },
  { C: Tls, d: 250 },
  { C: Request, d: 190 },
  { C: Server, d: 300 },
  { C: Response, d: 220 },
  { C: Render, d: 280 },
  { C: Recap, d: 230 },
];
const TOTAL = scenes.reduce((a, s) => a + s.d, 0);

const vscenes = [
  { C: VTitle, d: 150 },
  { C: VProblem, d: 190 },
  { C: VEmbeddings, d: 260 },
  { C: VIndexing, d: 210 },
  { C: VSearch, d: 260 },
  { C: VRag, d: 230 },
  { C: VCube, d: 450 },
  { C: VCompare, d: 260 },
  { C: VSummary, d: 200 },
];
const VTOTAL = vscenes.reduce((a, s) => a + s.d, 0);

const lscenes = [
  { C: LTitle, d: 150 },
  { C: LPrompt, d: 190 },
  { C: LTokens, d: 240 },
  { C: LEmbed, d: 240 },
  { C: LAttention, d: 330 },
  { C: LCube, d: 420 },
  { C: LLayers, d: 330 },
  { C: LMlp, d: 270 },
  { C: LOutput, d: 330 },
  { C: LLoop, d: 280 },
  { C: LSummary, d: 210 },
];
const LTOTAL = lscenes.reduce((a, s) => a + s.d, 0);

const LlmBrain: React.FC = () => (
  <AbsoluteFill>
    <VBackground total={LTOTAL} />
    <Series>
      {lscenes.map(({ C, d }, i) => (
        <Series.Sequence key={i} durationInFrames={d}>
          <C />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);

const UrlJourney: React.FC = () => (
  <AbsoluteFill>
    <Background total={TOTAL} />
    <Series>
      {scenes.map(({ C, d }, i) => (
        <Series.Sequence key={i} durationInFrames={d}>
          <C />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);

const VectorDb: React.FC = () => (
  <AbsoluteFill>
    <VBackground total={VTOTAL} />
    <Series>
      {vscenes.map(({ C, d }, i) => (
        <Series.Sequence key={i} durationInFrames={d}>
          <C />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VideoLongoRemotion"
        component={VideoLongoRemotionVideo}
        durationInFrames={TOTAL_LONGO_FRAMES}
        fps={LONGO_FPS}
        width={LONGO_WIDTH}
        height={LONGO_HEIGHT}
        defaultProps={{
          showCaptions: true,
        }}
      />
      <Composition
        id="ShortsRemotion"
        component={ShortsRemotionVideo}
        durationInFrames={TOTAL_SHORTS_FRAMES}
        fps={SHORTS_FPS}
        width={SHORTS_WIDTH}
        height={SHORTS_HEIGHT}
        defaultProps={{
          showCaptions: true,
        }}
      />
      <Composition
        id="MicrobiomaRecreacao"
        component={MicrobiomaVideo}
        durationInFrames={TOTAL_MICRO_FRAMES}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          showCaptions: true,
        }}
      />
      <Composition
        id="WhatIfSunWentOut"
        component={SunGoesOutVideo}
        durationInFrames={TOTAL_VIDEO_FRAMES}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          showCaptions: true,
        }}
      />
      <Composition
        id="SolarSystem"
        component={SolarSystemExplainer}
        durationInFrames={TOTAL_SOLAR_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EclipsesAndTides"
        component={EclipsesExplainer}
        durationInFrames={TOTAL_ECLIPSES_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SeasonsAndEquinox"
        component={SeasonsExplainer}
        durationInFrames={TOTAL_SEASONS_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="LagrangePoints"
        component={LagrangeExplainer}
        durationInFrames={TOTAL_LAGRANGE_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="WindowsTemplate"
        component={WindowsDemo}
        durationInFrames={WINDOWS_DEMO_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="WindowsBrowserTemplate"
        component={BrowserDemo}
        durationInFrames={BROWSER_DEMO_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still id="Thumb" component={Thumb} width={1920} height={1080} defaultProps={thumbDefaults} />
      <Still id="CapaFabricando" component={Capa} width={1920} height={1080} defaultProps={capaDefaults} />
      <Composition id="FabricandoDemoEstetica" component={DemoEstetica} durationInFrames={DEMO_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="FabricandoDemoEstetica2" component={DemoEstetica2} durationInFrames={DEMO2_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="FabricandoOpus56" component={VideoOpus56} durationInFrames={QUADROS} fps={30} width={1920} height={1080} />
      <Composition id="V2RemotionInstall" component={VideoV2} durationInFrames={TOTAL_V2_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="V2StyleEditorial" component={StyleBoardEditorial} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="V2StyleBrutal" component={StyleBoardBrutal} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="V2StyleBlueprint" component={StyleBoardBlueprint} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition
        id="UrlJourney"
        component={UrlJourney}
        durationInFrames={TOTAL}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="VectorDB"
        component={VectorDb}
        durationInFrames={VTOTAL}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="LLMBrain"
        component={LlmBrain}
        durationInFrames={LTOTAL}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
