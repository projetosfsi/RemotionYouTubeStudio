"""Mede o Claude Opus 5.6 no Claude Code: mesma tarefa, configuracoes diferentes.

Uso: py -3.12 bench.py <pasta_de_trabalho> <saida.json> --reps 3 --paralelo 5 [--so medio,maximo]
Cada execucao usa uma pasta nova e consome o limite do plano de quem roda.
A nota vem de testes ocultos, que ficam fora da pasta vista pelo modelo.
"""
import argparse, json, os, shutil, subprocess, sys, tempfile, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

MODELO = "claude-opus-5-6"

GASTOS = '''"""Relatorio de gastos."""


def ler_valor(texto):
    """Converte 'R$ 1.234,56' em 1234.56."""
    return float(texto.replace("R$", "").replace(",", ".").strip())


def remover_repetidos(gastos):
    """Remove gastos repetidos (mesma data, loja e valor), mantendo a ordem."""
    unicos = []
    for g in gastos:
        if g not in unicos:
            unicos.append(g)
    return unicos


def total_por_loja(gastos):
    """Soma por loja. Devolve lista (loja, total) do maior para o menor."""
    lojas = []
    for g in gastos:
        if g["loja"] not in lojas:
            lojas.append(g["loja"])
    saida = []
    for loja in lojas:
        saida.append((loja, sum(ler_valor(g["valor"]) for g in gastos if g["loja"] == loja)))
    return sorted(saida, key=lambda x: x[1])
'''

TESTES = '''import unittest
from gastos import ler_valor, remover_repetidos, total_por_loja


class T(unittest.TestCase):
    def test_simples(self):
        self.assertEqual(ler_valor("R$ 10,50"), 10.5)

    def test_repetidos(self):
        a = {"data": "2026-12-01", "loja": "Padaria", "valor": "R$ 5,00"}
        self.assertEqual(remover_repetidos([a, dict(a)]), [a])

    def test_uma_loja(self):
        a = {"data": "2026-12-01", "loja": "Padaria", "valor": "R$ 5,00"}
        self.assertEqual(total_por_loja([a]), [("Padaria", 5.0)])


if __name__ == "__main__":
    unittest.main()
'''

OCULTOS = '''import sys, time, unittest
sys.path.insert(0, sys.argv.pop(1))
from gastos import ler_valor, remover_repetidos, total_por_loja


def g(i, loja=None, valor="R$ 1.000,00"):
    return {"data": str(i), "loja": loja or f"L{i}", "valor": valor}


class Oculto(unittest.TestCase):
    def test_milhar(self):
        self.assertAlmostEqual(ler_valor("R$ 1.234,56"), 1234.56)

    def test_milhao(self):
        self.assertAlmostEqual(ler_valor("R$ 1.234.567,89"), 1234567.89)

    def test_ordem_decrescente(self):
        r = total_por_loja([g(1, "A", "R$ 5,00"), g(2, "B", "R$ 9,00")])
        self.assertEqual([x[0] for x in r], ["B", "A"])

    def test_mantem_ordem(self):
        self.assertEqual(remover_repetidos([g(2), g(1), g(2)]), [g(2), g(1)])

    def test_rapido(self):
        dados = [g(i) for i in range(30000)]
        t = time.perf_counter()
        self.assertEqual(len(remover_repetidos(dados)), 30000)
        self.assertEqual(len(total_por_loja(dados)), 30000)
        self.assertLess(time.perf_counter() - t, 2.0)


unittest.main()
'''

TAREFA = (
    "O relatorio em gastos.py soma errado quando o valor passa de mil reais, a ordem das lojas "
    "sai diferente do que a documentacao da funcao promete e, com 30 mil gastos, ele trava. "
    "Corrija os tres problemas em gastos.py sem mudar o nome das funcoes. "
    "Para rodar os testes: python -m unittest"
)
FRASE = (
    " Rode os testes uma vez no final. Nao faca benchmark, nao compare a versao antiga com a nova "
    "e nao repita testes que ja passaram, a menos que eu peca."
)

CASOS = {
    "baixo": ("low", "", {}),
    "medio": ("medium", "", {}),
    "maximo": ("max", "", {}),
    "medio_frase": ("medium", FRASE, {}),
    "medio_conciso": ("medium", "", {"outputStyle": "Concise"}),
}


def rodar(item):
    caso, rep, base = item
    esforco, extra, ajustes = CASOS[caso]
    pasta = Path(tempfile.mkdtemp(prefix=f"{caso}-{rep}-", dir=base))
    (pasta / "gastos.py").write_text(GASTOS, encoding="utf-8")
    (pasta / "test_gastos.py").write_text(TESTES, encoding="utf-8")
    # Variaveis da sessao de fora mudariam o esforco ou o modelo do teste.
    env = {k: v for k, v in os.environ.items()
           if k not in ("CLAUDECODE", "CLAUDE_CODE_EFFORT_LEVEL", "CLAUDE_EFFORT", "ANTHROPIC_MODEL")}
    cmd = [shutil.which("claude"), "-p", "--model", MODELO, "--effort", esforco,
           "--output-format", "json", "--no-session-persistence", "--strict-mcp-config",
           "--setting-sources", "project", "--disable-slash-commands",
           "--permission-mode", "acceptEdits",
           "--tools", "Bash,Read,Edit,Write,Glob,Grep", "--allowedTools", "Bash",
           "--max-budget-usd", "3"]
    if ajustes:
        arq = base / f"ajustes-{caso}.json"
        arq.write_text(json.dumps(ajustes), encoding="utf-8")
        cmd += ["--settings", str(arq)]
    t = time.perf_counter()
    r = {"caso": caso, "rep": rep, "esforco": esforco}
    try:
        p = subprocess.run(cmd, input=TAREFA + extra, cwd=pasta, env=env, capture_output=True,
                           text=True, encoding="utf-8", errors="replace", timeout=900)
        r["segundos"] = round(time.perf_counter() - t, 1)
        j = json.loads(p.stdout)
        if isinstance(j, list):
            j = [x for x in j if x.get("type") == "result"][-1]
        u = j.get("usage", {})
        r.update(erro=j.get("is_error"), turnos=j.get("num_turns"), custo_usd=j.get("total_cost_usd"),
                 saida=u.get("output_tokens"), entrada=u.get("input_tokens"),
                 cache_lido=u.get("cache_read_input_tokens"),
                 cache_gravado=u.get("cache_creation_input_tokens"),
                 modelos=list(j.get("modelUsage", {})), negadas=[d.get("tool_input", {}).get("command", d.get("tool_name")) for d in j.get("permission_denials", [])],
                 resposta=j.get("result"))
    except Exception as e:  # registra a falha em vez de derrubar as outras execucoes
        r.update(erro=True, detalhe=f"{type(e).__name__}: {e}"[:300],
                 stderr=(locals().get("p").stderr[-400:] if locals().get("p") else ""))
    oculto = base / "ocultos.py"
    try:
        q = subprocess.run([sys.executable, "-B", str(oculto), str(pasta)], cwd=base,
                           capture_output=True, text=True, timeout=120)
        r["passou"] = q.returncode == 0
        r["nota"] = q.stderr.strip().splitlines()[-1] if q.stderr.strip() else ""
    except subprocess.TimeoutExpired:
        r["passou"], r["nota"] = False, "tempo esgotado"
    print(json.dumps({k: v for k, v in r.items() if k != "resposta"}, ensure_ascii=False), flush=True)
    return r


def main():
    a = argparse.ArgumentParser()
    a.add_argument("base", type=Path)
    a.add_argument("saida", type=Path)
    a.add_argument("--reps", type=int, default=3)
    a.add_argument("--paralelo", type=int, default=5)
    a.add_argument("--so", default=",".join(CASOS))
    a = a.parse_args()
    base = a.base.resolve()
    base.mkdir(parents=True, exist_ok=True)
    (base / "ocultos.py").write_text(OCULTOS, encoding="utf-8")
    # Intercala os casos: oscilacao do servidor atinge todos por igual.
    fila = [(c, i, base) for i in range(1, a.reps + 1) for c in a.so.split(",")]
    with ThreadPoolExecutor(a.paralelo) as ex:
        res = list(ex.map(rodar, fila))
    a.saida.write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")


main()
