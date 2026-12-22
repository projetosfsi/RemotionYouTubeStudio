import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Aurora } from "../../templates/fabricando/kit";
import { CenasTres } from "./cenas/Tres";
import { LuzA } from "./cenas/LuzA";
import { LuzB } from "./cenas/LuzB";
import { LuzC } from "./cenas/LuzC";
import { Viradas } from "./cenas/Viradas";
import { DURACAO, fala, PASTA } from "./dados";

export const QUADROS = Math.ceil(DURACAO * 30);
/** Efeitos discretos, gerados por edicao/efeitos.py. Nenhum na pausa da CTA. */
const SONS: [string, number, number][] = [
  ...[9.9, fala("e teve um ajuste") - 0.1, fala("agora o ajuste") - 0.1, fala("a regra que eu") - 0.1].map((s) => ["sopro", s, 0.3] as [string, number, number]),
  ...[fala("no meu teste deu"), fala("a maior parte"), fala("no vai e volta"), fala("e e ai que")].map((s) => ["sopro", s, 0.18] as [string, number, number]),
  ...[fala("acabou o meu"), fala("acabou o meu") + 0.75, fala("lembrei de voce") - 0.1, fala("joga no grupo"), fala("alguem ali"), fala("vai se entregar")].map((s) => ["gota", s, 0.3] as [string, number, number]),
  ...[fala("clique no nome") + 0.7, fala("e escolha o esforco") + 0.08, fala("e escolha o esforco") + 1.25].map((s) => ["clique", s, 0.35] as [string, number, number]),
];
export const VideoOpus56 = () => (
  <AbsoluteFill>
    <Aurora />
    <CenasTres /><LuzA /><LuzB /><LuzC /><Viradas />
    {/* A narracao e mono em -14 LUFS; nos dois canais ela soaria 3 dB mais alta. */}
    <Audio src={staticFile(`${PASTA}/audio/narracao-final.wav`)} volume={0.708} />
    {SONS.map(([n, s, v]) => <Sequence key={n + s} from={Math.round(s * 30)} durationInFrames={30} name={`Som ${n}`}><Audio src={staticFile(`${PASTA}/audio/sfx/${n}.wav`)} volume={v} /></Sequence>)}
  </AbsoluteFill>
);
