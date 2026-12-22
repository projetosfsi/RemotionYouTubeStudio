import { C, Cine, extra, lab, Sobe, tinta } from "../../../templates/fabricando/kit";
import { fala } from "../dados";

export const Viradas = () => {
  const pop = fala("e teve um ajuste"), eng = fala("agora o ajuste"), regra = fala("a regra que eu"), faca = fala("faca assim");
  const f = (s: string) => fala(s, regra);
  const passos = [["tire do maximo", "Tire do máximo."], ["limite os testes", "Limite os testes."], ["entregue a tarefa", "Tarefa inteira."], ["mostre em vez", "Mostre."], ["e ponha um teto", "Ponha um teto."]].map(([k, v]) => [f(k), v] as const);
  return (
    <>
      <Cine a={9.9} b={12.4}><Sobe at={10.0} x={110} y={330} style={{ ...extra, ...tinta(), fontSize: 400, paddingRight: 40 }}>Por quê?</Sobe></Cine>
      <Cine a={pop - 0.1} b={fala("a tarefa era simples") - 0.05}>
        <Sobe at={pop + 0.3} ate={fala("nao economizou", pop) - 0.25} x={100} y={260} style={{ ...extra, fontSize: 290 }}>Um ajuste</Sobe>
        <Sobe at={fala("popular", pop) - 0.2} ate={fala("nao economizou", pop) - 0.25} x={100} y={550} style={{ ...extra, ...tinta(), fontSize: 290, paddingRight: 30 }}>popular</Sobe>
        <Sobe at={fala("nao economizou", pop)} x={100} y={150} style={{ ...extra, fontSize: 270 }}>Economizou</Sobe>
        <Sobe at={fala("nada", pop)} x={90} y={420} style={{ ...extra, ...tinta(C.gRosa), fontSize: 520, paddingRight: 40 }}>nada</Sobe>
        <Sobe at={fala("te mostro", pop) - 0.3} x={1170} y={890} style={{ ...lab, fontWeight: 600, fontSize: 76 }}>Já te mostro qual</Sobe>
      </Cine>
      <Cine a={eng - 0.1} b={fala("o claude code tem", eng)}>
        <Sobe at={eng + 0.1} x={100} y={250} style={{ ...extra, fontSize: 300 }}>O ajuste que</Sobe>
        <Sobe at={fala("me enganou", eng) - 0.1} x={100} y={540} style={{ ...extra, ...tinta(C.gRosa), fontSize: 300, paddingRight: 30 }}>me enganou</Sobe>
      </Cine>
      <Cine a={regra - 0.1} b={faca - 0.05}>
        <Sobe at={regra + 0.4} ate={f("comece no medio") - 0.3} x={100} y={340} style={{ ...extra, fontSize: 380 }}>A regra</Sobe>
        <Sobe at={f("comece no medio")} ate={passos[0][0] - 0.3} x={100} y={200} style={{ ...extra, fontSize: 210 }}>Comece no médio.</Sobe>
        <Sobe at={f("suba so quando")} ate={passos[0][0] - 0.3} x={100} y={470} style={{ ...extra, ...tinta(C.gAzul), fontSize: 210, paddingRight: 30 }}>Suba só quando</Sobe>
        <Sobe at={f("ele errar") - 0.1} ate={passos[0][0] - 0.3} x={100} y={680} style={{ ...extra, ...tinta(C.gAzul), fontSize: 210, paddingRight: 30 }}>ele errar.</Sobe>
        {passos.map(([a, v], i) => <Sobe key={v} at={a} x={100} y={76 + i * 188} style={{ ...extra, fontSize: 184, ...(i === 0 ? tinta(C.gAzul) : {}), paddingRight: 20 }}>{v}</Sobe>)}
      </Cine>
    </>
  );
};
