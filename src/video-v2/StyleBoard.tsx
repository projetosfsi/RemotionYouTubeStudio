import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadArchivoBlack } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadPlexMono } from "@remotion/google-fonts/IBMPlexMono";
import { ExplorerWindow, WindowsDesktop } from "../templates/windows";

const serif = loadSerif("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const serifIt = loadSerif("italic", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const inter = loadInter("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] }).fontFamily;
const black = loadArchivoBlack("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
const grotesk = loadGrotesk("normal", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily;
const mono = loadPlexMono("normal", { weights: ["400", "500"], subsets: ["latin"] }).fontFamily;

/* A tile is a full 1920x1080 scene shown at 50% in a 2x2 board. */
const Tile: React.FC<{ children: React.ReactNode; bg: string }> = ({ children, bg }) => (
  <div style={{ width: 960, height: 540, overflow: "hidden", position: "relative", background: bg }}>
    <div style={{ width: 1920, height: 1080, transform: "scale(0.5)", transformOrigin: "0 0", position: "relative" }}>{children}</div>
  </div>
);

const Screen: React.FC<{ scale: number; style?: React.CSSProperties }> = ({ scale, style }) => (
  <div style={{ position: "absolute", width: 1920 * scale, height: 1080 * scale, overflow: "hidden", borderRadius: 14, ...style }}>
    <div style={{ width: 1920, height: 1080, transform: `scale(${scale})`, transformOrigin: "0 0", position: "relative" }}>
      <WindowsDesktop><ExplorerWindow path={["Este Computador", "Documentos"]} sidebarActive="Documentos" /></WindowsDesktop>
    </div>
  </div>
);

/* ---------- A · Editorial ---------- */
const A = { bg: "#F3EEE4", ink: "#16140F", red: "#E4492B", mute: "#8A8374" };
const EditorialBoard = () => (
  <Grid>
    <Tile bg={A.bg}>
      <div style={{ position: "absolute", left: 110, top: 80, right: 110, display: "flex", justifyContent: "space-between", fontFamily: mono, fontSize: 26, color: A.ink, letterSpacing: 2 }}>
        <span>REMOTION — PARTE 1</span><span>01 / 07</span>
      </div>
      <div style={{ position: "absolute", left: 110, top: 190, width: 1500, fontFamily: serif, fontSize: 210, lineHeight: 0.95, color: A.ink }}>
        E se uma <span style={{ fontFamily: serifIt, color: A.red }}>pasta vazia</span> virasse um vídeo em 4K?
      </div>
      <div style={{ position: "absolute", left: 110, right: 110, bottom: 110, borderTop: `3px solid ${A.ink}`, paddingTop: 22, display: "flex", justifyContent: "space-between", fontFamily: inter, fontSize: 30, color: A.ink }}>
        <span>Do zero ao MP4. Sem timeline, sem app pago.</span><span style={{ color: A.mute }}>→</span>
      </div>
    </Tile>
    <Tile bg={A.bg}>
      <div style={{ position: "absolute", left: 110, top: 90, fontFamily: mono, fontSize: 26, color: A.mute, letterSpacing: 2 }}>CAPÍTULO</div>
      <div style={{ position: "absolute", left: 100, top: 130, fontFamily: serif, fontSize: 640, lineHeight: 1, color: A.red }}>01</div>
      <div style={{ position: "absolute", left: 860, top: 330, width: 900, fontFamily: serif, fontSize: 130, lineHeight: 1, color: A.ink }}>Instalar o <span style={{ fontFamily: serifIt }}>Node.js</span></div>
      <div style={{ position: "absolute", left: 860, top: 640, background: A.ink, color: A.bg, fontFamily: mono, fontSize: 44, padding: "22px 34px", borderRadius: 6 }}>
        $ node -v <span style={{ color: "#F7A58F" }}>→ v26.14.0</span>
      </div>
    </Tile>
    <Tile bg={A.bg}>
      <div style={{ position: "absolute", left: 110, top: 90, fontFamily: serif, fontSize: 100, color: A.ink }}>Como o fluxo <span style={{ fontFamily: serifIt, color: A.red }}>muda</span></div>
      {[["Voz", "só o áudio"], ["public/", "a pasta"], ["IA", "Whisper + cenas"], ["MP4 4K", "render local"]].map(([t, s], i) => (
        <div key={t} style={{ position: "absolute", left: 110 + i * 440, top: 400, width: 380 }}>
          <div style={{ fontFamily: mono, fontSize: 28, color: A.red }}>0{i + 1}</div>
          <div style={{ borderTop: `3px solid ${A.ink}`, marginTop: 14, paddingTop: 20, fontFamily: serif, fontSize: 110, color: A.ink }}>{t}</div>
          <div style={{ fontFamily: inter, fontSize: 30, color: A.mute, marginTop: 8 }}>{s}</div>
        </div>
      ))}
    </Tile>
    <Tile bg={A.bg}>
      <div style={{ position: "absolute", left: 110, top: 100, width: 420, fontFamily: serif, fontSize: 96, lineHeight: 1, color: A.ink }}>Crie uma <span style={{ fontFamily: serifIt, color: A.red }}>pasta.</span></div>
      <div style={{ position: "absolute", left: 110, top: 520, width: 420, fontFamily: inter, fontSize: 30, lineHeight: 1.4, color: A.mute }}>Fig. 1 — Explorador de Arquivos, em Documentos.</div>
      <Screen scale={0.6} style={{ left: 620, top: 150, transform: "rotate(-1.2deg)", boxShadow: "0 40px 70px rgba(22,20,15,0.28)", border: `10px solid #fff` }} />
    </Tile>
  </Grid>
);

/* ---------- B · Neo-brutal colorido ---------- */
const B = { blue: "#2B3FF0", yellow: "#FFE14D", pink: "#FF7AB6", ink: "#0B0B0F", white: "#FFFFFF" };
const hard = (c = B.ink): React.CSSProperties => ({ border: `6px solid ${c}`, boxShadow: `14px 14px 0 ${c}` });
const BrutalBoard = () => (
  <Grid>
    <Tile bg={B.blue}>
      <div style={{ position: "absolute", left: 100, top: 90, ...hard(), background: B.yellow, fontFamily: grotesk, fontWeight: 700, fontSize: 34, padding: "10px 26px", color: B.ink }}>PARTE 1</div>
      <div style={{ position: "absolute", left: 100, top: 240, width: 1700, fontFamily: black, fontSize: 200, lineHeight: 0.98, color: B.white, textTransform: "uppercase" }}>
        Pasta vazia <span style={{ color: B.yellow }}>→</span> vídeo <span style={{ background: B.pink, color: B.ink, padding: "0 20px" }}>4K</span>
      </div>
      <div style={{ position: "absolute", left: 100, bottom: 100, fontFamily: grotesk, fontWeight: 500, fontSize: 40, color: B.white }}>Sem timeline. Sem mensalidade. Só código.</div>
    </Tile>
    <Tile bg={B.yellow}>
      <div style={{ position: "absolute", left: 100, top: 100, width: 330, height: 330, ...hard(), background: B.pink, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: black, fontSize: 220, color: B.ink }}>01</div>
      <div style={{ position: "absolute", left: 520, top: 120, width: 1300, fontFamily: black, fontSize: 150, lineHeight: 1, color: B.ink, textTransform: "uppercase" }}>Instalar o Node.js</div>
      <div style={{ position: "absolute", left: 520, top: 560, ...hard(), background: B.ink, color: B.yellow, fontFamily: mono, fontSize: 48, padding: "26px 36px" }}>$ node -v</div>
    </Tile>
    <Tile bg={B.blue}>
      <div style={{ position: "absolute", left: 100, top: 80, fontFamily: black, fontSize: 100, color: B.white, textTransform: "uppercase" }}>Como o fluxo muda</div>
      {[["VOZ", B.yellow], ["PUBLIC/", B.white], ["IA", B.pink], ["MP4 4K", B.yellow]].map(([t, c], i) => (
        <div key={t} style={{ position: "absolute", left: 100 + i * 440, top: 400, width: 380, height: 380, ...hard(), background: c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: black, fontSize: 64, color: B.ink, transform: `rotate(${[-2, 1.5, -1, 2][i]}deg)` }}>{t}</div>
      ))}
    </Tile>
    <Tile bg={B.pink}>
      <Screen scale={0.62} style={{ left: 120, top: 160, ...hard(), borderRadius: 6 }} />
      <div style={{ position: "absolute", right: 90, top: 120, ...hard(), background: B.yellow, fontFamily: black, fontSize: 56, padding: "14px 30px", transform: "rotate(3deg)", color: B.ink }}>CRIE A PASTA</div>
    </Tile>
  </Grid>
);

/* ---------- C · Blueprint claro ---------- */
const C = { bg: "#E8EDF1", grid: "#CBD5DD", ink: "#0F2233", orange: "#FF5B1F", mute: "#5B7186" };
const gridBg: React.CSSProperties = { backgroundImage: `linear-gradient(${C.grid} 2px, transparent 2px), linear-gradient(90deg, ${C.grid} 2px, transparent 2px)`, backgroundSize: "80px 80px" };
const Marks = () => (
  <>
    {[[60, 60], [1800, 60], [60, 960], [1800, 960]].map(([x, y]) => (
      <div key={`${x}${y}`} style={{ position: "absolute", left: x, top: y, width: 60, height: 60 }}>
        <div style={{ position: "absolute", left: 29, top: 0, width: 2, height: 60, background: C.ink }} />
        <div style={{ position: "absolute", top: 29, left: 0, height: 2, width: 60, background: C.ink }} />
      </div>
    ))}
  </>
);
const BlueprintBoard = () => (
  <Grid>
    <Tile bg={C.bg}>
      <div style={{ position: "absolute", inset: 0, ...gridBg }} /><Marks />
      <div style={{ position: "absolute", left: 140, top: 150, fontFamily: mono, fontSize: 28, color: C.orange }}>FIG.00 — ESCALA 1:1</div>
      <div style={{ position: "absolute", left: 140, top: 230, width: 1500, fontFamily: grotesk, fontWeight: 700, fontSize: 190, lineHeight: 1, color: C.ink, letterSpacing: -4 }}>
        Uma pasta vazia.<br /><span style={{ color: C.orange }}>Um vídeo em 4K.</span>
      </div>
      <div style={{ position: "absolute", left: 140, bottom: 140, fontFamily: mono, fontSize: 30, color: C.mute }}>remotion / parte 1 / do zero ao mp4</div>
    </Tile>
    <Tile bg={C.bg}>
      <div style={{ position: "absolute", inset: 0, ...gridBg }} /><Marks />
      <div style={{ position: "absolute", left: 140, top: 150, fontFamily: mono, fontSize: 30, color: C.orange }}>PASSO 01</div>
      <div style={{ position: "absolute", left: 140, top: 220, fontFamily: grotesk, fontWeight: 700, fontSize: 170, color: C.ink, letterSpacing: -3 }}>Instalar o Node.js</div>
      <div style={{ position: "absolute", left: 140, top: 520, background: C.ink, color: "#fff", fontFamily: mono, fontSize: 50, padding: "28px 40px", border: `4px solid ${C.ink}`, boxShadow: `0 0 0 8px ${C.bg}, 0 0 0 10px ${C.ink}` }}>
        $ node -v  <span style={{ color: C.orange }}>// v26.14.0</span>
      </div>
    </Tile>
    <Tile bg={C.bg}>
      <div style={{ position: "absolute", inset: 0, ...gridBg }} /><Marks />
      <div style={{ position: "absolute", left: 140, top: 140, fontFamily: grotesk, fontWeight: 700, fontSize: 96, color: C.ink }}>Como o fluxo muda</div>
      {["VOZ", "PUBLIC/", "IA", "MP4 4K"].map((t, i) => (
        <React.Fragment key={t}>
          <div style={{ position: "absolute", left: 140 + i * 430, top: 440, width: 310, height: 260, border: `4px solid ${C.ink}`, background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: grotesk, fontWeight: 700, fontSize: 60, color: C.ink }}>
            <span style={{ fontFamily: mono, fontSize: 26, color: C.orange, marginBottom: 10 }}>0{i + 1}</span>{t}
          </div>
          {i < 3 && <div style={{ position: "absolute", left: 455 + i * 430, top: 568, width: 110, height: 4, background: C.orange }} />}
        </React.Fragment>
      ))}
    </Tile>
    <Tile bg={C.bg}>
      <div style={{ position: "absolute", inset: 0, ...gridBg }} /><Marks />
      <Screen scale={0.6} style={{ left: 240, top: 200, border: `4px solid ${C.ink}`, borderRadius: 0 }} />
      <div style={{ position: "absolute", left: 240, top: 150, fontFamily: mono, fontSize: 26, color: C.orange }}>FIG.02 — EXPLORADOR / DOCUMENTOS</div>
      <div style={{ position: "absolute", left: 240, top: 868, width: 1152, height: 3, background: C.ink }} />
      <div style={{ position: "absolute", left: 640, top: 885, fontFamily: mono, fontSize: 24, color: C.ink }}>← 1152 px →</div>
    </Tile>
  </Grid>
);

const Grid: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "#fff", display: "grid", gridTemplateColumns: "960px 960px", gridTemplateRows: "540px 540px", gap: 0 }}>{children}</AbsoluteFill>
);

export const StyleBoardEditorial = EditorialBoard;
export const StyleBoardBrutal = BrutalBoard;
export const StyleBoardBlueprint = BlueprintBoard;
