"""Gera os efeitos sonoros do canal (material proprio, sem download). Uso: py -3.12 efeitos.py pasta_saida"""
import math, random, struct, sys, wave
from pathlib import Path
R = 48000; random.seed(7)
def salvar(nome, f, dur):
    y = [f(i / R) for i in range(int(dur * R))]; m = max(map(abs, y))
    with wave.open(str(Path(sys.argv[1]) / f"{nome}.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
        w.writeframes(b"".join(struct.pack("<h", int(v / m * 20000)) for v in y))
Path(sys.argv[1]).mkdir(parents=True, exist_ok=True)
e = [0.0]
def sopro(t):
    corte = 0.02 + 0.16 * math.sin(math.pi * min(1, t / 0.6)) ** 2
    e[0] += corte * (random.uniform(-1, 1) - e[0]); return e[0] * math.sin(math.pi * min(1, t / 0.6)) ** 2
salvar("sopro", sopro, 0.62)
salvar("gota", lambda t: math.sin(2 * math.pi * (520 * t + 900 * t * t)) * math.exp(-t * 26) * min(1, t * 400), 0.25)
salvar("clique", lambda t: (math.sin(2 * math.pi * 1900 * t) + 0.5 * math.sin(2 * math.pi * 3100 * t)) * math.exp(-t * 170), 0.06)
