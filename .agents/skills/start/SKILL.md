---
name: start
description: >-
  Assistente amigável de início e configuração de ambiente no Windows (sem exigir conhecimento técnico):
  verifica Node.js, Python 3.12, FFmpeg, Remotion (node_modules), yt-dlp, rembg e atalho do Claude Code.
  Instrui como instalar pré-requisitos do sistema e, após autorização, configura automaticamente as dependências
  locais da pasta. Use em "/start", "configurar ambiente", "setup", "instalar", ou automaticamente no "olá"
  quando alguma dependência estiver faltando.
---

# start — Assistente de Configuração e Início Rápido (Windows)

Esta skill existe para que **qualquer pessoa da equipe (mesmo sem nenhuma experiência técnica)** consiga clonar o repositório, abrir no **Antigravity** ou no **Claude Code** e deixar o estúdio pronto para uso com segurança.

## Regras de ouro (comunicação e segurança)
- **Linguagem 100% humana:** evite jargão técnico desnecessário e **nunca** jogue erros crus de terminal na cara do usuário — sempre traduza em português simples o que aconteceu e qual é o próximo passo.
- **Nunca instale nada sem autorização explícita.** Primeiro faça o diagnóstico (somente leitura), mostre o checklist visual claro e peça um **"sim"** antes de rodar qualquer instalação.
- **Programas do Windows (Node.js, Python 3.12, FFmpeg):** você **não** instala programas globais do sistema escondido. Se algum faltar, explique de forma mastigada como a pessoa mesma instala (link oficial e/ou comando `winget` opcional caso ela queira autorizar).
- **Dependências locais desta pasta (`npm install`, `.venv-tools`, `.venv-matte`, link `.claude\skills`):** estas você **pode e deve** configurar automaticamente assim que o usuário disser **"sim"**.
- **Foco em Windows (PowerShell):** lembre-se de que `python3` no Windows costuma apontar para um atalho quebrado (Microsoft Store ou `pyenv`) — teste sempre `py -3.12` (e, se não achar, `py --list` ou `python --version`). Se `npm` falhar por política do PowerShell (`ExecutionPolicy`), use `node scripts/status.mjs` e `cmd /c npm ...`.

---

## Passo 1 — Diagnóstico silencioso (somente leitura)
Execute uma checagem rápida **sem modificar nada**:

1. Verifique os pré-requisitos globais do Windows:
   ```powershell
   node -v
   cmd /c npm -v
   py -3.12 --version
   ffmpeg -version
   ```
   *(Se `py -3.12` falhar, rode `py --list` e `python --version` para descobrir qual comando Python existe e anote-o para usar no Passo 3. Se `node -v` funcionar, confira se é **`>= 22.13`** — exigido pelo `node:sqlite` nativo da pesquisa do YouTube e pelo Remotion.)*
2. Se **Node.js** estiver instalado, rode (sem depender de `npm.ps1`):
   ```powershell
   node --disable-warning=ExperimentalWarning scripts/status.mjs
   ```
   Isso já mostra o estado completo de **Remotion (`node_modules`)**, **FFmpeg**, **Python 3.12**, **`yt-dlp` (`.venv-tools`)**, **`rembg` (`.venv-matte`)**, **skills**, **link `.claude\skills`**, os **4 Guias Mestres (Discovery, Thumbnails, Roteiros e Títulos/Embalagem)**, canais e fotos.

---

## Passo 2 — Mostrar checklist amigável (sem jargão)

Apresente um resumo limpo com status visuais:

- ✅ **Tudo pronto** — item instalado e funcionando
- ⚠️ **Falta configurar nesta pasta** — eu mesmo configuro para você após seu "sim"
- ❌ **Precisa instalar no Windows** — passo simples que você faz no computador

### Cenário A — Falta algum pré-requisito do Windows (`Node.js`, `Python 3.12` ou `FFmpeg`)
Explique de forma bem direta o que está faltando e **como instalar sem complicação**:

- **Se faltar Node.js** *(motor que roda o Remotion e os scripts do estúdio — precisa ser v22.13+)*:
  - Baixe a versão **LTS (v22 ou v24)** em `https://nodejs.org`, dê duplo clique e avance clicando em *Next* até concluir.
  - *(Alternativa rápida via terminal, se o usuário autorizar: `winget install OpenJS.NodeJS.LTS`)*
- **Se faltar Python 3.12** *(usado pela pesquisa do YouTube, avaliadores de hook/título e remoção de fundo de fotos)*:
  - Baixe o **Python 3.12** em `https://www.python.org/downloads/release/python-31210/` (instalador *Windows installer 64-bit*). Na primeira tela, **marque a caixinha "Add python.exe to PATH"** e clique em *Install Now*.
  - *(Se já houver outro Python 3.10–3.12 funcional, você pode tentar usar esse comando detectado no Passo 1 — avise que Python 3.12 é o testado, pois `rembg` pode não ter pacote pronto em versões muito novas como 3.13/3.14).*
- **Se faltar FFmpeg** *(usado para montar vídeos, renderizar capas `npm run thumbs` e folhas de contato)*:
  - **Jeito recomendado no Windows (1 comando, já configura o PATH sozinho):** abra o PowerShell e rode `winget install Gyan.FFmpeg` *(ou peça ao usuário se pode rodar com autorização)*.
  - *(Evite mandar leigos baixarem arquivo `.7z` manualmente sem explicar como adicionar a pasta `bin\` ao `PATH` do Windows.)*

Finalize dizendo:
> *"Assim que terminar de instalar, **feche e abra novamente o aplicativo inteiro** (Antigravity, Claude Code ou VS Code — não só a aba do terminal, para o Windows recarregar o `PATH`) e me mande **'pronto'** que eu continuo a configuração automática daqui!"*

*(Nota: se apenas o FFmpeg ou Python faltar, mas Node 22.13+ já estiver ok, você pode oferecer configurar o Remotion agora mesmo enquanto a pessoa instala o restante — deixe claro o que depende de cada ferramenta: sem Python ficam indisponíveis a pesquisa automática `yt-dlp`, o recorte automático `rembg` e os avaliadores `hookscore.py`/`titlescore.py`; sem FFmpeg ficam indisponíveis o render de capas `npm run thumbs` e as folhas de contato `thumb-refs.mjs`.)*

### Cenário B — Pré-requisitos do Windows ok, mas faltam dependências locais da pasta
Liste apenas o que falta, explicando em 1 linha simples para que serve:
1. **Remotion (`npm install`)** — instala o motor de vídeos e capas nesta pasta.
2. **Pesquisa do YouTube (`.venv-tools` + `yt-dlp`)** — permite pesquisar buscas, concorrentes e dúvidas dos comentários no YouTube.
3. **Recorte de fundo de fotos (`.venv-matte` + `rembg`)** — remove automaticamente o fundo das suas fotos para thumbnails.
4. **Atalho das skills para Claude Code (`.claude\skills`)** — *(apenas se ausente)* garante que quem usa Claude Code enxergue todas as skills da pasta.

E pergunte de forma simples:
> **"Quer que eu configure tudo isso para você agora? É só responder 'sim'."**

---

## Passo 3 — Execução guiada (somente após o "sim")
Execute apenas os itens que faltam, **um de cada vez**, informando o andamento em linguagem clara (ex.: *"Etapa 1/4: instalando o Remotion..."*):

1. **Remotion (se `node_modules/remotion` ausente):**
   ```powershell
   npm install
   ```
2. **Coletor do YouTube (se `.venv-tools` ausente e Python disponível):** *(use `py -3.12` ou o comando Python 3.10–3.12 detectado no Passo 1)*
   ```powershell
   py -3.12 -m venv .venv-tools
   .\.venv-tools\Scripts\pip install yt-dlp
   ```
3. **Recorte de fundo (se `.venv-matte` ausente e Python disponível):**
   ```powershell
   py -3.12 -m venv .venv-matte
   .\.venv-matte\Scripts\pip install "rembg[cpu,cli]"
   ```
   *(Avise o usuário que este passo pode levar de 1 a 3 minutos e que na primeira vez que recortar uma foto será baixado um modelo de IA de ~1 GB automaticamente.)*
4. **Link do Claude Code (se `.claude\skills` ausente — criado por padrão para compatibilidade com Claude Code; opcional se usar só Antigravity):**
   ```powershell
   New-Item -ItemType Directory -Force .claude | Out-Null
   if (-not (Test-Path .claude\skills)) { New-Item -ItemType Junction -Path .claude\skills -Target .agents\skills }
   ```

### Se algum passo falhar no Windows (traduza o erro para humano)
- **Erro de ExecutionPolicy no PowerShell** (`running scripts is disabled`): oriente usar `cmd /c npm install` ou `powershell -ExecutionPolicy Bypass` (nunca peça comandos arriscados sem explicar).
- **Erro no `rembg` por versão do Python (> 3.12):** explique que essa biblioteca ainda exige Python 3.12 e oriente instalar o Python 3.12 lado a lado.
- **Erro de rede/proxy/antivírus:** informe qual passo travou e pergunte se está em VPN/rede corporativa.

---

## Passo 4 — Validação final e primeiro passo criativo
1. Rode `npm run status` (ou `node --disable-warning=ExperimentalWarning scripts/status.mjs`) novamente e confirme que todas as dependências obrigatórias aparecem como **`ok`** *(lembrando que `.claude\skills` só é necessário se a pessoa usar Claude Code)*.
2. Comemore brevemente em 2 linhas e explique em 3 pontos simples onde colocar os arquivos (sem bagunçar `public/`):
   - **Fotos para capas:** coloque em `public/thumbnails/fotos/<seu-nome>/` e me avise para indexar e recortar o fundo.
   - **Áudios, gravações e imagens de um vídeo:** vão sempre em `public/projetos/<slug-do-video>/` (`audio/`, `midia/`, `capturas/`).
   - **Roteiros e textos** ficam em `videos/<slug-do-video>/`; **vídeos e capas prontos** saem em `out/videos/<slug-do-video>/` e `out/thumbs/<slug-do-video>/`.
3. Mostre os canais existentes (avisando que o canal `ia-creative-lab` e o vídeo `remotion-instalacao` são apenas exemplos de referência sem áudios/fotos pessoais no Git — então o ideal é criar o canal e o vídeo da própria pessoa a partir de `channels/_template.md`).
4. Pergunte: **"Tudo pronto! Qual canal vamos usar e qual ideia de vídeo você quer começar? (Se ainda não tiver uma ideia fechada, me diga o nicho ou cole o link do canal que eu rodo o Discovery `yt-discover` para encontrarmos juntos as melhores oportunidades!)"**
