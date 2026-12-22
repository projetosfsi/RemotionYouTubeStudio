# Teste próprio: Opus 5.6 no Claude Code

**2026-12-22**, Claude Code 2.1.355, modelo `claude-opus-5-6`, 25 execuções (5 por configuração). Script: `bench.py`. Dados: `resultados.json`.

**Tarefa:** corrigir 3 problemas (soma errada acima de mil reais, ordem invertida, lentidão com 30 mil itens) em um arquivo Python pequeno. Correção conferida por 5 testes ocultos.

| Configuração | Acertou | Tempo (mediana) | Tempo (mín–máx) | Tokens de saída (mediana) | Tokens (mín–máx) | Custo equivalente na API |
|---|---|---|---|---|---|---|
| Baixo | 5/5 | 21,7 s | 18,9–28,6 | 1.875 | 1.689–2.484 | US$ 0,087 |
| **Médio (padrão)** | 5/5 | 24,6 s | 20,7–25,0 | 1.913 | 1.846–2.305 | US$ 0,088 |
| **Máximo** | 5/5 | 171,6 s | 113,4–209,5 | 12.465 | 10.969–18.755 | US$ 0,414 |
| Médio + frase que limita testes | 5/5 | 17,8 s | 15,4–22,5 | 1.565 | 1.374–1.856 | US$ 0,078 |
| Médio + estilo Concise | 5/5 | 25,4 s | 21,5–27,5 | 2.112 | 1.741–2.414 | US$ 0,101 |

## O que dá para dizer
- Máximo contra médio: **6,5x os tokens de saída, 7x o tempo, 4,7x o custo**, com a mesma nota. As faixas nem se encostam.
- A frase reduziu cerca de **18% dos tokens e 28% do tempo**. As faixas se encostam: dizer "no meu teste", não prometer o número.
- O Concise encurtou a resposta final (937 contra 1.199 caracteres), mas **não reduziu** os tokens totais.
- Baixo e médio empataram.

## O que NÃO dá para dizer
- Que o máximo nunca vale a pena. A tarefa era simples e todas as configurações tiraram nota máxima; o teste não mede ganho em tarefa difícil.
- Quanto isso representa em **% do limite do plano**: não foi medido. O custo é o equivalente na API, não uma cobrança.
- Que vale para o aplicativo: só o Claude Code foi medido.

## Condições
Até 8 execuções ao mesmo tempo, em ordem intercalada; sem MCP, sem skills e sem configurações pessoais. Os pilotos ficaram fora: neles, comandos foram bloqueados por uma permissão mal configurada, e um teste oculto cobrava algo que a tarefa não pedia.

Frase testada: "Rode os testes uma vez no final. Não faça benchmark, não compare a versão antiga com a nova e não repita testes que já passaram, a menos que eu peça." (enviada sem acentos)
