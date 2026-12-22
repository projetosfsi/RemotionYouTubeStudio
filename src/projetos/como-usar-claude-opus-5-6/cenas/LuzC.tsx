import React from "react";
import { big, C, Cena, Etiqueta, lab, Pagina, Painel, Sobe, Terminal } from "../../../templates/fabricando/kit";
import { enter, go, mix, useT } from "../../../templates/fabricando/tempo";
import { fala, GUIA, PASTA } from "../dados";

const cap = (n: string) => `${PASTA}/capturas/${n}.png`;

/** Tela de exemplo com um botao torto; `circulo` desenha a marcacao do print. */
const TelaTorta: React.FC<{ at: number; circulo: number }> = ({ at, circulo }) => {
  const t = useT();
  return (
    <Painel at={at} x={960} y={200} w={850} h={700} ry={-6} style={{ background: "#fff" }}>
      <div style={{ padding: 60 }}>
        <div style={{ ...big, fontSize: 80 }}>Meus gastos</div>
        {[1, 0.8, 0.9].map((k, i) => <div key={i} style={{ height: 40, width: 700 * k, borderRadius: 40, background: C.trilho, marginTop: 36 }} />)}
        <div style={{ position: "absolute", left: 240, top: 500, width: 340, height: 110, borderRadius: 30, background: C.gAzul, rotate: "-9deg", ...lab, fontWeight: 600, color: "#fff", fontSize: 58, display: "flex", alignItems: "center", justifyContent: "center" }}>Salvar</div>
        <svg style={{ position: "absolute", left: 150, top: 420 }} width={520} height={270}><ellipse cx={260} cy={135} rx={240} ry={118} fill="none" stroke="#FF2E7E" strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - go(t, circulo, 0.7)} opacity={t > circulo + 0.03 ? 1 : 0} transform="rotate(-4 260 135)" /></svg>
      </div>
    </Painel>
  );
};
const Rascunho: React.FC<{ at: number }> = ({ at }) => {
  const t = useT(), k = go(t, at + 0.3, 1.6);
  const p = ["M60 70 Q300 58 640 72 Q652 260 638 470 Q350 482 62 468 Q50 260 60 70", "M110 140 Q230 130 360 142", "M112 215 Q330 205 580 218", "M112 280 Q300 272 520 283", "M230 350 Q350 340 470 352 Q474 395 468 424 Q350 432 232 422 Q226 390 230 350"];
  return <Painel at={at} x={150} y={230} w={760} h={620} ry={7} style={{ background: "#FFFDF6" }}><svg width={700} height={540} style={{ position: "absolute", left: 28, top: 34 }}>{p.map((d) => <path key={d} d={d} fill="none" stroke={C.ink} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />)}</svg></Painel>;
};

export const LuzC = () => {
  const t = useT();
  const aj3 = fala("o guia recomenda o contrario"), ruim = fala("em vez de arrumar"), corrija = fala("corrija a soma"), nome = fala("nao mude o nome"), confira = fala("e confira rodando"), tres = fala("o que fazer o"), medi = fala("esse aqui eu"), aj4 = fala("mas tem coisa");
  const sabe = fala("sabe quando"), mande = fala("mande um print"), le = fala("a anthropic diz"), foto = fala("vale ate foto"), app = fala("e isso funciona no"), arm = fala("so que trabalho"), aj5 = fala("por isso o quinto"), peca = fala("pecam a segunda"), avise = fala("e avise no"), volta = fala("e e ai que");
  const justo = fala("e eu preciso ser justo"), prova = fala("ele nao prova"), dif = fala("num problema dificil"), regra = fala("a regra que eu"), fim = fala("faca assim"), conte = fala("e me conte");
  const partes = [[corrija, "Corrija a soma", "O que fazer", fala("o que fazer", tres)], [nome, "Não mude o nome das funções", "O que não mexer", fala("o que nao mexer", tres)], [confira, "Confira rodando os testes", "Como saber que terminou", fala("como saber", tres)]] as const;
  const giro = (t - arm) * 95;
  return (
    <>
      <Cena a={aj3} b={ruim - 0.05}>
        <Etiqueta at={aj3 + 0.2} n="3">Entregue a tarefa inteira</Etiqueta>
        <Pagina at={aj3} x={110} y={205} w={1500} src={cap("guia-print")} iw={1600} crop={[545, 175, 985, 180]} url={GUIA} marcas={[{ at: fala("de o trabalho completo"), r: [[1412, 187, 82, 42], [594, 245, 846, 42], [594, 303, 184, 42]] }]} ry={5} />
        <Sobe at={fala("de o trabalho completo")} x={110} y={620} style={{ ...big, fontSize: 160 }}>Trabalho completo</Sobe>
        <Sobe at={fala("e um jeito")} x={110} y={810} style={{ ...big, fontSize: 130, color: C.azul }}>+ um jeito de conferir</Sobe>
      </Cena>
      <Cena a={ruim - 0.05} b={medi - 0.05}>
        <Etiqueta at={0} n="3">Entregue a tarefa inteira</Etiqueta>
        <Painel at={ruim} ate={corrija - 0.3} x={250} y={380} w={1420} h={280} ry={5}><div style={{ ...big, fontSize: 116, textAlign: "center", lineHeight: "270px", color: C.rosa }}>“Arruma esse relatório”</div></Painel>
        {partes.map(([at, v, r, at2], i) => (
          <Painel key={v} at={at} x={130} y={200 + i * 266} w={1660} h={236} ry={-4}>
            <div style={{ position: "absolute", left: 60, top: 30, ...big, letterSpacing: "-0.04em", fontSize: 88 }}>{v}</div>
            <div style={{ position: "absolute", left: 62, top: 140, ...lab, fontWeight: 600, fontSize: 58, color: C.azul, opacity: enter(t, at2) }}>{r}</div>
          </Painel>
        ))}
      </Cena>
      <Cena a={medi - 0.05} b={aj4 - 0.05}>
        <Etiqueta at={0} n="3">Entregue a tarefa inteira</Etiqueta>
        <Sobe at={medi} x={110} y={270} style={{ ...big, fontSize: 200 }}>Este eu não medi</Sobe>
        <Sobe at={fala("recomendacao deles")} x={116} y={500} style={{ ...lab, fontSize: 80 }}>É recomendação da Anthropic</Sobe>
        <Sobe at={fala("menos retrabalho") - 0.3} x={110} y={700} style={{ ...big, fontSize: 150, color: C.azul }}>Menos retrabalho</Sobe>
      </Cena>

      <Cena a={aj4 - 0.05} b={le + 2.7}>
        <Etiqueta at={aj4 + 0.4} n="4">Mostre em vez de descrever</Etiqueta>
        <Sobe at={aj4 + 0.2} ate={sabe - 0.3} x={110} y={330} style={{ ...big, fontSize: 190 }}>Tem coisa que</Sobe>
        <Sobe at={fala("nem o melhor", aj4)} ate={sabe - 0.3} x={110} y={550} style={{ ...big, fontSize: 190, color: C.rosa }}>texto não explica</Sobe>
        <Painel at={sabe} x={110} y={200} w={790} h={700} ry={6}>
          <div style={{ padding: "50px 56px", ...lab, fontSize: 48, lineHeight: 1.36, opacity: 1 - 0.75 * go(t, mande, 0.4) }}>{"O botão de salvar, que fica embaixo da lista, um pouco para a esquerda, está meio inclinado, acho que uns graus para cima do lado direito, não sei se dá para entender, mas ele parece fora do lugar...".slice(0, Math.floor(Math.max(0, t - sabe) * 52))}</div>
        </Painel>
        <TelaTorta at={mande - 0.1} circulo={mande + 0.5} />
      </Cena>
      <Cena a={le + 2.7} b={arm - 0.05}>
        <Etiqueta at={0} n="4">Mostre em vez de descrever</Etiqueta>
        <Pagina at={le + 2.7} ate={foto - 0.3} x={110} y={215} w={1500} src={cap("guia-print")} iw={1600} crop={[545, 355, 985, 135]} url={GUIA} marcas={[{ at: le + 3.5, r: [[594, 369, 894, 42], [594, 428, 202, 42]] }]} ry={5} />
        <Sobe at={fala("desenhos e capturas")} ate={foto - 0.3} x={110} y={600} style={{ ...big, fontSize: 140 }}>Lê desenhos e prints</Sobe>
        <Sobe at={fala("com mais precisao")} ate={foto - 0.3} x={116} y={780} style={{ ...lab, fontSize: 72 }}>melhor que o 5.5, segundo a Anthropic</Sobe>
        <Rascunho at={foto} />
        <Sobe at={foto + 0.3} x={1000} y={270} style={{ ...big, fontSize: 130 }}>Até rascunho</Sobe>
        <Sobe at={foto + 0.6} x={1000} y={420} style={{ ...big, fontSize: 130, color: C.azul }}>no papel</Sobe>
        <Sobe at={app + 0.2} x={1006} y={640} style={{ ...lab, fontWeight: 600, fontSize: 72 }}>Claude Code ✓</Sobe>
        <Sobe at={fala("no aplicativo tambem")} x={1006} y={750} style={{ ...lab, fontWeight: 600, fontSize: 72 }}>Aplicativo ✓</Sobe>
      </Cena>

      <Cena a={arm - 0.05} b={volta - 0.05}>
        <Etiqueta at={aj5} n="5">Ponha um teto</Etiqueta>
        <svg style={{ position: "absolute", left: 1110, top: 210 }} width={700} height={700} viewBox="0 0 700 700">
          <defs><linearGradient id="roda" x1="0" x2="1"><stop offset="0" stopColor={t > aj5 ? "#39B8FF" : "#FF7A59"} /><stop offset="1" stopColor={t > aj5 ? "#1557FF" : "#FF2E7E"} /></linearGradient></defs>
          <circle cx={350} cy={350} r={270} fill="none" stroke="rgba(14,27,44,.1)" strokeWidth={64} />
          <circle cx={350} cy={350} r={270} fill="none" stroke="url(#roda)" strokeWidth={64} strokeLinecap="round" pathLength={1} strokeDasharray="0.72 1" transform={`rotate(${t < aj5 ? giro : mix((aj5 - arm) * 95, 540, go(t, aj5, 0.9))} 350 350)`} />
        </svg>
        <div style={{ position: "absolute", left: 1110, top: 400, width: 700, textAlign: "center", ...big, fontSize: 300 }}>{t < aj5 ? Math.max(1, Math.floor((t - arm) * 1.7) + 1) : 2}</div>
        <Sobe at={fala("sempre da para")} ate={aj5 - 0.3} x={110} y={330} style={{ ...big, fontSize: 150 }}>Só mais uma</Sobe>
        <Sobe at={fala("mais um pouco")} ate={aj5 - 0.3} x={110} y={510} style={{ ...big, fontSize: 150, color: C.rosa }}>melhoria...</Sobe>
        <Sobe at={fala("e o freio")} ate={peca - 0.2} x={110} y={400} style={{ ...big, fontSize: 210, color: C.azul }}>O freio</Sobe>
        <Sobe at={peca} x={110} y={270} style={{ ...big, fontSize: 124 }}>Segunda rodada</Sobe>
        <Sobe at={fala("dizendo exatamente")} x={116} y={430} style={{ ...lab, fontSize: 76 }}>diga o que melhorar</Sobe>
        <Sobe at={avise} x={110} y={620} style={{ ...big, fontSize: 124, color: C.azul }}>No máximo duas</Sobe>
        <Sobe at={avise + 0.5} x={116} y={790} style={{ ...lab, fontSize: 48, opacity: 0.75 }}>O guia sugere: “two rounds max”</Sobe>
      </Cena>

      <Cena a={justo - 0.05} b={regra - 0.05}>
        <Sobe at={justo} x={110} y={110} style={{ ...big, fontSize: 130 }}>Sendo justo</Sobe>
        <Painel at={fala("meu teste foi", justo)} ate={dif - 0.3} x={110} y={330} w={1700} h={540} ry={-3}><div style={{ padding: "60px 70px" }}>
          <div style={{ ...big, fontSize: 104, opacity: enter(t, fala("problema pequeno", justo)) }}>Um problema pequeno</div>
          <div style={{ ...big, fontSize: 104, marginTop: 36, opacity: enter(t, fala("so no claude", justo)) }}>Só no Claude Code</div>
          <div style={{ ...lab, fontSize: 68, marginTop: 44, color: C.azul, opacity: enter(t, prova) }}>Não prova que o máximo é inútil</div></div>
        </Painel>
        <Sobe at={dif} x={116} y={320} style={{ ...lab, fontSize: 80 }}>Problema difícil, e o médio falhou?</Sobe>
        {["baixo", "médio", "alto", "máximo"].map((v, i) => {
          const at = dif + 0.4 + i * 0.12, h = 130 + i * 105, sobe = fala("subir o esforco");
          const on = i === 1 ? t < sobe + 0.3 : i === 2 ? t >= sobe + 0.3 : false;
          return t < at ? null : <div key={v} style={{ position: "absolute", left: 116 + i * 425, top: 960 - h * enter(t, at), width: 395, height: h * enter(t, at), borderRadius: 36, background: on ? C.gAzul : "rgba(255,255,255,.75)", boxShadow: "0 24px 50px -20px rgba(30,70,130,.35)", overflow: "hidden", ...lab, fontWeight: 600, fontSize: 60, color: on ? "#fff" : C.ink, padding: "26px 36px", boxSizing: "border-box" }}>{v}</div>;
        })}
      </Cena>

      <Cena a={fim - 0.05} b={999}>
        <Terminal at={fim} ate={conte - 0.3} x={150} y={170} w={1620} h={700} fs={66} ry={-5} linhas={[
          { at: fim + 0.35, txt: "Na próxima tarefa:", cor: "#4B5B70" },
          { at: fala("digite barra usage") + 0.2, txt: "/usage", cmd: true },
          { at: fala("antes e depois") - 0.1, txt: "(a tarefa)", cor: "#4B5B70" },
          { at: fala("antes e depois") + 0.5, txt: "/usage", cmd: true },
        ]} />
        <Sobe at={conte} x={110} y={150} style={{ ...big, fontSize: 170 }}>Conta nos comentários</Sobe>
        <Sobe at={fala("em qual nivel")} x={116} y={370} style={{ ...lab, fontSize: 80 }}>Em qual nível o seu Claude estava?</Sobe>
        {["Baixo", "Médio", "Alto", "Máximo"].map((v, i) => <Painel key={v} at={fala("em qual nivel") + 0.4 + i * 0.12} x={116 + i * 425} y={570} w={395} h={210} ry={-5}><div style={{ ...big, fontSize: 88, textAlign: "center", lineHeight: "200px", color: v === "Máximo" ? C.rosa : C.ink }}>{v}</div></Painel>)}
      </Cena>
    </>
  );
};
