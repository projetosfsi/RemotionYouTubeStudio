import React from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  BrowserWindow, ContextMenu, Cursor, CursorPoint, DEFAULT_TASKBAR, ExplorerItem, ExplorerWindow,
  MenuItem, PowerShellIcon, RecentSearch, TermLine, TerminalWindow, WindowsDesktop, pageToScreen, ramp, targets,
} from "../templates/windows";
import { B, F, cue } from "./theme";
import { Bg, Hi, Pop, Sticker, Tag, Title, hard, useFr, useT } from "./kit";

const NODE_IMG = { src: "captures/nodejs-download.png", w: 1605, h: 1934 };
const DOCS_IMG = { src: "captures/remotion-docs.png", w: 1605, h: 3705 };
const PATH_STR = "C:\\Users\\voce\\Documents\\Remotion";

const apps = (state: Record<string, "open" | "active">, extra: boolean) => {
  const base = DEFAULT_TASKBAR.map((a) => (state[a.id] ? { ...a, open: true, active: state[a.id] === "active" } : a));
  return extra ? [...base, { id: "terminal", icon: <PowerShellIcon size={24} />, open: true, active: state.terminal === "active" }] : base;
};

const kf = (t: number, pts: [number, number][]) =>
  interpolate(t, pts.map((p) => p[0]), pts.map((p) => p[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });

/** outline around a page element; clipped to the browser viewport (logical coords: x120,y124,w1296,h656) */
const Ring: React.FC<{ at: number; x: number; y: number; w: number; h: number; color?: string }> = ({ at, x, y, w, h, color = B.pink }) => (
  <div style={{ position: "absolute", left: 120, top: 124, width: 1296, height: 656, overflow: "hidden", pointerEvents: "none" }}>
    <Pop at={at} style={{ left: x - 10 - 120, top: y - 10 - 124 }}>
      <div style={{ width: w + 20, height: h + 20, border: `6px solid ${color}`, borderRadius: 10, boxShadow: `0 0 0 4px ${B.ink}` }} />
    </Pop>
  </div>
);

/** sticker in logical (post-scale) desktop coordinates */
const Call: React.FC<{ at: number; x: number; y: number; bg?: string; rot?: number; size?: number; out?: number; from?: "scale" | "up" | "left" | "right"; children: React.ReactNode }> = ({
  at, x, y, bg = B.yellow, rot = -2, size = 30, out, from = "scale", children,
}) => (
  <Pop at={at} rot={rot} out={out} from={from} style={{ left: x, top: y }}>
    <Sticker bg={bg} size={size}>{children}</Sticker>
  </Pop>
);

const DOCS: ExplorerItem[] = [
  { name: "Contrato.docx", kind: "file", ext: "DOC", color: "#2b6cd9", date: "05/12/2026 10:21", type: "Documento do Word", size: "86 KB" },
  { name: "Orçamento.xlsx", kind: "file", ext: "XLS", color: "#1f9d55", date: "04/12/2026 18:02", type: "Planilha do Excel", size: "142 KB" },
  { name: "Ideias.txt", kind: "file", ext: "TXT", color: "#6b7280", date: "01/12/2026 09:40", type: "Documento de texto", size: "2 KB" },
];

/* ------------- context menu geometry (short menu) ------------- */
const MENU_SHORT: MenuItem[] = [
  { label: "Exibir", sub: true }, { label: "Classificar por", sub: true }, { label: "Atualizar" }, { sep: true, label: "" },
  { label: "Colar", dim: true }, { sep: true, label: "" }, { label: "Abrir no Terminal", icon: "›_" }, { label: "Novo", sub: true },
  { sep: true, label: "" }, { label: "Propriedades" },
];
const rowY = (menuTop: number, idx: number) => {
  let y = menuTop + 6;
  for (let i = 0; i < idx; i++) y += MENU_SHORT[i].sep ? 9 : 34;
  return y + 17;
};

/* ===================== HOOK · desktop reveal (12s → 23s) ===================== */
export const HookDesktop: React.FC = () => {
  const t = useT();
  const fr = useFr();
  const frame = useCurrentFrame();
  if (t < 11.9) return null;
  const T = targets();
  const cursor: CursorPoint[] = [
    { frame: fr(12.0), x: 1150, y: 560 },
    { frame: fr(13.6), x: 218, y: 329, click: true },
    { frame: fr(14.7), x: 511, y: 295, click: true },
    { frame: fr(16.3), x: 511, y: 251, click: true },
    { frame: fr(18.0), x: 511, y: 339, click: true },
    { frame: fr(19.5), ...T.start, click: true },
    { frame: fr(22.9), ...T.start },
  ];
  const sel = t > 18 ? "Ideias.txt" : t > 16.3 ? "Contrato.docx" : t > 14.7 ? "Orçamento.xlsx" : undefined;
  return (
    <AbsoluteFill style={{ zIndex: 5 }}>
      <WindowsDesktop startProgress={ramp(frame, fr(19.7), fr(20.1))} taskbarApps={apps({ explorer: "active" }, false)} overlay={<Cursor points={cursor} />}>
        <ExplorerWindow openAt={fr(12.1)} path={["Este Computador", "Documentos"]} items={DOCS} sidebarActive={t > 13.6 ? "Documentos" : undefined} selected={sel} />
      </WindowsDesktop>
    </AbsoluteFill>
  );
};

/* ===================== generic browser stage ===================== */
const BrowserStage: React.FC<{
  img: typeof NODE_IMG; url: string; tabTitle: string;
  edgeClick: number; typeStart: number; typeEnd: number; loadStart: number; loadEnd: number; closeAt?: number;
  scrollFn: (t: number) => number;
  after: (scrollAt: (t: number) => number) => CursorPoint[];
  overlay: (t: number, scrollY: number) => React.ReactNode;
  startOpen?: number;
}> = ({ img, url, tabTitle, edgeClick, typeStart, typeEnd, loadStart, loadEnd, closeAt, scrollFn, after, overlay }) => {
  const t = useT();
  const fr = useFr();
  const T = targets();
  const openT = edgeClick + 0.7;
  const addrClick = typeStart - 0.4;
  const chars = Math.max(0, Math.min(url.length, Math.floor(((t - typeStart) / (typeEnd - typeStart)) * url.length)));
  const loading = t < loadStart ? 0 : Math.min(1, (t - loadStart) / (loadEnd - loadStart));
  const loaded = t >= loadEnd;
  const scrollY = scrollFn(t);
  const cursor: CursorPoint[] = [
    { frame: fr(edgeClick - 1.3), x: 1100, y: 480 },
    { frame: fr(edgeClick), ...T.app(1), click: true },
    { frame: fr(addrClick - 0.5), x: 560, y: 98 },
    { frame: fr(addrClick), x: 560, y: 98, click: true },
    ...after(scrollFn),
  ];
  return (
    <WindowsDesktop taskbarApps={apps({ edge: t >= openT && (closeAt === undefined || t < closeAt) ? "active" : "open" }, false)} overlay={<><Cursor points={cursor} />{overlay(t, scrollY)}</>}>
      <BrowserWindow
        openAt={fr(openT)} closeAt={closeAt !== undefined ? fr(closeAt) : undefined}
        src={staticFile(img.src)} imgW={img.w} imgH={img.h} scrollY={scrollY}
        url={t < typeStart ? "" : url.slice(0, chars)} urlFocused={t >= addrClick && t < loadStart}
        tabTitle={loaded ? tabTitle : t >= loadStart ? "Carregando…" : "Nova guia"}
        loading={loading} showPage={loaded}
      />
    </WindowsDesktop>
  );
};

const PS = (px: number, py: number, scrollY: number, img = NODE_IMG) => pageToScreen({ x: px, y: py }, { imgW: img.w, scrollY });
const rectOf = (x: number, y: number, w: number, h: number, scrollY: number, img = NODE_IMG) => {
  const a = PS(x, y, scrollY, img);
  const s = 1296 / img.w;
  return { x: a.x, y: a.y, w: w * s, h: h * s };
};

/* ===================== 4 · BROWSER nodejs.org ===================== */
export const BrowserNodeScene: React.FC = () => {
  const cueCopy = cue("copia o comando", 0, 106.8);
  const scrollFn = (t: number) => kf(t, [[76.0, 0], [78.6, 150], [87.4, 150], [89.4, 330], [113.3, 330]]);
  return (
    <BrowserStage
      img={NODE_IMG} url="nodejs.org/en/download" tabTitle="Node.js — Download Node.js®"
      edgeClick={69.6} typeStart={71.9} typeEnd={74.4} loadStart={74.9} loadEnd={75.9} scrollFn={scrollFn}
      after={(sc) => {
        const win = PS(597, 284, sc(79.3)); const lts = PS(397, 284, sc(83.7)); const msi = PS(290, 959, sc(90.5)); const copy = PS(1365, 785, sc(107));
        const fr = (n: number) => n;
        void fr;
        return [
          { frame: Math.round((78.0 - 68.25) * 30), x: 800, y: 380 },
          { frame: Math.round((79.4 - 68.25) * 30), ...win },
          { frame: Math.round((83.7 - 68.25) * 30), ...lts },
          { frame: Math.round((90.6 - 68.25) * 30), ...msi },
          { frame: Math.round((cueCopy + 0.6 - 68.25) * 30), ...copy },
          { frame: Math.round((cueCopy + 1.2 - 68.25) * 30), ...copy, click: true },
          { frame: Math.round((112.9 - 68.25) * 30), ...copy },
        ];
      }}
      overlay={(t, sy) => {
        const winR = rectOf(512, 262, 170, 44, sy);
        const ltsR = rectOf(296, 262, 170, 44, sy);
        const msiR = rectOf(150, 936, 280, 47, sy);
        const codeR = rectOf(150, 380, 1320, 430, sy);
        const msiP = PS(430, 940, sy);
        return (
          <>
            {t >= 79.2 && t < 83.6 && <Ring at={79.2} x={winR.x} y={winR.y} w={winR.w} h={winR.h} />}
            {t >= 79.5 && t < 83.6 && <Call at={79.5} x={winR.x + 40} y={winR.y + 70} rot={-3} size={30}>↖ seu sistema: Windows</Call>}
            {t >= 83.6 && t < 87.6 && <Ring at={83.6} x={ltsR.x} y={ltsR.y} w={ltsR.w} h={ltsR.h} color={B.yellow} />}
            {t >= 83.9 && t < 88 && <Call at={83.9} x={ltsR.x - 100} y={ltsR.y + 80} bg={B.green} rot={2} size={30}>↖ LTS = estável e recomendada</Call>}
            {t >= 88.2 && t < 105.6 && <Ring at={89.9} x={msiR.x} y={msiR.y} w={msiR.w} h={msiR.h} />}
            {t >= 89.9 && t < 105.6 && <Call at={89.9} x={msiP.x + 40} y={msiP.y - 90} rot={-3} size={34}>A · instalador .msi</Call>}
            {t >= 97.8 && t < 105.6 && <Call at={97.8} x={msiP.x + 40} y={msiP.y - 20} bg={B.white} rot={2} size={26}>avançar, avançar…</Call>}
            {t >= 100.5 && t < 105.6 && <Call at={100.5} x={msiP.x + 340} y={msiP.y - 20} bg={B.green} rot={-2} size={26}>✓ npm  ✓ Add to PATH</Call>}
            {t >= 105.8 && <Ring at={105.8} x={codeR.x} y={codeR.y} w={codeR.w} h={codeR.h} color={B.pink} />}
            {t >= 105.9 && <Call at={105.9} x={codeR.x + 560} y={codeR.y + 150} rot={2} size={40}>B · comando no terminal</Call>}
            {t >= cueCopy + 1.3 && <Call at={cueCopy + 1.3} x={codeR.x + 700} y={codeR.y + 280} bg={B.green} rot={-3} size={30}>copiado ✓</Call>}
          </>
        );
      }}
    />
  );
};

/* ===================== 5 · TERMINAL node -v ===================== */
const HEAD: TermLine[] = [
  { from: -999, text: "Windows PowerShell", color: "#cccccc" },
  { from: -999, text: "Copyright (C) Microsoft Corporation. Todos os direitos reservados." },
  { from: -999, text: "" },
];

export const TerminalNodeV: React.FC = () => {
  const t = useT();
  const fr = useFr();
  const frame = useCurrentFrame();
  void frame;
  const lines: TermLine[] = [
    ...HEAD,
    { from: fr(128.6), prompt: "PS C:\\Users\\voce> ", text: "node -v", cps: 5 },
    { from: fr(133.7), text: "v26.14.0", color: "#16c60c" },
    { from: fr(133.8), prompt: "PS C:\\Users\\voce> ", text: "" },
  ];
  return (
    <WindowsDesktop taskbarApps={apps({ terminal: "active" }, true)} overlay={
      <>
        {t >= 129.5 && <Call at={129.6} x={150} y={640} bg={B.yellow} rot={-3} size={36}>digite: node -v</Call>}
        {t >= 134.1 && <Call at={134.2} x={560} y={600} bg={B.white} rot={2} size={36}>apareceu o número?</Call>}
        {t >= 136.1 && <Call at={136.2} x={820} y={690} bg={B.green} rot={-3} size={50}>tá pronto ✓</Call>}
      </>
    }>
      <TerminalWindow openAt={fr(128.0)} lines={lines} x={168} y={40} w={1200} h={640} />
    </WindowsDesktop>
  );
};

/* ===================== 6 · FOLDER (Explorer + new folder) ===================== */
export const FolderScene: React.FC = () => {
  const t = useT();
  const fr = useFr();
  const frame = useCurrentFrame();
  const T = targets();
  const menuT = 145.0, menuTop = 420, menuX = 760;
  const menuP = ramp(frame, fr(menuT), fr(menuT + 0.2)) * (1 - ramp(frame, fr(146.95), fr(147.1)));
  const subP = ramp(frame, fr(145.95), fr(146.1)) * (1 - ramp(frame, fr(146.95), fr(147.1)));
  const created = t >= 147.0;
  const named = t >= 150.0;
  const inside = t >= 151.15;
  const typedName = t < 148.2 ? "Nova pasta" : "Remotion".slice(0, Math.min(8, Math.floor((t - 148.2) * 8)));
  const items: ExplorerItem[] = inside ? [] : [
    ...(created ? [{ name: typedName, kind: "folder" as const, date: "06/12/2026 14:32", type: "Pasta de arquivos", editing: !named }] : []),
    ...DOCS,
  ];
  const novo = { x: menuX + 120, y: rowY(menuTop, 7) };
  const pasta = { x: menuX + 300 + 90, y: menuTop + rowY(menuTop, 7) - menuTop - 0 };
  const cursor: CursorPoint[] = [
    { frame: fr(140.0), x: 1000, y: 400 },
    { frame: fr(141.3), ...T.app(2), click: true },
    { frame: fr(143.0), x: 218, y: 329 },
    { frame: fr(143.5), x: 218, y: 329, click: true },
    { frame: fr(144.8), x: menuX, y: menuTop },
    { frame: fr(menuT), x: menuX, y: menuTop, click: true },
    { frame: fr(145.8), ...novo },
    { frame: fr(146.7), x: pasta.x, y: pasta.y },
    { frame: fr(146.95), x: pasta.x, y: pasta.y, click: true },
    { frame: fr(150.5), x: 560, y: 480 },
    { frame: fr(151.1), x: 600, y: 251, click: true },
    { frame: fr(152.5), x: 600, y: 251 },
  ];
  return (
    <WindowsDesktop taskbarApps={apps({ explorer: t >= 141.8 ? "active" : "open", terminal: t < 138.7 ? "active" : undefined as never }, t < 138.7)} overlay={
      <>
        <ContextMenu x={menuX} y={menuTop} progress={menuP} highlight={t > 145.8 ? 7 : undefined} items={MENU_SHORT} />
        <ContextMenu x={menuX + 300} y={rowY(menuTop, 7) - 23} progress={subP} highlight={t > 146.6 ? 0 : undefined} width={260}
          items={[{ label: "Pasta", icon: "▭" }, { label: "Atalho" }, { label: "Documento de Texto" }]} />
        {t >= 137.4 && t < 141.2 && <Call at={137.5} x={140} y={150} bg={B.yellow} size={44} rot={-3}>organizar a casa</Call>}
        {t >= 148.2 && t < 151.4 && <Call at={148.2} x={880} y={150} bg={B.pink} size={36} rot={3}>nome: Remotion</Call>}
        <Cursor points={cursor} />
      </>
    }>
      {t < 139 && <TerminalWindow openAt={-100} closeAt={fr(138.5)} lines={[...HEAD, { from: -999, prompt: "PS C:\\Users\\voce> ", text: "node -v" }, { from: -999, text: "v26.14.0", color: "#16c60c" }]} x={168} y={40} w={1200} h={640} />}
      <ExplorerWindow openAt={fr(141.8)} path={inside ? ["Este Computador", "Documentos", "Remotion"] : ["Este Computador", "Documentos"]}
        items={items} sidebarActive="Documentos" selected={created && !inside && named ? "Remotion" : undefined} />
    </WindowsDesktop>
  );
};

/* ===================== 7 · CONTEXT MENU "Abrir no Terminal" ===================== */
export const ContextScene: React.FC = () => {
  const t = useT();
  const fr = useFr();
  const frame = useCurrentFrame();
  const menuTop = 420, menuX = 760;
  const menuP = ramp(frame, fr(158.1), fr(158.3)) * (1 - ramp(frame, fr(164.95), fr(165.1)));
  const row = { x: menuX + 120, y: rowY(menuTop, 6) };
  const cursor: CursorPoint[] = [
    { frame: fr(152.6), x: 600, y: 251 },
    { frame: fr(157.4), x: menuX, y: menuTop },
    { frame: fr(158.1), x: menuX, y: menuTop, click: true },
    { frame: fr(163.9), ...row },
    { frame: fr(164.7), ...row, click: true },
    { frame: fr(165.9), ...row },
  ];
  const lines: TermLine[] = [{ from: fr(165.3), prompt: `PS ${PATH_STR}> `, text: "" }];
  return (
    <WindowsDesktop taskbarApps={apps({ explorer: t < 165.2 ? "active" : "open", terminal: t >= 165.2 ? "active" : undefined as never }, t >= 165.2)} overlay={
      <>
        <ContextMenu x={menuX} y={menuTop} progress={menuP} highlight={t > 164.0 ? 6 : undefined} items={MENU_SHORT} />
        {t >= 157.3 && t < 164.9 && <Call at={157.3} x={140} y={690} bg={B.yellow} size={34} rot={-3}>botão direito num espaço vazio</Call>}
        {t >= 163.4 && t < 165.4 && <Call at={163.4} x={1000} y={560} bg={B.pink} size={44} rot={3}>→ Abrir no Terminal</Call>}
        <Cursor points={cursor} />
      </>
    }>
      <ExplorerWindow openAt={-100} path={["Este Computador", "Documentos", "Remotion"]} items={[]} sidebarActive="Documentos" />
      <TerminalWindow openAt={fr(165.3)} lines={lines} x={168} y={40} w={1200} h={640} />
    </WindowsDesktop>
  );
};

/* ===================== 8 · WIN10 route: Start → PowerShell → cd ===================== */
export const Win10Card: React.FC = () => (
  <Bg color={B.yellow} dots>
    <Tag label="Aviso importante" bg={B.pink} at={166.1} />
    <Pop at={166.3} rot={-2} from="left" style={{ left: 100, top: 170 }}><Title size={160} color={B.ink}>Não apareceu?</Title></Pop>
    <Pop at={168.2} rot={2} from="left" style={{ left: 100, top: 440 }}><Sticker bg={B.white} size={52}>acontece em algumas versões do Windows 10</Sticker></Pop>
    <Pop at={cue("fica super tranquilo", 0, 176.3)} rot={-3} from="up" style={{ left: 100, top: 640 }}><Sticker bg={B.green} size={66}>fica tranquilo ✓</Sticker></Pop>
    <Pop at={170.6} rot={4} from="right" style={{ right: 100, top: 240 }}>
      <div style={{ ...hard(), background: B.white, width: 640, padding: 22 }}>
        {["Exibir", "Classificar por", "Atualizar"].map((l) => <div key={l} style={{ fontFamily: F.sans, fontWeight: 500, fontSize: 38, padding: "10px 14px", borderBottom: `2px solid ${B.ink}22` }}>{l}</div>)}
        <div style={{ fontFamily: F.mono, fontSize: 34, padding: "14px", marginTop: 8, border: `4px dashed ${B.pink}`, color: B.ink, opacity: 0.55 }}>Abrir no Terminal ?</div>
      </div>
    </Pop>
  </Bg>
);

export const Win10Desktop: React.FC = () => {
  const t = useT();
  const fr = useFr();
  const frame = useCurrentFrame();
  const T = targets();
  const startP = ramp(frame, fr(178.4), fr(178.7)) * (1 - ramp(frame, fr(181.0), fr(181.25)));
  const searchP = ramp(frame, fr(181.1), fr(181.35)) * (1 - ramp(frame, fr(184.7), fr(184.9)));
  const typed = "PowerShell".slice(0, Math.max(0, Math.min(10, Math.floor((t - 181.3) * 9))));
  const psOpen = t >= 184.9;
  const results: RecentSearch[] = [{ id: "ps", name: "Windows PowerShell", kind: "Aplicativo", when: "", icon: <PowerShellIcon size={30} /> }];
  const lines: TermLine[] = [
    ...HEAD,
    { from: fr(185.2), prompt: "PS C:\\Users\\voce> ", text: "cd ", cps: 3, then: { text: `"${PATH_STR}"`, from: fr(189.6) } },
    { from: fr(191.7), prompt: `PS ${PATH_STR}> `, text: "" },
  ];
  const cursor: CursorPoint[] = [
    { frame: fr(176.2), x: 1000, y: 420 },
    { frame: fr(177.8), ...T.start, click: true },
    { frame: fr(183.2), x: 560, y: 320 },
    { frame: fr(184.5), x: 560, y: 362, click: true },
    { frame: fr(186.0), x: 900, y: 500 },
  ];
  return (
    <WindowsDesktop startProgress={startP} searchProgress={searchP} searchQuery={t >= 181.3 ? "PowerShell" : undefined}
      searchResultsHeader="Melhor correspondência" searchHighlight={t > 183.5 ? "ps" : undefined} recents={results}
      searchText={t >= 181.3 && t < 184.9 ? typed : undefined} startHighlight={undefined}
      taskbarApps={apps({ terminal: "active" }, psOpen)} overlay={
        <>
          {t >= 178.4 && t < 181.0 && <Call at={178.5} x={150} y={150} bg={B.yellow} size={46} rot={-3}>menu iniciar</Call>}
          {t >= 181.1 && t < 184.7 && <Call at={181.2} x={150} y={150} bg={B.pink} size={46} rot={2}>digite: PowerShell</Call>}
          {t >= 187.0 && t < 191.8 && <Call at={187.1} x={150} y={690} bg={B.yellow} size={42} rot={-2}>cd + espaço + caminho da pasta</Call>}
          <Cursor points={cursor} />
        </>
      }>
      <TerminalWindow openAt={fr(184.9)} lines={lines} x={168} y={40} w={1200} h={640} />
    </WindowsDesktop>
  );
};

export const TwoWaysCard: React.FC = () => (
  <Bg color={B.pink} dots>
    <Pop at={193.8} rot={-2} from="left" style={{ left: 100, top: 90 }}><Title size={110} color={B.ink}>dois jeitos,<br />mesmo lugar</Title></Pop>
    <Pop at={194.6} rot={-2} from="left" style={{ left: 100, top: 520 }}>
      <div style={{ ...hard(), background: B.yellow, width: 700, padding: 30 }}>
        <div style={{ fontFamily: F.mono, fontSize: 28, opacity: 0.7 }}>JEITO 1 · ATALHO</div>
        <div style={{ fontFamily: F.black, fontSize: 52, textTransform: "uppercase", marginTop: 8 }}>botão direito → Abrir no Terminal</div>
      </div>
    </Pop>
    <Pop at={195.8} rot={2} from="right" style={{ right: 100, top: 520 }}>
      <div style={{ ...hard(), background: B.white, width: 760, padding: 30 }}>
        <div style={{ fontFamily: F.mono, fontSize: 28, opacity: 0.7 }}>JEITO 2 · SEMPRE FUNCIONA</div>
        <div style={{ fontFamily: F.black, fontSize: 52, textTransform: "uppercase", marginTop: 8 }}>Iniciar → PowerShell → cd</div>
      </div>
    </Pop>
    <Pop at={198.3} rot={-3} from="up" style={{ left: 560, top: 800 }}><Sticker bg={B.blue} color={B.white} size={56}>o botão direito é o mais prático</Sticker></Pop>
  </Bg>
);

/* ===================== 9 · Remotion site + paste ===================== */
export const InstallCard: React.FC = () => (
  <Bg color={B.yellow} dots>
    <Pop at={202.5} rot={-2} from="left" style={{ left: 100, top: 220 }}><Title size={190} color={B.ink}>Agora sim:<br /><Hi bg={B.pink}>Remotion</Hi></Title></Pop>
    <Pop at={204.2} rot={3} from="right" style={{ right: 100, bottom: 120 }}><Sticker bg={B.white} size={56}>vamos instalar</Sticker></Pop>
  </Bg>
);

/** All terminal lines from the Remotion install onward, using absolute seconds. */
export const installLines = (fr: (s: number) => number): TermLine[] => {
  const P = `PS ${PATH_STR}> `;
  const list = (items: string[], sel: number, from: number, until: number): TermLine => ({
    from, until, rows: items.length, node: (
      <div>{items.map((it, i) => (
        <div key={it} style={{ color: i === sel ? "#61d6d6" : "#cccccc" }}>{i === sel ? "❯ " : "  "}{it}</div>
      ))}</div>
    ),
  });
  const tpls = ["Hello World", "Blank", "Next.js (App dir)", "Render Server", "Stills"];
  const yn = (sel: number, from: number, until: number): TermLine => ({
    from, until, node: <div><span style={{ color: sel === 0 ? "#61d6d6" : "#cccccc" }}>{sel === 0 ? "❯ Yes" : "  Yes"}</span>   <span style={{ color: sel === 1 ? "#61d6d6" : "#cccccc" }}>{sel === 1 ? "❯ No" : "  No"}</span></div>,
  });
  return [
    { from: fr(222.2), prompt: P, text: "npx create-video@latest", cps: 80 },
    { from: fr(225.7), text: "Need to install the following packages:" },
    { from: fr(225.7), text: "create-video@latest" },
    { from: fr(226.0), text: "Ok to proceed? (y) y" },
    { from: fr(230.4), text: "◆ Welcome to Remotion!", color: "#61d6d6" },
    { from: fr(235.5), prompt: "? ", text: "What would you like to name your project? › my-video", cps: 14 },
    { from: fr(241.4), text: "? Choose a template:", color: "#f9f1a5" },
    list(tpls, 0, fr(241.5), fr(242.6)),
    list(tpls, 1, fr(242.6), fr(245.0)),
    { from: fr(245.0), text: "✔ Template: Blank", color: "#16c60c" },
    { from: fr(253.6), text: "? Install Agent Skills?", color: "#f9f1a5" },
    yn(0, fr(253.7), fr(266.5)),
    { from: fr(266.6), text: "✔ Install Agent Skills? Yes", color: "#16c60c" },
    { from: fr(269.4), text: "Creating project in ./my-video …" },
    { from: fr(271.5), text: "✔ Dependencies installed", color: "#16c60c" },
    { from: fr(275.0), text: "✔ Agent Skills: remotion-best-practices", color: "#16c60c" },
    { from: fr(276.8), text: "✔ Agent Skills: captions · animations · transitions", color: "#16c60c" },
    { from: fr(280.4), text: "Done! cd my-video && npm run dev", color: "#61d6d6" },
  ];
};

export const BrowserDocsScene: React.FC = () => {
  const t = useT();
  const fr = useFr();
  const scrollFn = (tt: number) => kf(tt, [[211.3, 0], [213.8, 1640], [222.3, 1640]]);
  const sel = Math.max(0, Math.min(1, (t - 214.4) / 1.2));
  return (
    <>
      {t < 222.2 && (
        <BrowserStage
          img={DOCS_IMG} url="remotion.dev/docs" tabTitle="Creating a new project | Remotion"
          edgeClick={206.0} typeStart={207.9} typeEnd={209.6} loadStart={210.0} loadEnd={210.8} closeAt={222.2} scrollFn={scrollFn}
          after={(sc) => {
            const cmd = PS(420, 1938, sc(214.4), DOCS_IMG); const cmdEnd = PS(670, 1938, sc(215.7), DOCS_IMG);
            const f = (s: number) => Math.round((s - 202.3) * 30);
            return [
              { frame: f(212.0), x: 900, y: 380 },
              { frame: f(214.3), ...cmd },
              { frame: f(215.7), ...cmdEnd },
              { frame: f(220.4), ...cmdEnd },
              { frame: f(221.0), ...cmdEnd, click: true },
            ];
          }}
          overlay={(tt, sy) => {
            const r = rectOf(412, 1920, 270 * sel, 36, sy, DOCS_IMG);
            const c = PS(415, 1900, sy, DOCS_IMG);
            return (
              <>
                {tt >= 214.3 && <div style={{ position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, background: "rgba(43,63,240,0.45)" }} />}
                {tt >= 213.7 && tt < 222 && <Call at={213.7} x={c.x + 330} y={c.y - 110} rot={-3} size={32}>copie este comando</Call>}
                {tt >= 221.0 && tt < 222.1 && <Call at={221.0} x={c.x + 330} y={c.y - 60} bg={B.green} rot={2} size={32}>copiado ✓</Call>}
              </>
            );
          }}
        />
      )}
      {t >= 222.2 && (
        <WindowsDesktop taskbarApps={apps({ terminal: "active" }, true)}>
          <TerminalWindow openAt={fr(222.2)} lines={installLines(fr)} x={168} y={40} w={1200} h={640} />
        </WindowsDesktop>
      )}
    </>
  );
};

/* ===================== 10 · INSTALLER (terminal) ===================== */
export const InstallerScene: React.FC = () => {
  const t = useT();
  const fr = useFr();
  return (
    <WindowsDesktop taskbarApps={apps({ terminal: "active" }, true)} overlay={
      <>
        {t >= 230.3 && t < 235.4 && <Call at={230.4} x={900} y={90} bg={B.yellow} size={44} rot={3}>instalador interativo</Call>}
        {t >= 235.4 && t < 241.3 && <Call at={235.5} x={920} y={190} bg={B.pink} size={40} rot={-3}>1 · nome do projeto</Call>}
        {t >= 241.3 && t < 253.4 && <Call at={241.4} x={900} y={300} bg={B.yellow} size={40} rot={2}>2 · template: Blank</Call>}
        {t >= 245.6 && t < 253.4 && <Call at={245.6} x={900} y={400} bg={B.white} size={32} rot={-2}>limpo, sem lixo de exemplo</Call>}
        {t >= 253.4 && t < 269.2 && <Call at={253.5} x={900} y={470} bg={B.pink} size={40} rot={3}>3 · Agent Skills: Yes</Call>}
        {t >= 266.2 && t < 269.2 && <Call at={266.3} x={1010} y={580} bg={B.green} size={36} rot={-3}>enter ↵</Call>}
        {t >= 269.3 && <Call at={269.4} x={880} y={560} bg={B.green} size={38} rot={-2}>a IA aprende Remotion</Call>}
      </>
    }>
      <TerminalWindow openAt={-100} lines={installLines(fr)} x={168} y={40} w={1200} h={700} />
    </WindowsDesktop>
  );
};
