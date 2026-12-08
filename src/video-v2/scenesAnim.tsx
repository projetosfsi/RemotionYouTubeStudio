import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { B, F, cue, wordsBetween } from "./theme";
import { Bg, Hi, Kinetic, Pop, Sticker, Tag, Title, hard, useT } from "./kit";

const win = (t: number, a: number, b: number) => t >= a && t < b;
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

/** Words spoken in [a,b) turned into kinetic items; `hi` maps normalized word -> highlight. */
const speech = (a: number, b: number, hi: Record<string, "yellow" | "pink" | "ink"> = {}, drop: string[] = []) =>
  wordsBetween(a, b)
    .filter((w) => !drop.includes(norm(w.raw)))
    .map((w) => ({ w: w.raw.replace(/[.,]$/, ""), at: w.t, hi: hi[norm(w.raw)] }));

/** shows children only inside [a,b) with a quick exit */
const Phase: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const t = useT();
  if (t < a || t > b + 0.2) return null;
  const o = interpolate(t, [b - 0.05, b + 0.2], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const Strike: React.FC<{ at: number; children: React.ReactNode; color?: string }> = ({ at, children, color = B.pink }) => {
  const t = useT();
  const k = Math.min(1, Math.max(0, (t - at) / 0.25));
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      {children}
      <span style={{ position: "absolute", left: "-3%", top: "52%", height: "0.14em", width: `${k * 106}%`, background: color, transform: "rotate(-3deg)", border: `3px solid ${B.ink}` }} />
    </span>
  );
};

/* ===================== 1 · HOOK (animation part) ===================== */
export const HookTitles: React.FC = () => (
  <Bg color={B.blue} dots>
    <Phase a={0} b={3.95}>
      <div style={{ position: "absolute", left: 100, top: 150, width: 1720 }}>
        {/* a legenda automática ouviu "O que"; o narrador diz "Por que" */}
        <Kinetic size={128} items={speech(0, 3.95, { premiere: "pink", capcut: "yellow" }).map((it, i) => (i === 0 ? { ...it, w: "Por" } : it))} />
      </div>
      <Pop at={1.9} rot={-4} from="right" style={{ right: 120, bottom: 120 }}><Sticker bg={B.white} size={40}>horas na timeline</Sticker></Pop>
    </Phase>
    <Phase a={4.0} b={9.5}>
      <div style={{ position: "absolute", left: 100, top: 170, width: 1720 }}>
        <Kinetic size={140} items={speech(4.0, 9.5, { pasta: "yellow", vazia: "yellow", "4k": "pink" })} />
      </div>
      <Pop at={cue("transforma", 0, 6.4)} rot={3} from="up" style={{ left: 100, bottom: 120 }}><Sticker bg={B.green} size={40}>sua voz → vídeo</Sticker></Pop>
    </Phase>
    <Phase a={9.7} b={12.0}>
      <div style={{ position: "absolute", left: 100, top: 300, width: 1720 }}>
        <Kinetic size={150} items={speech(9.7, 12.0, { detalhe: "yellow", maluco: "yellow" })} />
      </div>
    </Phase>
  </Bg>
);

/** Overlay stickers on top of the desktop during the second half of the hook. */
export const HookDesktopStickers: React.FC = () => {
  const t = useT();
  void t;
  return (
    <AbsoluteFill>
      <Pop at={14.9} rot={-3} from="left" style={{ left: 70, top: 70 }}>
        <Sticker bg={B.pink} size={50}>
          nem é <Strike at={15.9} color={B.yellow}>gravação</Strike> de tela
        </Sticker>
      </Pop>
      <Pop at={cue("cada janela", 0, 17.0)} rot={2} from="right" style={{ right: 70, top: 200 }}><Sticker bg={B.white} size={52}>cada janela</Sticker></Pop>
      <Pop at={cue("cada clique", 0, 18.3)} rot={-2} from="right" style={{ right: 110, top: 310 }}><Sticker bg={B.white} size={52}>cada clique</Sticker></Pop>
      <Pop at={cue("cada animação", 0, 19.4)} rot={2} from="right" style={{ right: 70, top: 420 }}><Sticker bg={B.white} size={52}>cada animação</Sticker></Pop>
      <Pop at={20.7} rot={-4} from="up" style={{ right: 90, bottom: 150 }}><Sticker bg={B.yellow} size={84}>100% código</Sticker></Pop>
    </AbsoluteFill>
  );
};

/* ===================== 2 · PROMISE ===================== */
const TimelineGlyph: React.FC<{ crossAt: number }> = ({ crossAt }) => (
  <div style={{ position: "relative", width: 560, height: 210, ...hard(), background: B.white }}>
    {[0, 1, 2].map((r) => (
      <div key={r} style={{ position: "absolute", left: 24 + r * 46, top: 28 + r * 56, width: 170 + ((r * 97) % 230), height: 34, background: [B.blue, B.pink, B.yellow][r], border: `4px solid ${B.ink}` }} />
    ))}
    <Cross at={crossAt} />
  </div>
);
const Cross: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  const k = Math.min(1, Math.max(0, (t - at) / 0.22));
  return (
    <svg style={{ position: "absolute", inset: 0 }} width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
      <line x1="6" y1="8" x2={6 + 88 * k} y2={8 + 84 * k} stroke={B.pink} strokeWidth="5" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 14 }} />
      <line x1="94" y1="8" x2={94 - 88 * Math.max(0, Math.min(1, (k - 0.2) / 0.8))} y2={8 + 84 * Math.max(0, Math.min(1, (k - 0.2) / 0.8))} stroke={B.pink} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 14 }} />
    </svg>
  );
};

export const PromiseScene: React.FC = () => {
  return (
    <Bg color={B.yellow} dots>
      <Tag label="Parte 1" bg={B.pink} at={23.2} />
      <Phase a={23.1} b={36.1}>
        <div style={{ position: "absolute", left: 100, top: 170, width: 1100 }}>
          <Kinetic size={118} color={B.ink} items={[
            { w: "passo", at: 24.2 }, { w: "a", at: 24.4 }, { w: "passo", at: 24.6 }, { w: "completo,", at: 25.2, hi: "pink" },
            { w: "do", at: 26.6 }, { w: "zero", at: 26.8, hi: "ink" }]} />
        </div>
        <Pop at={cue("sem depender", 0, 31.9)} rot={-3} from="left" style={{ left: 100, bottom: 250 }}><Sticker bg={B.white} size={62}>sem app pago</Sticker></Pop>
        <Pop at={cue("sem arrastar", 0, 34.1)} rot={2} from="left" style={{ left: 480, bottom: 120 }}><Sticker bg={B.white} size={50}>sem arrastar clipe</Sticker></Pop>
        <Pop at={cue("sem arrastar", 0, 34.1) - 0.2} rot={3} from="right" style={{ right: 110, top: 150 }}><TimelineGlyph crossAt={cue("sem arrastar", 0, 34.1) + 0.8} /></Pop>
      </Phase>
      <Phase a={36.2} b={49.0}>
        <Pop at={37.9} rot={-5} style={{ left: 100, top: 220 }}>
          <div style={{ fontFamily: F.black, fontSize: 340, lineHeight: 0.9, color: B.ink, textTransform: "uppercase", letterSpacing: -6 }}>Parte <Hi bg={B.pink}>1</Hi></div>
        </Pop>
        <Pop at={cue("no próximo", 0, 40.1)} rot={3} from="right" style={{ right: 100, bottom: 130 }}>
          <div style={{ ...hard(), background: B.blue, color: B.white, padding: "34px 44px", width: 820 }}>
            <div style={{ fontFamily: F.black, fontSize: 64, textTransform: "uppercase" }}>Parte 2</div>
            <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 40, marginTop: 10, lineHeight: 1.2 }}>o prompt exato + os bastidores das animações</div>
          </div>
        </Pop>
      </Phase>
      <Phase a={49.1} b={56.0}>
        <SubscribeButton />
        <Pop at={cue("bora direto", 0, 53.9)} rot={-3} from="up" style={{ right: 110, bottom: 130 }}><Sticker bg={B.blue} color={B.white} size={64}>bora pra prática →</Sticker></Pop>
      </Phase>
    </Bg>
  );
};

export const SubscribeButton: React.FC<{ at?: number }> = ({ at = 50.0 }) => {
  const t = useT();
  const click = cue("se inscreve", 0, 52.44);
  const pressed = win(t, click, click + 0.12);
  const done = t > click + 0.1;
  return (
    <Pop at={at} rot={-2} style={{ left: 330, top: 320 }}>
      <div style={{ ...hard(B.ink, 7, pressed ? 4 : 16), transform: pressed ? "translate(8px,8px)" : undefined, background: done ? B.ink : B.pink,
        color: done ? B.white : B.ink, fontFamily: F.black, fontSize: 110, textTransform: "uppercase", padding: "36px 70px" }}>
        {done ? "Inscrito ✓" : "Inscreva-se"}
      </div>
    </Pop>
  );
};

/* ===================== 3 · PREREQ ===================== */
export const NodeBadge: React.FC<{ size?: number }> = ({ size = 360 }) => (
  <svg width={size} height={size * 1.12} viewBox="0 0 100 112">
    <polygon points="50,4 94,29 94,83 50,108 6,83 6,29" fill="#5FA04E" stroke={B.ink} strokeWidth="5" strokeLinejoin="round" />
    <text x="50" y="66" textAnchor="middle" fontFamily={F.black} fontSize="26" fill={B.ink}>node</text>
    <text x="50" y="86" textAnchor="middle" fontFamily={F.black} fontSize="14" fill={B.ink}>.js</text>
  </svg>
);

export const PrereqScene: React.FC = () => (
  <Bg color={B.pink} dots>
    <Pop at={56.2} rot={-3} from="left" style={{ left: 100, top: 90 }}><Sticker bg={B.yellow} size={40}>pré-requisito</Sticker></Pop>
    <Pop at={58.4} rot={4} style={{ right: 200, top: 180 }}><div style={{ filter: "drop-shadow(14px 14px 0 #0B0B0F)" }}><NodeBadge size={470} /></div></Pop>
    <Pop at={59.4} rot={-2} from="left" style={{ left: 100, top: 300 }}><Title size={220} color={B.ink}>Node.js</Title></Pop>
    <Pop at={62.6} rot={2} from="left" style={{ left: 100, top: 590 }}><Sticker bg={B.white} size={50}>roda o Remotion no seu PC</Sticker></Pop>
    <Pop at={65.9} rot={-4} from="up" style={{ left: 380, top: 770 }}><Sticker bg={B.green} size={74}>é bem simples ✓</Sticker></Pop>
  </Bg>
);

/* ===================== 11 · HELP ===================== */
export const HelpScene: React.FC = () => {
  const t = useT();
  const msg = "Deu erro: 'node' não é reconhecido como comando…";
  const n = Math.floor(Math.max(0, t - 288.4) * 24);
  return (
    <Bg color={B.yellow} dots>
      <Tag label="Travou?" bg={B.pink} at={282.5} />
      <Pop at={282.8} rot={-2} from="left" style={{ left: 100, top: 150 }}><Title size={118} color={B.ink}>Deu erro?<br /><Hi bg={B.white}>Comenta aqui.</Hi></Title></Pop>
      <Pop at={286.2} rot={2} from="left" style={{ left: 100, top: 560 }}>
        <div style={{ ...hard(), background: B.white, width: 880, padding: 30 }}>
          <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
            <div style={{ width: 70, height: 70, borderRadius: 35, background: B.blue, border: `5px solid ${B.ink}` }} />
            <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 34 }}>@voce <span style={{ opacity: 0.5, fontWeight: 500 }}>agora</span></div>
          </div>
          <div style={{ fontFamily: F.mono, fontSize: 36, marginTop: 20, minHeight: 100, lineHeight: 1.3 }}>{msg.slice(0, n)}</div>
        </div>
      </Pop>
      <Pop at={cue("comenta aqui", 0, 291.9) + 1.2} rot={-2} from="right" style={{ right: 100, top: 600 }}>
        <div style={{ ...hard(B.ink, 6, 12), background: B.blue, color: B.white, width: 720, padding: "26px 30px" }}>
          <div style={{ fontFamily: F.black, fontSize: 30, textTransform: "uppercase", marginBottom: 8 }}>Canal respondeu</div>
          <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 38 }}>Cola a mensagem aqui que eu te ajudo ✓</div>
        </div>
      </Pop>
    </Bg>
  );
};

/* ===================== 12 · FLOW (IA workflow) ===================== */
const StepRail: React.FC<{ step: number }> = ({ step }) => {
  const labels = ["Áudio", "public/", "Whisper", "Cenas", "Studio"];
  return (
    <div style={{ position: "absolute", left: 100, right: 100, top: 70, display: "flex", gap: 16 }}>
      {labels.map((l, i) => (
        <div key={l} style={{ flex: 1, ...hard(B.ink, 5, 6), background: step >= i ? (i === step ? B.yellow : B.white) : "rgba(255,255,255,0.25)",
          color: B.ink, fontFamily: F.black, fontSize: 30, textTransform: "uppercase", padding: "14px 0", textAlign: "center", opacity: step >= i ? 1 : 0.6 }}>
          <span style={{ fontFamily: F.mono, fontSize: 22, marginRight: 8 }}>0{i + 1}</span>{l}
        </div>
      ))}
    </div>
  );
};

const FileChip: React.FC<{ name: string; bg?: string }> = ({ name, bg = B.white }) => (
  <div style={{ ...hard(B.ink, 5, 8), background: bg, fontFamily: F.mono, fontSize: 34, padding: "16px 26px", display: "inline-block", color: B.ink }}>{name}</div>
);

export const FlowScene: React.FC = () => {
  const t = useT();
  const step = t < 310.2 ? -1 : t < 313.3 ? 0 : t < 317.3 ? 1 : t < 326.4 ? 2 : t < 329.3 ? 3 : 4;
  const words = ["em", "vez", "de", "abrir", "um", "editor", "pesado"];
  void words;
  return (
    <Bg color={B.blue} dots>
      <StepRail step={step} />
      <Phase a={297.6} b={301.6}>
        <div style={{ position: "absolute", left: 100, top: 300, width: 1720 }}>
          <Kinetic size={150} items={[
            { w: "projeto", at: 298.9, hi: "pink" }, { w: "+", at: 299.3 }, { w: "skills", at: 299.9, hi: "yellow" }, { w: "instalados ✓", at: 300.6 }]} />
        </div>
      </Phase>
      <Phase a={301.65} b={305.1}>
        <div style={{ position: "absolute", left: 100, top: 230, width: 1720 }}>
          <Kinetic size={150} items={[
            { w: "o", at: 301.7 }, { w: "jeito", at: 301.9 }, { w: "de", at: 302.1 }, { w: "fazer", at: 302.3 }, { w: "vídeo", at: 302.6 },
            { w: "muda", at: 303.3, hi: "yellow" }, { w: "completamente", at: 303.9, hi: "pink" }]} />
        </div>
      </Phase>
      <Phase a={305.2} b={310.2}>
        <Pop at={305.3} rot={-3} style={{ left: 120, top: 330 }}>
          <div style={{ position: "relative" }}><Sticker bg={B.white} size={70}>editor pesado + mouse</Sticker><Cross at={308.3} /></div>
        </Pop>
      </Phase>
      <Phase a={310.2} b={313.3}>
        <Pop at={310.3} rot={-3} from="left" style={{ left: 120, top: 330 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
            <div style={{ ...hard(), background: B.pink, width: 220, height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="110" height="130" viewBox="0 0 60 72"><rect x="20" y="4" width="20" height="38" rx="10" fill={B.ink} /><path d="M10 34a20 20 0 0 0 40 0M30 54v14M18 68h24" stroke={B.ink} strokeWidth="5" fill="none" strokeLinecap="round" /></svg>
            </div>
            <Title size={120}>grave só<br /><Hi>o áudio</Hi></Title>
          </div>
        </Pop>
      </Phase>
      <Phase a={313.3} b={317.3}>
        <Pop at={313.4} rot={2} from="left" style={{ left: 120, top: 300 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
            <FileChip name="meu-audio.mp3" bg={B.pink} />
            <span style={{ fontFamily: F.black, fontSize: 120, color: B.yellow }}>→</span>
            <div style={{ ...hard(), background: B.yellow, padding: "30px 40px", fontFamily: F.mono, fontSize: 56, color: B.ink }}>📁 public/</div>
          </div>
        </Pop>
        <Pop at={314.2} rot={-2} from="up" style={{ left: 160, top: 640 }}><Sticker bg={B.white} size={48}>joga na pasta e pede pra IA</Sticker></Pop>
      </Phase>
      <Phase a={317.4} b={326.4}>
        <WhisperViz />
      </Phase>
      <Phase a={326.5} b={329.3}>
        <Pop at={326.6} rot={-2} from="left" style={{ left: 120, top: 330 }}><Title size={130}>cenas em<br /><Hi bg={B.pink}>motion graphics</Hi></Title></Pop>
      </Phase>
      <Phase a={329.3} b={346.2}>
        <StudioMock />
      </Phase>
    </Bg>
  );
};

const WhisperViz: React.FC = () => {
  const t = useT();
  const chips = ["Em", "vez", "de", "abrir", "um", "editor", "pesado", "você", "grava", "só", "o", "áudio"];
  return (
    <>
      <Pop at={317.5} rot={-2} from="left" style={{ left: 120, top: 250 }}><Title size={118}>a IA <Hi>transcreve</Hi><br />com Whisper</Title></Pop>
      <div style={{ position: "absolute", left: 120, top: 640, width: 1680, display: "flex", flexWrap: "wrap", gap: 16 }}>
        {chips.map((c, i) => {
          const at = 320.3 + i * 0.42;
          const k = Math.min(1, Math.max(0, (t - at) / 0.2));
          return (
            <div key={i} style={{ opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...hard(B.ink, 4, 6), background: B.white, padding: "10px 18px", fontFamily: F.sans, fontWeight: 700, fontSize: 38, color: B.ink }}>
              {c}<div style={{ fontFamily: F.mono, fontSize: 18, fontWeight: 400, color: B.blue }}>{(i * 0.42).toFixed(2)}s</div>
            </div>
          );
        })}
      </div>
      <Pop at={322.8} rot={3} from="right" style={{ right: 120, top: 330 }}><Sticker bg={B.green} size={44}>tempo exato de cada palavra</Sticker></Pop>
    </>
  );
};

const StudioMock: React.FC = () => {
  const t = useT();
  const playhead = ((t - 329.5) * 0.12) % 1;
  const slider = (at: number, label: string, v: number, color: string, y: number) => {
    const k = Math.min(1, Math.max(0, (t - at) / 0.6));
    const val = v * k + 0.3 * (1 - k);
    return (
      <div key={label} style={{ position: "absolute", left: 1250, top: y, width: 460, opacity: Math.min(1, k * 3) }}>
        <div style={{ fontFamily: F.black, fontSize: 30, color: B.white, textTransform: "uppercase", marginBottom: 10 }}>{label}</div>
        <div style={{ height: 24, ...hard(B.ink, 4, 4), background: B.white }}><div style={{ height: "100%", width: `${val * 100}%`, background: color }} /></div>
      </div>
    );
  };
  return (
    <>
      <Pop at={329.4} rot={-1} from="up" style={{ left: 100, top: 190 }}>
        <div style={{ ...hard(B.ink, 6, 14), background: "#1b1b1f", width: 1050, height: 700, borderRadius: 8, overflow: "hidden" }}>
          <div style={{ height: 54, background: "#2a2a30", display: "flex", alignItems: "center", gap: 10, padding: "0 20px", color: "#fff", fontFamily: F.mono, fontSize: 22 }}>
            <span style={{ width: 14, height: 14, borderRadius: 7, background: "#ff5f56" }} /><span style={{ width: 14, height: 14, borderRadius: 7, background: "#ffbd2e" }} />
            <span style={{ width: 14, height: 14, borderRadius: 7, background: "#27c93f" }} /><span style={{ marginLeft: 18 }}>localhost:3000 · Remotion Studio</span>
          </div>
          <div style={{ margin: "26px auto 0", width: 780, height: 440, background: B.blue, border: `5px solid ${B.ink}`, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 40 + Math.sin(t * 2) * 12, top: 90, fontFamily: F.black, fontSize: 90, color: B.white, textTransform: "uppercase", lineHeight: 1 }}>sua<br /><span style={{ background: B.yellow, color: B.ink, padding: "0 12px" }}>cena</span></div>
          </div>
          <div style={{ margin: "26px 40px 0", height: 70, background: "#2a2a30", position: "relative" }}>
            {[[0.02, 0.3, B.pink], [0.3, 0.62, B.yellow], [0.62, 0.98, B.green]].map(([a, b, c], i) => (
              <div key={i} style={{ position: "absolute", left: `${(a as number) * 100}%`, width: `${((b as number) - (a as number)) * 100}%`, top: 12, height: 46, background: c as string, border: `3px solid ${B.ink}` }} />
            ))}
            <div style={{ position: "absolute", left: `${playhead * 100}%`, top: -8, bottom: -8, width: 4, background: "#fff" }} />
          </div>
        </div>
      </Pop>
      <Pop at={329.9} rot={-3} from="right" style={{ right: 80, top: 190 }}><Sticker bg={B.yellow} size={40}>Remotion Studio</Sticker></Pop>
      <Pop at={332.4} rot={4} from="right" style={{ right: 80, top: 290 }}><Sticker bg={B.pink} size={40}>e olha que sensacional!</Sticker></Pop>
      {slider(334.4, "cor", 0.8, B.pink, 470)}
      {slider(336.6, "texto", 0.55, B.yellow, 590)}
      {slider(339.0, "ritmo", 0.9, B.green, 710)}
      <Pop at={341.5} rot={-2} from="up" style={{ right: 160, bottom: 90 }}><Sticker bg={B.white} size={44}>ajustes em segundos</Sticker></Pop>
    </>
  );
};

/* ===================== 13 · SHARE ===================== */
export const ShareScene: React.FC = () => (
  <Bg color={B.pink} dots>
    <Tag label="Pausa rápida" bg={B.yellow} at={346.1} />
    <Pop at={346.4} rot={-2} from="left" style={{ left: 100, top: 170 }}><Title size={120} color={B.ink}>conhece algum<br />amigo que...</Title></Pop>
    {[["editor", cue("editor", 0, 350), B.white, -3], ["dev", cue("dev", 0, 351.4), B.yellow, 2], ["criador", cue("criador", 0, 352.4), B.blue, -2]].map(([l, at, bg, r], i) => (
      <Pop key={l as string} at={at as number} rot={r as number} from="up" style={{ left: 100 + i * 470, top: 520 }}>
        <Sticker bg={bg as string} color={bg === B.blue ? B.white : B.ink} size={66}>{l}</Sticker>
      </Pop>
    ))}
    <Pop at={356.8} rot={3} from="right" style={{ right: 100, top: 130 }}>
      <div style={{ ...hard(), background: B.blue, color: B.white, padding: "34px 40px", width: 760, borderRadius: "40px 40px 0 40px" }}>
        <div style={{ fontFamily: F.black, fontSize: 56, textTransform: "uppercase", lineHeight: 1.05 }}>manda esse vídeo pra ele agora ↗</div>
      </div>
    </Pop>
    <Pop at={358.9} rot={-3} from="up" style={{ right: 140, bottom: 100 }}><Sticker bg={B.yellow} size={58}>salva o fim de semana</Sticker></Pop>
  </Bg>
);

/* ===================== 14 · RENDER ===================== */
export const RenderScene: React.FC = () => {
  const t = useT();
  const cmd = "npx remotion render";
  const n = Math.floor(Math.max(0, t - 369.2) * 16);
  const prog = Math.min(1, Math.max(0, (t - 372.4) / 3));
  return (
    <Bg color={B.ink}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 2.5px, transparent 2.5px)", backgroundSize: "44px 44px" }} />
      <Tag label="Render" bg={B.yellow} at={364.5} />
      <Pop at={364.8} rot={-2} from="left" style={{ left: 100, top: 160 }}><Title size={130} color={B.white}>um único <Hi>comando</Hi></Title></Pop>
      <Pop at={368.6} rot={1} from="up" style={{ left: 100, top: 400 }}>
        <div style={{ ...hard(B.yellow, 6, 12), background: "#15151a", width: 1000, padding: "34px 42px" }}>
          <div style={{ fontFamily: F.mono, fontSize: 52, color: B.white }}><span style={{ color: B.green }}>$ </span>{cmd.slice(0, n)}<span style={{ color: B.yellow }}>▌</span></div>
          <div style={{ height: 26, marginTop: 30, background: "#2a2a30", border: `4px solid ${B.yellow}` }}><div style={{ height: "100%", width: `${prog * 100}%`, background: B.yellow }} /></div>
          <div style={{ fontFamily: F.mono, fontSize: 28, color: "#9aa", marginTop: 12 }}>{prog >= 1 ? "✓ out/video.mp4 · 3840×2160" : "Rendering com a GPU…"}</div>
        </div>
      </Pop>
      <Pop at={371.0} rot={4} from="right" style={{ right: 130, top: 190 }}><Sticker bg={B.pink} size={150}>4K</Sticker></Pop>
      {[["sem fila de servidor", cue("sem fila", 0, 375.4), 380, -3], ["sem marca d'água", 377.2, 560, 2], ["sem mensalidade", cue("mensalidade", 0, 378.9), 740, -2]].map(([l, at, y, r]) => (
        <Pop key={l as string} at={at as number} rot={r as number} from="right" style={{ right: 100, top: y as number }}>
          <Sticker bg={B.white} size={50}>✕ {l}</Sticker>
        </Pop>
      ))}
      <Phase a={381.8} b={394.0}>
        <AbsoluteFill style={{ background: B.blue }}>
          <Pop at={381.9} rot={-1} from="left" style={{ left: 100, top: 130 }}><Title size={110}>o fluxo completo</Title></Pop>
          {[["pasta vazia", B.yellow], ["sua voz + IA", B.pink], ["MP4 em 4K", B.green]].map(([l, bg], i) => (
            <React.Fragment key={l as string}>
              <Pop at={383 + i * 1.6} rot={[-2, 2, -1][i]} from="up" style={{ left: 100 + i * 600, top: 470 }}>
                <div style={{ ...hard(), background: bg as string, color: B.ink, fontFamily: F.black, fontSize: 56, textTransform: "uppercase", width: 480, height: 260, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 20 }}>{l}</div>
              </Pop>
              {i < 2 && <Pop at={383.8 + i * 1.6} from="scale" style={{ left: 600 + i * 600, top: 560 }}><span style={{ fontFamily: F.black, fontSize: 100, color: B.yellow }}>→</span></Pop>}
            </React.Fragment>
          ))}
          <Pop at={388.6} rot={-3} from="up" style={{ left: 100, bottom: 90 }}><Sticker bg={B.white} size={46}>cada janela, menu e animação deste vídeo</Sticker></Pop>
        </AbsoluteFill>
      </Phase>
    </Bg>
  );
};

/* ===================== 15 · LINKS ===================== */
export const LinksScene: React.FC = () => (
  <Bg color={B.yellow} dots>
    <Tag label="Descrição" bg={B.pink} at={394.4} />
    <Pop at={394.6} rot={-2} from="left" style={{ left: 100, top: 160 }}><Title size={140} color={B.ink}>links e comandos<br />na <Hi bg={B.pink}>descrição</Hi></Title></Pop>
    <Pop at={395.6} rot={1} from="up" style={{ left: 100, top: 520 }}>
      <div style={{ ...hard(), background: B.white, width: 1250, padding: "28px 38px" }}>
        {["nodejs.org", "remotion.dev/docs", "npx create-video@latest", "npx remotion render"].map((l, i) => (
          <LinkRow key={l} at={396.2 + i * 1.5} label={l} />
        ))}
      </div>
    </Pop>
    <Pop at={400.6} rot={4} from="right" style={{ right: 100, bottom: 110 }}><Sticker bg={B.blue} color={B.white} size={50}>copia sem erro ↓</Sticker></Pop>
  </Bg>
);
const LinkRow: React.FC<{ at: number; label: string }> = ({ at, label }) => {
  const t = useT();
  const k = Math.min(1, Math.max(0, (t - at) / 0.25));
  return <div style={{ opacity: k, transform: `translateX(${(1 - k) * -40}px)`, fontFamily: F.mono, fontSize: 40, color: B.blue, padding: "8px 0" }}>↗ {label}</div>;
};

/* ===================== 16 · OUTRO ===================== */
export const OutroScene: React.FC = () => {
  const t = useT();
  const msg = "parte 2";
  const n = Math.floor(Math.max(0, t - cue("parte 2", 0, 405.5)) * 8);
  return (
    <Bg color={B.blue} dots>
      <Pop at={402.9} rot={-2} from="left" style={{ left: 100, top: 130 }}><Title size={150}>quer a <Hi bg={B.pink}>parte 2</Hi>?</Title></Pop>
      <Pop at={404.6} rot={2} from="up" style={{ left: 100, top: 470 }}>
        <div style={{ ...hard(), background: B.white, width: 1100, padding: 38 }}>
          <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 30, color: B.ink, opacity: 0.55 }}>Adicione um comentário…</div>
          <div style={{ fontFamily: F.black, fontSize: 90, color: B.ink, textTransform: "uppercase", marginTop: 12, minHeight: 100 }}>{msg.slice(0, n)}<span style={{ color: B.pink }}>|</span></div>
        </div>
      </Pop>
      <Pop at={cue("próximo vídeo", 0, 417.2)} rot={-4} from="right" style={{ right: 110, bottom: 110 }}><Sticker bg={B.yellow} size={52}>próximo vídeo →</Sticker></Pop>
      <Pop at={410.0} rot={3} from="right" style={{ right: 110, top: 150 }}><SubscribeMini /></Pop>
    </Bg>
  );
};
const SubscribeMini: React.FC = () => <Sticker bg={B.pink} size={48}>inscreva-se</Sticker>;

/* ===================== 5 · TIP card (close & reopen terminal) ===================== */
export const TipCard: React.FC = () => (
  <Bg color={B.yellow} dots>
    <Tag label="Um detalhe importante" bg={B.pink} at={113.4} />
    <Pop at={113.7} rot={-2} from="left" style={{ left: 100, top: 190 }}><Title size={150} color={B.ink}>feche o terminal.<br /><Hi bg={B.white}>abra um novo.</Hi></Title></Pop>
    <Pop at={cue("feche qualquer terminal", 0, 119.1)} rot={3} from="right" style={{ right: 110, top: 150 }}>
      <div style={{ ...hard(), background: "#0c0c0c", width: 520, height: 300, position: "relative" }}>
        <div style={{ height: 52, background: "#1f1f1f", color: B.white, fontFamily: F.mono, fontSize: 24, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 18px" }}>✕</div>
        <div style={{ fontFamily: F.mono, fontSize: 36, color: "#16c60c", padding: 26 }}>PS C:\&gt; _</div>
        <Cross at={cue("feche qualquer terminal", 0, 119.1) + 0.6} />
      </div>
    </Pop>
    <Pop at={cue("porque senão", 0, 123.4)} rot={-3} from="up" style={{ left: 100, bottom: 130 }}><Sticker bg={B.white} size={50}>senão o Windows não reconhece o comando</Sticker></Pop>
  </Bg>
);
