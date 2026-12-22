# 02 — Fatos e fontes: Claude Opus 5.6

Consulta em **2026-12-22**. ✔ confirmado · ⚠ com ressalva · ✖ não dizer · ? não verificado.

Fontes:
- **[GUIA]** https://claude.dev/blog/getting-the-most-out-of-opus-5-6/ (Addy Osmani, 2026-12-21)
- **[DOCS]** https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6
- **[NEWS]** https://www.anthropic.com/news/claude-opus-5-6
- **[MODELOS]** https://platform.claude.com/docs/en/about-claude/models/overview
- **[PREÇOS]** https://claude.com/pricing

> Todas são da própria Anthropic, que vende o produto. Atribuir os números a ela ("segundo a Anthropic"). As páginas foram lidas por um agente de leitura; **reabrir e conferir cada citação que for para a tela**.

| # | Afirmação | Veredito | Fonte | Como dizer |
|---|---|---|---|---|
| 1 | Lançado em 21/12/2026 | ✔ | NEWS | |
| 2 | Mesmo preço de API do Opus 5.5 (US$ 4 entrada / US$ 20 saída por milhão de tokens) | ✔ | MODELOS, NEWS | |
| 3 | Opus não está no plano grátis; está no Pro e acima | ✔ | PREÇOS | A página fala da família "Opus", sem citar 5.6 |
| 4 | Sonnet 5.6 é o padrão do plano grátis | ✔ | NEWS | Útil para quem não paga |
| 5 | Pro custa US$ 20/mês (US$ 17 no anual) | ✔ | PREÇOS | Preço em real: conferir no dia |
| 6 | Limite até 2x em planos elegíveis, de 21/12 a 3/1 | ✔ | NEWS | "até", "planos elegíveis"; perde validade |
| 7 | Esforço padrão é o médio, e o guia manda começar por ele | ✔ | GUIA, DOCS | |
| 8 | Níveis não equivalem aos do 5.5; vale testar o baixo | ✔ | GUIA, DOCS | |
| 9 | Ele faz mais verificações por conta própria, e muitas tarefas demoram mais | ✔ | GUIA | |
| 10 | Dá para limitar os testes por instrução | ✔ | GUIA | "Don't benchmark, compare old and new, or re-run passing tests unless I ask." |
| 11 | Dar a tarefa inteira com um jeito de conferir o resultado | ✔ | GUIA | |
| 12 | Mostrar imagem, print ou rascunho em vez de descrever | ✔ | GUIA | |
| 13 | Planejar uma segunda rodada, com direção específica e teto ("two rounds max") | ✔ | GUIA | |
| 14 | Remover regras antigas de estilo | ✔ | GUIA, DOCS | |
| 15 | "Make visuals look better." melhora o visual, mas gasta 15–40% mais tokens | ✔ | DOCS | Ótimo contraponto: qualidade custa limite |
| 16 | Venceu o 5.5 em xadrez: 98 vitórias, 2 empates, 0 derrotas | ⚠ | GUIA | Demonstração da própria Anthropic |
| 17 | Para liderar times de agentes ou dias de trabalho sozinho, o guia prefere o Fable 5.2 | ✔ | GUIA | |
| 18 | No nosso teste, o máximo usou 6,5x os tokens de saída e 7x o tempo do médio, com a mesma nota | ✔ | `testes/resultados.md` | "No meu teste". Não converter em % do limite do plano |
| 19 | "Estes 5 ajustes economizam X%" | ✖ | — | Só medimos esforço, frase (−18% de tokens) e Concise (sem economia) |
| 20 | `/effort medium` e `/effort status` | ✔ | https://code.claude.com/docs/en/model-config | Conferido no texto da página |
| 21 | O estilo Concise encurta as respostas (`/output-style concise`) | ✔ | https://code.claude.com/docs/en/output-styles | A página fala em respostas curtas; no nosso teste o total não caiu |
| 22 | No aplicativo, o esforço fica no nome do modelo, ao lado do botão de enviar | ✔ | https://support.claude.com/en/articles/8664678 | Ajuda em português confirma "Esforço", "Padrão" e "Máximo" (2026-12-22) |
| 23 | O plano Max 20x agora se chama Ultra | ✔ | https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan | |
| 24 | RTK: proxy de linha de comando que resume a saída dos comandos; o projeto avisa que cortar 90% da saída não corta 90% do custo | ✔ | https://github.com/rtk-ai/rtk | Não é da Anthropic nem uma skill; relatos abertos de falhas no Windows. Não medido |

## Os 5 ajustes propostos
1. Comece no **médio** (#7, #8).
2. Diga **quanto ele deve testar** (#9, #10).
3. Entregue a **tarefa inteira + como conferir** (#11).
4. **Mostre**, não descreva (#12).
5. Peça a **segunda rodada com teto** (#13).

O guia não apresenta "5 ajustes": a seleção é nossa. Dizer "separei 5 recomendações do guia", nunca "os 5 ajustes da Anthropic". Só os itens 1, 2 e 5 (teto) têm ligação direta com gasto; 3 e 4 evitam retrabalho, o que é **inferência nossa**.

## Testar antes de gravar
> Itens 1 a 3 feitos em 2026-12-22 (5 repetições): `testes/resultados.md`. Falta o item 4.

1. Mesma tarefa no 5.6 em baixo, médio e máximo: anotar tempo, uso do limite antes/depois e resultado.
2. Mesma tarefa com e sem a frase que limita testes.
3. Repetir cada caso ao menos 3 vezes e mostrar a variação.
4. Conferir onde fica o seletor de esforço no aplicativo em português.
