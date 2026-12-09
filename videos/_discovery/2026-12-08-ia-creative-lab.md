# Relatório de Discovery (Estágio 0) — `ia-creative-lab`

> **Canal:** `ia-creative-lab` (*I.A Creative Lab - Fabricando Sua Ideia*, `@I.ACreativeLab`)
> **Data da coleta:** 2026-12-08
> **Fontes coletadas:** `videos/_discovery/2026-12-08-ia-creative-lab-video-codigo.json` (10 canais, 253 vídeos long-form, 47 threads / 38 respostas) + `videos/_discovery/2026-12-08-ia-creative-lab-comfy-agentes.json` (10 canais, 408 vídeos long-form, 150 threads / 86 respostas) + *Leading Indicators* web (GitHub Trending / Reddit `r/ClaudeAI` / `r/generativeAI`).
> **Total analisado:** **20 canais-radar (BR + EN)**, **661 vídeos long-form**, **197 comentários raiz + 124 respostas de comentários** (`0` injeções detectadas; tudo sanitizado).

---

## 1. Mapa da Audiência em 3 Anéis (*CCN*)

- **Core (Núcleo):** inscritos atuais e público técnico/criativo BR que já conhece **ComfyUI**, **Remotion**, **Claude Code** ou **Antigravity** e quer fluxos prontos rodando local no Windows.
- **Adjacente / Casual:** editores de vídeo, criadores solo, social media, designers e devs iniciantes cansados de timeline pesada, assinaturas caras ou vídeos de IA genéricos (*AI Slop*).
- **Broad / New (Espectador Frio):** qualquer pessoa curiosa em ver IA criando animações/vídeos de qualidade de estúdio sem parecer "vídeo genérico de IA" e sem torrar dinheiro em tokens.

---

## 2. Sinais Empíricos Mais Fortes Coletados Hoje (08/12/2026)

### A. Outliers Recentes & *Small-Channel Breakouts* (`VTS = views / inscritos`)
| Vídeo (sinal real coletado) | Canal (Inscritos) | Views / Idade | `outlier_x` | `VTS` | `views/dia` | Origem |
| :--- | :--- | :--- | :-: | :-: | :-: | :-: |
| *7 GitHub Repos That Make Claude INSANE at Motion Graphics & Animations* | RandomAI (`21,4k`) | `300.000` / 7d | **14,63x** | **14,02x** | **50.000** | EN |
| *10 GitHub Repos to 10x Your AI Motion Graphics* | Matt Penny (`34k`) | `267.000` / 28d | **29,50x** | **7,85x** | **9.536** | EN |
| *Forget CLAUDE… This AI Creates Any VIDEO STYLE (FOR FREE)* | LABS (`87,1k`) | `352.000` / 7d | **24,28x** | **4,04x** | **58.667** | BR |
| *ANTIGRAVITY now creates better MOTIONS than CLAUDE (FREE)* | LABS (`87,1k`) | `68.000` / 2d | **4,69x** | 0,78x | **68.000** | BR |
| *HyperFrames vs. Remotion: I Tested Both with AI in Claude Code* | Mais uma IA (`35,7k`) | `16.178` / 23d | **24,40x** | 0,45x | 770 | BR |
| *I Quit Remotion After Claude Made These Motion Graphics* | Guney Topcu (`7,99k`) | `45.000` / 43d | **7,56x** | **5,63x** | 1.500 | EN |
| *MiniMax H3 Can Make LONG Videos! \| Full ComfyUI Workflow* | The Ai Blueprint (`5,42k`) | `55.000` / 61d | **6,21x** | **10,15x** | 902 | EN/BR |
| *ChatGPT 6 created it in Remotion and imported it to After Effects!* | Fernando Araujo (`35,4k`) | `15.495` / 93d | **3,74x** | 0,44x | 170 | BR |

### B. Termômetro de Threads & Respostas de Comentários (Dores Reais e Abandonadas)
1. **Medo de "AI Slop" + canal flopar com 7 views (`L=91 | R=5 | criador=False` e `L=31 | R=2 | criador=False`):**
   - Espectadores relatam que seguiram tutoriais de Antigravity/Claude e tiveram *7 views* porque o resultado sai com cara de **"IA slopping"**; nas respostas perguntam *"como assim IA slopping? o Claude foge disso sozinho ou depende dos prompts? Dá pra fazer com Codex?"* — **ninguém respondeu.**
2. **Tokens queimando rápido no Claude/Opus vs. ferramentas grátis (`L=40 | R=4 | criador=False` e `L=10 | R=3 | criador=False`):**
   - *"Larguei o Opus de mão. Tava só comendo meus tokens com cebola"* + *"eu to pondo agente pra editar no After/Premiere e simplesmente derrete meus Tokens"* + reclamação de que o concorrente BR confundiu Antigravity com Claude no meio do vídeo (`L=31 | R=2`).
3. **Segurança ao instalar Agent Skills / Repos do GitHub (`L=25 | R=5 | criador=False`):**
   - *"Read a skill's files before you install it. Some of them run install scripts from the internet, send usage data..."* → resposta pedindo exemplos reais — **criador ignorou!**
4. **Saturação de clickbait "INSANE" (`L=109 | R=5 | criador=False`):**
   - *"Everything is insane. Insane this. Insane that. I disregard videos which has that."* → valida 100% o tom pé-no-chão do `ia-creative-lab`!
5. **Desconfiança de patrocínio e dúvida de licença em Remotion vs. HyperFrames (`L=0 | R=2 | ratio=2.0` + `L=3 | R=2`):**
   - Perguntas diretas sobre se HyperFrames é realmente grátis para uso comercial (Apache 2.0 vs licença de Remotion para times >3 pessoas) e se o vídeo era patrocinado.
6. **Obsolescência Viva no ComfyUI em pt-BR:**
   - Top da busca BR (`comfyui video ia`) ainda tem guias de **≥ 365 dias** (Santinello: 85k e 26k views) enquanto canais pequenos de 5k subs estão batendo `10x VTS` com novos modelos de vídeo longo em ComfyUI (Wan 2.2 / LTX-2.5 / MiniMax H3).

---

## 3. Cruzamento Obrigatório (`1 Subject × 3 Containers`) + 6 Kill Gates + Scorecard 0–100

Todas as candidatas passaram pelos **6 Kill Gates Binários** (**G1** 2s New Viewer · **G2** Lastro Real · **G3** Anti-Duplicação · **G4** Tensão/MAYA · **G5** Escada Visual 3 Degraus · **G6** ROI × TAM) e pelo **Scorecard 0–100 (corte ≥ 75)**.

---

## 4. TOP 5 RANQUEADO — Mix CCN Balanceado (`Tentpole` + `Bridge` + `Evergreen`)

### 🥇 #1 — `93 / 100` | Papel: **Tentpole (Browse / Novos Espectadores)** | `6/6 Gates ✔`
**Ideia:** **Por que vídeos feitos com IA parecem "AI Slop" (e o sistema de 3 skills/repos que deixa com cara de estúdio)**
- **Lastro Empírico (`[EVIDÊNCIA + PRÁTICA]`):**
  - **Triangulação de Small-Channel Breakouts (EN → pt-BR):** `RandomAI` (`21,4k` subs → **300k views em 7d**, `14,6x`, **`VTS = 14,02x`**) + `Matt Penny` (`34k` subs → **267k views em 28d**, `29,5x`, **`VTS = 7,85x`**) + `Mitrovic Alek` (`71` subs, `VTS = 5,46x` com *"How to Make Videos That Don't Look AI-Made"*).
  - **Threads BR abandonadas (`L=91/R=5`, `L=31/R=2`, `L=25/R=5`):** dor explícita de *"IA slopping / 7 views"* + alerta real de segurança sobre ler os arquivos das skills antes de instalar!
- **Cruzamento `Subject × 3 Containers`:**
  - *Testados:* (a) Lista pura "7 repos de motion" *(genérico)* · (b) Tutorial seco de instalação *(só Search)* · (c) **Vencedor: Conflito Cognitivo + Autópsia de Campo (`conflito-cognitivo` + `arquitetura-invisivel`)**.
- **Fórmula MAYA + Conflito Cognitivo:**
  - *Crença Comum [A]:* "Basta dar um prompt caprichado no Claude/Antigravity que sai um vídeo profissional."
  - *Realidade [B]:* Sem tabelas de ritmo/easing, componentes curados (ex.: `Remocn` / kits de motion / `AGENTS.md`) e checagem de segurança, o agente gera sempre o mesmo "AI Slop" — e alguns repos ainda executam scripts duvidosos.
- **`hub_pai_cowatch`:** vídeos virais recentes do `LABS` (352k views) e `RandomAI` (300k views) sobre motion graphics com Claude/Antigravity.
- **Escada Visual (3 Degraus — Remotion):**
  1. **Degrau 1 (Prova da Dor):** mesmo prompt rodado "cru" gerando animação dura/genérica (*AI Slop*).
  2. **Degrau 2 (Confronto):** aplicando os repos/skills reais (e mostrando 1 alerta rápido de como inspecionar uma skill antes de instalar!).
  3. **Degrau 3 (Payoff Escalado):** o antes × depois lado a lado em 4K rodando no próprio Remotion Studio.
- **Embalagem Precoce (Zero Duplicação):**
  - **Pré-título (50 chars):** `Por que vídeos com IA ficam genéricos (e 5 repos)` *(ou Browse: `Pare de fazer "AI Slop": 5 skills pro seu vídeo`)*
  - **Pré-capa:** Foto expressiva cética/comparativa + tela dividida **CRU (feio) → COM SKILL (cinema)** + selo **`SEM AI SLOP`**.
- **Scorecard (93/100):** Força/Lastro `24/25` · Browse/MAYA `20/20` · Co-Watch `14/15` · Container/Embalagem `14/15` · Escada Visual `13/15` · ROI/Vantagem do Canal `8/10`.

---

### 🥈 #2 — `90 / 100` | Papel: **Bridge / Co-Watch (Suggested / Conversão de Base)** | `6/6 Gates ✔`
**Ideia:** **Remotion vs. HyperFrames na prática: teste cego com o MESMO prompt no Windows (sem patrocínio)**
- **Lastro Empírico:**
  - **Triangulação BR + EN:** `Mais uma IA` (BR, `35,7k` subs → **16,1k views em 23d**, **`outlier_x = 24,4x`**) + `Guney Topcu` (EN, `7,99k` subs → **45k views**, **`7,56x`**, **`VTS = 5,63x`**).
  - **Autocomplete BR ativo:** `remotion vs hyperframes`, `remotion or hyper frames`.
  - **Threads reais:** desconfiança direta de patrocínio (*"Were you sponsored?"*) e dúvidas sobre **licença comercial** (Apache 2.0 do HyperFrames vs licença do Remotion grátis até 3 pessoas) e consumo de tokens.
- **Cruzamento `Subject × 3 Containers`:**
  - *Testados:* (a) Review só do HyperFrames *(perde quem usa Remotion)* · (b) Tutorial de migração *(nicho muito estreito)* · (c) **Vencedor: Duelo Sob Estresse (`duelo-estresse` + `autopsia-anti-hype`)**.
- **Fórmula MAYA:** âncora familiar (**Remotion**, continuidade direta do vídeo Parte 1 do canal!) × rival viral novo (**HyperFrames** em HTML/CSS/GSAP).
- **`hub_pai_cowatch`:** vídeo de `24,4x` do `Mais uma IA` + vídeo Parte 1 de Remotion do próprio `ia-creative-lab` (ponte de sessão interna!).
- **Escada Visual (3 Degraus):**
  1. Mesmo briefing + mesmo áudio rodando nos dois frameworks no Windows.
  2. Placar visual em 4 critérios (qualidade de movimento, consumo de tokens/erros do agente, facilidade no Windows, licença comercial).
  3. Veredito honesto com **perdedor nomeado por cenário** (quando usar Remotion vs quando HyperFrames vence).
- **Embalagem Precoce (Zero Duplicação):**
  - **Pré-título (52 chars):** `Remotion vs HyperFrames: testei os dois com IA`
  - **Pré-capa:** Logo Remotion × Logo HyperFrames divididos por raio/linha + selo **`QUAL VENCE?`** (ou foto `#22` apontando para o vencedor borrado).
- **Scorecard (90/100):** Força/Lastro `23/25` · Browse/MAYA `17/20` · Co-Watch `15/15` · Container/Embalagem `14/15` · Escada Visual `13/15` · ROI/Vantagem do Canal `8/10`.

---

### 🥉 #3 — `87 / 100` | Papel: **Tentpole / Bridge (Onda Quente Agora)** | `6/6 Gates ✔`
**Ideia:** **Antigravity vs. Claude Code para criar vídeos animados: qual gasta menos e entrega melhor? (Teste Real)**
- **Lastro Empírico:**
  - **Onda explodindo esta semana no BR:** `LABS` (`87,1k` subs) fez **68k views em 2 dias (`68.000 views/dia`!)** e **352k views em 7 dias (`24,28x`)** com Antigravity vs. Claude para motions.
  - **Threads quentes abandonadas (`L=40/R=4`, `L=31/R=2`):** público reclamando que Claude/Opus *"come tokens com cebola"*, que o vídeo concorrente *confundiu Antigravity com Claude no meio*, e questionando se a qualidade do gratuito realmente aguenta o tranco.
- **Cruzamento `Subject × 3 Containers`:**
  - *Testados:* (a) "Antigravity é grátis!" *(hype igual ao concorrente)* · (b) Tutorial genérico de Antigravity *(sem tensão)* · (c) **Vencedor: Duelo Anti-Hype / Conta Real (`duelo-estresse` + `autopsia-anti-hype`)**.
- **Fórmula MAYA + Conflito Cognitivo:**
  - *Crença [A]:* "Se é grátis no Antigravity, aposenta o Claude Code na hora."
  - *Realidade [B]:* Teste honesto na mesma cena de vídeo mostrando onde o gratuito brilha e onde trava/precisa de harness.
- **`hub_pai_cowatch`:** os dois vídeos virais do `LABS` (68k/2d e 352k/7d).
- **Escada Visual (3 Degraus):**
  1. Mesma cena de vídeo pedida no Antigravity e no Claude Code (cronômetro + tentativas/erros).
  2. Comparação lado a lado frame a frame + custo real.
  3. Veredito prático para quem está no Windows sem querer torrar API.
- **Embalagem Precoce (Zero Duplicação):**
  - **Pré-título (53 chars):** `Antigravity vs Claude Code em vídeos: teste real`
  - **Pré-capa:** Ícones/nomes lado a lado + selo **`GRÁTIS VENCE?`** + expressão cética (`#24`).
- **Scorecard (87/100):** Força/Lastro `22/25` · Browse/MAYA `18/20` · Co-Watch `14/15` · Container/Embalagem `13/15` · Escada Visual `12/15` · ROI/Vantagem do Canal `8/10`.

---

### 4️⃣ #4 — `84 / 100` | Papel: **Bridge / Arquitetura Proprietária (Vantagem Injusta do Canal)** | `6/6 Gates ✔`
**Ideia:** **Eu montei um estúdio inteiro de YouTube dentro de uma pasta (pesquisa, roteiro, capa e vídeo 4K com IA)**
- **Lastro Empírico:**
  - **Outlier extremo de construção real:** `Lukas Margerie` (**`435,38x`** outlier com *"I Built My Own TV Operating System With Claude Code"*, 566k views) + `Guney Topcu` (`7,99k` subs → **206k views**, `34,62x`, `VTS = 25,78x` com *"I Fully Automated Google Flow Using Claude Code"*).
  - **Leading Indicator + Threads BR (`L=91/R=5`):** tendência gigante de **`AGENTS.md` + Agent Skills** + comentário BR com 91 likes sobre *"fiz um sistema automatizado que só mando a ideia"* — e **você LITERALMENTE já construiu esse repositório (`RemotionYouTubeStudio`) e pode abrir tudo na tela (e até compartilhar o GitHub!)**.
- **Cruzamento `Subject × 3 Containers`:**
  - *Testados:* (a) "Tour pelo meu repositório" *(frio/ego)* · (b) "Prompt pronto para baixar" *(raso)* · (c) **Vencedor: A Arquitetura Invisível (`arquitetura-invisivel` + `combo-inesperado`)**.
- **Fórmula MAYA:** âncora universal (**criar vídeos para YouTube**) × mecanismo atípico (**uma pasta com `AGENTS.md` + skills + Remotion rodando local no Windows**).
- **`hub_pai_cowatch`:** vídeo Parte 1 de instalação do Remotion no próprio canal (cumpre perfeitamente a promessa da "Parte 2: bastidores e fluxo completo"!).
- **Escada Visual (3 Degraus):**
  1. Mostrar a pasta aberta e um comando real rodando pesquisa + score de hook/título ao vivo.
  2. Mostrar a geração da capa em Remotion + animação em código rodando no Studio.
  3. Mostrar o repositório público pronto para o espectador clonar com `/start` no Windows!
- **Embalagem Precoce (Zero Duplicação):**
  - **Pré-título (52 chars):** `Montei um estúdio de YouTube com IA numa pasta`
  - **Pré-capa:** Foto `#22` apontando para 4 blocos limpos (`Pesquisa → Roteiro → Capa → 4K`) + selo **`OPEN SOURCE`**.
- **Scorecard (84/100):** Força/Lastro `19/25` · Browse/MAYA `17/20` · Co-Watch `13/15` · Container/Embalagem `13/15` · Escada Visual `13/15` · ROI/Vantagem do Canal `9/10`.

---

### 5️⃣ #5 — `79 / 100` | Papel: **Evergreen Capture / Decay Hijack (Reativação da Base ComfyUI)** | `6/6 Gates ✔`
**Ideia:** **Vídeos com IA de graça no ComfyUI em 2026: o jeito atualizado (Wan 2.2 / LTX vs. o método velho)**
- **Lastro Empírico:**
  - **Obsolescência Viva na SERP BR:** líderes de `comfyui video ia` em português (`Santinello`: 85k e 26k views) já têm **≥ 365 dias** (pré-Wan 2.2 / pré-LTX-2.5 / pré-Comfy Agent).
  - **Small-Channel Breakout (`The Ai Blueprint`, 5.420 subs):** `55k` views (`VTS = 10,15x`, `6,21x`) e `53k` views (`VTS = 9,78x`) em fluxos novos de vídeo no ComfyUI + `Rourke` (`224k` views em 13d com *"AI Video Is Basically Free Now"*).
  - **Fit histórico com `ia-creative-lab`:** os 3 vídeos mais vistos do canal hoje (~2,1k / 2,0k / 1,6k views) são justamente **ComfyUI / imagem→vídeo grátis**.
- **Cruzamento `Subject × 3 Containers`:**
  - *Testados:* (a) Tutorial longo de instalação de nós *(cansativo)* · (b) Notícia de modelo novo *(morre em 1 semana)* · (c) **Vencedor: Substituição de Incumbente Obsoleto (`substituicao-obsoleta`)**.
- **Fórmula MAYA:** âncora super conhecida pela base do canal (**ComfyUI grátis no PC/nuvem**) × geração 2026 de modelos open-weight (Wan 2.2 / LTX-2.5 + fluxo pronto para baixar).
- **`hub_pai_cowatch`:** vídeos antigos de ComfyUI do `Santinello` e os próprios 3 top vídeos antigos do `ia-creative-lab`.
- **Escada Visual (3 Degraus):**
  1. Resultado pronto de imagem→vídeo rodando nos primeiros 5 segundos.
  2. Comparação rápida do fluxo antigo (lento/quebrado) vs. fluxo atualizado 2026.
  3. Passo a passo enxuto com link do workflow pronto (atendendo o pedido clássico dos comentários do canal!).
- **Embalagem Precoce (Zero Duplicação):**
  - **Pré-título (53 chars):** `ComfyUI para vídeo em 2026: o jeito certo (grátis)`
  - **Pré-capa:** Quadro cinematográfico gerado no modelo novo + logo ComfyUI + selo **`ATUALIZADO 2026`**.
- **Scorecard (79/100):** Força/Lastro `20/25` · Browse/MAYA `14/20` · Co-Watch `13/15` · Container/Embalagem `12/15` · Escada Visual `12/15` · ROI/Vantagem do Canal `8/10`.

---

## 5. Cemitério de Ideias (MORTAS pelos 6 Kill Gates — Não Reciclar Assim)

| Ideia Descartada | Gate que Matou | Motivo Objetivo |
| :--- | :---: | :--- |
| *"Introdução completa ao Remotion: todos os componentes e props"* | **G4 + G1** | Expositivo seco estilo documentação (*pseudoteaching*); zero conflito cognitivo ou curiosidade para Browse. |
| *"Criei 10 vídeos em 10 minutos com IA (Fácil!)"* | **G3 + Fit** | Padrão saturado de hype ("AI Slop" criticado com 109 likes nas threads) e conflita com o posicionamento honesto/técnico do canal. |
| *"Tutorial de Grok Bot / Substituindo Claude por Grok"* | **G6 + Fit** | Outlier alto em canais genéricos (`Deborah Folloni` 149k), mas foge do foco central do `ia-creative-lab` (criação de vídeos/mídia/estúdio com IA). |
| *"Como configurar After Effects JSX via ChatGPT pago em curso"* | **G1 + G6** | Esforço alto de setup + nicho muito fechado em quem já paga After Effects; melhor absorver como bônus dentro da Ideia #1 ou #2. |

---

## Próximo Passo
> **Qual dessas 5 ideias você quer aprovar para virar projeto agora?** Assim que você escolher (por ex.: `#1`, `#2`, `#3`, `#4` ou `#5`), eu abro imediatamente `videos/<slug>/00-ideia.md` já preenchido com todo o lastro empírico e sigo para o Estágio 1 (`yt-research`) → `yt-facts` → `yt-publish` → `yt-script`.
