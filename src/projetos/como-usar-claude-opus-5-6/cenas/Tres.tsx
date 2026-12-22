import React from "react";
import { big, C, Cena, lab, Sobe } from "../../../templates/fabricando/kit";
import { enter, go, milhar, mix, useT } from "../../../templates/fabricando/tempo";
import { AZUL3, bloco, Bola, Bolas, orbita, Palco, ROSA3 } from "../../../templates/fabricando/tres";
import { fala, TOK } from "../dados";

const cai = (t: number, a: number) => Math.min(1, Math.max(0, (t - a) / 0.45)) ** 2;
const MAX = bloco(125), MED = bloco(19), CEM = bloco(100);

/** 0:00 - o limite desmorona. */
const Limite = () => {
  const t = useT(), a = mix(0.95, 0.35, t / 3.2);
  const b = MAX.map(([x, y, z], i) => {
    const q = i < 19 ? 0 : Math.max(0, t - 1.35 - (124 - i) * 0.0115), r = Math.hypot(x, z) + 0.6;
    return [x + (Math.abs(x / r) * 5 + 2.5) * q, Math.max(0.47, y + 0.47 + q * 3.2 - q * q * 8), z + (z / r) * q * 7, 1] as Bola;
  });
  return <Palco cam={[Math.sin(a) * 14 - 2, mix(8, 5.5, t / 3.2), Math.cos(a) * 14]} olha={[-4.7, 2.3, 0]}><Bolas b={b} cor={AZUL3} /></Palco>;
};
/** 0:03 - cada esfera vale 100 tokens: 125 no maximo, 19 no medio. */
const Compara: React.FC<{ a: number; b: number; cair?: boolean }> = ({ a, b, cair }) => {
  const t = useT(), g = mix(-0.32, 0.28, (t - a) / (b - a));
  const mx = MAX.map(([x, y, z], i) => { const k = cair ? cai(t, a + 0.3 + i * 0.015) : enter(t, a + i * 0.003, 0.4); return [x + 4.6, y + 0.47 + (cair ? (1 - k) * 12 : 0), z, k > 0 ? (cair ? 1 : k) : 1e-4] as Bola; });
  const md = MED.map(([x, y, z], i) => { const k = cair ? cai(t, 7.2 + i * 0.03) : enter(t, a + i * 0.01, 0.4); return [x - 2.6, y + 0.47 + (cair ? (1 - k) * 4 : 0), z, k > 0 ? (cair ? enter(t, 7.2 + i * 0.03, 0.2) : k) : 1e-4] as Bola; });
  return <Palco cam={orbita(g, 18, 7.4)} olha={[-0.6, 1.35, 0]}><Bolas b={mx} cor={ROSA3} /><Bolas b={md} cor={AZUL3} /></Palco>;
};
/** 2:20 - 18 de cada 100 esferas saem. */
const Menos18: React.FC<{ a: number }> = ({ a }) => {
  const t = useT(), sai = fala("18 menos tokens", a);
  const ficam: Bola[] = [], vao: Bola[] = [];
  CEM.forEach(([x, y, z], i) => {
    const k = enter(t, a + i * 0.003, 0.4);
    if (i < 82) { ficam.push([x + 3.4, y + 0.47, z, k]); return; }
    const q = Math.max(0, t - sai - (99 - i) * 0.045);
    vao.push([x + 3.4 + q * q * 5, y + 0.47 + q * 2.4, z + q * (z * 0.7), k]);
  });
  return <Palco cam={orbita(mix(-0.5, 0.1, (t - a) / 7.2), 17, 7.5)} olha={[-0.4, 1.8, 0]}><Bolas b={ficam} cor={AZUL3} /><Bolas b={vao} cor={ROSA3} /></Palco>;
};

const disco = (r: number, y: number, giro: number): Bola[] => {
  const o: Bola[] = [];
  for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) {
    const x = i * 0.95 + (j % 2 ? 0.47 : 0), z = j * 0.83;
    if (Math.hypot(x, z) <= r) o.push([x * Math.cos(giro) - z * Math.sin(giro), y, x * Math.sin(giro) + z * Math.cos(giro), 1]);
  }
  return o;
};
const PONTA = [disco(1.6, 0.45, 0), disco(1.0, 1.25, 0.6), disco(0.3, 2.05, 0)].flat();
const BASE = [3.1, 3.8, 4.1, 3.8, 3.1, 2.1, 1.0].flatMap((r, i) => disco(r, -0.55 - i * 0.8, i * 0.7));
/** 3:24 - iceberg: ilustracao, sem numero na tela. */
const Iceberg: React.FC<{ a: number }> = ({ a }) => {
  const t = useT(), k = go(t, fala("a maior parte do trabalho", a) - 0.2, 1.8);
  return (
    <Palco chao={false} cam={orbita(mix(0.5, -0.15, (t - a) / 10.7), mix(11, 21, k), mix(3.4, -0.05, k))} olha={[mix(-1.8, -2.6, k), mix(1.0, -1.9, k), 0]}>
      <Bolas b={PONTA} cor={AZUL3} /><Bolas b={BASE} cor={ROSA3} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}><planeGeometry args={[400, 400]} /><meshBasicMaterial color="#59B9FF" transparent opacity={0.42} depthWrite={false} /></mesh>
    </Palco>
  );
};
const REDE = (() => { const o: number[][] = []; for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) for (let z = -4; z <= 4; z++) if ((x + y + z) % 2 === 0) o.push([x * 0.66, y * 0.66, z * 0.66]); return o.sort((p, q) => Math.hypot(...p) - Math.hypot(...q)).slice(0, 230); })();
/** 3:51 - a conversa vira bola de neve: ilustracao, sem numero na tela. */
const Neve: React.FC<{ a: number; b: number }> = ({ a, b }) => {
  const t = useT(), p = (t - a) / (b - a), n = mix(1, 230, Math.min(1, p * 1.05) ** 2.2);
  const r = 0.47 + 0.47 * Math.cbrt(n) * 0.95, x = mix(-7.5, 3.6, p), g = -(x + 7.5) / 1.6;
  const bolas = REDE.map(([u, v, w], i) => [x + u * Math.cos(g) - v * Math.sin(g), r + u * Math.sin(g) + v * Math.cos(g), w, Math.min(1, Math.max(1e-4, (n - i) / 3))] as Bola);
  return <Palco cam={[mix(-3, 1, p), 5.2, 17]} olha={[-1, 2.9, 0]}><Bolas b={bolas} cor={ROSA3} /></Palco>;
};

export const CenasTres = () => {
  const t = useT();
  const s18 = fala("no meu teste deu"), ice = fala("e que o texto"), neve = fala("no vai e volta"), volta = fala("por que o maximo"), fimVolta = fala("e eu preciso ser justo");
  const c = go(t, 3.7, 1.9);
  return (
    <>
      <Cena a={0} b={3.2}><Limite />
        <Sobe at={-0.35} x={110} y={330} style={{ ...big, fontSize: 152 }}>Seu limite</Sobe>
        <Sobe at={1.35} x={110} y={500} style={{ ...big, fontSize: 152, color: C.rosa }}>indo embora</Sobe>
      </Cena>
      <Cena a={3.2} b={9.97}><Compara a={3.2} b={9.97} cair />
        <Sobe at={3.3} ate={5.1} x={104} y={90} style={{ ...big, fontSize: 200 }}>Opus 5.6</Sobe>
        <Sobe at={5.4} x={100} y={70} style={{ ...big, fontSize: 270 }}>6x mais</Sobe>
        <Sobe at={8.95} x={112} y={350} style={{ ...lab, fontSize: 80 }}>Mesmo resultado</Sobe>
        <Sobe at={4.2} x={1330} y={846} style={{ ...lab, fontSize: 60 }}>Máximo</Sobe>
        <Sobe at={4.4} x={1326} y={914} style={{ ...big, fontSize: 116, color: C.rosa }}>{milhar(TOK.maximo * c)}</Sobe>
        <Sobe at={7.3} x={480} y={846} style={{ ...lab, fontSize: 60 }}>Médio</Sobe>
        <Sobe at={7.4} x={476} y={914} style={{ ...big, fontSize: 116, color: C.azul }}>{milhar(TOK.medio)}</Sobe>
      </Cena>
      <Cena a={s18} b={fala("se voce usa o")}><Menos18 a={s18} />
        <Sobe at={fala("18 menos", s18)} x={100} y={150} style={{ ...big, fontSize: 320, color: C.azul }}>−18%</Sobe>
        <Sobe at={fala("menos tokens", s18)} x={112} y={500} style={{ ...big, fontSize: 110 }}>de tokens</Sobe>
        <Sobe at={fala("menos tokens", s18) + 0.5} x={112} y={660} style={{ ...lab, fontSize: 72 }}>{`${milhar(TOK.medio)} → ${milhar(TOK.frase)}`}</Sobe>
        <Sobe at={fala("continuou acertando", s18)} x={112} y={820} style={{ ...lab, fontWeight: 600, fontSize: 72 }}>Acertos: 5 de 5</Sobe>
      </Cena>
      <Cena a={ice} b={fala("a documentacao diz", ice)}><div style={{ position: "absolute", left: 0, right: 0, top: 374, bottom: 0, borderTop: "5px solid rgba(60,160,255,.8)", background: "linear-gradient(180deg,rgba(89,185,255,.42),rgba(89,185,255,.12))", opacity: go(t, fala("a maior parte", ice) + 1.4, 0.4) }} /><Iceberg a={ice} />
        <Sobe at={fala("e so a ponta", ice)} ate={fala("a maior parte", ice) - 0.3} x={110} y={330} style={{ ...big, fontSize: 170, color: C.azul }}>A resposta</Sobe>
        <Sobe at={fala("e so a ponta", ice) + 0.4} ate={fala("a maior parte", ice) - 0.3} x={116} y={530} style={{ ...lab, fontSize: 84 }}>é só a ponta</Sobe>
        {["pensar", "ler arquivo", "editar", "testar"].map((p, i) => <Sobe key={p} at={fala(p, ice + 5)} x={110} y={525 + i * 126} style={{ ...big, fontSize: 116, color: C.rosa }}>{p[0].toUpperCase() + p.slice(1)}</Sobe>)}
        <Sobe at={fala("a maior parte", ice) + 0.4} x={114} y={410} style={{ ...lab, fontSize: 72 }}>O gasto escondido</Sobe>
      </Cena>
      <Cena a={neve} b={fala("o guia recomenda o contrario")}><Neve a={neve} b={fala("o guia recomenda o contrario")} />
        <Sobe at={neve + 0.05} x={110} y={90} style={{ ...big, fontSize: 146 }}>No vai e volta</Sobe>
        <Sobe at={fala("cada mensagem", neve)} x={116} y={270} style={{ ...lab, fontSize: 68 }}>Cada mensagem carrega</Sobe>
        <Sobe at={fala("cada mensagem", neve) + 0.9} x={116} y={352} style={{ ...lab, fontSize: 68 }}>a conversa junto</Sobe>
      </Cena>
      <Cena a={fala("e e ai que")} b={fimVolta}><Compara a={fala("e e ai que")} b={fimVolta} />
        <Sobe at={fala("e e ai que") + 0.3} ate={volta - 0.3} x={104} y={80} style={{ ...big, fontSize: 150 }}>A pergunta</Sobe>
        <Sobe at={fala("e e ai que") + 0.6} ate={volta - 0.3} x={104} y={230} style={{ ...big, fontSize: 150 }}>do começo</Sobe>
        <Sobe at={volta} ate={fala("porque a tarefa") - 0.3} x={104} y={80} style={{ ...big, fontSize: 150 }}>Gastou tanto</Sobe>
        <Sobe at={volta + 0.25} ate={fala("porque a tarefa") - 0.3} x={104} y={230} style={{ ...big, fontSize: 150, color: C.rosa }}>por quê?</Sobe>
        <Sobe at={fala("porque a tarefa")} x={104} y={80} style={{ ...big, fontSize: 150 }}>A tarefa</Sobe>
        <Sobe at={fala("porque a tarefa") + 0.25} x={104} y={230} style={{ ...big, fontSize: 150 }}>não precisava</Sobe>
        <Sobe at={fala("ja tinha acertado")} x={112} y={410} style={{ ...lab, fontSize: 62 }}>O médio já tinha acertado tudo</Sobe>
        <Sobe at={volta + 0.6} x={1330} y={880} style={{ ...big, fontSize: 96, color: C.rosa }}>Máximo</Sobe>
        <Sobe at={volta + 0.6} x={480} y={880} style={{ ...big, fontSize: 96, color: C.azul }}>Médio</Sobe>
      </Cena>
    </>
  );
};
