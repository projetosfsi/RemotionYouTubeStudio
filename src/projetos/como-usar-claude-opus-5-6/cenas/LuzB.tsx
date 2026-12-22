import React from "react";
import { Barra, big, C, Cena, cod, Etiqueta, lab, Pagina, Painel, Sobe, Terminal } from "../../../templates/fabricando/kit";
import { enter, go, milhar, mix, useT } from "../../../templates/fabricando/tempo";
import { fala, GUIA, PASTA, TOK } from "../dados";

const cap = (n: string) => `${PASTA}/capturas/${n}.png`;
const Balao: React.FC<{ at: number; x: number; y: number; w: number; eu?: boolean; children: React.ReactNode; fs?: number }> = ({ at, x, y, w, eu, children, fs = 58 }) => {
  const t = useT(), k = enter(t, at, 0.45);
  if (t < at) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w, boxSizing: "border-box", padding: "30px 40px", borderRadius: eu ? "44px 44px 12px 44px" : "44px 44px 44px 12px", background: eu ? C.gAzul : "#fff", ...lab, color: eu ? "#fff" : C.ink, fontSize: fs, scale: String(mix(0.8, 1, k)), opacity: k, transformOrigin: eu ? "100% 100%" : "0 100%", boxShadow: "0 24px 50px -18px rgba(30,70,130,.35)" }}>{children}</div>;
};

/** Balcao da CTA: rosto sem nome. */
const Pessoa: React.FC<{ at: number; x: number; y: number; d: number; quem: string }> = ({ at, x, y, d, quem }) => (
  <Painel at={at} x={x} y={y} w={d} h={d} r={d} ry={0} rx={0}><div style={{ ...big, fontSize: d * 0.6, color: C.azul, textAlign: "center", lineHeight: `${d * 0.98}px` }}>{quem}</div></Painel>
);

export const LuzB = () => {
  const t = useT();
  const aj2 = fala("ta voce colocou"), confere = fala("porque o opus", aj2), otimo = fala("e isso e otimo"), pequena = fala("numa tarefa pequena"), portanto = fala("portanto diga"), rode = fala("rode os testes"), nao = fala("nao faca benchmark"), repita = fala("e nao repita"), menos = fala("a menos que");
  const md = fala("se voce usa o"), cta = fala("pensa numa pessoa"), veio = fala("veio um nome"), manda = fala("entao manda esse"), lembrei = fala("lembrei de voce"), grupo = fala("e se veio mais"), eng = fala("agora o ajuste");
  const estilo = fala("o claude code tem"), logica = fala("a logica parece"), curta = fala("a resposta ficou"), ice = fala("e que o texto");
  const doc = fala("a documentacao diz"), use = fala("use para ler"), onde = fala("entao se a resposta");
  const total = fala("mas o gasto total", curta);
  return (
    <>
      <Cena a={aj2 - 0.05} b={otimo - 0.05}>
        <Etiqueta at={aj2 + 0.3} n="2">Limite os testes</Etiqueta>
        <Sobe at={aj2 + 0.5} ate={confere - 0.3} x={110} y={300} style={{ ...big, fontSize: 190 }}>Está no médio.</Sobe>
        <Sobe at={fala("mas ele ainda", aj2)} ate={confere - 0.3} x={110} y={550} style={{ ...big, fontSize: 190, color: C.rosa }}>E ainda demora?</Sobe>
        <Pagina at={confere} x={110} y={205} w={1500} src={cap("guia-confere")} iw={1600} crop={[535, 245, 1000, 250]} url={GUIA} marcas={[{ at: fala("confere o proprio", confere), r: [[551, 260, 960, 42]] }]} ry={6} />
        <Sobe at={fala("confere o proprio", confere)} x={110} y={715} style={{ ...big, fontSize: 150 }}>Ele confere mais</Sobe>
        <Sobe at={fala("mais vezes", confere)} x={116} y={890} style={{ ...lab, fontSize: 76 }}>do que o Opus 5.5 conferia</Sobe>
      </Cena>
      <Cena a={otimo - 0.05} b={portanto - 0.05}>
        <Etiqueta at={0} n="2">Limite os testes</Etiqueta>
        {([[otimo, 110, "Projeto importante", "ótimo", C.azul, 5, C.gAzul], [pequena, 990, "Tarefa pequena", "limite pagando", C.rosa, 5, C.gRosa]] as const).map(([at, x, n, v, c, q, g]) => (
          <Painel key={n} at={at} x={x} y={230} w={820} h={680} ry={x < 500 ? 6 : -6}>
            <div style={{ padding: "50px 58px" }}><div style={{ ...lab, fontWeight: 600, fontSize: 66 }}>{n}</div>
              {Array.from({ length: q }, (_, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 20, opacity: enter(t, at + 0.5 + i * 0.28, 0.3) }}><div style={{ width: 54, height: 54, borderRadius: 54, background: g, ...big, color: "#fff", fontSize: 38, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</div><div style={{ height: 24, width: 420 - i * 30, borderRadius: 24, background: C.trilho }} /></div>)}
              <div style={{ ...big, fontSize: 100, color: c, marginTop: 40, opacity: enter(t, at + 1.4) }}>{v}</div></div>
          </Painel>
        ))}
      </Cena>
      <Cena a={portanto - 0.05} b={fala("no meu teste deu")}>
        <Etiqueta at={0} n="2">Limite os testes</Etiqueta>
        <Sobe at={portanto + 0.3} ate={rode - 0.3} x={110} y={370} style={{ ...big, fontSize: 210 }}>Diga quanto testar</Sobe>
        <Painel at={rode - 0.15} x={130} y={210} w={1660} h={740} ry={-5}>
          <div style={{ padding: "64px 80px" }}>
            {([[rode, "Rode os testes uma vez no final."], [nao, "Não faça benchmark."], [repita, "Não repita testes que já passaram,"], [menos, "a menos que eu peça."]] as const).map(([at, v]) => <div key={v} style={{ ...big, letterSpacing: "-0.04em", fontSize: 96, marginBottom: 48, opacity: enter(t, at, 0.35), translate: `${(1 - enter(t, at, 0.5)) * 60}px 0px` }}>{v}</div>)}
          </div>
        </Painel>
      </Cena>
      <Cena a={md} b={cta - 0.1}>
        <Etiqueta at={0} n="2">Limite os testes</Etiqueta>
        <Painel at={md} x={130} y={210} w={1660} h={740} ry={5} style={{ background: "linear-gradient(135deg,rgba(255,255,255,.94),rgba(255,255,255,.74))" }}>
          <div style={{ ...lab, fontWeight: 600, fontSize: 60, padding: "40px 64px", borderBottom: `3px solid ${C.trilho}`, color: t > fala("claude.md") ? C.azul : C.ink }}>CLAUDE.md</div>
          <div style={{ ...cod, fontSize: 56, padding: "44px 64px" }}>
            {"Rode os testes uma vez no final. Não faça benchmark e não repita testes que já passaram, a menos que eu peça.".slice(0, Math.floor(Math.max(0, t - fala("coloque a frase")) * 42))}
          </div>
          <div style={{ ...big, fontSize: 84, color: C.azul, padding: "0 64px", opacity: enter(t, fala("ai voce nao")) }}>Escreve uma vez, vale sempre</div>
        </Painel>
      </Cena>

      {/* CTA: calma, com a pausa antes de "veio um nome" sem nada novo na tela */}
      <Cena a={cta - 0.1} b={manda - 0.05}>
        <Pessoa at={cta} x={150} y={260} d={560} quem={t > veio ? "" : "?"} />
        {t > veio && <div style={{ position: "absolute", left: 300, top: 505, width: 260, height: 70, borderBottom: `10px solid ${C.azul}` }}><div style={{ width: 10, height: 84, marginTop: -24, background: C.azul, opacity: Math.floor((t - veio) * 2.5) % 2 ? 0 : 1 }} /></div>}
        <Balao at={fala("acabou o meu", cta)} x={820} y={210} w={920}>acabou meu limite de novo</Balao>
        <Balao at={fala("acabou o meu", cta) + 0.75} x={820} y={370} w={920}>acabou meu limite de novo</Balao>
        <Painel at={fala("ou que deixa", cta)} x={820} y={600} w={920} h={270} ry={-4}>
          <div style={{ ...lab, fontWeight: 600, fontSize: 60, padding: "36px 50px" }}>Claude: sempre no máximo</div><Barra x={50} y={150} w={810} k={go(t, fala("sempre no", cta) - 0.3, 0.8)} g={C.gRosa} />
        </Painel>
      </Cena>
      <Cena a={manda - 0.05} b={eng}>
        <Painel at={manda} ate={grupo - 0.3} x={410} y={70} w={1100} h={940} ry={0} rx={0}><div style={{ ...lab, fontWeight: 600, fontSize: 58, padding: "38px 56px", borderBottom: `3px solid ${C.trilho}` }}>Aquela pessoa</div></Painel>
        {t < grupo - 0.05 && <div style={{ opacity: 1 - go(t, grupo - 0.3, 0.2) }}>
          <Balao at={manda + 0.6} x={700} y={260} w={740} eu><div style={{ height: 250, borderRadius: 26, background: "rgba(255,255,255,.94)", color: C.ink, ...big, fontSize: 70, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>TIRE DO MÁXIMO</div><div style={{ marginTop: 20, fontSize: 48 }}>Claude Opus 5.6: 5 ajustes</div></Balao>
          <Balao at={lembrei - 0.1} x={820} y={690} w={620} eu fs={68}>lembrei de você</Balao>
          <Sobe at={fala("pode ir eu", manda)} x={1130} y={855} style={{ ...lab, fontSize: 48, opacity: 0.7 }}>enviado ✓✓</Sobe>
        </div>}
        <Painel at={grupo} x={410} y={70} w={1100} h={940} ry={0} rx={0}><div style={{ ...lab, fontWeight: 600, fontSize: 58, padding: "38px 56px", borderBottom: `3px solid ${C.trilho}` }}>Grupo da turma</div></Painel>
        <Balao at={fala("joga no grupo")} x={760} y={260} w={680} eu>quem aqui vive sem limite?</Balao>
        <Balao at={fala("alguem ali")} x={480} y={520} w={420}>eu não 👀</Balao>
        <Balao at={fala("vai se entregar")} x={480} y={690} w={560} fs={72}>tá, sou eu 😅</Balao>
      </Cena>

      <Cena a={estilo - 0.02} b={curta - 0.05}>
        <Terminal at={estilo} ate={logica - 0.3} x={110} y={150} w={1700} h={330} fs={62} ry={-4} linhas={[{ at: estilo + 1.0, txt: "/output-style concise", cmd: true }]} />
        {([[fala("responde direto"), "Direto"], [fala("sem introducao"), "Sem introdução"], [fala("sem resumo"), "Sem resumo no final"]] as const).map(([at, v], i) => <Sobe key={v} at={at} ate={logica - 0.3} x={120} y={540 + i * 150} style={{ ...big, fontSize: 120 }}>{v}</Sobe>)}
        <Sobe at={fala("se fala menos")} x={110} y={230} style={{ ...big, fontSize: 230 }}>Fala menos</Sobe>
        <Sobe at={fala("gasta menos certo")} x={110} y={510} style={{ ...big, fontSize: 230, color: C.azul }}>= gasta menos?</Sobe>
      </Cena>
      <Cena a={curta - 0.05} b={ice}>
        <Painel at={curta} x={110} y={90} w={1700} h={400} ry={-4}>
          <div style={{ padding: "34px 56px", ...lab, fontWeight: 600, fontSize: 60 }}>Texto da resposta</div>
          <Barra x={56} y={140} w={1130} h={76} k={1} g="rgba(14,27,44,.28)" trilho={false} /><Barra x={56} y={254} w={1130} h={76} k={mix(1, 937 / 1199, go(t, curta + 0.8, 0.9))} trilho={false} />
          <div style={{ position: "absolute", left: 1230, top: 140, ...lab, fontSize: 58 }}>médio</div><div style={{ position: "absolute", left: 1230, top: 254, ...lab, fontWeight: 600, fontSize: 58, color: C.azul }}>conciso: menor</div>
        </Painel>
        <Painel at={total} x={110} y={550} w={1700} h={400} ry={-4}>
          <div style={{ padding: "34px 56px", ...lab, fontWeight: 600, fontSize: 60 }}>Gasto total, em tokens</div>
          <Barra x={56} y={140} w={1130} h={76} k={go(t, total + 0.2, 0.9) * TOK.medio / TOK.conciso} g="rgba(14,27,44,.28)" trilho={false} /><Barra x={56} y={254} w={1130} h={76} k={go(t, total + 0.5, 1)} g={C.gRosa} trilho={false} />
          <div style={{ position: "absolute", left: 1230, top: 140, ...lab, fontSize: 58, opacity: enter(t, total + 0.9) }}>{milhar(TOK.medio)}</div><div style={{ position: "absolute", left: 1230, top: 254, ...lab, fontWeight: 600, fontSize: 58, color: C.rosa, opacity: enter(t, fala("ficou ate", total) - 0.2) }}>{milhar(TOK.conciso)}: maior</div>
        </Painel>
      </Cena>
      <Cena a={doc - 0.02} b={onde - 0.05}>
        <Pagina at={doc} x={110} y={90} w={1700} src={cap("docs-conciso")} iw={3000} crop={[720, 395, 1500, 350]} url="code.claude.com · documentação" marcas={[{ at: fala("encurta as"), r: [[790, 568, 1377, 40]] }, { at: fala("so nao conte"), r: [[1448, 624, 736, 40], [747, 680, 199, 40]] }]} ry={-4} />
        <Sobe at={use} x={110} y={690} style={{ ...big, fontSize: 136, color: C.azul }}>Serve para ler menos</Sobe>
        <Sobe at={fala("so nao conte")} x={110} y={860} style={{ ...big, fontSize: 106, color: C.rosa }}>Não para salvar o limite</Sobe>
      </Cena>
      <Cena a={onde - 0.05} b={fala("no vai e volta")}>
        <Sobe at={onde + 0.4} x={110} y={260} style={{ ...big, fontSize: 200 }}>Onde mais o gasto</Sobe>
        <Sobe at={fala("se esconde", onde) - 0.2} x={110} y={500} style={{ ...big, fontSize: 280, color: C.rosa }}>se esconde?</Sobe>
      </Cena>
    </>
  );
};
