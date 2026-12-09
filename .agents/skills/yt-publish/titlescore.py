#!/usr/bin/env python3
"""titlescore.py — avaliador de títulos e sinergia Título↔Capa para YouTube em pt-BR.

Avalia 5 dimensões (0 a 100 cada) com média ponderada de elo mais fraco (60% média + 40% mínimo):
  1. TRUNCAMENTO   — sobrevive no celular (~50 chars), desktop (~65–70) e limite YouTube (100)
  2. FLUENCIA      — clareza, ausência de CAIXA ALTA excessiva, spam de pontuação ou burocracia
  3. PSICOLOGIA    — lacuna de curiosidade, contraste, alerta/aversão à perda ou promessa clara
  4. ESPECIFICIDADE — concretude (números reais, ferramenta/tema concreto, sem adjetivo vazio)
  5. SINERGIA CAPA — não-duplicação com o texto da capa (quando --capa é informado)

Uso:
    py -3.12 .agents/skills/yt-publish/titlescore.py --titulo "Seu título"
    py -3.12 .agents/skills/yt-publish/titlescore.py --titulo "Seu título" --capa "TEXTO DA CAPA"
    py -3.12 .agents/skills/yt-publish/titlescore.py titulos.txt --capa "A CONTA REAL"
    py -3.12 .agents/skills/yt-publish/titlescore.py --json --titulo "Seu título"

Aviso de honestidade:
  Heurística textual baseada em limites reais de exibição e ciência de títulos (Robertson 2023,
  Alter & Oppenheimer 2009, Loewenstein 1994, Janiszewski & Uy 2008). Nota baixa sinaliza risco
  real de truncamento, repetição ou fraqueza; nota alta ainda precisa ser validada contra a
  promessa real do vídeo e a concorrência da pesquisa.
"""
import json
import os
import re
import sys
import unicodedata

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8")

HERE = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(HERE, "titulos.json"), encoding="utf-8") as fh:
    DATA = json.load(fh)
FORMULAS = DATA["formulas"]

STOPWORDS = {
    "a", "o", "as", "os", "um", "uma", "uns", "umas", "de", "do", "da", "dos", "das",
    "em", "no", "na", "nos", "nas", "por", "para", "pra", "com", "sem", "e", "ou",
    "que", "se", "ao", "aos", "como", "mais", "menos", "muito", "isso", "esse", "essa",
    "este", "esta", "seu", "sua", "seus", "suas", "voce", "eu", "ele", "ela", "te",
}

SIGLAS_OK = {
    "IA", "AI", "API", "VPS", "PC", "TV", "4K", "HD", "CTR", "SEO", "MIT", "CLI",
    "WSL", "WSL2", "SSH", "SQL", "PDF", "CSV", "PNG", "JPG", "MP4", "CVE", "CVSS",
    "R$", "US$", "CEO", "CTO", "GPU", "CPU", "RAM", "USB", "DIY", "BR", "PT", "LLM",
}

VAGOS = {
    "incrivel", "absurdo", "insano", "surreal", "revolucionario", "definitivo",
    "supremo", "epico", "magico", "fantastico", "espetacular", "impressionante",
    "inacreditavel", "melhor de todos", "sensacional",
}

GATILHOS = re.compile(
    r"\b("
    r"ninguem|verdade|mentira|mito|erro|erros|falha|cuidado|antes de|nao |"
    r"pare de|para de|custo|conta real|quanto custa|sem |zero|vs\.?|versus|contra|"
    r"vale a pena|por que|testei|tentei|troquei|sozinh[oa]|real|pratica|mudou|"
    r"quebrou|torrar|perder|risco|armadilha|segredo|ocult[oa]|por dentro|do zero"
    r")\b",
    re.I,
)

CONCRETO = re.compile(
    r"\b("
    r"r\$\s*\d[\d.,]*|us\$\s*\d[\d.,]*|\$\s*\d[\d.,]*|"
    r"\d[\d.,]*\s?(%|k|m|x|h|min|s)\b|"
    r"\d+\s+(segundos?|minutos?|horas?|dias?|semanas?|meses|anos?|mil|milhoes|erros?|passos?|regras?|ajustes?|agentes?|vezes)\b|"
    r"202[4-9]"
    r")",
    re.I,
)


def strip_accents(text: str) -> str:
    nfkd = unicodedata.normalize("NFKD", text)
    return "".join(ch for ch in nfkd if not unicodedata.combining(ch))


def norm(text: str) -> str:
    return strip_accents(text).lower()


def palavras_chave(texto: str) -> set[str]:
    toks = re.findall(r"[a-z0-9]+", norm(texto))
    return {t for t in toks if len(t) >= 3 and t not in STOPWORDS}


def truncamento(titulo: str) -> tuple[int, list[str]]:
    n = len(titulo.strip())
    alertas = []
    if n == 0:
        return 0, ["Título vazio."]
    if n > 100:
        alertas.append(f"Ultrapassa o limite técnico oficial do YouTube ({n}/100 caracteres).")
        return 10, alertas
    if 38 <= n <= 60:
        score = 100
    elif 30 <= n < 38:
        score = 88
    elif 61 <= n <= 68:
        score = 82
        alertas.append(f"{n} chars: pode truncar no celular (~50 chars). Confira se a promessa já está inteira antes do caractere 50.")
    elif n < 30:
        score = max(50, 88 - (30 - n) * 2)
    else:
        score = max(25, 82 - (n - 68) * 3)
        alertas.append(f"Título longo ({n} chars): vai cortar no celular e provavelmente no desktop (~65–70 chars).")
    return score, alertas


def fluencia(titulo: str) -> tuple[int, list[str]]:
    alertas = []
    score = 100
    palavras = re.findall(r"[A-Za-zÀ-ÿ0-9$]+", titulo)
    caps_gritando = [
        p for p in palavras
        if len(p) >= 3 and p.isupper() and p not in SIGLAS_OK and not p.isdigit()
    ]
    if len(caps_gritando) >= 3:
        score -= 30
        alertas.append(f"Excesso de CAIXA ALTA ({', '.join(caps_gritando[:4])}): reduz fluência e parece spam.")
    elif len(caps_gritando) == 2:
        score -= 10

    if re.search(r"[!?]{2,}", titulo):
        score -= 22
        alertas.append("Pontuação exagerada ('!!' ou '??'): evite sensacionalismo barato.")

    if titulo.count("(") + titulo.count("[") >= 2:
        score -= 14
        alertas.append("Mais de um bloco entre parênteses/colchetes: simplifique a leitura.")

    if len(re.findall(r"\|", titulo)) >= 2:
        score -= 18
        alertas.append("Excesso de barras '|' estilo SEO antigo: prefira frase natural para humanos.")

    tn = norm(titulo)
    vagos_achados = [v for v in VAGOS if re.search(rf"\b{re.escape(v)}\b", tn)]
    if vagos_achados:
        score -= 14 * len(vagos_achados)
        alertas.append(f"Adjetivo inflado/vago ({', '.join(vagos_achados)}): troque por fato concreto.")

    return max(0, min(100, score)), alertas


def psicologia(titulo: str) -> tuple[int, list[str]]:
    tn = norm(titulo)
    hits = len(GATILHOS.findall(tn))
    q = 12 if "?" in titulo else 0
    contraste = 12 if re.search(r"(:|—| - |\()", titulo) else 0
    score = 32 + hits * 20 + q + contraste
    # Checar se tem gatilho nos primeiros 50 caracteres (zona nobre mobile)
    zona_nobre = norm(titulo[:50])
    if GATILHOS.search(zona_nobre):
        score += 12
    alertas = []
    if hits == 0 and "?" not in titulo:
        alertas.append("Pouca tensão/curiosidade: soa como rótulo técnico neutro. Adicione contraste, alerta, erro ou pergunta.")
    return max(0, min(100, score)), alertas


def especificidade(titulo: str) -> tuple[int, list[str]]:
    tn = norm(titulo)
    nums = len(CONCRETO.findall(tn))
    tokens = titulo.split()
    proprios = sum(
        1 for tok in tokens
        if len(tok) >= 2 and tok[0].isupper() and tok not in {"Como", "Por", "O", "A", "Os", "As", "Se", "Eu", "Não", "Antes"}
    )
    score = 40 + nums * 22 + min(28, proprios * 9)
    alertas = []
    if nums == 0 and proprios <= 1:
        alertas.append("Baixa especificidade: nomeie a ferramenta/cenário concreto ou um número real.")
    return max(0, min(100, score)), alertas


def sinergia_capa(titulo: str, capa: str | None) -> tuple[int, list[str]]:
    if not capa or not capa.strip():
        return 85, []
    kt = palavras_chave(titulo)
    kc = palavras_chave(capa)
    if not kc:
        return 90, []
    sobreposicao = kt & kc
    taxa = len(sobreposicao) / len(kc)
    alertas = []
    if taxa >= 0.5:
        score = 25
        alertas.append(
            f"Duplicação alta com a capa ({round(taxa * 100)}%: {', '.join(sorted(sobreposicao))}). "
            "Título e capa devem se complementar sem repetir palavras."
        )
    elif taxa >= 0.3:
        score = 62
        alertas.append(
            f"Sobreposição moderada com a capa ({', '.join(sorted(sobreposicao))}): tente liberar esse espaço para uma ideia complementar."
        )
    else:
        score = 100
    return score, alertas


def classificar(titulo: str) -> tuple[str, str]:
    tn = norm(titulo)
    melhor, hits = None, 0
    for f in FORMULAS:
        n = sum(1 for p in f.get("match", []) if re.search(p, tn, re.I))
        if n > hits:
            melhor, hits = f, n
    if melhor:
        return melhor["name"], melhor["superficie"]
    return "Livre / Sem fórmula clara", "Indefinida"


CORRECOES = {
    "TRUNCAMENTO": "enxugue para 45–62 caracteres com a promessa completa antes do caractere 50",
    "FLUENCIA": "remova excesso de CAIXA ALTA, pontuação repetida, barras '|' ou adjetivos vazios",
    "PSICOLOGIA": "injete contraste, alerta real, erro oculto ou lacuna de curiosidade nos primeiros 50 caracteres",
    "ESPECIFICIDADE": "ancore num número real, prazo, ferramenta ou cenário concreto (sem inventar dados)",
    "SINERGIA CAPA": "reescreva o título ou a capa para que cada um entregue metade diferente da história",
}


def avaliar(titulo: str, capa: str | None = None) -> dict:
    titulo = titulo.strip()
    t_s, a1 = truncamento(titulo)
    f_s, a2 = fluencia(titulo)
    p_s, a3 = psicologia(titulo)
    e_s, a4 = especificidade(titulo)
    c_s, a5 = sinergia_capa(titulo, capa)

    notas = {
        "TRUNCAMENTO": t_s,
        "FLUENCIA": f_s,
        "PSICOLOGIA": p_s,
        "ESPECIFICIDADE": e_s,
    }
    if capa:
        notas["SINERGIA CAPA"] = c_s

    vals = list(notas.values())
    veredito = round(0.6 * (sum(vals) / len(vals)) + 0.4 * min(vals))
    faixa = "FORTE" if veredito >= 75 else "APROVEITÁVEL" if veredito >= 58 else "FRACO"
    formula, superficie = classificar(titulo)
    elo_fraco = min(notas, key=notas.get)
    preview_mobile = titulo if len(titulo) <= 50 else titulo[:47].rstrip() + "..."
    return {
        "titulo": titulo,
        "caracteres": len(titulo),
        "preview_mobile_50": preview_mobile,
        "capa_testada": capa or None,
        "notas": notas,
        "veredito": veredito,
        "faixa": faixa,
        "formula": formula,
        "superficie": superficie,
        "elo_mais_fraco": elo_fraco,
        "como_melhorar": CORRECOES[elo_fraco],
        "alertas": a1 + a2 + a3 + a4 + a5,
    }


def imprimir(r: dict) -> None:
    print(f"\n  {r['titulo']}")
    print(f"  {'-' * min(76, max(24, len(r['titulo'])))}")
    print(f"    mobile (50c)    {r['preview_mobile_50']}  ({r['caracteres']} chars)")
    if r["capa_testada"]:
        print(f"    capa            {r['capa_testada']}")
    for k, v in r["notas"].items():
        print(f"    {k:<15} {v:3d}  {'#' * (v // 5)}")
    print(f"    {'VEREDITO':<15} {r['veredito']:3d}  {r['faixa']}")
    print(f"    fórmula         {r['formula']}  (superfície: {r['superficie']})")
    print(f"    elo mais fraco  {r['elo_mais_fraco']} — {r['como_melhorar']}")
    for a in r["alertas"]:
        print(f"    [ALERTA]        {a}")


def main(argv: list[str]) -> int:
    as_json = False
    capa = None
    titulo_direto = None
    arquivos = []

    i = 0
    while i < len(argv):
        arg = argv[i]
        if arg == "--json":
            as_json = True
        elif arg == "--capa" and i + 1 < len(argv):
            capa = argv[i + 1]
            i += 1
        elif arg == "--titulo" and i + 1 < len(argv):
            titulo_direto = argv[i + 1]
            i += 1
        else:
            arquivos.append(arg)
        i += 1

    if titulo_direto is not None:
        linhas = [titulo_direto]
    elif arquivos:
        with open(arquivos[0], encoding="utf-8") as fh:
            linhas = [ln.strip() for ln in fh if ln.strip() and not ln.strip().startswith("#")]
    else:
        print(
            'Uso: py -3.12 titlescore.py [--json] [--capa "TEXTO"] (--titulo "Título" | arquivo.txt)',
            file=sys.stderr,
        )
        return 2

    resultados = [avaliar(ln, capa) for ln in linhas]
    resultados.sort(key=lambda x: x["veredito"], reverse=True)

    if as_json:
        print(json.dumps(resultados, ensure_ascii=False, indent=2))
    else:
        for r in resultados:
            imprimir(r)
        print()
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
