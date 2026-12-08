import React from "react";
import { staticFile, useCurrentFrame } from "remotion";
import { DEFAULT_TASKBAR, WindowsDesktop } from "./WindowsDesktop";
import { BrowserWindow, DownloadFlyout, pageToScreen, scrollAnim } from "./BrowserWindow";
import { Cursor, CursorPoint } from "./Cursor";
import { ramp, targets, WinTheme } from "./theme";

export const BROWSER_DEMO_FRAMES = 360;

// capture: public/captures/nodejs-download.png (1605 x 1934), "Windows Installer (.msi)" button center at (290, 959)
const IMG = { src: "captures/nodejs-download.png", w: 1605, h: 1934 };
const BUTTON = { x: 290, y: 959 };
const URL_TEXT = "nodejs.org/en/download";

/** Timeline: click Edge in taskbar -> window opens -> click address bar -> type URL -> page loads
 *  -> scroll -> hover/click the .msi button -> download flyout with progress. */
export const BrowserDemo: React.FC<{ theme?: WinTheme }> = ({ theme = "dark" }) => {
  const frame = useCurrentFrame();
  const T = targets();
  const typedChars = Math.max(0, Math.min(URL_TEXT.length, Math.floor((frame - 78) / 1.6)));
  const url = frame < 78 ? "" : URL_TEXT.slice(0, typedChars);
  const loading = frame < 112 ? 0 : Math.min(1, (frame - 112) / 22);
  const loaded = frame >= 134;
  const scrollY = scrollAnim(frame, 160, 215, 0, 470);
  const btn = pageToScreen(BUTTON, { imgW: IMG.w, scrollY: 470 });
  const dl = ramp(frame, 246, 256);
  const progress = Math.min(1, Math.max(0, (frame - 258) / 70));

  const cursor: CursorPoint[] = [
    { frame: 0, x: 1100, y: 500 },
    { frame: 26, ...T.app(1), click: true },            // Edge in taskbar
    { frame: 56, x: 600, y: 98 },
    { frame: 70, x: 600, y: 98, click: true },          // address bar
    { frame: 150, x: 900, y: 420 },
    { frame: 218, x: 900, y: 420 },
    { frame: 240, ...btn, click: true },                // .msi button
    { frame: 360, ...btn },
  ];

  return (
    <WindowsDesktop
      theme={theme}
      taskbarApps={DEFAULT_TASKBAR.map((a) =>
        a.id === "edge" && frame >= 34 ? { ...a, open: true, active: true } : a)}
      overlay={<Cursor points={cursor} />}
    >
      <BrowserWindow
        theme={theme}
        openAt={34}
        src={staticFile(IMG.src)}
        imgW={IMG.w}
        imgH={IMG.h}
        scrollY={scrollY}
        url={url}
        urlFocused={frame >= 70 && frame < 112}
        tabTitle={loaded ? "Node.js — Download Node.js®" : frame >= 112 ? "Carregando..." : "Nova guia"}
        loading={loading}
        showPage={loaded}
      >
        <DownloadFlyout visible={dl} progress={progress} fileName="node-v26.14.0-x64.msi" totalMB={31.2} theme={theme} />
      </BrowserWindow>
    </WindowsDesktop>
  );
};
