import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { DEFAULT_SCALE, FONT_UI, WinTheme } from "./theme";
import { Wallpaper } from "./Wallpaper";
import { Taskbar, TaskbarApp } from "./Taskbar";
import { StartApp, StartMenu } from "./StartMenu";
import { RecentSearch, SearchPanel } from "./SearchPanel";
import { CopilotIcon, EdgeIcon, ExplorerIcon, PcIcon, RecycleIcon, StoreIcon, TaskViewIcon } from "./icons";

export type DesktopIcon = { id: string; name: string; icon: React.ReactNode };

export const DEFAULT_DESKTOP_ICONS: DesktopIcon[] = [
  { id: "recycle", name: "Lixeira", icon: <RecycleIcon size={52} /> },
  { id: "pc", name: "Este Computador", icon: <PcIcon size={52} /> },
];

export const DEFAULT_TASKBAR: TaskbarApp[] = [
  { id: "taskview", icon: <TaskViewIcon size={24} /> },
  { id: "edge", icon: <EdgeIcon size={24} /> },
  { id: "explorer", icon: <ExplorerIcon size={24} /> },
  { id: "store", icon: <StoreIcon size={24} /> },
  { id: "copilot", icon: <CopilotIcon size={24} /> },
];

/**
 * Windows 11 desktop base. Put windows (ExplorerWindow, Window...) as `children`
 * and the <Cursor/> as `overlay` so it always renders on top.
 *
 *  startProgress: 0..1 (use ramp(frame, from, to)) opens the Start menu.
 */
export const WindowsDesktop: React.FC<{
  children?: React.ReactNode;
  overlay?: React.ReactNode;
  theme?: WinTheme;
  wallpaper?: string;
  startProgress?: number;
  startHighlight?: string;
  /** 0..1: opens the search panel (click on the taskbar search box) */
  searchProgress?: number;
  searchHighlight?: string;
  searchQuery?: string;
  searchResultsHeader?: string;
  /** text typed in the taskbar search box */
  searchText?: string;
  recents?: RecentSearch[];
  pinned?: StartApp[];
  taskbarApps?: TaskbarApp[];
  desktopIcons?: DesktopIcon[];
  time?: string;
  date?: string;
  /** Windows display scale (1 = 100%, 1.25 = 125%). Everything except the wallpaper is scaled,
   *  so all child coordinates are in "logical" pixels: width 1920/scale x height 1080/scale. */
  scale?: number;
}> = ({
  children, overlay, theme = "dark", wallpaper, startProgress = 0, startHighlight, searchProgress = 0, searchHighlight, searchQuery, searchResultsHeader, searchText, recents, pinned,
  taskbarApps = DEFAULT_TASKBAR, desktopIcons = DEFAULT_DESKTOP_ICONS, time, date, scale = DEFAULT_SCALE,
}) => (
  <AbsoluteFill style={{ fontFamily: FONT_UI, overflow: "hidden" }}>
    <Wallpaper src={wallpaper ?? staticFile(theme === "dark" ? "brand/wallpaper-dark.jpg" : "brand/wallpaper-light.jpg")} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920 / scale, height: 1080 / scale,
      transform: `scale(${scale})`, transformOrigin: "0 0" }}>
    <div style={{ position: "absolute", left: 16, top: 16, display: "flex", flexDirection: "column", gap: 10 }}>
      {desktopIcons.map((d) => (
        <div key={d.id} style={{ width: 96, height: 100, display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "center", gap: 6, color: "#fff", fontSize: 13, textShadow: "0 1px 3px rgba(0,0,0,0.8)" }}>
          {d.icon}<span>{d.name}</span>
        </div>
      ))}
    </div>
    {children}
    <StartMenu progress={startProgress} theme={theme} highlight={startHighlight} pinned={pinned} />
    <SearchPanel progress={searchProgress} theme={theme} highlight={searchHighlight} query={searchQuery} resultsHeader={searchResultsHeader} items={recents} />
    <Taskbar apps={taskbarApps} theme={theme} startActive={startProgress > 0.5} searchActive={searchProgress > 0.5} searchText={searchText} time={time} date={date} />
    {overlay}
    </div>
  </AbsoluteFill>
);
