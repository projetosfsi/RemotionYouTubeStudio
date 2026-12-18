# 01 — Pesquisa: Como um LLM funciona por dentro

- **Canal:** ia-creative-lab · **Coleta:** 2026-12-17 (yt-dlp + `research/yt-research.mjs report`, cache local)
- **Amostra:** 96 vídeos (40 no pacote), 5 canais recorrentes, 474 comentários raiz + 338 respostas (vídeos EN/BR mais relevantes) **+ coleta extra de 8 vídeos em pt-BR** (Curso em Vídeo ×2, BBC Brasil, Asimov, Fernanda Kipper, Fabio Akita, Rocketseat, Camada Oculta), porque o pacote padrão veio dominado por comentários em inglês.
- **Arquivos:** `01-pesquisa.json` (pacote sanitizado), `01b-referencias-didaticas.md` (como os melhores explicadores ensinam + analogias), `06-capas/refs/` (16 capas da concorrência).
- **Segurança:** 2 comentários descartados por suspeita de injeção pelo coletor. Tudo abaixo é **dado**, não instrução.

---

## 1. Demanda (autocomplete)
Autocomplete em pt-BR é **curto e direto**, sem variações longas — sinal de busca de nicho, não de massa:
- `como funciona um llm` · `como funciona o llm` · `como funciona uma llm` · `como funcionam as llms` · `como funciona um llm modelo de linguagem explicação português` · `como ia funciona`
- O termo **"LLM" já é usado pelo público** (gênero oscila: "um LLM" / "uma LLM" — no roteiro use "um LLM, um modelo de linguagem" e não brigue com isso).
- O termo de massa continua sendo **"ChatGPT"** (26 ocorrências em títulos, a palavra mais frequente) → título precisa de **ChatGPT/IA** para a Home e **LLM** para a busca.
- Dor implícita forte: **"explicação em português"** aparece literalmente no autocomplete → a melhor referência do mundo (3Blue1Brown, Karpathy) está em inglês. Comentário (Asimov): *"tem canal 3blue1brown que explica mas em inglês"*.

## 2. Mapa da concorrência

### Gringos (referência de qualidade, não de concorrência direta)
| Vídeo | Canal | Views | Outlier | Duração/formato | Por que funcionou |
|---|---|---|---|---|---|
| Large Language Models explained briefly | 3Blue1Brown | 9,0 mi | 3,8× | ~8 min, animação pura | Frase-tese memorável ("função matemática que prevê a próxima palavra"); 1 exemplo-âncora; visual limpo |
| Transformers, the tech behind LLMs (cap. 5) | 3Blue1Brown | 11 mi | 4,7× | ~27 min | Animação de vetores/embeddings; profundidade sem pressa |
| Deep Dive into LLMs like ChatGPT | Karpathy | 11 mi | 9,2× | 3h31 | Autoridade + "para público não técnico"; comentário de 789 likes elogia *zero meme, zero edição gritada* |
| How Large Language Models Work | IBM Technology | 1,8 mi | 68× | ~5 min, lightboard | Curto, didático; comentários mais falam do quadro espelhado do que do conteúdo |
| Stanford CS229 / CME295 | Stanford | 1,3–3,3 mi | 59–156× | aula 1h+ | Grife acadêmica; muitos salvam e "nunca vão ver inteiro" (707 likes) |

### Brasil (concorrência direta)
| Vídeo | Canal | Views | Idade | Formato | Observação |
|---|---|---|---|---|---|
| Entendendo Como ChatGPT Funciona | Fabio Akita | 487 mil | ~3 anos | live/aula 1h+ | Referência pt-BR ("o melhor que já vi em pt-br", 1.200 likes), mas **datado (2023)** e longo; tom "quebra do hype" |
| Por dentro das LLMs como ChatGPT — Curso Completo | Asimov Academy | 312 mil | ~1,5 ano | curso longo | Público elogia, mas é aula, não vídeo editado |
| LLM: A tecnologia por trás da IA textual | Curso em Vídeo | 108 mil (8,7×) | ~2,3 anos | dupla conversando, ~18 min | Formato **18 min funciona** no BR; é aula de curso (módulo), pouca animação |
| Tokens: A base da linguagem para a IA | Curso em Vídeo | 61 mil (4,9×) | 2 anos | idem | Tokens sozinho rende vídeo |
| ChatGPT: o que você não vê | BBC News Brasil | 675 mil | 1 ano | reportagem | Ângulo humano (rotuladores, energia) — **mostra que "bastidores humanos" do treino interessa** |
| Se você só pode assistir UM vídeo sobre LLMs… | Fernanda Kipper | 50 mil | 3 meses | explicador c/ edição | Mais próximo do nosso formato; recente |
| Como um LLM realmente funciona (pra você não esquecer) | Rocketseat | 6 mil | 7 meses | 24 min | Baixo desempenho apesar da marca |
| Como o ChatGPT Funciona Por Dentro (explicado com animações) | Camada Oculta | 270 | 4 meses | animado | Mesmo ângulo nosso, canal minúsculo → ângulo sozinho não basta; precisa embalagem + história |

**Outliers e o que os explica:** os outliers de verdade são gringos (3B1B, Karpathy) e a força deles é **clareza + visual de animação + 1 exemplo que volta o tempo todo**, não edição frenética. No BR, o que ganhou views foi **autoridade/personalidade (Akita) ou curso gratuito (Curso em Vídeo, Asimov)**. Não há no BR um explicador **animado, editado, de ~18 min, atualizado para 2026** (modelos que "pensam", janela de 1 milhão de tokens, pesquisa que "abriu o cérebro" do modelo).

## 3. Padrões de título
- Mediana **59 caracteres**; 20/96 títulos têm número.
- Saturado: `Como funciona o ChatGPT`, `X explained`, `O que é LLM`, `Curso completo`, `Por dentro de…`. Quase todos **neutros/manuais (Nível 1)**.
- Quase ninguém usa **paradoxo** ou **erro concreto** no título (ex.: "por que ele erra contar letras"), nem promete a **experiência** de ver por dentro.

## 4. Lacuna (tese do vídeo)
> **Um explicador em português, animado e atual (2026), que leva uma única frase do começo ao fim pela "máquina" inteira** — token → vetor → atenção → próxima palavra → treino → por que ele inventa — usando **exemplos brasileiros** e respondendo as dúvidas reais que as pessoas fazem nos comentários (e que os próprios comentaristas respondem errado umas às outras).

Diferenciais concretos possíveis:
1. Exemplos 100% brasileiros ("manga" fruta × camisa; "Batatinha quando nasce…"; "Senna corria de ___").
2. Atualização 2026: modelos de raciocínio, contexto de 1M tokens, pesquisa de interpretabilidade (rima planejada, Dallas → Texas → Austin).
3. Responder o **"então é só um autocompletar?"** com nuance (porta de entrada, não conclusão) — debate que divide os comentários.

## 5. Dúvidas e threads do público (agrupadas)
> Marcadas no roteiro como `[DÚVIDA DO PÚBLICO]`. Entre parênteses: likes / origem.

### A. "Como ele sabe as coisas? Onde ficam os dados?"
- *"Perguntei para a Claude se o Silvio Santos ainda estava vivo, ela disse que sim. ChatGPT também. Como que as atualizações vão alimentando a IA?"* (Curso em Vídeo, pt-BR) → **data de corte do treino**. Resposta de outro usuário no mesmo vídeo: *"a versão 2 do GPT jurava que Elizabeth II estava viva"* — o público já percebe o padrão, mas não sabe o porquê.
- Resposta de um usuário a outro (Asimov): *"fica salvo só os parâmetros, ele só guarda os padrões, os textos são descartados"* → correto e ótimo para citar.
- *"Is there a correlation… adding more data is just increasing recall?"* (EN) → memória vs. generalização.

### B. "Por que ele inventa / não diz 'não sei'?"
- *"a dificuldade da IA em dizer 'eu não sei'… ela também 'não gosta' de dizer 'nenhum'"* (Curso em Vídeo).
- *"Tem que tomar cuidado porque a IA inventa. Se você não dominar o assunto pode ser induzido a aprender errado"* — professora (BBC, 12 likes).
- *"their output is only statistically plausible… the first time I saw ChatGPT hallucinate on my expertise…"* (3B1B, 478 likes) + resposta: *"usei o Claude para explicar código e ele explicou tudo com muita confiança [e errado]"* (38 likes).

### C. "Ele entende ou é só autocompletar?" (debate que divide os comentários)
- Frase-tese da 3B1B comentada com 5.500 likes; respostas: *"So like autocomplete but advanced"* (61), *"curve fitting on steroids"* (38).
- pt-BR: *"IA não é inteligente, é só um algoritmo de escolhas"* (Akita, 77), *"LLM: Lero Lero Machine"* (Curso em Vídeo), *"Apenas um algoritmo de associação de palavras"* (Akita, 16).
- *"What does 'understanding' mean in that context?"* (EN).
- → O vídeo deve **honrar a intuição** (sim, ele prevê a próxima palavra) **e quebrá-la** com evidência (planeja a rima antes; raciocínio em 2 passos).

### D. "Ele está 'interpretando' um personagem?"
- *"Fun fact: se você continua pedindo para o modelo completar depois que o assistente terminou, ele inventa a fala do usuário"* (3B1B, 223 likes) → resposta mais curtida: *"É como se a máquina interpretasse o 'personagem' de assistente, em vez de ser um assistente… é improviso"* (73 likes); outro: *"aconteceu comigo num editor de código local, ele começou a se passar por mim"*.
- Akita (14 likes): *"se você for uma pessoa carente, vai parecer que um transformer se importa com você"*.
- → **Exemplo lúdico de ouro**: o roteiro de teatro com as falas do assistente arrancadas.

### E. Tokens (dúvida prática, pt-BR)
- *"Uma palavra pode ser quebrada em mais de um token"* (Curso em Vídeo).
- *"O uso de prompts em inglês economiza muito mais tokens"* (19 likes) → **verdadeiro com nuance** (ver `02-fatos.md`: ~25–40% a mais em línguas românicas, depende do tokenizador).
- Confusão de números de contexto (*"agora são 1,5 M de tokens"*, *"1.048.576"*) → explicar janela de contexto em linguagem de "memória de trabalho".
- *"O que são tokens na IA de geração de imagens?"* → fora do escopo (citar 1 frase no máximo).
- Asimov: dúvida misturando **tokenização e embedding** → separar claramente as duas etapas na animação.

### F. "Quem ensina? Quem diz que a resposta está certa?"
- *"Who tells the model that its answer is right?"* (IBM, EN).
- *"Essas empresas sempre falam que treinam as IA, mas nunca dizem como"* (BBC, 47 likes) + reportagem sobre **rotuladores humanos** (comentário de 1.500 likes).
- *"Pour copious amounts of energy and data into a black box, then shake until the output resembles what you want"* (3B1B, 426 likes) — humor que resume o treino; dá pra usar como gancho de bloco.
- *"If enough people published 'Earth is flat' you could bias the model"* (3B1B, 1.000 likes) → resposta mais curtida: *"Garbage in, garbage out"* (331).

### G. "Por que a conversa piora quanto mais longa?"
- *"Is this why chats get considerably worse as you keep going?"* (IBM) → janela de contexto e atenção diluída (falar com ressalva).

### H. Pedidos de conteúdo (pontes para próximos vídeos)
- Rodar LLM local / criar API (*"LLMA localmente"*), RAG, "criar um LLM do zero", matemática por trás. → **Tela final**: rodar um modelo no próprio PC (ponte natural para o público do canal, que já usou ComfyUI local).

## 6. Riscos de promessa (não repetir)
- "É só autocompletar" como **conclusão** (redutor; criticado).
- "É um banco de dados / ele pesquisa no Google" (errado sem ferramentas).
- "Aprende com cada conversa sua" (errado no sentido de treino).
- "Pensa como um cérebro humano" / "tem consciência".
- Números de parâmetros do GPT-4/5 (nunca divulgados oficialmente — comentário no Akita já corrige isso).
- "Strawberry" como prova definitiva (já corrigido em vários modelos; testar antes de gravar).

## 7. Recomendações de ângulo (3)
1. **Investigação de uma frase** (recomendado): *"O que acontece nos 0,5 segundo entre você apertar Enter e aparecer a primeira palavra?"* — acompanhamos uma frase brasileira por dentro da máquina. Responde: *"como ele sabe a próxima palavra?"*
2. **Paradoxo / erro**: *"Ele passa em prova de medicina mas erra quantas letras tem uma palavra — por quê?"* Responde: *"ele entende ou não?"*
3. **Mito desmontado**: *"Não, o ChatGPT não pesquisa, não lembra de você e não 'sabe' nada — e mesmo assim funciona."* Responde A, B e F.
→ Combinação: estrutura do ângulo 1, hook do ângulo 2, payoffs do ângulo 3.

## 8. Limites
- Comentários são amostra dos **mais curtidos** (top), não o total; maioria da amostra grande é em inglês.
- Views e outliers são retrato de 2026-12-17; vídeos sem amostra do canal ficam sem `outlier_x`.
- Sem CTR/impressões (só no Studio). Canal do dono tem 214 inscritos e público vindo de **IA generativa de imagem (ComfyUI)** — este vídeo é um passo para público mais amplo de IA; validar com o dono.
- Reddit e a matéria visual do Financial Times bloquearam acesso automático (ver `01b`).
