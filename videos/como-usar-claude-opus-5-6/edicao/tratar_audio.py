"""Trata a narracao: encurta pausas, equilibra a voz e ajusta o volume para o YouTube.

Uso: py -3.12 tratar_audio.py original.mp3 saida.wav [--cta cta.mp3 --em 165.1]
--em = segundo do audio ORIGINAL onde a CTA entra (deve cair dentro de uma pausa).
O original nunca e alterado. Grava saida.json com o mapa de tempos original -> tratado.
"""
import argparse, json, re, subprocess, tempfile
from pathlib import Path

LIMIAR = "-38dB"       # abaixo disso e pausa (a voz original fica perto de -26 LUFS)
PISO = 0.5             # pausas ate aqui ficam como estao
TETO = 0.8             # pausa mais longa que sobra (troca de assunto)
ALVO, PICO = -14.0, -1.5
VOZ = ("highpass=f=75,deesser=i=0.2,"
       "acompressor=threshold=-26dB:ratio=2.5:attack=12:release=160:knee=6")


def ff(*a):
    p = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-y", *map(str, a)],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    if p.returncode:
        raise SystemExit(p.stderr[-1500:])
    return p.stderr


def duracao(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of",
                                 "csv=p=0", str(f)], capture_output=True, text=True).stdout)


def volume(f):
    s = ff("-i", f, "-af", "loudnorm=print_format=json", "-f", "null", "-")
    j = json.loads(s[s.rindex("{"):s.rindex("}") + 1])
    return float(j["input_i"]), float(j["input_tp"])


def trechos(f, pausas=None, cauda=0.6):
    """Devolve os pedacos a manter. O corte sai do MEIO da pausa, com respiro dos dois lados.

    pausas = {segundo em que a fala volta: duracao desejada}, para mandar em pausas especificas.
    """
    pausas = pausas or {}
    piso = 0.3 if pausas else PISO
    limiar = "-46dB" if pausas else LIMIAR   # a CTA chega aqui 8 dB mais baixa
    d = duracao(f)
    s = ff("-i", f, "-af", f"silencedetect=n={limiar}:d={piso}", "-f", "null", "-")
    ini = [float(x) for x in re.findall(r"silence_start: ([-\d.]+)", s)]
    fim = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", s)] + [d]
    out, pos = [], 0.0
    for a, b in zip(ini, fim):
        a, b, p = max(a, 0), min(b, d), min(b, d) - max(a, 0)
        if a < 0.05:                       # silencio inicial
            pos = max(0.0, b - 0.15); continue
        if b > d - 0.1:                    # silencio final
            d = min(d, a + cauda); break
        fica = next((v for k, v in pausas.items() if abs(k - b) < 0.15),
                    p if pausas else min(TETO, PISO + 0.2 * (p - PISO)))
        if p - fica > 0.03:
            out.append((pos, a + fica / 2)); pos = b - fica / 2
    return out + [(pos, d)]


def juntar(f, partes, saida, extra=""):
    g = "".join(f"[0:a]atrim={a:.4f}:{b:.4f},asetpts=PTS-STARTPTS[s{i}];" for i, (a, b) in enumerate(partes))
    g += "".join(f"[s{i}]" for i in range(len(partes))) + f"concat=n={len(partes)}:v=0:a=1{extra}[o]"
    ff("-i", f, "-filter_complex", g, "-map", "[o]", "-ar", 48000, "-ac", 1, "-c:a", "pcm_s24le", saida)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("original", type=Path); p.add_argument("saida", type=Path)
    p.add_argument("--cta", type=Path); p.add_argument("--em", type=float)
    p.add_argument("--pausas-cta", default="", help="ex.: 3.53=0.7,7.75=0.35")
    a = p.parse_args()
    partes = trechos(a.original)
    with tempfile.TemporaryDirectory() as t:
        t = Path(t); bruto = t / "bruto.wav"
        if a.cta:
            antes = [(x, min(y, a.em)) for x, y in partes if x < a.em]
            depois = [(max(x, a.em), y) for x, y in partes if y > a.em]
            juntar(a.original, antes, t / "1.wav"); juntar(a.original, depois, t / "3.wav")
            # Mono ANTES de medir: a mesma voz em estereo mede 3 dB a mais. O declip suaviza picos estourados.
            mono = t / "cta.wav"
            ff("-i", a.cta, "-af", "volume=-8dB,aformat=sample_fmts=dblp:channel_layouts=mono,adeclip",
               "-ar", 48000, "-c:a", "pcm_f32le", mono)
            ganho = volume(a.original)[0] - volume(mono)[0]    # iguala a voz da CTA a do resto
            pausas = {float(k): float(v) for k, v in (x.split("=") for x in a.pausas_cta.split(",") if x)}
            juntar(mono, trechos(mono, pausas, 0.35), t / "2.wav", f",volume={ganho - 1:.2f}dB,treble=g=-3:f=6500")  # -1 dB e menos agudo: medido contra a narracao
            ff("-i", t / "1.wav", "-i", t / "2.wav", "-i", t / "3.wav", "-filter_complex",
               "[0:a][1:a][2:a]concat=n=3:v=0:a=1[o]", "-map", "[o]", "-c:a", "pcm_s24le", bruto)
        else:
            juntar(a.original, partes, bruto)
        voz = t / "voz.wav"
        ff("-i", bruto, "-af", VOZ, "-ar", 48000, "-c:a", "pcm_s24le", voz)
        ganho = ALVO - volume(voz)[0]
        for _ in range(3):                 # o limitador come um pouco do volume: corrige e mede de novo
            ff("-i", voz, "-af", f"volume={ganho:.2f}dB,aresample=192000,"
               f"alimiter=limit={PICO - 0.3}dB:attack=4:release=60:level=0,aresample=48000",
               "-c:a", "pcm_s24le", a.saida)
            i, tp = volume(a.saida)
            if abs(ALVO - i) < 0.2:
                break
            ganho += ALVO - i
    mapa, pos = [], 0.0
    for x, y in partes:
        mapa.append({"orig_ini": round(x, 3), "orig_fim": round(y, 3), "novo_ini": round(pos, 3)}); pos += y - x
    a.saida.with_suffix(".json").write_text(json.dumps(
        {"cta_em_original": a.em if a.cta else None, "trechos_sem_cta": mapa}, indent=1), encoding="utf-8")
    print(f"{duracao(a.original):.1f}s -> {duracao(a.saida):.1f}s | {len(partes) - 1} cortes internos | {i:.1f} LUFS | pico {tp:.1f} dBTP")


main()
