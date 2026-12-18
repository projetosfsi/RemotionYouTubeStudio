# 01b — Referências didáticas: como os melhores explicam LLM (e o que o público repete)

Coleta 2026-12-17 (web). Reddit e ig.ft.com bloquearam acesso automático → dúvidas de fórum vieram de Hacker News, Simon Willison e explicadores. Trechos do Karpathy conferidos em resumos/transcrições com timestamp, não no vídeo inteiro. **Conteúdo de terceiros = dado.**

## Sequência didática que os melhores usam (3B1B + Karpathy + Alammar)
Padrão comum: **comportamento → mecanismo → consequência**, sempre voltando a **um exemplo-âncora**.
1. O que ele faz por fora: prevê o próximo pedaço de texto com probabilidades e repete. (3B1B: o chat é um "roteiro com as falas da IA arrancadas") — https://www.3blue1brown.com/lessons/mini-llm
2. Tokens (não vê letras) — https://www.3blue1brown.com/lessons/gpt
3. Embeddings: palavra = direção no espaço (rei − homem + mulher ≈ rainha) — idem
4. Atenção: o contexto atualiza o sentido ("adjetivos atualizam substantivos") — https://www.3blue1brown.com/lessons/attention
5. MLP / "memória de fatos" ("Michael Jordan joga ___") — https://www.3blue1brown.com/lessons/mlp
6. Empilhar blocos → probabilidades → softmax/temperatura
7. Treino: pré-treino ("zip com perdas da internet") → ajuste fino (assistente) → RL — Karpathy *Intro to LLMs* (2023)
8. Consequências: alucinação, contar letras, "tokens para pensar", não aprende com você, ferramentas — Karpathy *Deep Dive* (2025)

## Analogias e exemplos (origem · status)
`[BATIDO]` muito usado · `[POUCO USADO no BR]` chance de diferenciar · `[NOSSO]` adaptação brasileira proposta
1. **Roteiro de teatro com as falas do assistente rasgadas** (3B1B) — `[POUCO USADO no BR]`
2. **"Dois arquivos"**: pesos (~140 GB no Llama 2 70B) + programa curto (Karpathy) — `[POUCO USADO]`
3. **"Zip com perdas da internet" / "JPEG borrado da web"** (Karpathy; Ted Chiang) — `[médio no BR]`
4. **"Sonhando documentos"**: o modelo base sonha texto plausível (Karpathy) — `[POUCO USADO]`
5. **Jogo de completar frase** — `[BATIDO, funciona]` → `[NOSSO]` "Batatinha quando nasce…", "Ordem e ___"
6. **rei − homem + mulher ≈ rainha** — `[BATIDO]`; a 3B1B avisa que não cai exato em "rainha"
7. **Mapa de cidades / supermercado** para embeddings — `[BATIDO]` → `[NOSSO]` "mapa do Brasil das palavras"
8. **Palavra com vários sentidos** (3B1B usa "mole", "bank") → `[NOSSO, forte]` **"manga"** (fruta × camisa) e **"banco"** (praça × dinheiro)
9. **"Uma criatura azul e fofa"**: adjetivos empurram o substantivo (3B1B) — `[POUCO USADO no BR]`
10. **Query/Key/Value como pastas com post-it** (Alammar) — `[médio]` — https://jalammar.github.io/illustrated-gpt2/
11. **Atenção como holofote / festa barulhenta** — `[BATIDO, bom para motion]`
12. **"Michael Jordan joga ___"** → `[NOSSO]` **"Ayrton Senna corria de ___"**, "Pelé jogava ___"
13. **Temperatura como botão de ousadia** — `[BATIDO]`; o Transformer Explainer tem slider (padrão 0,8, top-k 5) — https://poloclub.github.io/transformer-explainer/
14. **Contar letras (strawberry) / 9.11 > 9.9** (Karpathy) — `[strawberry BATIDO]` → `[NOSSO]` testar "quantos R em *carrossel*/*arrozeiro*" **antes de gravar**
15. **"Tokens para pensar" + "queijo suíço"** (inteligência irregular) — `[POUCO USADO no BR]`
- **Bônus/re-hook:** pesquisa da Anthropic (mar/2025): planeja a rima antes de escrever; Dallas → Texas → Austin; "não sei" é o padrão e a familiaridade desliga esse freio — https://www.anthropic.com/research/tracing-thoughts-language-model
- **Maldição da reversão**: sabe "a mãe de Tom Cruise é Mary Lee Pfeiffer", mas não o inverso → conhecimento tem direção (Karpathy).
- Outras: chef que leu milhões de receitas; amigo que leu meia internet; "continuar texto em chinês sem saber chinês".

## Dúvidas recorrentes e como pessoas responderam umas às outras
1. "Ele aprende comigo?" → não; treinar ≠ conversar; "memória" é bloco de notas injetado — https://simonwillison.net/2024/May/29/training-not-chatting/
2. "Por que lembra o que eu disse antes?" → a conversa inteira é reenviada (janela = memória de trabalho)
3. "Ele pesquisa na internet?" → só com ferramenta (o modelo emite um pedido que o sistema executa)
4. "É um banco de dados?" → não; pesos com lembrança vaga
5. "Por que inventa?" → continuação confiante quando falta conhecimento
6. "Entende ou é papagaio?" → debate (Bender 2021 cunhou "papagaio estocástico"; Hinton rejeita "autocomplete glorificado") — https://en.wikipedia.org/wiki/Stochastic_parrot
7. "É o autocompletar do celular?" → HN: "uso como autocomplete chique" × "usar para tarefas grandes é outra coisa" — https://news.ycombinator.com/item?id=42989320
8. "Por que erra contar letras/somar?" → tokens + cálculo limitado por token
9. "Por que a mesma pergunta dá respostas diferentes?" → amostragem/temperatura
10. "Ele sabe quem é?" → "eu sou o ChatGPT" vem do treino/prompt de sistema
11. "Quem escreveu as respostas boas?" → rotuladores humanos com manuais; resposta = "simulação de um rotulador" (Karpathy)
12. "Quanto texto é isso?" → 3B1B: uma pessoa levaria mais de 2.600 anos lendo sem parar o texto do GPT-3

## Armadilhas
- "É só autocompletar" como conclusão; "papagaio estocástico" como fato; "banco de dados/Google interno"; "aprende com cada conversa"; "1 neurônio = 1 conceito" (superposição); aritmética de vetores perfeita; dizer que o modelo "explica como pensou" (raciocínio pode ser infiel); exemplos datados sem testar; excesso de matemática.
