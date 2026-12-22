import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/Geist";
import { Cena, DADOS, enter, go, milhar, mix, path, Sobe, useT } from "../estetica/base";

const f = loadFont("normal", { weights: ["500", "600", "800"], subsets: ["latin"] }).fontFamily;
const INK = "#0A0A0C";
const G = "linear-gradient(100deg,#FF5A36 0%,#FF2E7E 45%,#2F7BFF 100%)";
const big: React.CSSProperties = { fontFamily: f, fontWeight: 800, color: INK, letterSpacing: "-0.065em", lineHeight: 0.92, whiteSpace: "nowrap" };
const lab: React.CSSProperties = { fontFamily: f, fontWeight: 600, color: INK, letterSpacing: "-0.03em", whiteSpace: "nowrap" };
const tinta: React.CSSProperties = { background: G, WebkitBackgroundClip: "text", color: "transparent" };
const Em: React.FC<{ x: number; y: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, style, children }) => <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>;

/** Uma tela infinita: nada troca de cena, a camera viaja. [segundo, x, y, zoom, giro] */
export const Cinetico = () => {
  const t = useT();
  const L = 1500, MAX = L * (DADOS.maximo / DADOS.medio), BX = 6000, BY = 2600;
  const corre = go(t, 4.35, 2.3);
  const [cx, cy, z, r] = path(t, [
    [0, 960, 540, 1.0, 0], [0.02, 1000, 480, 1.02, -2], [1.2, 960, 830, 0.98, 2], [3.15, BX + 700, BY, 0.95, 0],
    [7.2, BX + 700, BY + 830, 0.95, 0], [8.5, BX + MAX / 2, BY + 330, 0.185, 0],
  ], 0.75);
  const x = t > 4.3 && t < 7.2 ? mix(BX + 700, BX + MAX - 640, corre) : t >= 7.2 && t < 8.5 ? mix(BX + MAX - 640, BX + 700, go(t, 7.2, 0.75)) : cx;
  const fim = t >= 9.95;
  return (
    <AbsoluteFill style={{ background: "#FFFFFF", overflow: "hidden" }}>
      {!fim && <div style={{ position: "absolute", left: 960, top: 540, transform: `scale(${z}) rotate(${r}deg) translate(${-x}px,${-cy}px)`, transformOrigin: "0 0" }}>
        <Em x={150} y={250} style={{ ...big, fontSize: 370, transform: `translateY(${(1 - enter(t, 0, 0.5)) * 300}px)` }}>Seu limite</Em>
        <Em x={150} y={880} style={{ ...big, ...tinta, fontSize: 310, padding: "0 40px 90px 0", letterSpacing: `${mix(-0.065, -0.01, go(t, 1.9, 1.2))}em`, opacity: mix(1, 0.3, go(t, 2.1, 1.0)), filter: `blur(${mix(0, 8, go(t, 2.2, 0.9))}px)` }}>indo embora</Em>
        <Em x={BX} y={BY - 540} style={{ ...lab, fontSize: 300 }}>Máximo</Em>
        <Em x={BX} y={BY - 130} style={{ width: MAX * Math.max(corre, 0.03), height: 260, borderRadius: 130, background: G, boxShadow: "0 60px 120px -20px rgba(255,46,126,.4)" }} />
        <Em x={BX} y={BY + 290} style={{ ...lab, fontSize: 300 }}>Médio</Em>
        <Em x={BX} y={BY + 700} style={{ width: L * enter(t, 7.45, 0.7), height: 260, borderRadius: 130, background: INK }} />
      </div>}
      <Cena a={4.3} b={8.45}>
        <div style={{ position: "absolute", left: 100, top: 730, ...big, fontSize: 290, opacity: 1 - go(t, 7.0, 0.3) }}>{milhar(mix(0, DADOS.maximo, corre))}</div>
        <Sobe at={7.6} x={100} y={730} style={{ ...big, fontSize: 290 }}>{milhar(DADOS.medio)}</Sobe>
      </Cena>
      <Cena a={8.45} b={9.95}>
        <Sobe at={8.65} x={96} y={50} style={{ ...big, fontSize: 330 }}>6x mais.</Sobe>
        <Sobe at={8.95} x={104} y={790} style={{ ...big, fontSize: 190 }}>Mesmo resultado.</Sobe>
      </Cena>
      <Cena a={9.95} b={99}>
        <Sobe at={9.95} x={80} y={64} style={{ ...big, fontSize: 222 }}>TIRE DO MÁXIMO</Sobe>
        <div style={{ position: "absolute", left: 100, top: 440, width: 1720 * enter(t, 10.0, 0.7), height: 210, borderRadius: 110, background: G, boxShadow: "0 50px 90px -20px rgba(255,46,126,.45)" }} />
        <div style={{ position: "absolute", left: 100, top: 740, width: 264 * enter(t, 10.2, 0.6), height: 210, borderRadius: 110, background: INK }} />
        <Sobe at={10.3} x={410} y={775} style={{ ...lab, fontSize: 124 }}>médio</Sobe>
      </Cena>
    </AbsoluteFill>
  );
};
