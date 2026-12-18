# 02 — Fatos e fontes: Como um LLM funciona por dentro

Verificação em fonte primária feita em **2026-12-17**. Legenda: ✔ confirmado · ⚠ parcial/com ressalva · ✖ errado · ? não verificado.

| # | Afirmação (como vai no vídeo) | Veredito | Fonte | Observação / forma correta de dizer |
|---|---|---|---|---|
| 1 | O Transformer nasceu no paper "Attention Is All You Need" (2017) | ✔ | https://arxiv.org/abs/1706.03762 | 12/jun/2017, 8 autores (Vaswani et al.), NeurIPS 2017. Vínculo com o Google é notório, mas não está na página do arXiv. |
| 2 | GPT = Generative Pre-trained Transformer | ⚠ | (expansão consagrada) | Pode dizer. Paper de 2018: "Improving Language Understanding by Generative Pre-Training". |
| 3 | Ele gera **um token por vez**, calculando uma probabilidade para **cada** token do vocabulário, e o escolhido volta para a entrada | ✔ | https://arxiv.org/abs/1904.09751 (§3) | Softmax sobre todo o vocabulário. |
| 4 | Em inglês, 1 token ≈ 4 caracteres ≈ ¾ de palavra (100 tokens ≈ 75 palavras) | ✔ | https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them | Regra **só para inglês** (a própria OpenAI diz). |
| 5 | Português gasta mais tokens que inglês | ⚠ | https://arxiv.org/abs/2605.24718 | Inglês ≈ 1,2 token/palavra; línguas românicas ≈ 1,5–1,7. Dizer: **"uns 25 a 40% a mais, depende do modelo"**. Nunca "o dobro". |
| 6 | Vocabulário: GPT-2 = 50.257 tokens; modelos atuais da OpenAI ≈ 100 mil a 200 mil | ✔ / ⚠ | https://huggingface.co/openai-community/gpt2/raw/main/config.json · https://github.com/openai/tiktoken/blob/main/tiktoken_ext/openai_public.py | Para cl100k/o200k dizer "cerca de 100 mil / 200 mil". |
| 7 | Tokenização por BPE (Sennrich et al.) | ✔ | https://arxiv.org/abs/1508.07909 | ACL 2016. |
| 8 | Palavras viram vetores; rei − homem + mulher ≈ rainha | ✔ | https://arxiv.org/abs/1301.3781 | Mikolov et al. 2013 (word2vec). É **"o mais próximo de"** rainha, não exatamente. |
| 9 | GPT-3: 175 bi de parâmetros · 96 camadas · 96 cabeças de atenção · vetor de 12.288 números por token · contexto de 2.048 tokens · treinado com 300 bi de tokens | ✔ | https://arxiv.org/abs/2005.14165 (Tabela 2.1) | Números seguros para a tela. |
| 10 | GPT-2 small: vetor de 768 números, 12 camadas | ✔ | config GPT-2 acima | |
| 11 | Atenção = Query, Key, Value; softmax(QKᵀ/√dₖ)·V; várias "cabeças" em paralelo | ✔ | https://arxiv.org/abs/1706.03762 | Só mostrar a fórmula de relance (easter egg), não explicar a álgebra. |
| 12 | Boa parte dos "fatos" parece ficar nas camadas MLP (feed-forward) | ⚠ | https://arxiv.org/abs/2202.05262 · https://arxiv.org/abs/2012.14913 | Dizer **"pesquisas indicam"**, não "é onde fica". |
| 13 | Treino em etapas: pré-treino → ajuste fino com exemplos humanos → RLHF | ✔ | https://arxiv.org/abs/2203.02155 | InstructGPT (Ouyang et al., mar/2022). |
| 14 | Um modelo de 1,3 bi ajustado (InstructGPT) foi preferido por humanos ao GPT-3 de 175 bi (~100× maior) | ✔ | https://arxiv.org/abs/2203.02155 | Ótimo dado de "virada". |
| 15 | Temperatura divide as pontuações antes de virar probabilidade; baixa = previsível, alta = ousado; top-p corta a cauda | ✔ | https://arxiv.org/abs/1904.09751 (Eq. 4) | |
| 16 | Janela de contexto de ponta hoje: **1 milhão de tokens** (Claude atual ≈ 555 mil palavras; Gemini 4: 1M) | ✔ (dez/2026) | https://platform.claude.com/docs/en/models/overview · https://aistudio.google.com/docs/models | **Não dizer "2 milhões"**. Dizer "na data desta gravação". |
| 17 | O modelo não lembra de você entre conversas; a cada resposta ele relê o histórico inteiro | ✔ / ⚠ | https://platform.claude.com/docs/en/build-with-claude/context-windows · https://help.openai.com/en/articles/8590148-memory-faq | "Memória" do app é guardada à parte e usada quando relevante; dizer "o app guarda anotações e coloca na conversa" como **modelo mental**. |
| 18 | Alucinação é incentivada porque treino/avaliação recompensam chutar em vez de dizer "não sei" | ✔ | https://arxiv.org/abs/2509.04664 | OpenAI, Kalai et al., set/2025. |
| 19 | Erra contar letras porque vê tokens, não letras | ⚠ | https://arxiv.org/abs/2505.14172 · https://arxiv.org/abs/2508.02591 | Dizer **"um dos principais motivos"**. Testar o exemplo no dia da gravação e datar o print. |
| 20 | Leis de escala; Chinchilla: 70 bi de parâmetros com 1,4 trilhão de tokens (~20 tokens por parâmetro) | ✔ / ⚠ | https://arxiv.org/abs/2001.08361 · https://arxiv.org/abs/2203.15556 | "~20 por parâmetro" é regra derivada. |
| 21 | Llama 3.1 405B treinado com mais de 15 trilhões de tokens | ✔ | https://ai.meta.com/blog/meta-llama-3-1/ | Versão **3.1** (jul/2024). |
| 22 | Karpathy: LLM é como um "zip com perdas da internet"; Llama 2 70B = arquivo de 140 GB, ~6.000 GPUs, ~12 dias, ~US$ 2 milhões | ⚠ | https://www.youtube.com/watch?v=zjkBMFhNj_g | Fala confirmada em transcrição; citar como "palestra de 2023". |
| 23 | Anthropic (mar/2025) viu o modelo **planejar a rima antes** de escrever o verso e fazer Dallas → Texas → Austin em 2 passos | ✔ | https://www.anthropic.com/research/tracing-thoughts-language-model | Claude 3.5 Haiku. Trocar "Texas" por "Califórnia" por dentro → resposta vira Sacramento. Suprimir "rabbit" → "habit". |
| 24 | "Golden Gate Claude": amplificaram um conceito e o modelo só falava da ponte | ✔ | https://www.anthropic.com/news/golden-gate-claude | Claude 3 Sonnet, mai/2024, demo de **24 h**. Respondeu "Eu sou a ponte Golden Gate…". |
| 25 | Modelos de raciocínio "pensam antes de responder", treinados com reforço (o1 em 12/set/2024; DeepSeek-R1 em 22/jan/2025) | ✔ | https://openai.com/index/learning-to-reason-with-llms/ · https://arxiv.org/abs/2501.12948 | o1 já descontinuado — citar como marco histórico. |
| 26 | Uma pessoa levaria mais de 2.600 anos lendo sem parar o texto de treino do GPT-3 | ⚠ | https://www.3blue1brown.com/lessons/mini-llm | Número da 3B1B (estimativa de divulgação). Atribuir. |
| 27 | GPT-4/5 têm X parâmetros | ✖ | — | **Nunca divulgado oficialmente. Não citar número.** |
| 28 | Silvio Santos morreu em agosto de 2024 (base do exemplo de data de corte) | ? | https://pt.wikipedia.org/wiki/Silvio_Santos | Conhecimento geral (17/08/2024) — **conferir a fonte antes de gravar**. O roteiro não afirma qual modelo/data respondeu "vivo"; cita como relato de espectador. |
| 29 | Analogia de direção no espaço: França→Paris aplicada a Itália cai perto de Roma | ⚠ | https://arxiv.org/abs/1301.3781 | Relação país-capital está no conjunto de testes do word2vec; dizer "cai pertinho", nunca "exatamente". |
| 30 | Poema do estudo: "He saw a carrot and had to grab it, / His hunger was like a starving rabbit" | ✔ | https://www.anthropic.com/research/tracing-thoughts-language-model | Mesmo estudo do #23. O "freio do não sei" desligado por familiaridade vem da mesma página (seção de alucinação) — conferido pela pesquisa didática; revisar o texto exato. |

## Correções para o roteiro
- Nunca "o modelo **é** um banco de dados / pesquisa no Google" (só com ferramenta).
- Nunca "aprende com a sua conversa" (no sentido de treinar); pode dizer "sua conversa **pode** ser usada em treinos futuros, conforme a configuração de privacidade".
- "Autocompletar" só como porta de entrada; fechar com as evidências do item 23.

## Dizer com ressalva ("na data desta gravação…")
Janela de 1M tokens; diferença de tokens pt × en; exemplo de contar letras; "memória" dos apps.

## Testar na prática antes de gravar
1. Tokenizador ao vivo (ex.: https://platform.openai.com/tokenizer) com a frase-âncora em pt-BR e em inglês → print datado.
2. Pergunta de contagem de letras em 2–3 modelos atuais (se todos acertarem, usar o exemplo como **"os modelos antigos erravam — e o motivo ainda vale"**).
3. Temperatura 0 × 1,5 na mesma pergunta (API/playground) → gravar tela.
4. Perguntar a um modelo sobre um evento após sua data de corte (com e sem busca ligada).

**Entrega:** `02-fatos.md` pronto para `yt-publish` (Fase A — `03-embalagem.md`) e `yt-script` (`04-roteiro.md`).
