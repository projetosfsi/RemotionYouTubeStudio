"""Gera o tempo de cada palavra da narracao final (whisper local do FFmpeg).
Uso: py -3.12 legendas.py narracao-final.wav pasta_do_modelo saida.ts
Os tempos de inicio apos pausas sao corrigidos pelo silencio medido no audio.
"""
import json, re, subprocess, sys, difflib, unicodedata
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
wav, modelo, saida = str(Path(sys.argv[1]).resolve()), sys.argv[2], Path(sys.argv[3]).resolve()
TROCAS = {"cloud": "Claude", "cloud.md": "CLAUDE.md", "token": "tokens"}

def ff(*a):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *a], cwd=modelo, capture_output=True)
    return r.stdout.decode("utf-8", "replace"), r.stderr.decode("utf-8", "replace")

err = ff("-i", wav, "-af", "silencedetect=n=-30dB:d=0.18", "-f", "null", "-")[1]
fins = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
inis = [float(x) for x in re.findall(r"silence_start: ([-\d.]+)", err)]
pausas = list(zip(inis, fins))
total = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav], capture_output=True, text=True).stdout)
cortes, alvo = [0.0], 24
while total - cortes[-1] > 28:
    c = [(b - a, (a + b) / 2) for a, b in pausas if cortes[-1] + 12 < (a + b) / 2 < cortes[-1] + 28]
    cortes.append(max(c)[1])
cortes.append(total)

def bloco(i):
    a, z = cortes[i], cortes[i + 1]
    def w(extra):
        return ff("-ss", f"{a:.3f}", "-to", f"{z:.3f}", "-i", wav, "-af",
                  f"aresample=16000,whisper=model=ggml-large-v3-turbo.bin:language=pt:queue=30:{extra}:destination=-", "-f", "null", "-")[0]
    pal = w("format=text").split()
    tok = [(int(m[1]) / 1000 + a, int(m[2]) / 1000 + a, m[3]) for m in re.finditer(r'"start":(\d+),"end":(\d+),"text":"(.*)"\}', w("format=json:max_len=1"))]
    ct = [(ch, s + (e - s) * k / max(1, len(t)), s + (e - s) * (k + 1) / max(1, len(t))) for s, e, t in tok for k, ch in enumerate(t)]
    cp = [(ch, n) for n, p in enumerate(pal) for ch in p]
    t = {}
    for x, y, n in difflib.SequenceMatcher(None, [c[0].lower() for c in ct], [c[0].lower() for c in cp], autojunk=False).get_matching_blocks():
        for k in range(n):
            t.setdefault(cp[y + k][1], []).append((ct[x + k][1], ct[x + k][2]))
    return [[p, min(v[0] for v in t[n]), max(v[1] for v in t[n])] if n in t else [p, None, None] for n, p in enumerate(pal)], z

with ThreadPoolExecutor(3) as ex:
    P = [p for b, _ in ex.map(bloco, range(len(cortes) - 1)) for p in b]
sem = sum(p[1] is None for p in P)
for i, p in enumerate(P):                       # palavra sem tempo: encosta na anterior
    if p[1] is None:
        p[1] = p[2] = P[i - 1][2] if i else 0
for a, b in pausas:                             # a palavra apos a pausa comeca quando o som volta
    if b - a < 0.25: continue
    c = [p for p in P if a - 0.05 <= p[1] <= b + 0.35]
    if c:
        for p in c: p[1] = max(p[1], b)
        c[0][1] = b
    for p in P:
        if p[1] < a < p[2]: p[2] = a
for i in range(1, len(P)):
    P[i][1] = max(P[i][1], P[i - 1][1] + 0.02)
out = []
for i, (t, s, e) in enumerate(P):
    nu = t.strip('.,?!:;"').lower()
    if nu in TROCAS: t = re.sub(re.escape(nu), TROCAS[nu], t, flags=re.I)
    fim = max(s + 0.06, min(e, P[i + 1][1] if i + 1 < len(P) else e + 9))
    out.append({"text": (" " if i else "") + t, "startMs": round(s * 1000), "endMs": round(fim * 1000), "timestampMs": None, "confidence": None})
saida.write_text('import type { Caption } from "@remotion/captions";\n\nexport const CAPTIONS: Caption[] = ' + json.dumps(out, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
print(len(out), "palavras |", sem, "sem tempo proprio |", len(cortes) - 1, "blocos")
