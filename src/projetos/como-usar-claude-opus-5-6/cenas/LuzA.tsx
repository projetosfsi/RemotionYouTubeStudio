import React from "react";
import { Barra, big, C, Cena, cod, Etiqueta, lab, Pagina, Painel, Seta, Sobe, Terminal, vidro } from "../../../templates/fabricando/kit";
import { enter, go, mix, useT } from "../../../templates/fabricando/tempo";
import { fala, GUIA, PASTA, SEG } from "../dados";

const cap = (n: string) => `${PASTA}/capturas/${n}.png`;

/** Cronometros na mesma escala de tempo: volta inteira = 3 minutos. */
const Cronometro: React.FC<{ x: number; at: number; dur: number; seg: number; nome: string; texto: string; g: [string, string]; nota: number }> = ({ x, at, dur, seg, nome, texto, g, nota }) => {
  const t = useT(), k = go(t, at, dur);
  const s = seg * k, rotulo = k >= 1 ? texto : s < 60 ? `${Math.round(s)} s` : `${Math.floor(s / 60)}min${String(Math.floor(s % 60)).padStart(2, "0")}`;
  return (
    <Painel at={at - 0.4} x={x} y={150} w={780} h={800} ry={x < 900 ? 6 : -6}>
      <svg width={560} height={560} viewBox="0 0 560 560" style={{ position: "absolute", left: 108, top: 120 }}>
        <defs><linearGradient id={nome} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={g[0]} /><stop offset="1" stopColor={g[1]} /></linearGradient></defs>
        <circle cx={280} cy={280} r={240} fill="none" stroke={C.trilho} strokeWidth={56} />
        <circle cx={280} cy={280} r={240} fill="none" stroke={`url(#${nome})`} strokeWidth={56} strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.max(0.001, s / 180)} 2`} transform="rotate(-90 280 280)" />
      </svg>
      <div style={{ position: "absolute", left: 56, top: 40, ...lab, fontWeight: 600, fontSize: 64 }}>{nome}</div>
      <div style={{ position: "absolute", left: 0, width: "100%", top: 352, textAlign: "center", ...big, fontSize: 98 }}>{rotulo}</div>
      <div style={{ position: "absolute", left: 0, width: "100%", top: 700, textAlign: "center", ...lab, fontWeight: 600, fontSize: 64, opacity: enter(t, nota) }}>5 acertos em 5</div>
    </Painel>
  );
};

const Defeito: React.FC<{ at: number; x: number; titulo: string; children: React.ReactNode }> = ({ at, x, titulo, children }) => (
  <Painel at={at} x={x} y={330} w={560} h={560} ry={-5}>
    <div style={{ padding: "44px 46px" }}><div style={{ ...big, fontSize: 68, height: 160 }}>{titulo}</div>{children}</div>
  </Painel>
);

export const LuzA = () => {
  const t = useT();
  const guia = fala("eu peguei o guia"), rodei = fala("e rodei a mesma"), cinco = fala("5 ajustes");
  const tarefa = fala("a tarefa era simples"), medio = fala("no esforco medio"), maximo = fala("no maximo levou"), nota = fala("5 acertos");
  const so = fala("so que isso"), niveis = fala("e tem um detalhe"), cc = fala("no claude code digite"), app = fala("no aplicativo ou"), planos = fala("ah e se o"), aj2 = fala("ta voce colocou");
  const comeca = fala("comecar no medio"), clica = fala("clique no nome"), escolhe = fala("e escolha o esforco");
  return (
    <>
      <Cena a={guia - 0.02} b={rodei}>
        <Pagina at={guia} ate={cinco - 0.55} x={330} y={110} w={1260} src={cap("guia-topo")} iw={1600} crop={[480, 120, 800, 480]} url="claude.dev" marcas={[{ at: fala("que a propria", guia), r: [[543, 272, 691, 55]] }]} />
        <Sobe at={cinco - 0.25} x={120} y={150} style={{ ...big, fontSize: 260 }}>5 ajustes</Sobe>
        {[0, 1, 2, 3, 4].map((i) => (
          <Painel key={i} at={cinco - 0.2 + i * 0.12} x={120 + i * 342} y={520} w={312} h={390} ry={-8}><div style={{ ...big, fontSize: 240, color: C.azul, textAlign: "center", marginTop: 62 }}>{i + 1}</div></Painel>
        ))}
      </Cena>
      <Cena a={rodei} b={fala("e teve um ajuste") + 0.25}>
        <Terminal at={rodei} x={100} y={190} w={1010} h={700} fs={50} ry={6} titulo="PowerShell" linhas={[
          { at: rodei + 0.3, txt: "claude -p --effort max", cmd: true },
          { at: rodei + 1.9, txt: "Corrigi os três problemas em gastos.py, sem mudar o nome das funções." },
          { at: rodei + 2.7, txt: "Conferência: 5 de 5", cor: C.azul },
        ]} />
        <Sobe at={fala("25 vezes")} x={1220} y={190} style={{ ...big, fontSize: 250 }}>{Math.round(mix(1, 25, go(t, fala("25 vezes"), 1.3)))}x</Sobe>
        <Sobe at={fala("a mesma tarefa", rodei)} x={1228} y={460} style={{ ...lab, fontSize: 68 }}>a mesma tarefa</Sobe>
        {Array.from({ length: 25 }, (_, i) => <div key={i} style={{ position: "absolute", left: 1230 + (i % 5) * 106, top: 590 + Math.floor(i / 5) * 72, width: 56, height: 56, borderRadius: 56, background: C.gAzul, scale: String(enter(t, fala("25 vezes") + i * 0.05, 0.35)) }} />)}
      </Cena>

      <Cena a={tarefa - 0.1} b={medio - 0.1}>
        <Sobe at={tarefa} x={110} y={110} style={{ ...big, fontSize: 130 }}>Uma tarefa simples</Sobe>
        <Terminal at={fala("um programa de")} ate={fala("somava errado") - 0.3} x={110} y={330} w={1700} h={590} fs={52} ry={-4} titulo="gastos.py" linhas={[
          { at: fala("um programa de") + 0.3, txt: "def ler_valor(texto):" }, { at: fala("um programa de") + 0.6, txt: "def remover_repetidos(gastos):" }, { at: fala("um programa de") + 0.9, txt: "def total_por_loja(gastos):" },
          { at: fala("com tres defeitos"), txt: "# 3 defeitos", cor: C.rosa },
        ]} />
        <Defeito at={fala("somava errado")} x={100} titulo="Soma errada">
          <div style={{ ...cod, fontSize: 56 }}>R$ 1.234</div><div style={{ ...lab, fontSize: 48, margin: "18px 0" }}>o programa lia</div><div style={{ ...big, fontSize: 92, color: C.rosa }}>1,234</div>
        </Defeito>
        <Defeito at={fala("mostrava as lojas")} x={680} titulo="Ordem trocada">
          {[["Loja A", 0.45], ["Loja B", 0.95]].map(([n, k], i) => <div key={n} style={{ position: "relative", height: 142 }}><div style={{ ...lab, fontSize: 48 }}>{n}</div><Barra x={0} y={66} w={460} h={48} k={(k as number) * enter(t, fala("mostrava as lojas") + 0.5 + i * 0.2)} g={C.gRosa} trilho={false} /></div>)}
        </Defeito>
        <Defeito at={fala("e travava")} x={1260} titulo="Travava">
          <div style={{ ...big, fontSize: 108, color: C.rosa }}>30 mil</div><div style={{ ...lab, fontSize: 48, margin: "8px 0 34px" }}>gastos</div>
          <div style={{ position: "relative" }}><Barra x={0} y={0} w={460} h={48} k={0.28 * go(t, fala("e travava") + 0.4, 0.6)} g={C.gRosa} /></div>
        </Defeito>
      </Cena>

      <Cena a={medio - 0.1} b={so - 0.05}>
        <Cronometro x={140} at={medio + 0.4} dur={1.5} seg={SEG.medio} nome="Médio" texto="25 s" g={["#39B8FF", "#1557FF"]} nota={nota} />
        <Cronometro x={1000} at={maximo + 0.3} dur={2.6} seg={SEG.maximo} nome="Máximo" texto="2min52" g={["#FF7A59", "#FF2E7E"]} nota={nota + 0.15} />
      </Cena>

      <Cena a={so - 0.05} b={cc - 0.05}>
        <Etiqueta at={fala("o guia oficial manda")} n="1">Tire do máximo</Etiqueta>
        <Pagina at={so} ate={niveis - 0.3} x={110} y={215} w={1500} src={cap("guia-medio")} iw={1600} crop={[535, 385, 1000, 245]} url={GUIA} marcas={[{ at: comeca, r: [[551, 399, 709, 42]] }]} ry={6} />
        <Sobe at={comeca} ate={niveis - 0.3} x={110} y={715} style={{ ...big, fontSize: 160, color: C.azul }}>Comece no médio</Sobe>
        <Sobe at={fala("ja e o padrao")} ate={niveis - 0.3} x={118} y={905} style={{ ...lab, fontSize: 76 }}>Já é o padrão</Sobe>
        <Sobe at={niveis} x={110} y={220} style={{ ...big, fontSize: 130 }}>O nome é igual, o nível não</Sobe>
        {[["Opus 5.5", 90], ["Opus 5.6", 1040]].map(([n, x], j) => (
          <Painel key={n} at={fala("os niveis nao") + j * 0.35} x={x as number} y={420} w={790} h={390} ry={j ? -6 : 6}>
            <div style={{ padding: "36px 50px", ...lab, fontWeight: 600, fontSize: 64 }}>{n}</div>
            {["baixo", "médio", "alto"].map((v, i) => <div key={v} style={{ position: "absolute", left: 45 + i * 238, top: 170, width: 220, height: 130, borderRadius: 30, background: C.trilho, display: "flex", alignItems: "center", justifyContent: "center", ...lab, fontWeight: 600, fontSize: 56 }}>{v}</div>)}
          </Painel>
        ))}
        <Sobe at={fala("os niveis nao") + 0.8} x={897} y={530} style={{ ...big, fontSize: 170, color: C.rosa }}>≠</Sobe>
        <Sobe at={fala("precisa testar de novo")} x={110} y={880} style={{ ...big, fontSize: 104, color: C.azul }}>Teste de novo</Sobe>
      </Cena>

      <Cena a={cc - 0.05} b={app - 0.05}>
        <Etiqueta at={0} n="1">Tire do máximo</Etiqueta>
        <Terminal at={cc} x={150} y={240} w={1620} h={640} fs={62} ry={-5} linhas={[
          { at: cc + 1.6, txt: "/effort medium", cmd: true },
          { at: cc + 3.5, txt: "Set effort level to medium", cor: "#4B5B70" },
          { at: fala("para conferir") + 0.6, txt: "/effort status", cmd: true },
          { at: fala("para conferir") + 2.2, txt: "Effort level: auto (currently medium)", cor: "#4B5B70" },
        ]} />
      </Cena>

      <Cena a={app - 0.05} b={planos - 0.05}>
        <Etiqueta at={0} n="1">Tire do máximo</Etiqueta>
        <Sobe at={app} x={1240} y={78} style={{ ...lab, fontSize: 40, opacity: 0.7 }}>Tela ilustrativa do aplicativo</Sobe>
        <Painel at={app} x={130} y={640} w={1660} h={330} ry={0} rx={0} r={52}>
          <div style={{ ...lab, fontSize: 60, padding: "44px 56px", opacity: 0.5 }}>Escreva sua mensagem</div>
          <div style={{ position: "absolute", right: 170, bottom: 38, height: 96, borderRadius: 48, padding: "0 40px", background: t > clica ? "rgba(21,87,255,.14)" : "rgba(14,27,44,.06)", display: "flex", alignItems: "center", ...lab, fontWeight: 600, fontSize: 54 }}>Opus 5.6 · {t > escolhe + 1.35 ? "Médio" : "Máximo"}</div>
          <div style={{ position: "absolute", right: 44, bottom: 38, width: 96, height: 96, borderRadius: 96, background: C.gAzul, ...big, color: "#fff", fontSize: 64, display: "flex", alignItems: "center", justifyContent: "center" }}>↑</div>
        </Painel>
        {t > clica + 0.75 && <div style={{ position: "absolute", left: 1010, top: 330, width: 600, height: 280, borderRadius: 40, ...vidro, opacity: enter(t, clica + 0.75, 0.3), padding: 26 }}>
          <div style={{ ...lab, fontSize: 56, padding: "22px 30px" }}>Opus 5.6 ✓</div>
          <div style={{ ...lab, fontWeight: 600, fontSize: 56, padding: "22px 30px", borderRadius: 26, background: "rgba(21,87,255,.14)", display: "flex", justifyContent: "space-between" }}><span>Esforço</span><span>›</span></div>
        </div>}
        {t > escolhe + 0.1 && <div style={{ position: "absolute", left: 400, top: 170, width: 580, height: 450, borderRadius: 40, ...vidro, opacity: enter(t, escolhe + 0.1, 0.3), padding: 26 }}>
          {["Baixo", "Médio", "Alto", "Máximo"].map((v) => <div key={v} style={{ ...lab, fontWeight: v === "Médio" ? 600 : 500, fontSize: 54, height: 98, boxSizing: "border-box", padding: "16px 30px", borderRadius: 26, background: v === "Médio" && t > escolhe + 0.9 ? "rgba(21,87,255,.14)" : "none", display: "flex", justifyContent: "space-between" }}><span>{v}</span>{v === "Médio" && <span style={{ color: C.azul }}>Padrão</span>}</div>)}
        </div>}
        <Seta pts={[[app + 0.5, 800, 900], [clica, 1400, 890], [escolhe - 0.6, 1290, 520], [escolhe + 0.55, 620, 350]]} clique={[clica + 0.7, escolhe + 0.08, escolhe + 1.25]} />
      </Cena>

      <Cena a={planos - 0.05} b={aj2 - 0.05}>
        <Sobe at={planos} x={110} y={130} style={{ ...big, fontSize: 130 }}>Não achou o Opus?</Sobe>
        <Painel at={fala("ele faz parte", planos)} x={110} y={390} w={820} h={480} ry={6}><div style={{ padding: 60 }}><div style={{ ...lab, fontSize: 64 }}>Planos pagos</div><div style={{ ...big, fontSize: 150, color: C.azul, marginTop: 60 }}>Opus 5.6</div></div></Painel>
        <Painel at={fala("no gratuito", planos) - 0.1} x={990} y={390} w={820} h={480} ry={-6}><div style={{ padding: 60 }}><div style={{ ...lab, fontSize: 64 }}>Gratuito</div><div style={{ ...big, fontSize: 132, marginTop: 72, opacity: enter(t, fala("sonnet 5.6", planos) - 0.2) }}>Sonnet 5.6</div></div></Painel>
      </Cena>
    </>
  );
};
