# Guia Mestre de Roteiros e Retenção para YouTube (pt-BR)

> **Documento-fonte oficial da skill `yt-script`** — base científica, dados empíricos, engenharia de narrativa e arquitetura de retenção para qualquer nicho no YouTube.
> Última atualização: 2026-12-08.

## Regra de Honestidade Epistêmica (como ler este guia)
Toda afirmação neste documento é rotulada pelo seu nível real de evidência:
- **`[EVIDÊNCIA CIENTÍFICA]`** — estudo acadêmico revisado por pares (neurociência, psicologia cognitiva, educação multimídia ou ciência de dados em larga escala).
- **`[EVIDÊNCIA DE PLATAFORMA]`** — documentação oficial do YouTube/Google, papers da equipe do YouTube ou declarações oficiais de engenharia/produto (ex.: Creator Insider, Todd Beaupré).
- **`[PRÁTICA DE MERCADO]`** — padrões observacionais de roteiristas, canais de alto desempenho e plataformas de analytics (George Blackman, Paddy Galloway, MrBeast, Johnny Harris, Veritasium, RetentionRabbit). Úteis como bússola criativa, **não** como leis absolutas.
- **`[FOLCLORE]`** — afirmações repetidas em blogs sem fonte primária. Citadas apenas para evitar que virem dogma.

---

## Parte 1 — Como o YouTube Avalia um Roteiro (O Que o Algoritmo Realmente Mede)

### 1.1 Satisfação e "Valued Watch Time" > Cliques e Minutos Vazios
- **`[EVIDÊNCIA DE PLATAFORMA]`** O sistema de recomendação do YouTube evoluiu de otimização simples de cliques/tempo assistido (Covington et al., 2016, *ACM RecSys*) para arquiteturas multiobjetivo que combinam **engajamento** e **satisfação do espectador** (Zhao et al., 2019, *ACM RecSys*, arquitetura MMoE).
- **`[EVIDÊNCIA DE PLATAFORMA]`** Todd Beaupré (Diretor Sênior de Crescimento e Descoberta do YouTube, via Creator Insider / entrevistas oficiais):
  - O YouTube aplica **pesquisas pós-vídeo** (notas de 1 a 5 estrelas e feedback qualitativo) e treina modelos preditivos para estimar o **"Valued Watch Time"** (tempo assistido que o espectador considerou valioso).
  - Um vídeo enxuto de 6 minutos que resolve o problema ou emociona de verdade pode superar um vídeo enrolado de 20 minutos abandonado com frustração.
  - O algoritmo **puxa** vídeos para cada espectador individual (não "empurra" um vídeo às cegas) e avalia cada vídeo de forma majoritariamente independente.
- **`[EVIDÊNCIA CIENTÍFICA]`** Wu, Rizoiu & Xie (2018, *ICWSM* — *"Beyond Views: Measuring and Predicting Engagement in Online Videos"*, 5,3 milhões de vídeos): contagem de visualizações é ruidosa e distorcida por marketing/clickbait; o **engajamento relativo** (porcentagem/tempo assistido calibrado pela duração do vídeo) é muito mais estável ao longo do tempo e correlaciona fortemente com qualidade percebida.

### 1.2 O Contrato de Expectativa (Embalagem → Roteiro)
- **`[EVIDÊNCIA DE PLATAFORMA]` + `[PRÁTICA DE MERCADO]`** Capa e título vendem o clique; **o roteiro paga a conta**. Quando os primeiros segundos não confirmam imediatamente a promessa da capa e do título, o espectador sente quebra de contrato (*clicktrap*), abandona nos primeiros 15–30 s e reduz tanto a retenção quanto o sinal de satisfação.
- **`[FOLCLORE]`** *"Se sua retenção aos 30 s for menor que 70%, o algoritmo mata o vídeo"* ou *"satisfação agora vale 80% do algoritmo"*. O YouTube nunca publicou pesos fixos nem limiares absolutos; a régua varia drasticamente por nicho, duração e origem de tráfego (Busca vs. Home/Sugeridos). Compare cada vídeo com o histórico do próprio canal e com o formato equivalente.

---

## Parte 2 — Neurociência e Psicologia Cognitiva da Atenção e do Storytelling

Humanos não ficam presos a listas frias de informação — ficam presos a **incerteza relevante, progresso visível, emoção humana e histórias bem cadenciadas**. A ciência explica exatamente por quê:

### 2.1 Acoplamento Neural (*Neural Coupling*)
- **`[EVIDÊNCIA CIENTÍFICA]`** Stephens, Silbert & Hasson (2010, *PNAS*, 107(32):14425–14430 — *"Speaker–listener neural coupling underlies successful communication"*):
  - Em ressonância magnética funcional (fMRI), quando alguém conta uma boa história, a atividade cerebral do ouvinte **sincroniza** com a do narrador — inclusive em áreas de sentido, emoção e objetivos.
  - Mais impressionante: regiões cerebrais do ouvinte disparam **antecipadamente** (antes mesmo das palavras serem ditas), prevendo o próximo passo da história. Quanto maior esse acoplamento antecipatório, maior a compreensão. Quando a fala perde clareza ou vira jargão incompreensível, o acoplamento desaparece.
- **Aplicação no roteiro:** escreva em progressão lógica e emocional clara, sem jargão opaco na abertura. O cérebro do espectador precisa conseguir **prever o que está em jogo** para querer descobrir o desfecho.

### 2.2 Curiosidade, Dopamina e Aprendizado Incidental
- **`[EVIDÊNCIA CIENTÍFICA]`** Gruber, Gelman & Ranganath (2014, *Neuron*, 84(2):486–496 — *"States of curiosity modulate hippocampus-dependent learning via the dopaminergic circuit"*):
  - Estados de alta curiosidade ativam o circuito dopaminérgico do mesencéfalo (SN/VTA) e aumentam a conectividade funcional com o **hipocampo** (centro de consolidação da memória).
  - **Descoberta decisiva para vídeos educativos/técnicos:** quando o cérebro está curioso por uma resposta pendente, ele não lembra melhor apenas da resposta — ele passa a reter melhor **até informações paralelas/técnicas apresentadas enquanto a curiosidade está ativa**.
- **Aplicação no roteiro:** nunca entregue explicação técnica "a frio". **Abra primeiro a pergunta, o mistério ou o desafio** — e coloque o passo a passo ou a teoria *dentro* da busca pela resposta.

### 2.3 Lacuna de Informação (*Information Gap*) e Efeito Zeigarnik
- **`[EVIDÊNCIA CIENTÍFICA]`** Loewenstein (1994, *Psychological Bulletin*, 116(1):75–98): a curiosidade é uma sensação desconfortável de privação provocada por uma **lacuna específica** entre o que o espectador sabe agora e o que deseja saber. Para gerar lacuna, a pessoa precisa de contexto mínimo suficiente para *perceber o que está faltando* — nem zero contexto (confuso), nem resposta completa (sem tensão).
- **`[EVIDÊNCIA CIENTÍFICA]`** Efeito Zeigarnik (1927): tarefas e narrativas interrompidas mantêm tensão ativa na memória de trabalho até serem concluídas.
- **Aplicação no roteiro:** use **open loops** (loops abertos) com disciplina — 1 **Loop Mestre** que sustenta o vídeo inteiro + 1 ou 2 micro-loops ativos por vez. Abrir 6 loops simultâneos sem fechar nenhum gera frustração e sobrecarga cognitiva, não retenção.

### 2.4 Arco Narrativo, Cortisol e Ocitocina
- **`[EVIDÊNCIA CIENTÍFICA]`** Pesquisas de neuroeconomia da narrativa (Paul Zak): histórias com arco dramático clássico (situação → conflito/obstáculo → clímax → resolução) disparam dois mecanismos complementares:
  - **Tensão / Risco / Incerteza → Cortisol**, que estreita o foco e mantém o espectador alerta.
  - **Empatia / Luta humana / Vulnerabilidade → Ocitocina**, ligada à conexão emocional, confiança e memória afetiva.
- **Aplicação no roteiro:** até num tutorial de tecnologia ou IA, mostre um **obstáculo real**, um erro que quase quebrou o projeto ou um risco concreto (tempo, dinheiro, reputação) antes de revelar a solução.

### 2.5 Transporte Narrativo (*Narrative Transportation*)
- **`[EVIDÊNCIA CIENTÍFICA]`** Green & Brock (2000, *Journal of Personality and Social Psychology*, 79(5):701–721): quando o espectador entra em estado de imersão narrativa (imagens mentais vívidas + atenção focada + resposta emocional), diminui a contra-argumentação e aumenta drasticamente o envolvimento — tanto em ficção quanto em relatos reais/factuais.

### 2.6 Regra do Pico-Fim (*Peak-End Rule*)
- **`[EVIDÊNCIA CIENTÍFICA]`** Kahneman, Fredrickson, Schreiber & Redelmeier (1993, *Psychological Science*, 4(6):401–405): avaliamos retrospectivamente uma experiência quase inteiramente pelo **pico emocional** e pelo **final**, negligenciando a duração (*duration neglect*).
- **Aplicação direta no YouTube:** se o seu vídeo foi incrível por 12 minutos e terminou com 90 segundos de *"então é isso pessoal, não esquece do like, me segue no Instagram..."*, a memória final do espectador — e a provável nota na pesquisa de satisfação do YouTube — despenca. **O clímax precisa ficar perto do fim, e o encerramento precisa ser cirúrgico.**

### 2.7 Carga Cognitiva e Aprendizagem Multimídia (Ouro para Vídeos em Remotion)
- **`[EVIDÊNCIA CIENTÍFICA]`** Teoria da Carga Cognitiva (Sweller, 1988) e **Teoria Cognitiva da Aprendizagem Multimídia** (Richard Mayer, sínteses experimentais em *Multimedia Learning*): o cérebro tem dois canais de capacidade estritamente limitada — **visual** e **auditivo**. Cinco princípios de Mayer com grandes tamanhos de efeito empírico (Cohen's $d$) impactam diretamente roteiros narrados/animados:
  1. **Princípio da Personalização** *(efeito muito grande, $d \approx 1,55$ mediano)*: falar em tom conversacional direto (**"você"**, **"eu"**, **"a gente"**) supera drasticamente o estilo formal/impessoal ("observa-se que...", "o usuário deve...").
  2. **Princípio da Coerência** *(efeito grande, $d \ge 0,80$)*: remover informação irrelevante, piada desconexa, música invasiva e enfeite visual gratuito aumenta compreensão e evita fadiga.
  3. **Princípio da Modalidade** *(efeito médio–grande, $d \approx 0,70\text{–}1,00$)*: combinar **gráfico/animação + narração falada** vence gráfico + paredão de texto na tela. Nunca obrigue o espectador a ler parágrafos enquanto você fala.
  4. **Princípio da Segmentação** *(efeito médio–grande, $d \ge 0,60$)*: quebrar processos densos em blocos curtos com micro-pausas visuais/vocais evita travar a memória de trabalho.
  5. **Princípio da Sinalização** *(efeito médio–grande)*: usar pistas explícitas (zoom, seta, destaque de cor, ênfase verbal como *"olha para esse número aqui"*) direciona o olhar instantaneamente.

### 2.8 Estudo Empírico em Vídeos Educacionais/Técnicos (6,9 Milhões de Sessões)
- **`[EVIDÊNCIA CIENTÍFICA]`** Guo, Kim & Rubin (2014, *ACM Learning at Scale* — *"How Video Production Affects Student Engagement"*, 6,9 milhões de sessões no edX):
  - **Regra da segmentação:** a atenção cai fortemente em blocos contínuos longos sem reset (vídeos <6 min tiveram a maior taxa de conclusão). Em vídeos longos no YouTube (8–25 min), isso exige **blocos internos de 2–4 minutos** com mini-fechamentos e novos ganchos.
  - **Energia e velocidade da fala:** ritmo mais ágil e entusiasmado (**185–254 palavras/min em inglês**, correspondente a uma fala viva e natural em pt-BR sem arrastar sílabas — ~155–190 ppm com variação de cadência e pausas estratégicas) superou falas lentas e monótonas. *(Ressalva dos autores: velocidade sem entusiasmo não salva; o fator real é energia + intenção.)*
  - **Visual dinâmico e presença humana:** construção progressiva passo a passo na tela (estilo *Khan Academy* / animação incremental em Remotion) e inserções pontuais de rosto humano superaram slides estáticos e aulas rígidas de estúdio.

### 2.9 Resposta de Orientação (*Orienting Response*) e Habituação
- **`[EVIDÊNCIA CIENTÍFICA]`** Sokolov / psicologia da atenção: o cérebro se habitua rapidamente a estímulos constantes (mesmo plano, mesmo tom de voz, mesma tela estática) e entra em piloto automático. Uma mudança relevante — sonora, visual, tonal ou narrativa — dispara a **resposta de orientação**, trazendo a atenção involuntariamente de volta (*pattern interrupt*).
- **Equilíbrio crítico:** *pattern interrupt* **não** é corte frenético sem sentido (que viola o Princípio da Coerência de Mayer e cansa). Cada interrupção deve acompanhar uma virada de raciocínio, uma prova visual, uma analogia ou uma escalada de tensão.

---

## Parte 3 — Engenharia de Conceito e *Story Wrapping* (Como Tornar QUALQUER Tema Interessante)

> **Princípio central:** *Tema* não segura ninguém. *Ferramenta* não segura ninguém. **Tensão + Promessa + História** seguram.

Um vídeo sobre uma ferramenta de IA, um código em Python ou uma planilha de finanças **não precisa** ser um manual seco. Ele pode — e muitas vezes deve — ser embalado como uma história com objetivo, prazo, risco ou experimento real (*Story Wrapping* / *Broadening the Premise* — `[PRÁTICA DE MERCADO]`, Paddy Galloway / Jenny Hoyos).

### 3.1 A Escada de Elevação de Conceito (3 Níveis)
Sempre que receber uma ideia técnica ou informativa, teste os 3 níveis antes de escrever o roteiro:

| Nível | Tipo de Enquadramento | Exemplo (Tema: Ferramenta de IA) | Alcance & Retenção |
| :--- | :--- | :--- | :--- |
| **Nível 1 — Manual Seco** | *"Como usar a ferramenta X"* | *"Tutorial completo da IA X passo a passo"* | Só busca direta; alto risco de abandono assim que a pessoa acha o botão que queria. |
| **Nível 2 — Promessa / Contraste** | *"Resultado específico + barreira quebrada"* | *"Como automatizar seu atendimento inteiro com IA X em 15 minutos (custo zero)"* | Busca forte + Home moderada; promessa clara e mensurável. |
| **Nível 3 — *Story Wrapping* (História / Experimento / Aposta)** | *"Jornada com risco, restrição, teste real ou mistério"* | *"Tentei criar e faturar com uma empresa inteira sozinho em 48h usando só a IA X"* | Máximo apelo amplo (Home/Sugeridos + Busca); retém até quem nem conhecia a ferramenta, mantendo o valor prático dentro da história. |

> **Regra de honestidade:** o *Story Wrapping* **só funciona se o experimento, projeto ou recorte for real** (ou claramente apresentado como simulação/protótipo honesto). Nunca invente resultado financeiro, prazo falso ou drama artificial.

### 3.2 Os 4 Motores do Interesse Humano
Todo bloco do roteiro deve acionar ao menos um destes 4 motores:
1. **Aposta / Risco (*Stakes*):** o que acontece se der errado? Quanto tempo, dinheiro ou oportunidade está em jogo?
2. **Conflito / Obstáculo:** qual limitação, erro, mito ou inimigo está impedindo o resultado?
3. **Transformação Visível:** o antes vs. depois concreto que o espectador vê acontecer na tela.
4. **Paradoxo / Descoberta:** algo que contradiz o senso comum e obriga o cérebro a perguntar *"como assim?"*.

### 3.3 O Motor Narrativo "MAS / PORTANTO" (*But / Therefore*)
- **`[PRÁTICA DE MERCADO]`** Popularizado por Trey Parker & Matt Stone e adotado por Veritasium e Johnny Harris:
  - **Estrutura morta ("E depois…"):** *"Primeiro a gente instala X. E depois configura Y. E depois testa Z."* → parece apostila; a curva sangra a cada transição.
  - **Estrutura viva ("Portanto… / Mas…"):** *"A gente instalou X para resolver a lentidão (**Portanto**), **MAS** quando 100 usuários entram ao mesmo tempo o banco trava. Para descobrir por quê, fomos olhar o log…"*
- **Teste prático:** entre cada bloco do roteiro, escreva mentalmente **"PORTANTO"** ou **"MAS"**. Se só couber **"E DEPOIS"**, reescreva a transição introduzindo consequência ou complicação.

---

## Parte 4 — Anatomia da Retenção Segundo a Segundo

### 4.1 Abertura: 0–5 s (Confirmação Instantânea do Clique)
- **Objetivo:** provar em menos de 5 segundos que o espectador clicou no vídeo certo — confirmando **título e capa** sem lê-los como robô.
- **Em tutoriais/demos:** mostre o **resultado final funcionando** na tela já nos primeiros 5–10 s.
- **Proibido nos primeiros 30 s:**
  - Vinheta / logo animado antes do gancho;
  - *"Fala galera, tudo bem? Sejam bem-vindos ao canal, eu sou o Fulano..."*;
  - Pedido de like/inscrição antes de entregar qualquer valor;
  - Ler o sumário do vídeo (*"Hoje vamos ver 5 passos: primeiro A, depois B..."* — `[PRÁTICA DE MERCADO]`, George Blackman: venda a transformação ou o mistério, nunca o índice).

### 4.2 Gancho Completo: 5–30 s (Anatomia em 4 Peças)
Baseado em George Blackman (`[PRÁTICA DE MERCADO]`) + Loewenstein/Gruber (`[EVIDÊNCIA CIENTÍFICA]`):
1. **Confirmação / Quebra de Padrão (0–5 s):** frase ou cena concreta que ancora o título/capa e ativa a resposta de orientação.
2. **Premissa Clara (5–12 s):** o que exatamente vai acontecer ou ser resolvido — sem jargão opaco.
3. **Aposta / Por Que Importa Agora (12–22 s):** o custo de continuar errando ou o ganho real da transformação.
4. **Loop Mestre Aberto (22–30 s):** a grande pergunta, teste ou resultado final que o vídeo vai fechar — e já mergulha direto no Bloco 1.

### 4.3 Minuto 1 a 3: Progressão Acelerada
- **`[PRÁTICA DE MERCADO]`** Memo interno do MrBeast (*"How to Succeed in MrBeast Production"*): um dos maiores erros de roteiristas iniciantes é guardar toda a ação para o minuto 8 e gastar os 3 primeiros minutos em contexto lento.
- **Regra:** nos primeiros 1–3 minutos, entregue **progresso visível rápido** — o primeiro teste rodando, o primeiro insight surpreendente ou o primeiro obstáculo real quebrando a expectativa. Prove que o vídeo tem ritmo e entrega.

### 4.4 Corpo do Vídeo: Arquitetura *Setup → Tensão → Payoff* + Re-hooks
- **`[PRÁTICA DE MERCADO]`** George Blackman: divida o corpo em **4 a 7 blocos** (de 1,5 a 3 min cada). Cada bloco é um mini-arco completo:
  1. **Setup (Preparação):** o que este bloco tenta resolver e por que importa para o objetivo maior.
  2. **Tensão (Desenvolvimento com Atrito):** explicação, tentativa, erro, contra-argumento, dado surpreendente ou complicação técnica.
  3. **Payoff (Entrega) + Ponte:** entrega clara e satisfatória do bloco — e, **no instante em que fecha este loop**, já abre a tensão do próximo bloco (*"Beleza, agora o sistema funciona no seu PC — MAS se você publicar assim, acontece um erro silencioso que derruba tudo…"*).
- **Re-hook estratégico (entre 30% e 50% do vídeo / por volta dos 3–5 min):** quando a atenção natural tende a cair, injete uma virada explícita de nível, revelação de dados, teste mais difícil ou quebra de expectativa.

### 4.5 Escrita Visual: "Quem Fez o Quê Para Quem"
- **`[PRÁTICA DE MERCADO]` + `[EVIDÊNCIA CIENTÍFICA]`** Regra da linguística cognitiva (Steven Pinker, usada por Johnny Harris): o cérebro processa cenas concretas muito mais rápido do que substantivos abstratos.
  - ❌ *Abstrato:* *"Problemas de escalabilidade ocorrem devido à contenção de escrita concorrente."*
  - ✅ *Visual/Ativo:* *"Quando dois clientes clicam em 'Comprar' no mesmo milissegundo, dois servidores brigam pelo último item do estoque — e um deles trava."*
- Todo bloco no roteiro traz duas camadas sincronizadas: a **fala exata** e as marcações **`[NA TELA: …]`** pensadas para Remotion, capturas de tela ou B-roll.

### 4.6 Final Sem Penhasco (*No-Cliff Ending*) e Ponte de Sessão
- **`[EVIDÊNCIA CIENTÍFICA]`** Regra do Pico-Fim (Kahneman et al., 1993) + **`[PRÁTICA DE MERCADO]`** (MrBeast / George Blackman):
  - **Palavras proibidas perto do fim:** *"então é isso"*, *"para concluir"*, *"resumindo"*, *"espero que tenham gostado"*, *"muito obrigado por assistir até aqui"*. Essas frases funcionam como um alarme de "o vídeo acabou" e provocam queda vertical nos últimos 45 segundos.
  - **Ordem certa do final (últimos 20–40 s):**
    1. **Payoff Stack:** entregue o fechamento do Loop Mestre (resultado final / resposta central / veredito) perto do fim, no ponto alto.
    2. **Síntese de Valor em 1–2 frases:** por que o que acabamos de ver muda o jogo para o espectador.
    3. **CTA Único e Contextual (Ponte de Sessão):** escolha **apenas 1 pedido**. O mais forte para o algoritmo é a **ponte para o próximo vídeo** — abra um novo pequeno loop que só aquele vídeo da Tela Final resolve (*"Agora que a automação está rodando, falta resolver o único gargalo que faz ela gastar 5x mais de API — eu mostrei a correção exata nesse vídeo aqui na tela."*).

---

## Parte 5 — Matriz de Nichos e Curvas de Retenção

> **Nota epistêmica:** Os números de retenção abaixo são **`[PRÁTICA DE MERCADO]`** (benchmarks observacionais de ferramentas como RetentionRabbit, Air.io e análises de canais em 2024–2026), **não** metas oficiais do YouTube. Use como bússola para o tipo de curva e estilo de roteiro de cada nicho.

| Nicho / Formato | Intenção do Espectador | Forma Típica da Curva & Maior Risco | Estratégia de Hook (0–30 s) | Motor Narrativo & Ritmo | Referência Observacional (`[PRÁTICA]`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Tutorial Técnico, IA & Código** | Resolver problema ou construir algo real | Platô estável no meio + **saída prematura** assim que consegue o passo final | Mostrar **resultado final funcionando** em 5–10 s + prometer o projeto/transformação | Envolver o tutorial num projeto real (*Story Wrapping*); usar *Mas/Portanto* para erros reais; animações/zoom a cada mudança de etapa | 0:30 ~70–75%; AVD ~40–60% |
| **2. Ensaios, Ciência & Documentários** | Curiosidade intelectual + imersão | Declínio suave com **re-engajamentos** se houver sub-histórias; risco de monotonia no meio | Paradoxo, mistério histórico/científico ou erro do senso comum (*In Medias Res*) | *Mas/Portanto* rigoroso; escrita visual; re-hook forte a cada 3–5 min; zoom-out humano no final | 0:30 ~70–80%; AVD ~45–60% |
| **3. Finanças, Negócios & Estudos de Caso** | Lucro, proteção, decisão estratégica | **Penhasco na intro** se enrolar + platôs planos nas análises | Dado chocante, métrica real ou erro caro logo na 1ª frase + "recibo" na tela | Alternar tese macro ↔ prova/gráfico micro a cada 60–90 s; rebater objeções reais com números | 0:30 ~65–75%; AVD ~45–55% |
| **4. Entretenimento, Desafios & Experimentos** | Emoção, surpresa, diversão | **Queda forte nos 15 s** se a premissa não agarrar + linha plana até o clímax | Premissa extrema e clara nos primeiros 5 s + aposta/regra do desafio | Progressão acelerada (min 1–3); escalada constante de dificuldade/risco; corte seco no clímax | 0:30 ~75–85%; AVD ~40–60%+ |
| **5. Reviews, Comparativos & Testes** | Decisão de compra ou escolha de ferramenta | Queda rápida se fizer *unboxing* lento; abandono logo após o veredito | Veredito parcial ou tensão entre os competidores + critério objetivo de teste | Testar cenários reais (não só ficha técnica); segurar o desempate/vencedor para o Payoff Stack | 0:30 ~70–75%; AVD ~45–55% |
| **6. Produtividade, Carreira & Desenvolvimento** | Melhoria pessoal / atalho aplicável | Queda se soar genérico ou coach motivacional | Dor concreta do espectador + experimento pessoal ou evidência contraintuitiva | Histórias reais + frameworks curtos (≤3–5 pilares); exemplos práticos do dia a dia; zero enrolação filosófica | 0:30 ~65–75%; AVD ~40–55% |
| **7. Games, Cultura Pop & Storytelling** | Entretenimento + identidade de comunidade | **Dente de serra** (picos >100% em momentos épicos/engraçados + quedas em transições) | Momento de pico (*cold open*) ou premissa absurda de desafio/lore | Cortar todo tempo morto; *pattern interrupts* rápidos; ritmo oral expressivo e humor cronometrado | 0:30 ~75–85%; AVD ~40–55% |

---

## Parte 6 — Conselho de 6 Arquétipos de Roteirista (Seleção por Nicho e Ângulo)

A skill `yt-script` **não escreve todos os vídeos com a mesma cara**. Antes de redigir, ela detecta o nicho, o público do canal (`channels/<canal>.md`) e o objetivo do vídeo, e seleciona o **Arquétipo de Roteirista** mais poderoso (ou propõe uma **combinação híbrida** quando isso eleva o vídeo de "bom" para "fora da curva").

### 1. O Arquiteto de Alto Risco & Desafios *(escola MrBeast / Jenny Hoyos / experimentos)*
- **Quando usar:** desafios com prazo/restrição, experimentos extremos, vídeos pensados para viralizar fora da bolha (*Home*).
- **Assinatura:** premissa ampla entendida em 1 frase por qualquer pessoa; aposta clara; progressão agressiva nos minutos 1–3; escalada de obstáculos; corte seco logo após o clímax.
- **Frase-guia:** *"Se o espectador pudesse sair a qualquer segundo, o que impede ele de fechar agora?"*

### 2. O Investigador Cinematográfico *(escola Johnny Harris / Veritasium / Cleo Abram / Kurzgesagt)*
- **Quando usar:** explicadores profundos, ciência, tecnologia, bastidores de mercado, história, "por que X está acontecendo".
- **Assinatura:** abre num paradoxo ou mistério; conduz a investigação passo a passo com *Mas/Portanto*; transforma conceitos abstratos em cenas visuais/mapas/diagramas; fecha com uma virada de perspectiva memorável.
- **Frase-guia:** *"Não dê a aula — leve o espectador junto na investigação."*

### 3. O Mentor Narrativo *(tutorial técnico / IA / código com história real)*
- **Quando usar:** tutoriais de ferramentas, IA, programação, automação, produção digital (perfeito para vídeos com Remotion!).
- **Assinatura:** prova o resultado final em 5–10 s; embrulha o passo a passo dentro de um projeto concreto com propósito real (não "olá mundo"); antecipa e resolve as dúvidas reais encontradas nos comentários da pesquisa; respeita carga cognitiva (Modalidade + Sinalização de Mayer).
- **Frase-guia:** *"Ensine enquanto constrói algo que a pessoa realmente quer ver pronto."*

### 4. O Analista de Bastidores & Dinheiro *(negócios, finanças, estudos de caso)*
- **Quando usar:** análises de empresas, estratégias de crescimento, finanças, marketing, "como X faturou Y", anatomia de sucessos/fracassos.
- **Assinatura:** começa com número concreto ou recibo visual verificável; alterna tese estratégica e evidência/gráfico a cada 60–90 s; desmonta mitos com números reais; zero achismo sem fonte.
- **Frase-guia:** *"Mostre o recibo primeiro, explique o mecanismo depois."*

### 5. O Testador de Campo Implacável *(reviews, comparativos, "testei por X dias")*
- **Quando usar:** comparações ("A vs B"), reviews de ferramentas/produtos, tier lists com critério, testes de promessas virais.
- **Assinatura:** define critérios claros de vitória logo cedo; testa situações reais de estresse (não só marketing do fabricante); nomeia explicitamente o que perdeu e por quê; mantém o veredito final em tensão até o último bloco.
- **Frase-guia:** *"Um comparativo sem perdedor claro parece propaganda."*

### 6. O Documentarista Humano *(jornada real, bastidores, transformação pessoal)*
- **Quando usar:** relatos em primeira pessoa, bastidores de construção, vlogs narrativos, cultura e histórias humanas.
- **Assinatura:** vulnerabilidade honesta; arco emocional (conflito interno + externo); ritmo respirado onde silêncio e música trabalham juntos; foco em empatia (ocitocina) e identificação genuína.
- **Frase-guia:** *"As pessoas clicam pelo tema, mas ficam pela pessoa atravessando o problema."*

### Combinações Híbridas de Alto Impacto (Exemplos Práticos)
- **Mentor Narrativo + Arquiteto de Alto Risco:** um tutorial real de IA embrulhado em *"Tentei montar uma operação inteira sozinho em 48 horas usando só esta IA — e cada passo que funcionou eu te mostro na tela"*.
- **Analista de Bastidores + Investigador Cinematográfico:** estudo de caso de negócio narrado como investigação de um mistério de mercado.
- **Testador de Campo + Mentor Narrativo:** comparar 3 ferramentas no mesmo desafio prático, ensinando o fluxo vencedor durante o teste.

---

## Parte 7 — Escrita Para Ser Falada (Voz, Ritmo e Direção para Remotion)

Roteiro bom de ler em silêncio frequentemente **trava na boca**. Escreva para o ouvido, não para o papel:

1. **Cadência Oral (Personalização de Mayer):**
   - Use 1ª e 2ª pessoa (**"eu"**, **"você"**, **"a gente"**).
   - Frases curtas e diretas (média de 10–18 palavras), alternando uma frase mais explicativa com uma frase seca de impacto.
   - Corte burocracia escrita: *"através de"*, *"no entanto todavia"*, *"é importante ressaltar que"*, *"o presente vídeo tem como objetivo"*.
   - Prefira verbos concretos e ordem direta (sujeito → verbo → objeto).
2. **Vocabulário Real do Público:**
   - Use exatamente os termos e dores colhidos em `videos/<slug>/01-pesquisa.md` (comentários reais).
   - Respeite rigorosamente o perfil do canal em `channels/<canal>.md` (tom, bordões, palavras proibidas e limites de promessa).
3. **Tempo Estimado Realista (pt-BR):**
   - Locução didática calma: ~140–155 palavras/min.
   - Locução YouTube dinâmica/enérgica (estilo recomendado por Guo et al. adaptado ao pt-BR): ~160–185 palavras/min.
   - Sempre informe a contagem de palavras e a faixa de duração estimada.
4. **Marcações Padronizadas de Direção (especialmente para Remotion):**
   - `[NA TELA: …]` — o que aparece visualmente naquele trecho exato (animação, tela do sistema, zoom em um trecho, gráfico, diagrama, B-roll, rosto do apresentador).
   - `[SOM/RITMO: …]` — mudança de trilha, silêncio dramático de 0,5 s, efeito sonoro de transição, aceleração ou pausa enfática.
   - `[LOOP ABERTO #N]` / `[LOOP FECHADO #N]` — rastreamento explícito para garantir que nenhuma promessa fique sem fechamento.
   - `[RE-HOOK]` — ponto exato de re-engajamento no meio do vídeo.
   - `[DÚVIDA DO PÚBLICO]` — marca qual dúvida real da pesquisa está sendo respondida ali.

---

## Parte 8 — Bateria de 7 Testes de Auditoria + Scorecard 0–10

Nenhum roteiro é considerado pronto antes de passar pelos **7 testes** e alcançar **nota ≥ 8,0/10**:

### Os 7 Testes Obrigatórios
1. **Teste da Promessa (0–10 s):** lendo só o título, a capa e as 3 primeiras frases, o espectador sente confirmação imediata do clique sem vinheta e sem repetição robótica?
2. **Teste do "Mas / Portanto":** todas as transições entre blocos são movidas por causa, consequência ou obstáculo (e não por *"e depois… e depois…"*)?
3. **Teste de Loops e Retenção:** existe 1 Loop Mestre claro nos 30 s, blocos em *Setup → Tensão → Payoff*, pelo menos 1 Re-hook forte no meio e **zero loops esquecidos abertos** no final?
4. **Teste da Faca (Corte de Gordura):** revise o rascunho tentando cortar 10–15% das palavras. Toda frase que só "aquece a garganta" ou repete o óbvio vai para o lixo.
5. **Teste da Leitura Falada:** lido em voz alta, soa natural na voz de `channels/<canal>.md`, com frases respiráveis e sem jeito de texto escolar ou IA genérica?
6. **Teste Dual-Channel (Visual / Remotion):** cada bloco tem direção `[NA TELA: …]` concreta que **complementa** a fala sem jogar paredes de texto para competir com a narração (Modalidade + Coerência + Sinalização)?
7. **Teste do Final Sem Penhasco:** não contém palavras de despedida antecipada (*"então é isso"*, *"para concluir"*), entrega o payoff completo perto do fim (Pico-Fim) e fecha com **1 único CTA contextual**?

### Scorecard de Qualidade do Roteiro (0–10 — Meta ≥ 8,0)

| # | Critério | 0 (Falhou) | 0,5 (Parcial) | 1,0 (Aprovado) |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Conceito & Ângulo (*Story Wrapping*)** | Manual seco sem apelo | Promessa útil, pouca tensão | Conceito envolvente com aposta/história ou contraste forte |
| 2 | **Hook (0–15 s) + Confirmação do Clique** | Enrolação/vinheta ou desalinhado | Confirma o tema, mas é morno | Confirma título/capa + abre lacuna irresistível + nota boa no `hookscore.py` |
| 3 | **Virada & Progressão Rápida (15 s–3 min)** | Lista sumário ou demora a começar | Começa direto, ritmo linear | Mergulha rápido no conflito/resultado e gera progresso visível cedo |
| 4 | **Motor *Mas/Portanto* & *Setup-Tensão-Payoff*** | Lista plana de tópicos | Alguns blocos têm tensão | Todos os blocos encadeiam causa/obstáculo/payoff |
| 5 | **Loops & Re-hook de Meio de Vídeo** | Sem loops ou loops esquecidos | 1 loop básico, meio morno | Loop Mestre + micro-loops fechados + Re-hook forte no meio |
| 6 | **Fatos & Dúvidas Reais da Pesquisa** | Inventa dados ou ignora comentários | Cobre parte das dúvidas | 100% fiel a `02-fatos.md` e responde dúvidas reais de `01-pesquisa.md` |
| 7 | **Voz do Canal & Escrita Falada** | Cara de artigo ou IA genérica | Conversacional, mas genérico | Soa autêntico em `channels/<canal>.md`, vivo e fácil de narrar |
| 8 | **Direção Visual (`[NA TELA]`) & Carga Cognitiva** | Sem direção visual ou texto demais | Marcações vagas | Direção visual específica por bloco respeitando Mayer (Dual-Channel) |
| 9 | **Ritmo & Corte de Gordura** | Repetitivo ou prolixo | Enxuto na maior parte | Zero enchimento; cada frase justifica sua existência |
| 10 | **Payoff Final & CTA Sem Penhasco** | Avisa o fim cedo / 4 CTAs | Entrega bem, mas despedida longa | Clímax forte perto do fim (Pico-Fim) + 1 único CTA/ponte cirúrgica |

> **Regra de decisão:** se a nota ficar **abaixo de 8,0/10**, reescreva os pontos fracos antes de entregar a versão final ao usuário.

---

## Referências e Fontes

### Estudos Científicos (`[EVIDÊNCIA CIENTÍFICA]`)
- **Stephens, G. J., Silbert, L. J., & Hasson, U. (2010).** *Speaker–listener neural coupling underlies successful communication.* **PNAS**, 107(32), 14425–14430.
- **Gruber, M. J., Gelman, B. D., & Ranganath, C. (2014).** *States of curiosity modulate hippocampus-dependent learning via the dopaminergic circuit.* **Neuron**, 84(2), 486–496.
- **Loewenstein, G. (1994).** *The psychology of curiosity: A review and reinterpretation.* **Psychological Bulletin**, 116(1), 75–98.
- **Green, M. C., & Brock, T. C. (2000).** *The role of transportation in the persuasiveness of public narratives.* **Journal of Personality and Social Psychology (JPSP)**, 79(5), 701–721.
- **Kahneman, D., Fredrickson, B. L., Schreiber, C. A., & Redelmeier, D. A. (1993).** *When more pain is preferred to less: Adding a better end.* **Psychological Science**, 4(6), 401–405.
- **Guo, P. J., Kim, J., & Rubin, R. (2014).** *How Video Production Affects Student Engagement: An Empirical Study of MOOC Videos.* **ACM L@S 2014** (6,9 milhões de sessões no edX).
- **Wu, S., Rizoiu, M.-A., & Xie, L. (2018).** *Beyond Views: Measuring and Predicting Engagement in Online Videos.* **ICWSM 2018** (5,3 milhões de vídeos do YouTube).
- **Mayer, R. E. (2009 / 2021).** *Multimedia Learning* / *The Cambridge Handbook of Multimedia Learning* (princípios de Coerência, Modalidade, Personalização, Segmentação e Sinalização).
- **Sweller, J. (1988).** *Cognitive load during problem solving: Effects on learning.* **Cognitive Science**, 12(2), 257–285.
- **Zeigarnik, B. (1927).** *Über das Behalten von erledigten und unerledigten Handlungen.* **Psychologische Forschung**, 9, 1–85.
- **Zak, P. J. (2015).** *Why Inspiring Stories Make Us React: The Neuroscience of Narrative.* **Cerebrum** (cortisol, ocitocina e arco dramático).

### Fontes de Plataforma (`[EVIDÊNCIA DE PLATAFORMA]`)
- **Covington, P., Adams, J., & Sargin, E. (2016).** *Deep Neural Networks for YouTube Recommendations.* **ACM RecSys 2016**.
- **Zhao, Z. et al. (2019).** *Recommending What Video to Watch Next: A Multitask Ranking System.* **ACM RecSys 2019** (MMoE: engajamento + satisfação).
- **YouTube / Creator Insider (Todd Beaupré & René Ritchie):** *How YouTube Recommendations Work*, pesquisas de satisfação pós-vídeo e *Valued Watch Time* (`https://www.youtube.com/howyoutubeworks/product-features/recommendations/`).

### Referências Práticas de Indústria (`[PRÁTICA DE MERCADO]`)
- **George Blackman:** framework *Setup → Tensão → Payoff*, anatomia do hook em 4 peças, regra contra listar sumário na abertura.
- **MrBeast (Jimmy Donaldson):** manual interno *"How to Succeed in MrBeast Production"* (Minuto 1, Progressão Acelerada min 1–3, Re-engajamento min 3, corte seco no clímax).
- **Paddy Galloway & Jenny Hoyos:** *Broadening the Premise*, *Story Wrapping* e engenharia de apelo amplo.
- **Johnny Harris, Veritasium & Cleo Abram:** motor *Mas/Portanto* (Trey Parker & Matt Stone), escrita visual *"Quem fez o quê para quem"* (Steven Pinker), *Legitbait* vs. *Clicktrap*.
- **Benchmarks observacionais de retenção por nicho:** RetentionRabbit, Air.io, Fluxnote, Lenostube (compilações 2024–2026).
