# Claude Opus 5.6: 5 ajustes para não torrar seu limite — roteiro para leitura

## Abertura

Seu limite do Claude pode estar indo embora por um erro: o Opus 5.6 no máximo gastou seis vezes mais tokens que no médio. Mas o resultado foi igual. Por quê?

Eu não tirei isso da minha cabeça. Peguei o guia que a própria Anthropic publicou, separei cinco ajustes e rodei a mesma tarefa vinte e cinco vezes pra ver o que muda de verdade.

E teve um ajuste bem popular que, no meu teste, não economizou nada. Já já eu te mostro qual.

## Tire do máximo

A tarefa era simples. Um programa de gastos com três defeitos: somava errado acima de mil reais, mostrava as lojas na ordem trocada e travava com trinta mil gastos.

No esforço médio, o Opus resolveu em vinte e cinco segundos. No máximo, levou quase três minutos.

E a nota? Igual. Cinco acertos em cinco tentativas, nos dois.

Só que isso não é uma descoberta minha. O guia oficial manda começar no médio, que já é o padrão. E tem um detalhe: os níveis não são os mesmos do Opus 5.5. Se você deixava tudo no alto por costume, precisa testar de novo.

No Claude Code, digite barra effort, espaço, medium. Pra conferir, barra effort status.

No aplicativo ou no site, clique no nome do modelo, do lado do botão de enviar, e escolha o esforço ali.

Ah, e se o Opus não aparece pra você: ele faz parte dos planos pagos. No gratuito, o padrão é o Sonnet 5.6.

## Diga quanto ele deve testar

Tá, você colocou no médio. Mas ele ainda pode demorar mais do que precisa, porque o Opus 5.6 confere o próprio trabalho mais vezes que o anterior. Está no guia.

Isso é ótimo num projeto importante. Numa tarefa pequena, é o seu limite pagando por conferência repetida.

Portanto, diga quanto você quer. A frase que eu testei foi esta: rode os testes uma vez no final, não faça benchmark e não repita testes que já passaram, a menos que eu peça.

No meu teste, deu dezoito por cento menos tokens. E continuou acertando tudo.

Se você usa o Claude Code, coloque a frase no arquivo CLAUDE ponto MD do projeto. Aí não precisa repetir.

## CTA de compartilhamento

Pensa numa pessoa. Aquela que toda semana solta um "acabou meu limite de novo". Ou que deixa o Claude sempre no máximo, porque acha que assim fica melhor.

Veio um nome na sua cabeça, né?

Então manda esse vídeo pra ela. Escreve só isso: "lembrei de você". Pode ir, eu espero.

E se veio mais de um nome... joga no grupo. Alguém ali vai se entregar.

## A surpresa

Agora, o ajuste que me enganou.

O Claude Code tem um estilo chamado conciso. Ele responde direto, sem introdução e sem resumo no final. A lógica parece perfeita: se fala menos, gasta menos. Certo?

A resposta ficou mais curta mesmo. Mas o gasto total não caiu. Ficou até um pouquinho maior.

É que o texto que você lê é só a ponta. A maior parte do trabalho acontece antes: pensar, ler arquivo, editar, testar.

A documentação diz que esse estilo encurta as respostas, e isso ele faz. Use pra ler menos. Só não conte com ele pra salvar seu limite numa tarefa como essa.

## Entregue a tarefa inteira

Então, se a resposta é só a ponta, onde mais o gasto se esconde? No vai e volta.

Cada mensagem nova carrega a conversa junto. Pedir aos pedaços e corrigir no caminho costuma sair caro.

O guia recomenda o contrário: dê o trabalho completo e um jeito de o Claude conferir sozinho.

Em vez de "arruma esse relatório", diga: corrija a soma, não mude o nome das funções e confira rodando os testes. O que fazer, o que não mexer e como saber que terminou.

Esse aqui eu não medi. É recomendação deles, e a economia vem de ter menos retrabalho.

## Mostre, e ponha um limite

Mas tem coisa que nem o melhor texto explica. Sabe quando você escreve um parágrafo inteiro pra dizer que um botão está torto? Mande o print.

A Anthropic diz que o Opus 5.6 lê desenhos e capturas de tela com mais precisão que o 5.5. Vale até foto de rascunho no papel. E isso funciona no aplicativo também.

Só que trabalho visual tem uma armadilha: sempre dá pra melhorar mais um pouco. Por isso o quinto ajuste é o freio. Peça uma segunda rodada dizendo exatamente o que melhorar, e avise: no máximo duas.

## Quando o máximo vale

E aí a gente volta pra pergunta do começo. Por que o máximo gastou tanto e entregou o mesmo?

Porque a tarefa não precisava. O médio já tinha acertado tudo; não sobrou nada pra melhorar.

E eu preciso ser justo: meu teste foi com um problema pequeno, só no Claude Code. Ele não prova que o máximo é inútil. Num problema difícil, em que o médio falhou, subir o esforço pode fazer sentido.

A regra que eu tiro é esta: comece no médio e suba só quando ele errar.

Tire do máximo. Limite os testes. Entregue a tarefa inteira. Mostre em vez de descrever. E ponha um teto nas rodadas.

Faça assim: na sua próxima tarefa, digite barra usage antes e depois. Me conta nos comentários em qual nível de esforço o seu Claude estava.
