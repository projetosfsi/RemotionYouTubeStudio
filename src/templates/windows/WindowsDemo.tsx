import React from "react";
import { useCurrentFrame } from "remotion";
import { DEFAULT_TASKBAR, WindowsDesktop } from "./WindowsDesktop";
import { ExplorerWindow, ExplorerItem } from "./ExplorerWindow";
import { Cursor, CursorPoint } from "./Cursor";
import { ramp, targets, WinTheme } from "./theme";

export const WINDOWS_DEMO_FRAMES = 330;

const DOCS: ExplorerItem[] = [
  { name: "Contrato.docx", kind: "file", ext: "DOC", color: "#2b6cd9", date: "05/12/2026 10:21", type: "Documento do Word", size: "86 KB" },
  { name: "Orçamento.xlsx", kind: "file", ext: "XLS", color: "#1f9d55", date: "04/12/2026 18:02", type: "Planilha do Excel", size: "142 KB" },
  { name: "Ideias.txt", kind: "file", ext: "TXT", color: "#6b7280", date: "01/12/2026 09:40", type: "Documento de texto", size: "2 KB" },
];

/** Timeline: 1) click search box -> recent searches panel -> pick Explorer
 *            2) click Start button -> Start menu -> close
 *            3) Explorer: go to Documentos, select a file. */
export const WindowsDemo: React.FC<{ theme?: WinTheme }> = ({ theme = "dark" }) => {
  const frame = useCurrentFrame();
  const search = ramp(frame, 30, 42) * (1 - ramp(frame, 90, 98));
  const start = ramp(frame, 130, 142) * (1 - ramp(frame, 175, 183));
  const inDocs = frame >= 270;

  const T = targets();
  const cursor: CursorPoint[] = [
    { frame: 0, x: 1150, y: 600 },
    { frame: 28, ...T.search, click: true },            // search box
    { frame: 75, x: 508, y: 476 },
    { frame: 88, x: 508, y: 476, click: true },         // "Explorador de Arquivos" (recent row 3)
    { frame: 120, ...T.start },
    { frame: 128, ...T.start, click: true },            // Start button
    { frame: 172, ...T.start, click: true },            // Start again (close)
    { frame: 235, x: 218, y: 329 },
    { frame: 268, x: 218, y: 329, click: true },        // sidebar "Documentos"
    { frame: 295, x: 511, y: 295 },
    { frame: 310, x: 511, y: 295, click: true },        // file row
  ];

  return (
    <WindowsDesktop
      theme={theme}
      searchProgress={search}
      searchHighlight={frame > 70 && frame < 92 ? "explorer" : undefined}
      startProgress={start}
      taskbarApps={DEFAULT_TASKBAR.map((a) =>
        a.id === "explorer" && frame >= 94 ? { ...a, open: true, active: true } : a)}
      overlay={<Cursor points={cursor} />}
    >
      <ExplorerWindow
        theme={theme}
        openAt={94}
        path={inDocs ? ["Este Computador", "Documentos"] : ["Este Computador", "Disco Local (C:)", "Usuários"]}
        items={inDocs ? DOCS : undefined}
        sidebarActive={inDocs ? "Documentos" : undefined}
        selected={frame >= 310 ? "Orçamento.xlsx" : undefined}
      />
    </WindowsDesktop>
  );
};
