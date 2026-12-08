import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { B, AUDIO_SRC } from "./theme";
import { Scene, WipeBars, useT } from "./kit";
import {
  FlowScene, HelpScene, HookDesktopStickers, HookTitles, LinksScene, OutroScene, PrereqScene, PromiseScene,
  RenderScene, ShareScene, TipCard,
} from "./scenesAnim";
import {
  BrowserDocsScene, BrowserNodeScene, ContextScene, FolderScene, HookDesktop, InstallCard, InstallerScene,
  TerminalNodeV, TwoWaysCard, Win10Card, Win10Desktop,
} from "./desktopScenes";

const Split: React.FC<{ at: number; a: React.ReactNode; b: React.ReactNode }> = ({ at, a, b }) => {
  const t = useT();
  return <>{t < at ? a : b}</>;
};
const Tri: React.FC<{ at1: number; at2: number; a: React.ReactNode; b: React.ReactNode; c: React.ReactNode }> = ({ at1, at2, a, b, c }) => {
  const t = useT();
  return <>{t < at1 ? a : t < at2 ? b : c}</>;
};

/** moments where the picture switches (animation <-> desktop or scene change) */
const WIPES = [11.95, 23.05, 56.05, 68.25, 113.25, 127.95, 166.0, 176.15, 193.65, 202.3, 205.65, 282.3, 297.55, 346.0, 364.4, 394.3, 402.7];

export const VideoV2: React.FC = () => (
  <AbsoluteFill style={{ background: B.blue }}>
    <Audio src={staticFile(AUDIO_SRC)} />
    <Scene id="hook"><HookTitles /><HookDesktop /><AbsoluteFill style={{ zIndex: 10 }}><HookDesktopStickers /></AbsoluteFill></Scene>
    <Scene id="promise"><PromiseScene /></Scene>
    <Scene id="prereq"><PrereqScene /></Scene>
    <Scene id="browser"><BrowserNodeScene /></Scene>
    <Scene id="terminalTip"><Split at={127.95} a={<TipCard />} b={<TerminalNodeV />} /></Scene>
    <Scene id="folder"><FolderScene /></Scene>
    <Scene id="context"><ContextScene /></Scene>
    <Scene id="win10"><Tri at1={176.15} at2={193.65} a={<Win10Card />} b={<Win10Desktop />} c={<TwoWaysCard />} /></Scene>
    <Scene id="remotionSite"><Split at={205.65} a={<InstallCard />} b={<BrowserDocsScene />} /></Scene>
    <Scene id="installer"><InstallerScene /></Scene>
    <Scene id="help"><HelpScene /></Scene>
    <Scene id="flow"><FlowScene /></Scene>
    <Scene id="share"><ShareScene /></Scene>
    <Scene id="render"><RenderScene /></Scene>
    <Scene id="links"><LinksScene /></Scene>
    <Scene id="outro"><OutroScene /></Scene>
    {WIPES.map((w) => <WipeBars key={w} at={w} />)}
  </AbsoluteFill>
);
