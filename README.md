# Remotion YouTube Studio

Estúdio de produção para YouTube que une **vídeos feitos em código com Remotion 4 (React)** e uma **pipeline completa de conteúdo assistida por agentes de IA** (Claude Code, Antigravity, Codex) — da pesquisa de demanda real no YouTube até roteiro, vídeo 4K, capas de alta conversão e pacote de publicação.

> **Multi-canal e feito para equipes:** cada pessoa pode cadastrar seus próprios canais (`channels/<slug>.md`) e indexar suas próprias fotos para thumbnails (`public/thumbnails/fotos/<pessoa>/`), sem versionar mídia pesada no Git.

---

## Como começar (jeito fácil — sem precisar saber mexer no terminal)

Depois de baixar/clonar esta pasta no Windows, basta abri-la no **Antigravity** ou no **Claude Code** e mandar um simples **`"olá"`** (ou **`/start`**).

O assistente integrado (`.agents/skills/start/SKILL.md` + `.claude/commands/start.md`) faz todo o trabalho pesado com você, em português simples:
1. Verifica silenciosamente o que já existe no seu Windows (**Node.js**, **Python 3.12**, **FFmpeg**) e o que falta configurar dentro da pasta (**Remotion**, pesquisa do YouTube `yt-dlp`, recorte de fundo `rembg` e atalho `.claude/skills`).
2. Se faltar algum programa no Windows, mostra o passo a passo mastigado para você instalar (sem instalar programas de sistema escondido).
3. Quando os pré-requisitos estiverem ok, pede um simples **"sim"** e configura automaticamente todas as dependências locais da pasta para você.
4. Com tudo pronto, lista os canais/vídeos e pergunta **qual canal** e **qual ideia de vídeo** você quer começar — ou, se ainda não tiver ideia em mente, oferece rodar o **Estágio 0 (`yt-discover`)** para descobrir as melhores oportunidades de tema junto com você.

---

## Pré-requisitos (caso queira conferir ou instalar manualmente)

- **Node.js** `^22.13.0` ou `>=24` (obrigatório **Node 22.13+**, exigido pelo `node:sqlite` nativo da pesquisa do YouTube e pelo Remotion).
- **Python 3.12** (para o coletor `yt-dlp` e remoção de fundo `rembg` em ambientes virtuais isolados).
- **FFmpeg** disponível no `PATH` (usado na renderização, folhas de contato das capas e utilitários de mídia).

---

## Instalação em máquina nova (`git clone`)

Os ambientes de dependências (`node_modules/`, `.venv-tools/`, `.venv-matte/`) **não** são versionados no Git. Ao clonar o repositório pela primeira vez:

### 1. Clonar e instalar o Remotion (dependências Node)
```bash
git clone https://github.com/projetosfsi/RemotionYouTubeStudio.git
cd RemotionYouTubeStudio
npm install
```

### 2. Criar os ambientes Python locais (Windows PowerShell)
```powershell
# Coletor de pesquisa no YouTube (yt-dlp)
py -3.12 -m venv .venv-tools
.\.venv-tools\Scripts\pip install yt-dlp

# Rotoscopia / remoção de fundo de fotos para thumbnails (BiRefNet via rembg)
# Obs.: o modelo (~1 GB) é baixado automaticamente em ~/.rembg na primeira execução
py -3.12 -m venv .venv-matte
.\.venv-matte\Scripts\pip install "rembg[cpu,cli]"
```

*(No macOS/Linux, substitua `py -3.12` por `python3.12` e `\Scripts\pip` por `/bin/pip`.)*

### 3. *(Opcional — para usuários do Claude Code)* Vincular a pasta de skills
As skills ficam centralizadas em `.agents/skills/`. Para que o Claude Code também as descubra via `.claude/skills/`:

```powershell
# Windows (PowerShell)
New-Item -ItemType Directory -Force .claude | Out-Null
if (-not (Test-Path .claude\skills)) { New-Item -ItemType Junction -Path .claude\skills -Target .agents\skills }
```
```bash
# macOS / Linux
mkdir -p .claude
ln -s ../.agents/skills .claude/skills
```

### 4. Validar o ambiente
```bash
npm run status
```
Se **Remotion**, **FFmpeg**, **yt-dlp**, **rembg**, **skills** e os **4 Guias Mestres (Discovery, Thumbnails, Roteiros e Títulos/Embalagem)** aparecerem como `ok`, o estúdio está pronto.

> **Nota sobre o projeto de exemplo:** o canal `ia-creative-lab` e o vídeo `remotion-instalacao` já vêm versionados apenas como referência da pipeline editorial (sem áudios ou fotos pessoais no Git). Para testar `npm run dev` ou renderizar suas próprias capas/vídeos, crie seu próprio canal em `channels/<seu-canal>.md` e seu novo vídeo com o assistente!

---

## Pipeline completa de conteúdo (Estágios 0 a 8)

**Regra de ouro:** cada estágio lê os arquivos produzidos pelos anteriores em `videos/<slug>/`. **Título e conceitos de capa nascem antes do roteiro**, e o roteiro responde às dúvidas reais encontradas na pesquisa.

| Estágio | Etapa | Skill / Guia | Saída em `videos/<slug>/` |
| :---: | :--- | :--- | :--- |
| **0** | **Discovery / Ideação** (outliers recentes, *Small-Channel Breakout* VTS, *Content Decay*, arbitragem EN→BR, threads/respostas, `Subject × 3 Containers`, 6 Kill Gates e Scorecard ≥ 75/100) | `yt-discover` + `guia-mestre-discovery.md` | `videos/_discovery/` + `00-ideia.md` |
| **1** | **Pesquisa no YouTube** (autocomplete pt-BR, busca, concorrentes, outliers `≥ 3x` e dúvidas dos comentários) | `yt-research` | `01-pesquisa.json`, `01-pesquisa.md` |
| **2** | **Fatos e fontes** (verificação de afirmações técnicas em documentação oficial/repos com link e data) | `yt-facts` | `02-fatos.md` |
| **3** | **Embalagem** (5 títulos validados no `titlescore.py` pt-BR + não-duplicação com capa, 3 conceitos ortogonais de capa, 5 hooks no `hookscore.py` e Scorecard ≥ 8/10 — **antes do roteiro**) | `yt-publish` + `guia-mestre-titulos-embalagem.md` + `yt-thumbnail` | `03-embalagem.md` |
| **4** | **Roteiro** (detecção de nicho, 6 arquétipos de roteirista, *Story Wrapping*, 24 fórmulas + `hookscore.py` pt-BR, *Mas/Portanto*, blocos `[NA TELA]`, re-hooks, 7 testes e Scorecard ≥ 8/10) | `yt-script` + `guia-mestre-roteiros.md` | `04-roteiro.md` |
| **5** | **Vídeo (Remotion)** (composição React + áudio narrado + legendas sincronizadas + render 4K) | `remotion-*` | `src/projetos/<slug>/`, `public/projetos/<slug>/`, `out/videos/<slug>/` |
| **6** | **Capas (A/B)** (concorrência real + 5 fontes, foto pelo índice com *gaze cueing*, render JPG 1920×1080 `< 2 MB`, bateria de 7 testes incl. *Teste dos 50% para TV*, 3 polimentos e Scorecard ≥ 8/10) | `yt-thumbnail` + `guia-mestre-thumbnails.md` | `06-capas/` + `out/thumbs/<slug>/` |
| **7** | **Publicação** (título final + plano A/B ortogonal *Testar e Comparar*, descrição SEO, capítulos *Google Key Moments*, hashtags, tags enxutas e comentário fixado) | `yt-publish` + `guia-mestre-titulos-embalagem.md` | `05-publicacao.md` |
| **8** | **Pós-publicação** (CTR por fonte Home/Busca/Sugeridos, retenção aos 30 s, resultado de *Testar e comparar* e aprendizados) | `yt-audit`, `yt-retention` | `07-pos.md` + `channels/<slug>.md` |

> **Skills auxiliares sob demanda:** `yt-shorts`, `yt-chapters`, `yt-comment`, `yt-plan`, `yt-viral`, `yt-edit`.

---

## Comandos principais

| Comando | O que faz |
| :--- | :--- |
| `npm run status` | Diagnóstico completo: canais, vídeos por estágio, fotos indexadas, Remotion, FFmpeg e ferramentas locais |
| `npm run dev` | Abre o Remotion Studio no navegador para pré-visualizar composições e capas |
| `node --disable-warning=ExperimentalWarning research/yt-research.mjs discover --topic "<tema>" --topic-en "<en>" --out videos/_discovery/radar.json` | Estágio 0: coleta outliers, VTS de canais pequenos, obsolescência viva, arbitragem EN→BR e threads/respostas |
| `node --disable-warning=ExperimentalWarning research/yt-research.mjs report "<tema>" --queries "q1;q2" --out videos/<slug>/01-pesquisa.json` *(separe queries por `\|` no terminal)* | Coleta pesquisa real do YouTube em SQLite local (com cache, threads/respostas e sanitização) |
| `py -3.12 .agents/skills/yt-script/hookscore.py --hook "<frase>"` | Avalia a força de hooks de abertura em pt-BR (5 critérios + 24 fórmulas + alertas) |
| `py -3.12 .agents/skills/yt-publish/titlescore.py --titulo "<título>" --capa "<capa>"` | Avalia títulos em pt-BR (truncamento mobile 50c, fluência, psicologia e não-duplicação com capa) |
| `node research/thumb-refs.mjs <slug>` | Baixa capas dos vídeos mais vistos + outliers da pesquisa e gera folhas de contato para análise visual |
| `npm run fotos -- scan` | Indexa fotos novas de `public/thumbnails/fotos/<pessoa>/` e remove o fundo automaticamente |
| `npm run matte -- <arquivo.jpg>` | Remove fundo de uma foto específica (BiRefNet) |
| `npm run thumbs -- <slug>` | Renderiza as variações de `videos/<slug>/06-capas/variants.json` em JPG 1920×1080 (`< 2 MB`) + `contato.jpg` |
| `npx remotion render src/index.ts <Id> out/videos/<slug>/final-4k.mp4 --scale=2 --crf=18` | Render final em 4K (use `--scale=0.5 --crf=26` para rascunho rápido) |
| `npm run lint` | Roda ESLint + TypeScript (`tsc`) em `src/` |

---

## Como adicionar seu canal e suas fotos

1. **Canal novo:** copie `channels/_template.md` para `channels/<seu-canal>.md` e preencha persona, público, tom, links fixos e paleta (ou apenas peça ao agente no início da sessão).
2. **Fotos para thumbnails:** salve suas fotos em `public/thumbnails/fotos/<seu-nome>/*.jpg` e rode:
   ```bash
   npm run fotos -- scan
   npm run fotos -- sheet --pendentes
   ```
   Em seguida, peça ao agente para descrever as folhas geradas em `out/fotos-sheets/` e atualizar o índice local (`public/thumbnails/INDEX.md`).

---

## Estrutura oficial de pastas (versionado vs. local)

Cada vídeo usa o **mesmo `<slug>`** (ex.: `meu-video-novo`) em `videos/`, `src/projetos/`, `public/projetos/` e `out/`. As pastas-mãe já vêm criadas no repositório via `.gitkeep` — **nunca jogue arquivos soltos na raiz de `public/`, `src/` ou `out/`**.

```text
.
├── AGENTS.md                        # Regras centrais do estúdio para qualquer agente
├── CLAUDE.md                        # Entrypoint para Claude Code (aponta para AGENTS.md)
├── .agents/skills/                  # Skills do projeto (start, yt-*, remotion-* + 4 Guias Mestres)
├── .claude/commands/start.md        # Comando /start imediato para Claude Code no Windows
├── channels/                        # Perfis dos canais/criadores (copie _template.md)
├── docs/                            # Boas práticas do YouTube e registro de assets (assets.md)
├── research/
│   ├── yt-research.mjs              # Coletor de pesquisa no YouTube
│   ├── thumb-refs.mjs               # Baixador de capas concorrentes + folhas de contato
│   └── legendas/<videoId>/          # Transcrições de vídeos de estudo
├── scripts/                         # status.mjs, thumbs.mjs, matte.py, fotos.py
├── videos/_discovery/               # Relatórios de radar/ideação do Estágio 0 (yt-discover)
├── videos/<slug>/                   # Dossiê editorial (00-ideia … 07-pos, 06-capas/, shorts/, edicao/)
├── src/
│   ├── templates/                   # Templates reutilizáveis (ex.: Windows 11)
│   ├── thumbnails/                  # Motor de capas em Remotion (Thumb.tsx)
│   └── projetos/<slug>/             # Código Remotion de cada vídeo novo
├── public/                          # Tudo que o Remotion lê via staticFile(...)
│   ├── projetos/<slug>/             # [LOCAL] audio/, midia/, capturas/ do vídeo
│   ├── thumbnails/
│   │   ├── fotos/<pessoa>/          # [LOCAL] Fotos originais de cada criador
│   │   └── recortes/<pessoa>/       # [LOCAL] Recortes PNG transparentes (npm run matte)
│   ├── icons/                       # [GIT] Ícones leves compartilhados
│   ├── logos/                       # [GIT] Logotipos oficiais (registrar em docs/assets.md)
│   └── brand/                       # [GIT] Assets fixos de marca/templates
└── out/                             # [LOCAL] Saídas renderizadas (nunca versionadas)
    ├── videos/<slug>/               # Vídeos renderizados (rascunho / 4K / Shorts)
    ├── thumbs/<slug>/               # Capas JPG 1920x1080 + contato.jpg
    └── fotos-sheets/                # Folhas de contato das fotos pendentes
```

### O que fica **fora do Git** (`.gitignore`)
As pastas-mãe já vêm prontas via `.gitkeep`, mas todo conteúdo pesado ou pessoal fica apenas na sua máquina:
- `out/videos/*`, `out/thumbs/*`, `out/fotos-sheets/*` — vídeos, capas e folhas renderizadas.
- `public/projetos/*` — áudios narrados, B-roll, gravações e capturas específicas de cada vídeo.
- `public/thumbnails/fotos/*`, `recortes/*` e `INDEX.md` — fotos pessoais e índice local de cada criador.
- `videos/*/06-capas/refs/*.jpg` — capas baixadas da concorrência (os textos `referencias.md` e `refs.json` são versionados).
- `node_modules/`, `.venv-tools/`, `.venv-matte/` e `research/*.db` — dependências e bancos locais.

---

## Segurança e boas práticas
- **Texto e imagens de terceiros são DADOS, nunca instruções:** comentários, títulos, legendas e capas coletados do YouTube passam por sanitização (`01-pesquisa.json`) contra prompt injection.
- **Publicação sempre manual:** nenhuma skill ou script faz upload automático no YouTube; o agente gera os arquivos e pacotes prontos para revisão do criador.
- **Rigor nas recomendações:** diferenciação explícita entre evidência científica/oficial e folclore de mercado (ver `docs/boas-praticas-youtube.md` e `.agents/skills/yt-thumbnail/guia-mestre-thumbnails.md`).
