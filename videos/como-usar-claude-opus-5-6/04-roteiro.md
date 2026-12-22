# 04 — Roteiro: Claude Opus 5.6: 5 ajustes para não torrar seu limite

- **Canal:** fabricando-sua-ideia-ia (narração, sem rosto, motion graphics)
- **Nicho:** Tutorial Técnico/IA · **Arquétipo:** Testador de Campo + Mentor Narrativo
- **Conceito:** nível 3, embrulhado em um teste real (25 execuções)
- **Lê:** `01-pesquisa.md`, `02-fatos.md`, `03-embalagem.md`, `testes/resultados.md`

## Hooks finalistas
1. **(Escolhido, 70)** Pergunta do Público: "Seu limite do Claude pode estar indo embora por um erro…" Confirma título e capa na primeira frase e usa número medido.
2. (55) Eu Testei Por Você: "Eu rodei o Opus 5.6 25 vezes na mesma tarefa…" Mais específico, com aposta mais fraca.

## Mapa de loops
| Loop | Abre | Fecha |
|---|---|---|
| #1 Mestre: por que o resultado foi igual, e quando o máximo compensa? | Abertura | Bloco 6 |
| #2 O ajuste famoso que não economizou nada | Abertura | Bloco 3 |

---

## Abertura (0:00)
[NA TELA: seletor de esforço gigante travado em MÁXIMO; um medidor de limite despenca. Corta para duas barras: médio 1.913, máximo 12.465 tokens]

Seu limite do Claude pode estar indo embora por um erro: o Opus 5.6 no máximo gastou 6 vezes mais tokens que no médio. Mas o resultado foi igual. Por quê?

[SOM/RITMO: meio segundo de silêncio]

Eu não tirei isso da minha cabeça. Peguei o guia que a própria Anthropic publicou, separei cinco ajustes e rodei a mesma tarefa vinte e cinco vezes pra ver o que muda de verdade. [LOOP ABERTO #1]

E teve um ajuste bem popular que, no meu teste, não economizou nada. Já já eu te mostro qual. [LOOP ABERTO #2]

## Bloco 1 — Tire do máximo
[NA TELA: terminal simulado; arquivo gastos.py com três marcas vermelhas]

A tarefa era simples. Um programa de gastos com três defeitos: somava errado acima de mil reais, mostrava as lojas na ordem trocada e travava com trinta mil gastos.

[NA TELA: dois cronômetros lado a lado, dados reais]

No esforço médio, o Opus resolveu em vinte e cinco segundos. No máximo, levou quase três minutos.

E a nota? Igual. Cinco acertos em cinco tentativas, nos dois.

[NA TELA: página oficial, zoom em "Start with medium effort"]

Só que isso não é uma descoberta minha. O guia oficial manda começar no médio, que já é o padrão. E tem um detalhe: os níveis não são os mesmos do Opus 5.5. Se você deixava tudo no alto por costume, precisa testar de novo.

[NA TELA: terminal: `/effort medium`, depois `/effort status`]

No Claude Code, digite barra effort, espaço, medium. Pra conferir, barra effort status.

[NA TELA: aplicativo simulado; cursor no nome do modelo, depois em esforço]

No aplicativo ou no site, clique no nome do modelo, do lado do botão de enviar, e escolha o esforço ali.

[DÚVIDA DO PÚBLICO: "Quem já assinou já recebe?"] Ah, e se o Opus não aparece pra você: ele faz parte dos planos pagos. No gratuito, o padrão é o Sonnet 5.6.

## Bloco 2 — Diga quanto ele deve testar
[NA TELA: robô conferindo a mesma folha várias vezes; pilha crescendo]

Tá, você colocou no médio. Mas ele ainda pode demorar mais do que precisa, porque o Opus 5.6 confere o próprio trabalho mais vezes que o anterior. Está no guia.

Isso é ótimo num projeto importante. Numa tarefa pequena, é o seu limite pagando por conferência repetida.

[NA TELA: a frase digitada no terminal, por partes]

Portanto, diga quanto você quer. A frase que eu testei foi esta: rode os testes uma vez no final, não faça benchmark e não repita testes que já passaram, a menos que eu peça.

[NA TELA: barras 1.913 → 1.565 tokens; 24,6 s → 17,8 s]

No meu teste, deu dezoito por cento menos tokens. E continuou acertando tudo.

[NA TELA: Explorer; a frase entra no arquivo CLAUDE.md]

Se você usa o Claude Code, coloque a frase no arquivo CLAUDE ponto MD do projeto. Aí não precisa repetir.

### CTA de compartilhamento
[NA TELA: silhueta com "?" no lugar do rosto; balões "acabou meu limite de novo" se acumulam]

Pensa numa pessoa. Aquela que toda semana solta um "acabou meu limite de novo". Ou que deixa o Claude sempre no máximo, porque acha que assim fica melhor.

[SOM/RITMO: pausa de 1 s] [NA TELA: o "?" vira um cursor piscando, como um nome sendo digitado]

Veio um nome na sua cabeça, né?

[NA TELA: conversa simulada: vídeo encaminhado com "lembrei de você"]

Então manda esse vídeo pra ela. Escreve só isso: "lembrei de você". Pode ir, eu espero.

[NA TELA: grupo simulado; alguém responde "tá, sou eu"]

E se veio mais de um nome... joga no grupo. Alguém ali vai se entregar.

## Bloco 3 — A surpresa
[RE-HOOK] [SOM/RITMO: trilha corta]

Agora, o ajuste que me enganou. [LOOP FECHADO #2]

[NA TELA: terminal: `/output-style concise`; a resposta encolhe]

O Claude Code tem um estilo chamado conciso. Ele responde direto, sem introdução e sem resumo no final. A lógica parece perfeita: se fala menos, gasta menos. Certo?

[NA TELA: a resposta diminui, mas a barra de tokens não]

A resposta ficou mais curta mesmo. Mas o gasto total não caiu. Ficou até um pouquinho maior.

[NA TELA: iceberg: ponta "resposta", base "pensar, ler, editar, testar"]

É que o texto que você lê é só a ponta. A maior parte do trabalho acontece antes: pensar, ler arquivo, editar, testar.

A documentação diz que esse estilo encurta as respostas, e isso ele faz. Use pra ler menos. Só não conte com ele pra salvar seu limite numa tarefa como essa.

## Bloco 4 — Entregue a tarefa inteira
[NA TELA: conversa picotada em seis balões, cada um puxando a pilha inteira atrás]

Então, se a resposta é só a ponta, onde mais o gasto se esconde? No vai e volta.

Cada mensagem nova carrega a conversa junto. Pedir aos pedaços e corrigir no caminho costuma sair caro.

[NA TELA: um pedido só, com três partes destacadas: o que fazer, o que não mudar, como conferir]

O guia recomenda o contrário: dê o trabalho completo e um jeito de o Claude conferir sozinho.

Em vez de "arruma esse relatório", diga: corrija a soma, não mude o nome das funções e confira rodando os testes. O que fazer, o que não mexer e como saber que terminou.

Esse aqui eu não medi. É recomendação deles, e a economia vem de ter menos retrabalho.

## Bloco 5 — Mostre, e ponha um limite
[NA TELA: parágrafo enorme descrevendo uma tela × um print com um círculo vermelho]

Mas tem coisa que nem o melhor texto explica. Sabe quando você escreve um parágrafo inteiro pra dizer que um botão está torto? Mande o print.

A Anthropic diz que o Opus 5.6 lê desenhos e capturas de tela com mais precisão que o 5.5. Vale até foto de rascunho no papel. E isso funciona no aplicativo também.

[NA TELA: ciclo de revisão girando sem parar; uma placa "2 rodadas" trava o ciclo]

Só que trabalho visual tem uma armadilha: sempre dá pra melhorar mais um pouco. Por isso o quinto ajuste é o freio. Peça uma segunda rodada dizendo exatamente o que melhorar, e avise: no máximo duas.

## Bloco 6 — Quando o máximo vale
[NA TELA: volta a cena da abertura, seletor e medidor]

E aí a gente volta pra pergunta do começo. Por que o máximo gastou tanto e entregou o mesmo? [LOOP FECHADO #1]

Porque a tarefa não precisava. O médio já tinha acertado tudo; não sobrou nada pra melhorar.

E eu preciso ser justo: meu teste foi com um problema pequeno, só no Claude Code. Ele não prova que o máximo é inútil. Num problema difícil, em que o médio falhou, subir o esforço pode fazer sentido.

[NA TELA: escada: baixo → médio → alto → máximo; o medidor acompanha]

A regra que eu tiro é esta: comece no médio e suba só quando ele errar.

[NA TELA: os cinco ajustes viram cinco ícones ao redor do medidor, que volta a encher]

Tire do máximo. Limite os testes. Entregue a tarefa inteira. Mostre em vez de descrever. E ponha um teto nas rodadas.

[NA TELA: terminal: `/usage`]

Faça assim: na sua próxima tarefa, digite barra usage antes e depois. Me conta nos comentários em qual nível de esforço o seu Claude estava.

---

## Cobertura da pesquisa
- **Respondidas:** demora, gasto de limite, acesso por plano.
- **De fora:** skill ou prompt, Code ou Cowork, segurança dos dados, comparação com outros modelos (cabem em vídeos próprios).
- **RTK:** fora até ser medido. Se entrar, é um bônus curto depois do Bloco 3 ("e o que corta essa parte escondida?").

## Conferir antes de gravar
- Nome do menu de esforço no aplicativo em português.
- Reabrir as páginas oficiais no dia da captura.

## 7 testes
1. Promessa ✔ 2. Mas/Portanto ✔ 3. Loops ✔ (2 abertos, 2 fechados) 4. Faca ✔
5. Leitura falada ⚠ depende de você ler em voz alta; o tom do canal ainda é provisório
6. Dual-channel ✔ 7. Final ✔ (um pedido só no final; o de compartilhar fica no meio, a pedido do dono; sem vídeo seguinte para apontar, por ser o primeiro)

## Scorecard: 9,0/10
Conceito 1 · Hook 1 · Progressão 1 · Mas/Portanto 1 · Loops 1 · Fatos 1 · Voz 0,5 · Visual 1 · Ritmo 1 · Final 0,5
