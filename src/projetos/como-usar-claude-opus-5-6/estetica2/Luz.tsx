import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/Geist";
import { Cena, DADOS, enter, go, milhar, mix, Sobe, useT } from "../estetica/base";

const f = loadFont("normal", { weights: ["500", "600"], subsets: ["latin"] }).fontFamily;
const INK = "#0E1B2C";
const big: React.CSSProperties = { fontFamily: f, fontWeight: 600, color: INK, letterSpacing: "-0.055em", lineHeight: 1 };
const lab: React.CSSProperties = { fontFamily: f, fontWeight: 500, color: INK, letterSpacing: "-0.02em", lineHeight: 1.1 };
const QUENTE = "linear-gradient(90deg,#FF7A59,#FF3F86)";
const FRIO = "linear-gradient(90deg,#39B8FF,#1E7BFF)";
const vidro: React.CSSProperties = {
  background: "linear-gradient(135deg,rgba(255,255,255,.72),rgba(255,255,255,.34))", backdropFilter: "blur(36px) saturate(1.5)",
  border: "2px solid rgba(255,255,255,.9)", boxShadow: "0 60px 110px -30px rgba(30,70,130,.34), inset 0 2px 0 #fff", borderRadius: 56,
};
/** Luz viva atras de tudo: manchas de cor que se movem devagar. */
const Aurora = () => {
  const t = useT();
  const m = ([["#7CC9FF", 300, 200, 1100, 0.31], ["#FF9E82", 1500, 850, 1000, 0.27], ["#FFB0D2", 1050, 250, 800, 0.4], ["#A9F0E0", 350, 950, 900, 0.35]] as const);
  return <AbsoluteFill style={{ background: "#F3F8FD" }}>{m.map(([c, x, y, d, v], i) => (
    <div key={c} style={{ position: "absolute", left: x - d / 2 + Math.sin(t * v + i * 2) * 190, top: y - d / 2 + Math.cos(t * v * 1.2 + i) * 130, width: d, height: d, background: `radial-gradient(circle,${c} 0%,transparent 66%)`, opacity: 0.85 }} />
  ))}</AbsoluteFill>;
};
export const Luz = () => {
  const t = useT();
  const resta = mix(1, 0.13, go(t, 1.35, 1.7));
  const cresce = go(t, 4.4, 1.7);
  return (
    <AbsoluteFill>
      <Aurora />
      <Cena a={0} b={3.2}>
        <AbsoluteFill style={{ perspective: 1900 }}>
          <div style={{ position: "absolute", left: 210, top: 210, width: 1500, height: 660, padding: 90, boxSizing: "border-box", ...vidro,
            transform: `translateY(${(1 - enter(t, 0, 0.9)) * 220}px) translateZ(${mix(-260, 90, t / 3.2)}px) rotateX(${mix(18, 5, enter(t, 0, 2.6))}deg) rotateY(${mix(-26, -9, enter(t, 0, 3))}deg)` }}>
            <div style={{ ...big, fontSize: 176 }}>Seu limite</div>
            <div style={{ ...big, fontSize: 176, opacity: enter(t, 1.35), color: "#E5286F" }}>indo embora</div>
            <div style={{ marginTop: 56, height: 72, borderRadius: 72, background: "rgba(14,27,44,.09)" }}>
              <div style={{ height: 72, width: `${resta * 100}%`, borderRadius: 72, background: QUENTE, boxShadow: "0 18px 50px rgba(255,63,134,.55), inset 0 6px 8px rgba(255,255,255,.55)" }} />
            </div>
          </div>
        </AbsoluteFill>
      </Cena>
      <Cena a={3.2} b={9.95}>
        <div style={{ position: "absolute", inset: 0, opacity: 1 - go(t, 5.1, 0.3) }}>
          <Sobe at={3.3} x={130} y={330} style={{ ...big, fontSize: 220 }}>Opus 5.6</Sobe>
          <Sobe at={4.2} x={140} y={590} style={{ ...lab, fontSize: 92 }}>no máximo</Sobe>
        </div>
        <Sobe at={5.4} x={120} y={150} style={{ ...big, fontSize: 470 }}>6x</Sobe>
        <Sobe at={6.4} x={140} y={640} style={{ ...lab, fontSize: 92 }}>mais tokens</Sobe>
        <Sobe at={8.95} x={140} y={800} style={{ ...lab, fontSize: 72, fontWeight: 600 }}>Mesmo resultado</Sobe>
        <AbsoluteFill style={{ perspective: 1900 }}>
          {[{ x: 890, n: "Médio", v: DADOS.medio, a: 7.3, k: enter(t, 7.35, 0.7) * 0.153, c: FRIO }, { x: 1370, n: "Máximo", v: DADOS.maximo, a: 3.6, k: cresce, c: QUENTE }].map((b) => (
            <div key={b.n} style={{ position: "absolute", left: b.x, top: 90, width: 410, height: 900, ...vidro, overflow: "hidden", opacity: enter(t, b.a),
              transform: `translateY(${(1 - enter(t, b.a, 0.8)) * 260}px) rotateY(${mix(-24, -10, enter(t, b.a, 3))}deg) rotateX(4deg)` }}>
              <div style={{ position: "absolute", left: 18, right: 18, bottom: 18, height: 864 * b.k, borderRadius: 42, background: b.c.replace("90deg", "0deg"), boxShadow: "inset 0 10px 16px rgba(255,255,255,.5)" }} />
              <div style={{ position: "absolute", left: 48, top: 56, ...lab, fontSize: 64, color: INK }}>{b.n}</div>
              <div style={{ position: "absolute", left: 46, top: 134, ...big, fontSize: 112, color: INK }}>{milhar(b.v * (b.n === "Máximo" ? go(t, 4.4, 1.7) : 1))}</div>
              <div style={{ position: "absolute", left: 46, bottom: b.n === "Máximo" ? 60 : 190, ...lab, fontWeight: 600, fontSize: 72, color: INK, opacity: enter(t, 9.0) }}>5 de 5 ✓</div>
            </div>
          ))}
        </AbsoluteFill>
      </Cena>
      <Cena a={9.95} b={99}>
        <Sobe at={9.95} x={84} y={56} style={{ ...big, fontSize: 226 }}>TIRE DO MÁXIMO</Sobe>
        <AbsoluteFill style={{ perspective: 1900 }}>
          <div style={{ position: "absolute", left: 180, top: 450, width: 1560, height: 440, ...vidro, borderRadius: 220, transform: `rotateX(${mix(40, 14, enter(t, 10, 0.9))}deg) rotateY(-10deg)` }}>
            <div style={{ position: "absolute", left: 50, top: 50, width: mix(1460, 760, go(t, 10.3, 0.9)), height: 336, borderRadius: 200, background: QUENTE, boxShadow: "0 30px 80px rgba(255,63,134,.5), inset 0 14px 20px rgba(255,255,255,.5)" }}>
              <div style={{ position: "absolute", right: 24, top: 24, width: 288, height: 288, borderRadius: 200, background: "linear-gradient(145deg,#fff,#E6EDF6)", boxShadow: "0 26px 50px rgba(120,10,60,.4)" }} />
            </div>
          </div>
        </AbsoluteFill>
      </Cena>
    </AbsoluteFill>
  );
};
