---
name: yt-script
description: >-
  Escreve roteiro de vídeo de YouTube em português do Brasil a partir de uma ideia JÁ pesquisada: usa a pesquisa
  (dúvidas reais, lacuna, concorrência), os fatos verificados e a embalagem (título/capa) para criar hook,
  estrutura com retenção (open loops, re-hooks), marcações de tela (narrado/animado em Remotion ou talking head)
  e CTA. Use quando o usuário quiser roteiro, hook, abertura ou "o que falar" — rode yt-research antes.
---

# yt-script (versão pt-BR, orientada por pesquisa)

## Antes de escrever (nesta ordem)
1. Leia `videos/<slug>/01-pesquisa.md` (dúvidas do público, lacuna, ângulos). **Se não existir, rode `yt-research` primeiro** (ou diga ao usuário que está escrevendo sem pesquisa).
2. Leia `02-fatos.md` (se for conteúdo técnico/explicativo) e `03-embalagem.md` (título, promessa e conceito de capa). O roteiro **cumpre a promessa do título** e responde às dúvidas principais.
3. Voz do autor: leia o perfil do canal (`channels/<canal>.md`, canal registrado em `00-ideia.md`): persona, público, tom, palavras que nunca usa, o que não promete. Se o perfil for `status: rascunho` ou não existir, peça 3 vídeos/áudios do autor, infira e atualize o perfil. Roteiro na voz errada é pior que nenhum.
4. Nunca invente número, resultado ou fonte. Sem dado → escreva sem o número.

## Estrutura
- **Hook (0–15 s):** escreva 5 opções com as 21 fórmulas de `hooks.json` (em português), mostre as 2 melhores com justificativa. Em tutorial: mostre o **resultado final em 5–10 s**, diga a promessa, fale o termo do título cedo, **sem vinheta/"fala galera"**. (O `hookscore.py` só funciona em inglês — não use.)
- **A virada (15–45 s):** diga o que o vídeo fará e já comece. Sem apresentação do canal.
- **Corpo:** um bloco por ideia; cada bloco marca **`[NA TELA: …]`** (animação, demo, terminal). Abra loops ("já já mostro o erro que 80% comete" só se for verdade) e feche-os; re-hook a cada mudança de seção.
- **Responda as dúvidas do público** da pesquisa, em ordem de curtidas/relevância; use as palavras que as pessoas usam.
- **Payoff:** entregue o prometido dizendo que está entregando.
- **Fechamento:** um único pedido (CTA).
- **Duração:** ~150 palavras/min; informe a estimativa.

## Entrega
Salve em `videos/<slug>/04-roteiro.md`: 2 hooks melhores, roteiro por blocos com `[NA TELA]`, estimativa de duração, quais dúvidas da pesquisa foram respondidas (e quais ficaram de fora, com motivo), e termine com: **gravar assim ou ajustar?**
- **Próximo passo de arquivos (oriente o usuário):** quando aprovar e gravar, diga explicitamente onde colocar a mídia — áudio narrado em `public/projetos/<slug>/audio/`, gravações de tela/vídeos/B-roll em `public/projetos/<slug>/midia/` e capturas específicas em `public/projetos/<slug>/capturas/` (crie as pastas se ainda não existirem).
Se o áudio já foi gravado, use esta skill para **revisar**: aponte buracos de retenção, dúvidas não respondidas e frases a regravar.
