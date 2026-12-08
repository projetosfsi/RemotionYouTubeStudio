#!/usr/bin/env python3
"""hookscore.py — avaliador de hooks (ganchos de abertura) para YouTube em pt-BR.

Avalia 5 dimensões (0 a 100 cada) e calcula um veredito ponderado:
  60% da média + 40% do elo mais fraco (weakest-link weighting).
Um hook forte em 4 critérios e morto em 1 vaza retenção exatamente no ponto fraco.

Uso:
    py -3.12 .agents/skills/yt-script/hookscore.py hooks.txt          # um hook por linha, ranqueado
    py -3.12 .agents/skills/yt-script/hookscore.py --hook "sua frase" # avalia um único hook
    py -3.12 .agents/skills/yt-script/hookscore.py --json hooks.txt   # saída JSON

Aviso de honestidade:
  Esta é uma heurística textual para detectar rapidamente hooks genéricos, vazios ou
  com "venenos de retenção" antes de gravar. Uma nota baixa é sinal forte para reescrever;
  uma nota alta não garante viralização sozinha (depende da entrega visual, voz e tema).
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
with open(os.path.join(HERE, "hooks.json"), encoding="utf-8") as fh:
    DATA = json.load(fh)
FORMULAS = DATA["hooks"]


def strip_accents(text: str) -> str:
    nfkd = unicodedata.normalize("NFKD", text)
    return "".join(ch for ch in nfkd if not unicodedata.combining(ch))


def norm(text: str) -> str:
    return strip_accents(text).lower()


# Palavras de enchimento / vícios que enfraquecem a abertura
ENCHIMENTO = {
    "basicamente", "literalmente", "realmente", "tipo", "entao", "galera", "pessoal",
    "bem-vindos", "bem-vindo", "ola", "oi", "fala", "hoje", "video", "canal",
    "inscreva", "inscreve", "like", "sininho", "curte", "compartilha",
}

# Adjetivos inflados sem lastro (clickbait genérico)
VAGO = {
    "incrivel", "absurdo", "insano", "surreal", "revolucionario", "definitivo",
    "supremo", "poderoso", "epico", "segredo", "magico", "fantastico", "espetacular",
    "impressionante", "brutal", "monstruoso", "inacreditavel",
}

CONCRETO = re.compile(
    r"\b("
    r"r\$\s*\d[\d.,]*|"
    r"\$\s*\d[\d.,]*|"
    r"\d[\d.,]*\s?(%|k|m|x|h|min|seg|s)\b|"
    r"\d+\s+(segundos?|minutos?|horas?|dias?|semanas?|meses|anos?|mil|milhoes|bilhoes|passos?|erros?|vezes|videos?|canais?|clientes?|reais)\b|"
    r"(dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|vinte|trinta|cem|mil)\s+(segundos?|minutos?|horas?|dias?|semanas?|meses|anos?|passos?|erros?|vezes|jeitos?|ferramentas?)\b"
    r")",
    re.I,
)

VOCE = re.compile(
    r"\b(voce|voces|vc|seu|sua|seus|suas|te|teu|tua|contigo|pra voce|para voce|a gente|nosso|nossa)\b",
    re.I,
)

APOSTA = re.compile(
    r"\b("
    r"perder|perdendo|perdeu|gastar|gastando|queimar|desperdicar|errar|erro|erros|"
    r"falhar|falha|falhou|quebrar|quebrou|travar|travou|custa|custo|risco|perigo|"
    r"antes de|nunca mais|morre|morrem|morrendo|mata|matando|destroi|destruindo|"
    r"desistem|desistir|despencam|despenca|armadilha|sozinho|sozinha|dinheiro|"
    r"faturar|faturou|empresa|lucro|tempo|horas|trabalho|pare de|para de|nao publique|nao faca"
    r")\b",
    re.I,
)

CURIOSIDADE = re.compile(
    r"\b("
    r"por que|porque|como|qual|quais|o que|mas|so que|porem|ninguem|quase ninguem|"
    r"escondido|escondida|invisivel|oculto|oculta|verdadeiro|verdadeira|real motivo|motivo real|aconteceu|"
    r"descobri|descobrir|ate que|ate eu|quanto mais|sem |zero |paradoxo|contrario|mentira|mito|"
    r"olha |veja |testei|tentei|analisei|dissequei|revelar|mostrar"
    r")\b",
    re.I,
)

FECHAMENTO_PRECOCE = re.compile(
    r"\b(porque ele|porque isso|ja que|ou seja|em resumo|para concluir|a resposta e)\b",
    re.I,
)

VENENOS = [
    (re.compile(r"\b(fala galera|ola pessoal|oi pessoal|sejam? bem[- ]vindos?|bem[- ]vindos? ao canal)\b", re.I),
     "Abertura de vinheta/saudação ('fala galera' / 'bem-vindos'): corte e comece direto no gancho."),
    (re.compile(r"\b(nesse video|neste video|no video de hoje|hoje eu vou falar sobre|hoje vamos falar)\b", re.I),
     "Abertura estilo sumário/aula ('no vídeo de hoje eu vou falar sobre'): troque por promessa, resultado ou conflito."),
    (re.compile(r"\b(deixa o like|se inscreve|inscreva-se|ativa o sininho)\b", re.I),
     "Pedido de inscrição/like antes de entregar valor: mova o CTA para o final."),
    (re.compile(r"\b(primeiro vamos|primeiro eu vou).*?\b(depois|em seguida)\b", re.I),
     "Listagem de sumário na abertura: venda a transformação ou mistério, não o índice do vídeo."),
]


def palavras(texto: str) -> list[str]:
    return re.findall(r"[a-z0-9%$'-]+", norm(texto))


def especificidade(texto: str) -> int:
    w = palavras(texto)
    if not w:
        return 0
    tn = norm(texto)
    nums = len(CONCRETO.findall(tn))
    vagos = sum(1 for x in w if x in VAGO)
    ench = sum(1 for x in w if x in ENCHIMENTO)
    score_val = 34 + nums * 22 - vagos * 15 - ench * 6
    # Nomes próprios ou siglas no meio da frase (ferramentas, marcas, plataformas)
    tokens_orig = texto.split()[1:]
    proprios = sum(
        1 for tok in tokens_orig
        if len(tok) >= 2 and tok[0].isupper() and not tok.startswith(("'", '"', "(", "—", "-"))
    )
    score_val += min(20, 7 * proprios)
    return max(0, min(100, score_val))


def direcao_voce(texto: str) -> int:
    tn = norm(texto)
    n = len(VOCE.findall(tn))
    primeiras = " ".join(tn.split()[:7])
    bonus_inicio = 28 if VOCE.search(primeiras) else 0
    # Se for experimento forte em 1ª pessoa ('eu testei', 'eu tenho 48h'), dá base mais justa
    primeira_pessoa = 18 if re.search(r"\b(eu|meu|minha)\b", primeiras) else 0
    return max(0, min(100, 26 + n * 20 + bonus_inicio + (primeira_pessoa if n == 0 else 0)))


def apostas(texto: str) -> int:
    tn = norm(texto)
    n = len(APOSTA.findall(tn))
    bonus_concreto = 14 if CONCRETO.search(tn) else 0
    return max(0, min(100, 24 + n * 24 + bonus_concreto))


def curiosidade(texto: str) -> int:
    tn = norm(texto)
    n = len(CURIOSIDADE.findall(tn))
    pergunta = 18 if texto.strip().endswith("?") else 0
    contraste = 14 if re.search(r"\b(mas|so que|porem|ate que|ate eu|quanto mais|sem )\b", tn) else 0
    fechou_cedo = -18 if FECHAMENTO_PRECOCE.search(tn) else 0
    return max(0, min(100, 24 + n * 16 + pergunta + contraste + fechou_cedo))


def brevidade(texto: str) -> int:
    n = len(palavras(texto))
    if n == 0:
        return 0
    # Em pt-BR falado (~160-185 ppm), 10-28 palavras equivalem a ~4-11 segundos
    if 10 <= n <= 28:
        return 100
    if n < 10:
        return max(30, 100 - (10 - n) * 10)
    return max(10, 100 - (n - 28) * 5)


CRITERIOS = [
    ("ESPECIFICIDADE", especificidade),
    ("DIRECIONAMENTO", direcao_voce),
    ("APOSTA/RISCO", apostas),
    ("CURIOSIDADE", curiosidade),
    ("BREVIDADE", brevidade),
]

CORRECOES = {
    "ESPECIFICIDADE": "troque adjetivos genéricos por um número real, prazo, ferramenta ou caso concreto",
    "DIRECIONAMENTO": "traga 'você' (ou a dor direta do espectador) já nas 7 primeiras palavras",
    "APOSTA/RISCO": "deixe explícito o que está em jogo — tempo, dinheiro, erro caro ou risco real",
    "CURIOSIDADE": "abra uma lacuna clara ('mas...', 'só que...', pergunta ou contraste) sem entregar a resposta ainda",
    "BREVIDADE": "enxugue para a faixa de 10 a 28 palavras (~4 a 11 segundos falados) em ritmo direto",
}


def detectar_venenos(texto: str) -> list[str]:
    tn = norm(texto)
    return [msg for padrao, msg in VENENOS if padrao.search(tn)]


def classificar(texto: str) -> tuple[str, int]:
    tn = norm(texto)
    melhor, acertos = None, 0
    for f in FORMULAS:
        n = sum(1 for p in f.get("match", []) if re.search(p, tn, re.I))
        if n > acertos:
            melhor, acertos = f, n
    return (melhor["name"] if melhor else "Sem fórmula clara"), acertos


def avaliar(texto: str) -> dict:
    partes = {nome: fn(texto) for nome, fn in CRITERIOS}
    venenos = detectar_venenos(texto)
    vals = list(partes.values())
    veredito = round(0.6 * (sum(vals) / len(vals)) + 0.4 * min(vals))
    if venenos:
        veredito = max(0, veredito - 12 * len(venenos))
    formula, acertos = classificar(texto)
    faixa = "FORTE" if veredito >= 72 else "APROVEITÁVEL" if veredito >= 55 else "FRACO"
    elo_fraco = min(partes, key=partes.get)
    return {
        "hook": texto.strip(),
        "palavras": len(palavras(texto)),
        "notas": partes,
        "veredito": veredito,
        "faixa": faixa,
        "formula": formula,
        "padroes_casados": acertos,
        "elo_mais_fraco": elo_fraco,
        "como_melhorar": CORRECOES[elo_fraco],
        "alertas": venenos,
    }


def imprimir_relatorio(r: dict) -> None:
    print(f"\n  {r['hook']}")
    print(f"  {'-' * min(76, max(24, len(r['hook'])))}")
    for k, v in r["notas"].items():
        print(f"    {k:<15} {v:3d}  {'#' * (v // 5)}")
    print(f"    {'VEREDITO':<15} {r['veredito']:3d}  {r['faixa']}  ({r['palavras']} palavras)")
    if r["padroes_casados"]:
        palavra = "padrão casado" if r["padroes_casados"] == 1 else "padrões casados"
        print(f"    fórmula         {r['formula']}  ({r['padroes_casados']} {palavra})")
    else:
        print("    fórmula         Sem fórmula clara (cuidado: pode estar soando como resumo e não gancho)")
    print(f"    elo mais fraco  {r['elo_mais_fraco']} — {r['como_melhorar']}")
    for alerta in r["alertas"]:
        print(f"    [ALERTA]        {alerta}")


def main(argv: list[str]) -> int:
    as_json = "--json" in argv
    args = [a for a in argv if a != "--json"]
    if not args:
        print("Uso: py -3.12 hookscore.py [--json] (--hook \"frase\" | arquivo.txt)", file=sys.stderr)
        return 2

    if args[0] == "--hook":
        if len(args) < 2:
            print("Erro: informe o texto após --hook", file=sys.stderr)
            return 2
        linhas = [" ".join(args[1:])]
    else:
        with open(args[0], encoding="utf-8") as fh:
            linhas = [ln.strip() for ln in fh if ln.strip() and not ln.strip().startswith("#")]

    resultados = [avaliar(ln) for ln in linhas]
    resultados.sort(key=lambda item: item["veredito"], reverse=True)

    if as_json:
        print(json.dumps(resultados, ensure_ascii=False, indent=2))
    else:
        for r in resultados:
            imprimir_relatorio(r)
        print()
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
