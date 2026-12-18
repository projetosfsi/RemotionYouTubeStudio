# 03 — Embalagem (Fase A): Como um LLM funciona por dentro

Lê: `00-ideia.md`, `01-pesquisa.md`, `01b-referencias-didaticas.md`, `02-fatos.md`, `06-capas/referencias.md`. Canal: `ia-creative-lab` (perfil **parcial** — tom a confirmar).

## A1 — Nicho, superfície e promessa
- **Nicho:** 2. Ensaio/Ciência explicativa (com DNA de 1. Tutorial de IA). Curva típica: declínio suave, risco de monotonia no meio → re-hook forte a cada 3–5 min.
- **Superfície:** **Híbrido**. "LLM" para a busca (autocomplete `como funciona um llm`) + "ChatGPT" para a Home (palavra mais usada nos títulos do tema).
- **Promessa em 1 frase:** *"Você vai seguir uma frase do Enter até a resposta e sair entendendo como o ChatGPT escolhe cada palavra, por que ele inventa e se ele 'entende' de verdade."*
- **Dúvida real respondida:** "ele entende ou é só autocompletar?" + "por que ele disse que o Silvio Santos estava vivo?" (`01-pesquisa.md` §5 B/C).
- **Padrão saturado que quebramos:** títulos neutros tipo "O que é LLM / Como funciona o ChatGPT / Curso completo" e capas de aula (lousa, logo, palestrante parado).

## A2 — 5 títulos (validados no `titlescore.py`, 2 rodadas)
| # | Título | Fórmula | Superfície | Chars | Nota | Observação |
|---|---|---|---|---|---|---|
| **1 (Principal)** | **Como o ChatGPT escolhe cada palavra (por dentro de um LLM)** | Autópsia / Mecanismo | Híbrido | 58 | 75 FORTE | As duas palavras-chave; a promessa ("escolhe cada palavra") inteira antes do caractere 50; o hook confirma na 1ª frase |
| 2 (A/B) | Por que o ChatGPT inventa? Segui 1 frase por dentro dele | Por Que (Paradoxo) + Story Wrapping | Home | 57 | **78 FORTE** | Maior tensão; depende do bloco 7 entregar bem a alucinação |
| 3 (A/B) | O ChatGPT não sabe nada. Então como ele acerta tanto? | Paradoxo | Home | 53 | 75 (c/ capa "GÊNIO OU CHUTE?") | ⚠ duplica "não" com a capa "NÃO É MÁGICA" (53) → usar só com capa A ou B |
| 4 | Como um LLM funciona por dentro (explicado sem matemática) | Como Fazer (sem dor) | Busca | 58 | 73 | Seguro para busca, morno para Home |
| 5 | Como o ChatGPT funciona de verdade: do Enter à resposta | Livre | Híbrido | 55 | 75 | Bom, pouco específico |

Descartados: "O que acontece dentro do ChatGPT quando você aperta Enter" (60: rótulo neutro) e "ChatGPT não é só um autocompletar…" (54: duplica a capa).

## A3 — 3 conceitos de capa (ver `06-capas/referencias.md`)
Foto: `public/thumbnails/recortes/andre/` (índice `public/thumbnails/INDEX.md`). Estética do canal: neo-brutal (azul `#2B3FF0`, amarelo `#FFE14D`, rosa `#FF7AB6`, tinta `#0B0B0F`).

| Var. | Superfície | Pergunta + emoção | Composição (≤3 elementos) | Texto | Foto | Contrato 0–15 s |
|---|---|---|---|---|---|---|
| **A (aposta principal)** | Home | "Ele pensa ou chuta?" · curiosidade + dúvida | Balão de chat **cortado ao meio como raio-X** (por dentro: cubinhos/tokens e barras de probabilidade) à esquerda; pessoa à direita **olhando para o balão** | **GÊNIO OU CHUTE?** | #24 (mão no queixo, pensativo) — ⚠ olha para a câmera; se possível fazer foto nova olhando para o lado (*gaze cueing*); alternativa #22 (aponta para a direita → espelhar) | Hook abre com as "cem mil apostas" e promete responder "gênio ou chute" no fim |
| B (prova, sem rosto) | Busca/Sugeridos | "Como assim ele escolhe por porcentagem?" · surpresa | Frase **"Batatinha quando nasce…"** em fonte grande + 3 barras de probabilidade (a 1ª gigante, as outras pequenas), uma das barras rosa piscando | **CEM MIL APOSTAS** (ou sem texto além da frase) | — | Hook mostra exatamente essa tela no segundo 0 |
| C (metáfora/alerta) | Home | "O que tem dentro disso?" · fascínio | Cabeça de robô/balão aberto com uma **frase entrando** e virando pontos num mapa; uma seta rosa | **NÃO É MÁGICA** | #3 (dedo levantado, confiante) pequeno no canto esquerdo, ou sem rosto | Hook: "sem matemática, prometo — é mecânica" |

Regras: canto inferior direito livre; elementos críticos na metade de cima (Teste dos 50%/TV); logo da OpenAI só como identificação, opcional (evitar sugerir endosso). Render, 7 testes e scorecard de capa ficam para o Estágio 6 (`yt-thumbnail`).

## A4 — 5 hooks (0–10 s) validados no `hookscore.py` (3 rodadas; enxugados para ≤28 palavras)
| # | Hook | Fórmula | Nota |
|---|---|---|---|
| **1** | Você confia no ChatGPT, mas ele disse que o Silvio Santos estava vivo, com toda a certeza. Não foi mentira. Foi um erro que você precisa entender. | Pergunta do Público + Alerta | **63** |
| 2 | Você ouviu que o ChatGPT é só um autocompletar. Mas em 2025 abriram um por dentro e viram ele planejando a rima antes de escrever. | Virada Contraintuitiva / Autópsia | 58 |
| **3** | Você digita "Batatinha quando nasce" e o ChatGPT faz cem mil apostas em meio segundo. Só uma sobrevive. Mas qual, e por quê? | Pergunta do Público / Autópsia | 52 (curiosidade 100) |
| 4 | Vou seguir uma frase sua por dentro do ChatGPT, do Enter até a resposta, em 96 camadas. E no caminho você descobre por que ele erra. | Autópsia | 46 |
| 5 | O ChatGPT passa em prova de medicina e já errou quantas letras R tem em "morango". Por quê? Você vai ver: ele nunca leu uma palavra. | Paradoxo | 41 |

**Escolha para o roteiro:** abrir com o **#3** (confirma o título "escolhe cada palavra" e a capa B no 1º segundo) e emendar o **#1** como aposta (5–15 s). O #2 vira o **re-hook**/clímax. Fatos: "cem mil" = vocabulário de ~100–200 mil tokens (`02-fatos` #3/#6); o caso Silvio Santos vem de um comentário do público (`01-pesquisa` §5A) — o roteiro diz "teve gente que perguntou", sem afirmar data/modelo. "96 camadas" é do **GPT-3**, não do ChatGPT atual (não divulgado).

## A5 — 7 testes de embalagem
1. **Celular (50 chars):** "Como o ChatGPT escolhe cada palavra (por dentro…" → promessa inteira. ✔
2. **Não-duplicação:** "GÊNIO OU CHUTE?" × título #1: 0% de palavras repetidas; capa = emoção/dúvida, título = mecanismo. ✔
3. **Fluência:** um leigo entende em 1 s. ✔
4. **Verdade:** hook mostra as apostas na tela em 0–5 s; o vídeo responde "gênio ou chute" no bloco 7. ✔
5. **Superfície:** LLM + ChatGPT no começo (híbrido). ✔
6. **Diferenciação:** o feed do tema é lousa/palestrante/logo; nossa capa A é pergunta + raio-X colorido neo-brutal → Von Restorff. ✔
7. **SEO (Fase B):** pendente (capítulos depois do áudio).

## Scorecard (Fase A)
| Critério | Nota |
|---|---|
| Clareza & fluência | 1,0 |
| Força psicológica | 0,5 (título principal é mais "mecanismo" que tensão; tensão está na capa) |
| Truncamento mobile | 1,0 |
| Sinergia título ↔ capa | 1,0 |
| Aderência à superfície | 1,0 |
| Diferenciação | 1,0 |
| Honestidade | 1,0 |
| Validação nos scripts | 0,5 (hooks entre 41 e 63; aceitos com justificativa) |
| Plano A/B ortogonal | 1,0 (mecanismo × paradoxo da invenção × "não sabe nada") |
| SEO/pacote (Fase A) | 0,5 |
| **Total** | **8,5 / 10** ✔ |

**Plano de Testar e Comparar:** pacote 1 = título #1 + capa A · pacote 2 = título #2 + capa B · pacote 3 = título #3 + capa C (trocar o texto da capa C para "SÓ PALPITE?" para não duplicar "não").

> **Para travar antes de gravar:** título principal #1 + capa A + hook #3→#1. Se preferir ângulo mais "Home", inverta para o título #2.
