# 03 — Embalagem (Fase A): título aprovado pelo dono em 2026-12-22; capa a aprovar

Lê `00-ideia.md`, `01-pesquisa.md`, `02-fatos.md`, `06-capas/referencias.md`. Canal: `fabricando-sua-ideia-ia` (perfil em rascunho).

- **Nicho:** Tutorial Técnico/IA. **Superfície:** Híbrido.
- **Promessa:** "Você sai com 5 ajustes prontos para o Opus 5.6 gastar menos do seu limite e do seu tempo."
- **Condição cumprida:** o teste próprio mostrou economia (`testes/resultados.md`).

## Títulos (`titlescore.py`)
| # | Título | Superfície | Chars | Nota |
|---|---|---|---|---|
| **1 (principal)** | **Claude Opus 5.6: 5 ajustes para não torrar seu limite** | Híbrido | 53 | **89** |
| 2 (A/B) | Por que o Claude Opus 5.6 demora mais (e como resolver) | Home | 55 | 75 |
| 3 (A/B) | Como usar o Claude Opus 5.6 sem torrar seu limite | Busca | 49 | 76 |
| extra | Testei o Claude Opus 5.6 no máximo e no médio (só com a capa C: repete palavras da A e da B) | Home | 45 | 77 |
| 4 | Antes de usar o Claude Opus 5.6, mude 5 coisas | Home | 46 | 74 |
| 5 | Você está usando o Claude Opus 5.6 do jeito errado? | Home | 51 | 67 |

## Capas (sem rosto; texto sempre no topo)
O dono pediu capa sem o rosto dele e texto no terço superior, por causa da TV. O rosto do fundador da Anthropic foi descartado: sugere endosso.

Renderizadas em 2026-12-22 (`out/thumbs/como-usar-claude-opus-5-6/`; dados em `06-capas/variants.json`; layout `src/templates/fabricando/Capa.tsx`). A ordem B/C foi trocada em relação ao plano inicial.

| Var. | Texto | Imagem | Pergunta / emoção | Nota (julgamento próprio) |
|---|---|---|---|---|
| **A (principal)** | **TIRE DO MÁXIMO** | Controle de esforço travado no máximo, marca em "médio" | "O meu está no máximo?" / alerta com solução | 9/10 |
| B | **6X MAIS** | Pilha azul (médio) × cubo rosa (máximo), 1 esfera = 100 tokens medidos | "6x mais o quê?" / surpresa | 8,5/10: mais coisa para ler, sem logo |
| C | **ACABOU?** | Bateria do Claude quase vazia | "Meu limite vai acabar?" / perda | 8/10: pode lembrar bateria de celular |

Verificado na folha de contato: miniatura 168x94, preto e branco, metade superior, canto do tempo livre, contraste com as capas concorrentes.

### Rodada ousada (2026-12-22, a pedido do dono; A, B e C mantidas)
| Var. | Texto | Imagem | Nota (julgamento próprio) |
|---|---|---|---|
| **D (recomendada)** | **COMEU TUDO** | Claude como bicho 3D devorando fichas, fundo azul | 9/10; "tudo" é exagero de humor |
| E | **PARE!** | "Máximo" riscado, fundo amarelo | 8,5/10; não usar com título que tenha "pare" |
| F | **TÁ NO MÁXIMO?** | Bomba com o símbolo do Claude, pavio aceso | 8/10 |

Títulos com chamada mais forte (`titlescore.py`): "Claude Opus 5.6: pare de torrar seu limite (5 ajustes)" 89 com D e F, 58 com E; "Não use o Claude Opus 5.6 sem fazer estes 5 ajustes" 88 com as três.
Depois o dono pediu "Opus 5.6" nas seis capas (campo `assunto` em `variants.json`). O nome passa a repetir no título e o avaliador desconta por isso (capa D: de 89 para 77); mantido nos dois lugares porque, sem descrição, o título é o que informa o tema à busca.
Decisão do dono: publicar só com título e capa, sem descrição.

**Decisão final do dono (2026-12-22): capas A, B e E.** Ordem sugerida de envio: A, E, B. Título recomendado (a confirmar): "Claude Opus 5.6: 5 ajustes para não torrar seu limite", o melhor que não repete o "pare" da E. Na B, a etiqueta "Opus 5.6" foi ampliada e "máximo" foi para baixo do cubo.

**Testar e comparar (configuração no Studio em 2026-12-22):**
1. Capa A: "Claude Opus 5.6 - 5 ajustes para não torrar seu limite"
2. Capa E: "Não use o Claude Opus 5.6 sem fazer estes 5 ajustes"
3. Capa B: "Por que o Claude Opus 5.6 gasta tanto (e como resolver)"

## Hooks (`hookscore.py`)
| # | Hook | Nota |
|---|---|---|
| **Escolhido** | Seu limite do Claude pode estar indo embora por um erro: o Opus 5.6 no máximo gastou 6 vezes mais tokens que no médio. Mas o resultado foi igual. Por quê? | **70** |
| **1** | Você pode estar cometendo um erro no Opus 5.6 que queima seu limite e seu tempo. Mas a saída está no guia oficial, e eu separei 5 ajustes. Qual é o seu? | **68** |
| 2 | Você está cometendo um erro no Opus 5.6 que queima seu limite e seu tempo? O guia oficial mostra a saída, mas em inglês. Separei 5 ajustes. | 64 |
| 3 | Dei a mesma tarefa pro Opus 5.6 duas vezes. Uma queimou muito mais do meu limite. Mas o que mudou foi uma única frase no seu pedido. Qual? | 58 — **só usar se o teste confirmar**; com o número real tende a ser o mais forte |
| 4 | Seu Claude ficou mais lento depois do Opus 5.6? Não é defeito. (…) | 48 |
| 5 | Nos próximos oito minutos você ajusta o Claude Opus 5.6 com 5 frases prontas (…) | 46 |

Descartado (69): dizia que a Anthropic "publicou a correção"; o guia não fala em erro nem em 5 ajustes.

## 7 testes
1. Celular (50 caracteres): corta só em "limite"; a ideia fica quase inteira. ⚠
2. Não-duplicação: ✔ 3. Fluência: ✔
4. Verdade: ✔ sustentada pelo teste, com as ressalvas dele.
5. Superfície: ✔ 6. Diferenciação: ⚠ ângulo próximo ao de Macks Wendhell ("Use no Médio"); nos diferenciamos com 5 ajustes e teste na tela.
7. SEO: Fase B.

## Scorecard (Fase A): 8,5/10
Clareza 1 · Força 1 · Truncamento 0,5 · Sinergia 1 · Superfície 1 · Diferenciação 0,5 · Honestidade 1 · Validação 0,5 · Plano A/B 1 · Pacote 1 (Fase A: promessa e hook).
