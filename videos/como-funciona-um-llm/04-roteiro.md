# 04 — Roteiro: Como o ChatGPT escolhe cada palavra (por dentro de um LLM)

## Cabeçalho estratégico
- **Canal:** ia-creative-lab (perfil `parcial`: tom inferido do vídeo do Remotion — informal, "a gente", "e olha que sensacional", perguntas retóricas. **Confirmar com o dono.**)
- **Embalagem travada (proposta):** título #1 + capa A ("GÊNIO OU CHUTE?") + hook #3 → #1 (`03-embalagem.md`).
- **Nicho:** Ensaio/Ciência explicativa com DNA de tutorial de IA. Risco da curva: monotonia no meio → re-hooks em ~6:50 e ~15:15.
- **Nível de conceito:** 2,5 → *Story Wrapping* honesto: **"seguir uma frase do Enter até a resposta"** + Loop Mestre "gênio ou chute?" (sem experimento inventado).
- **Arquétipos:** **Investigador Cinematográfico** (paradoxo → investigação → virada de perspectiva) + **Mentor Narrativo** (exemplos concretos, dúvidas reais, dicas práticas no fim).
- **Exemplos-âncora (repetidos de propósito):** "Batatinha quando nasce…" (previsão/apostas/temperatura) · "Comi uma manga e sujei a manga da camisa" (mapa/atenção) · "Silvio Santos" (alucinação/data de corte) · roteiro de teatro (o "personagem" assistente).
- **Duração estimada:** **2.966 palavras faladas** → **~18 min a 165 ppm** (ritmo dinâmico) / ~19,8 min a 150 ppm (calmo). Pausas de animação somam ~30–60 s: mire no ritmo dinâmico. Se precisar cortar mais ~40 s: parágrafo do teclado (Bloco 1), "inglês × português" (Bloco 2) ou Golden Gate (Bloco 7).
- **Convenções:** `[NA TELA: …]` direção para Remotion · `[SOM/RITMO: …]` · `[LOOP ABERTO/FECHADO #N]` · `[RE-HOOK]` · `[DÚVIDA DO PÚBLICO]` · `[PRODUÇÃO: …]` nota que **não** é falada. Valores de barras de probabilidade são **ilustrativos** — sinalizar na tela.

## Os 2 melhores hooks (0–15 s)
| Hook | Fórmula (`hooks.json`) | `hookscore.py` | Por quê |
|---|---|---|---|
| **A (abre o vídeo):** Você digita "Batatinha quando nasce" e o ChatGPT faz cem mil apostas em meio segundo. Só uma sobrevive. Mas qual, e por quê? | A Pergunta do Público / A Autópsia | 52 (curiosidade 100, brevidade 100) | Confirma o título ("escolhe cada palavra") e a capa no 1º segundo; imagem fortíssima para motion |
| **B (aposta, 5–15 s):** Você confia no ChatGPT, mas ele disse que o Silvio Santos estava vivo, com toda a certeza. Não foi mentira. Foi um erro que você precisa entender. | Pergunta do Público + O Alerta | **63** (direcionamento 94) | Traz o risco pessoal (confiar errado) com um caso brasileiro real dos comentários |

Gancho completo até ~35 s = A (quebra de padrão) → B (aposta) → premissa ("seguir uma frase, sem matemática") → Loop Mestre ("gênio ou chute?").

## Mapa de loops
| Loop | Abre | Fecha |
|---|---|---|
| #1 **Mestre** — gênio ou chute? | Hook (0:30) | Bloco 7 |
| #2 — as cem mil apostas: qual sobrevive e por quê? | Hook (0:05) | Bloco 5 |
| #3 — por que ele "disse" que o Silvio Santos estava vivo? | Hook (0:15) | Bloco 6 (data de corte) + Bloco 7 (chute confiante) |
| #4 — "manga": fruta ou camisa? | Bloco 3 | Bloco 4 |
| #5 — a "cirurgia" no cérebro do modelo | Bloco 4 | Bloco 7 |
| #6 — o personagem do roteiro de teatro | Bloco 1 | Bloco 6 |

---

## ROTEIRO

### HOOK (0:00–0:45)

[NA TELA: tela preta. Uma caixa de chat genérica (estilo ChatGPT). O cursor digita "Batatinha quando nasce" e aperta Enter. No instante do Enter o tempo congela: explode um leque de milhares de barrinhas de probabilidade (efeito "mão de cartas"), contador sobe até "100.000+".]
[SOM/RITMO: tecla Enter seca + whoosh reverso; trilha entra baixa e tensa.]

Você digita "Batatinha quando nasce"... e o ChatGPT faz mais de cem mil apostas em menos de um segundo. Só uma sobrevive.

[NA TELA: as barras caem como dominó; sobra uma brilhando em amarelo. Pergunta em rosa: "QUAL? E POR QUÊ?"]

Mas qual... e por quê?

[LOOP ABERTO #2]

[NA TELA: corte seco. Chat reconstruído: "O Silvio Santos ainda está vivo?" → "Sim, …". Selo: "relato de um espectador nos comentários".]

Só que essa mesma máquina... teve gente que perguntou pra ela se o Silvio Santos estava vivo. E ela respondeu que sim. Com toda a certeza do mundo.

E não foi mentira. Pra mentir, precisa saber a verdade. Ela só fez exatamente aquilo pra que foi construída.

[LOOP ABERTO #3]

[NA TELA: apresentador entra em quadro pela primeira vez, fundo azul neo-brutal; legenda discreta "por dentro de um LLM".]

Então hoje a gente vai abrir o ChatGPT por dentro. Sem matemática, prometo. A gente vai seguir uma frase do Enter até a resposta. E no final você vai conseguir responder a pergunta que mais dá briga nos comentários de qualquer vídeo de IA:

[NA TELA: duas placas batem na tela estilo pôster de luta: "GÊNIO" (ícone de cérebro) × "CHUTE" (ícone de dado).]
[SOM/RITMO: gongo de luta.]

isso aí é um gênio... ou é um chute muito bem dado?

[LOOP ABERTO #1 — LOOP MESTRE]

---

### BLOCO 1 — Ele só faz uma coisa (0:45–2:45)

[NA TELA: "UMA COISA SÓ" em tipografia enorme; uma mão de desenho levanta o dedo indicador.]

Vamos começar pelo que ele faz por fora. E eu vou te contar uma coisa que parece decepcionante: ele só faz uma coisa.

Ele olha pro texto que já existe e chuta qual é o próximo pedacinho. Só isso.

Bora testar com você. Completa aí: "Batatinha quando nasce..."

[NA TELA: frase incompleta, cursor piscando; relógio de game show contando 2 segundos.]
[SOM/RITMO: tique-taque curto e silêncio de 1 s.]

"Se esparrama pelo chão." Você nem pensou, né? Seu cérebro já viu esse começo tantas vezes que o resto veio sozinho.

[NA TELA: a frase completa se escreve palavra por palavra.]

O modelo faz igualzinho, só que com notas. Pra cada palavra possível ele dá uma probabilidade. "Se": quase certeza. "Vai": bem menos. "Pizza": praticamente zero.

[NA TELA: barras horizontais animadas — "se" enorme, "vai" pequena, "pizza" minúscula. Rodapé: "valores ilustrativos".]

Ele escolhe uma, cola no final do texto... e roda tudo de novo pra escolher a próxima. E de novo. E de novo.

[NA TELA: a palavra escolhida desliza de volta para a entrada; contador "volta 1 · volta 2 · volta 3…"; a resposta vai se formando.]

É por isso que a resposta aparece "digitando" na sua tela. Não é efeito especial. Ela está sendo escolhida pedaço por pedaço, enquanto você olha.

[DÚVIDA DO PÚBLICO: "Então é só um autocompletar de celular turbinado?"]

E aí vem a frase que todo mundo repete nos comentários: "ah, então é só um autocompletar de celular turbinado".

[NA TELA: teclado de celular com as três sugestões; um dedo clicando sempre na do meio; a frase vira um loop sem sentido.]

Metade disso é verdade. Mas tenta escrever uma mensagem só clicando na sugestão do meio do teclado. Em três toques vira um loop sem sentido.

E o ChatGPT escreve código, resume contrato, explica física. Com o mesmo truque de "qual é o próximo pedaço".

E tem um detalhe que mostra que ele é bem mais esquisito do que um autocompletar.

[NA TELA: um roteiro de teatro em papel: "USUÁRIO: …" / "ASSISTENTE: ____" — as falas do assistente estão rasgadas.]

Pra ele, a sua conversa é um roteiro de teatro. Tem as falas do "usuário" e as falas do "assistente". Só que as do assistente estão rasgadas. O trabalho dele é completar o roteiro.

Tanto que um espectador contou, num vídeo gringo: se você deixa o modelo continuar escrevendo depois que a resposta acabou, ele começa a inventar as suas falas. Ele passa a interpretar você.

[NA TELA: o roteiro continua sozinho: "USUÁRIO: nossa, valeu! E aí, como foi a escola hoje?" Carimbo rosa: "ELE ESTÁ FINGINDO SER VOCÊ".]
[SOM/RITMO: record scratch.]

Ou seja: o "assistente" é um personagem que ele aprendeu a interpretar. Guarda essa ideia, que ela volta.

[LOOP ABERTO #6]

Mas se ele só completa texto... como é que ele lê o que você escreveu? Primeira surpresa: ele não lê.

---

### BLOCO 2 — Ele não lê palavras (2:45–5:00)

[NA TELA: a frase "Batatinha quando nasce" entra numa máquina de fatiar pão e sai em pedaços coloridos.]

Computador não entende letra. Só entende número. Então, quando você aperta Enter, a primeira coisa que acontece é a sua frase ser picotada.

Esses pedaços se chamam tokens. E um token nem sempre é uma palavra. Palavra comum costuma virar um pedaço só. Palavra mais rara ou mais comprida é quebrada em vários.

[NA TELA: print REAL do tokenizador com "Batatinha quando nasce se esparrama pelo chão", cada token numa cor, data no canto.]
[PRODUÇÃO: conferir no tokenizador oficial como "Batatinha" é dividida e usar o print do dia; não inventar a divisão (`02-fatos` §Testar).]

Cada pedaço ganha um número de identificação. Tipo um RG.

[NA TELA: cada token recebe um crachá com um número.]

E o modelo tem um dicionário desses pedaços. O GPT-2, de 2019, tinha uns cinquenta mil. Os modelos de hoje têm na faixa de cem mil a duzentos mil.

[NA TELA: dicionário gigante folheando; contador "50.257 (GPT-2)" → "≈ 100–200 mil (modelos atuais)".]

E lembra das cem mil apostas do começo? É daqui que elas vêm. A cada passo, ele dá uma nota pra cada pedaço desse dicionário. Todos. Toda vez.

[DÚVIDA DO PÚBLICO: "Escrever o prompt em inglês economiza token?"]

Isso explica uma coisa que apareceu muito nos comentários: "pergunta em inglês gasta menos token". É verdade, com asterisco.

Como a maior parte do que ele leu estava em inglês, o dicionário tem mais pedaços prontos em inglês. O português costuma ser picotado em mais partes. Algo como vinte e cinco a quarenta por cento a mais, dependendo do modelo.

[NA TELA: a mesma frase em português e em inglês, lado a lado, com contador de tokens (print real, datado).]

Na prática? Pra você, conversando no chat, quase não muda nada. Faz diferença pra quem paga por token numa API. Não precisa sair traduzindo seu prompt.

E foi esse picotador que causou um dos erros mais famosos da IA.

[NA TELA: "strawberry" picotada em blocos coloridos opacos; as letras R ficam escondidas dentro dos blocos.]

Por muito tempo, se você perguntasse quantas letras R tem em "strawberry", morango em inglês, vários modelos respondiam dois. São três.

Como uma coisa que escreve código erra o que uma criança acerta? Porque ela nunca viu as letras. Ela vê blocos. É como alguém te entregar a palavra embrulhada em caixas fechadas e perguntar quantos R tem lá dentro.

[NA TELA: selo "um dos principais motivos — não o único".]
[PRODUÇÃO: testar a pergunta em 2–3 modelos no dia e datar o print (`02-fatos` #19).]

Os modelos mais novos já acertam essa. Mas o motivo continua valendo, e explica um monte de erro esquisito com letras, contas e rimas.

Beleza. A frase virou uma fila de números. Mas tem um problema: esses números são só crachás. O token quatro mil e um e o quatro mil e dois podem não ter nada a ver um com o outro. Número de RG não diz nada sobre a pessoa.

Então como ele sabe que "manga" tem a ver com "fruta"?

---

### BLOCO 3 — O mapa das palavras (5:00–6:50)

[NA TELA: os crachás voam e viram pontinhos num mapa estilo mapa do Brasil, só que de palavras: bairro das frutas (manga, banana, caju), bairro das roupas (camisa, calça, boné), bairro dos bichos (gato, cachorro).]

Aqui entra a parte mais bonita. Cada token troca o crachá por um endereço num mapa. Pensa num mapa do Brasil, só que de palavras. Palavra parecida mora perto. Manga, banana e caju moram no mesmo bairro. Camisa e calça, em outro.

Só que esse mapa não tem só duas direções, norte-sul e leste-oeste. Tem milhares.

[NA TELA: o mapa 2D inclina, ganha profundidade 3D e depois "explode" em dezenas de eixos; texto: "12.288 direções (GPT-3)".]

No GPT-3, cada pedaço de palavra virava uma lista de doze mil, duzentos e oitenta e oito números. Doze mil coordenadas! Ninguém consegue imaginar isso. Então a gente desenha em 3D e finge.

E o mais louco: as direções desse mapa têm significado.

[NA TELA: espaço 3D. Seta de "França" até "Paris". A mesma seta é copiada e colada partindo de "Itália"; ela termina perto de "Roma".]

Pega a seta que sai de "França" e vai até "Paris". É a direção "capital de". Agora cola essa mesma seta em "Itália". Cai pertinho de... Roma.

Ninguém programou isso. Apareceu sozinho, só de ler texto. Tem um exemplo clássico, de 2013: rei, menos homem, mais mulher, dá um ponto muito perto de rainha.

[NA TELA: "rei − homem + mulher ≈ rainha", o "≈" piscando em amarelo; rodapé "Mikolov et al., 2013 (word2vec)".]

Repara no "muito perto". Não é exato. E isso vai importar daqui a pouco.

[DÚVIDA DO PÚBLICO: "Onde ficam os dados? Ele guarda os textos?"]

E isso responde uma dúvida dos comentários, que outro espectador respondeu certinho: "ele não guarda os textos, guarda os padrões". Não tem uma pasta com a Wikipédia lá dentro. Tem esse mapa de relações, guardado como números.

Se você já usou o ComfyUI aqui do canal, você sabe: o "modelo" é aquele arquivo enorme de vários gigas. Com LLM é igual. Um modelo aberto famoso, o Llama 2 de setenta bilhões de parâmetros, era um arquivo de cento e quarenta gigas. Lá dentro não tem texto. Só número.

[NA TELA: ícone de arquivo "llama-2-70b · 140 GB" abrindo e mostrando números rolando em amarelo.]

Mas olha o problema. Lembra da manga?

[NA TELA: frase em destaque: "Comi uma manga e sujei a manga da camisa."]

"Comi uma manga e sujei a manga da camisa." Mesma palavra, mesmo token, mesmo ponto de partida no mapa. Só que uma é fruta e a outra é roupa.

[NA TELA: os dois "manga" saem do mesmo ponto, ambos presos no bairro das frutas; um ponto de interrogação rosa pisca sobre o segundo.]

Como é que a máquina descobre qual é qual?

[LOOP ABERTO #4]

---

### BLOCO 4 — Atenção: as palavras conversam (6:50–9:10)

[RE-HOOK]
[SOM/RITMO: corta a trilha; 0,5 s de silêncio; entra trilha nova com mais pulso.]

E é aqui que está a invenção que fez tudo isso explodir. Em 2017, oito pesquisadores publicaram um artigo com um título meio atrevido: "Attention Is All You Need". Atenção é tudo que você precisa.

[NA TELA: print da página do arXiv do paper; zoom no título; carimbo "2017".]

É dele que vem o T do GPT: Transformer.

E a ideia é simples de explicar. Antes de decidir qualquer coisa, cada palavra olha pras outras palavras da frase e pergunta: "quem aqui muda o meu sentido?"

[NA TELA: palco escuro; cada palavra da frase é um personagem; o segundo "manga" acende um holofote e varre a frase.]

O segundo "manga" acende um holofote e sai procurando. "Comi"? Pouco a ver. "Sujei"? Talvez. "Camisa"? Opa!

[NA TELA: o holofote para em "camisa", brilho forte; linha grossa ligando "camisa" → "manga"; linhas finas para as demais.]
[SOM/RITMO: "ding" quando o holofote acha "camisa".]

"Camisa" responde: "eu sou roupa!" E esse "manga" é empurrado, lá no mapa, do bairro das frutas pro bairro das roupas.

[NA TELA: no mapa, o segundo "manga" desliza até perto de "camisa"; o primeiro continua com as frutas.]

[LOOP FECHADO #4]

Por dentro, isso funciona com três coisas que todo token carrega. Pensa num escritório cheio de pastas com post-it.

[NA TELA: cada token vira um personagem com três itens — post-it com "?" (o que eu procuro), etiqueta (o que eu sou), pasta (o que eu tenho pra passar). Legendas pequenas: Query · Key · Value.]

Um post-it com uma pergunta: "o que eu procuro?". Uma etiqueta: "o que eu sou". E uma pasta: "o que eu tenho pra te passar". A pergunta do "manga" combina muito com a etiqueta do "camisa". Então ele puxa bastante coisa da pasta do "camisa". Pronto. Isso é atenção.

[NA TELA: a fórmula softmax(QKᵀ/√dₖ)V aparece no canto por meio segundo e é chutada pra fora por um pé de desenho. Texto: "prometi: sem matemática".]
[SOM/RITMO: "boing" cômico.]

E não é um holofote só. São vários ao mesmo tempo, cada um procurando uma coisa: um procura quem fez a ação, outro procura quando, outro procura do que a gente está falando. No GPT-3 eram noventa e seis holofotes trabalhando juntos.

[NA TELA: grade de 96 holofotes coloridos acendendo sobre a frase.]

Depois da atenção, cada palavra passa por uma segunda etapa, que funciona como uma memória de fatos.

[NA TELA: "Ayrton Senna corria de ___"; uma porta lógica só acende quando "Ayrton" E "Senna" passam juntos; sai "Fórmula 1". Selo: "pesquisas indicam".]

Pesquisas indicam que é ali que fica guardada boa parte do que o modelo "sabe". Se a frase é "Ayrton Senna corria de...", é nessa parte que "Fórmula 1" vem à tona.

Atenção, memória. Atenção, memória. No GPT-3, esse sanduíche era empilhado noventa e seis vezes. A cada andar, o sentido de cada palavra fica mais rico. Lá embaixo, "manga" é só manga. Lá em cima, ela é "a manga da camisa que eu sujei comendo uma manga".

[NA TELA: prédio de 96 andares; a câmera sobe; o ponto "manga" ganha cor e brilho a cada andar.]

E aqui vem um detalhe que pouca gente conta: nem quem cria esses modelos conseguia ler o que acontece em cada andar. Sabiam montar o prédio, mas não o que tinha nos quartos.

Até que pesquisadores começaram a fazer, quase literalmente, uma cirurgia nesses modelos: trocar uma ideia lá dentro e ver a resposta mudar. Daqui a pouco eu te mostro o que eles acharam. E isso muda a resposta do "gênio ou chute".

[NA TELA: porta de um "quarto" do prédio entreabrindo, luz saindo; corte antes de mostrar o que tem dentro.]

[LOOP ABERTO #5]

---

### BLOCO 5 — A aposta, o botão de ousadia e a "memória" (9:10–11:05)

Depois do último andar, a última palavra da frase chega lá em cima carregando o sentido da frase inteira. E aí ela vira a aposta.

[NA TELA: topo do prédio; a última palavra ("nasce") vira o leque de 100 mil barrinhas — a mesma cena do hook.]

Lembra das cem mil apostas? É aqui. Pra cada pedaço do dicionário, uma probabilidade. E quem sobrevive? Na maioria das vezes, uma das mais prováveis.

[DÚVIDA DO PÚBLICO: "Por que a mesma pergunta dá respostas diferentes?"]

Eu falei "na maioria das vezes" de propósito. Porque não é sempre a favorita. Tem um botão aqui chamado temperatura.

[NA TELA: botão giratório neo-brutal "TEMPERATURA", escala de "certinho" a "ousado".]

Temperatura baixa: ele quase sempre pega a favorita. Fica previsível. "Batatinha quando nasce, se esparrama pelo chão." Sempre.

Temperatura alta: as barrinhas ficam mais parecidas entre si, e as opções improváveis ganham chance. "Batatinha quando nasce... abre um podcast."

[NA TELA: girando o botão, as barras se achatam; o sorteio cai numa barra pequena; o texto absurdo aparece. Rodapé: "exemplo ilustrativo".]
[SOM/RITMO: roleta girando + "ding" + risada curta.]

Por isso a mesma pergunta te dá respostas diferentes. Tem um sorteio controlado acontecendo a cada pedaço. É isso que deixa o texto natural. E é também uma das portas por onde o erro entra.

[LOOP FECHADO #2]
[PRODUÇÃO: gravar tela de playground/API com a mesma pergunta em temperatura 0 e alta (`02-fatos` §Testar).]

[DÚVIDA DO PÚBLICO: "Ele lembra de mim? Ele aprende comigo?"]

Agora uma coisa que quase ninguém sabe. Essa máquina inteira, o picotador, o mapa, os andares, roda de novo pra cada pedacinho da resposta. E toda vez ela relê tudo: a sua pergunta, a resposta até ali, a conversa inteira.

[NA TELA: a conversa inteira é puxada de volta pra dentro da máquina a cada token, como uma fita rebobinando; contador de voltas.]

Ele não lembra da conversa. Ele relê a conversa. Esse espaço que ele consegue reler se chama janela de contexto. Na data desta gravação, os modelos de ponta aguentam um milhão de tokens. Mais de meio milhão de palavras.

[NA TELA: "1.000.000 de tokens ≈ 555 mil palavras" com uma pilha de livros crescendo ao lado; rodapé "dez/2026".]

E quando você abre uma conversa nova, ele não sabe quem você é. Aquela "memória" dos aplicativos é tipo um bloco de anotações que o app guarda separado e coloca na conversa quando acha útil.

[NA TELA: post-it "gosta de café, trabalha com vídeo" sendo colado no topo da conversa antes de ela entrar na máquina.]

E conversar com ele não é treinar ele. Os números lá dentro não mudam enquanto você conversa.

[NA TELA: o arquivo "140 GB" com um cadeado: "não muda durante a conversa".]

Mas então... se os números não mudam com a conversa, de onde eles vieram? Quem montou esse mapa, esses holofotes, esse prédio? Ninguém escreveu isso à mão. Ele aprendeu. E o jeito que ele aprendeu é exatamente o motivo de ter dito que o Silvio Santos estava vivo.

---

### BLOCO 6 — Como ele aprendeu (11:05–14:05)

[NA TELA: painel gigante com bilhões de botõezinhos (knobs), todos girados aleatoriamente.]

No começo, o modelo é um painel com bilhões de botõezinhos girados ao acaso. No GPT-3 eram cento e setenta e cinco bilhões. Esses botões são os tais parâmetros.

Aí começa o jogo mais repetitivo da história. Pega um texto da internet. Esconde a próxima palavra. Pede pra ele chutar.

[NA TELA: frase com a última palavra tampada por um adesivo; o modelo chuta "banana"; resposta certa "chão"; buzina de erro.]
[SOM/RITMO: buzina de erro de game show.]

Errou? Cada um daqueles bilhões de botões gira um tiquinho, na direção que teria deixado o chute um pouco melhor. E repete. Bilhões e bilhões de vezes.

[NA TELA: os knobs girando em onda; contador de frases lidas disparando.]

Um comentário num vídeo gringo resumiu isso melhor que muito professor: "joga uma quantidade absurda de energia e de dados numa caixa preta e chacoalha até sair algo parecido com o que você quer".

[NA TELA: caixa preta chacoalhada por duas mãos de desenho; sai fumaça; legenda "comentário de espectador".]

É piada, mas nem tão longe. O GPT-3 foi treinado com trezentos bilhões de tokens. Pela conta de um canal gringo de matemática, uma pessoa levaria mais de dois mil e seiscentos anos lendo sem parar.

[NA TELA: "300 bilhões de tokens"; pessoa de desenho lendo; calendário voando até "+2.600 anos"; rodapé "estimativa: 3Blue1Brown".]

E aqui a gente já consegue entender o Silvio Santos.

[NA TELA: linha do tempo; um corte vermelho "fim dos dados de treino"; depois do corte, páginas em branco.]

O treino para numa data. Tudo que aconteceu depois, o modelo simplesmente não viu. Se ele aprendeu sobre o Silvio Santos antes da notícia da morte, pra ele o Silvio continua vivo. E como ele não tem um "não sei" automático, ele completa o roteiro com o que é mais provável a partir do que leu.

[DÚVIDA DO PÚBLICO: "Como as atualizações vão alimentando a IA?" / "Ele pesquisa na internet?"]

E quando a busca está ligada? Aí o sistema pesquisa e cola o resultado dentro da conversa. E o modelo relê, igualzinho a gente viu.

[NA TELA: lupa de busca puxando uma notícia e colando como um bloco de texto no meio da conversa.]

Só que tem um problema. Esse modelo que só aprendeu a completar a internet é um péssimo assistente.

[NA TELA: chat com o "modelo cru" respondendo "Qual a capital da França?" com "Qual a capital da Alemanha? Qual a capital da Itália?…"; carimbo "MODELO BASE".]

Você pergunta "qual a capital da França?" e ele pode responder "qual a capital da Alemanha? Qual a capital da Itália?". Porque, na internet, uma pergunta dessas costuma aparecer no meio de uma lista de exercícios.

[DÚVIDA DO PÚBLICO: "Quem diz pro modelo que a resposta está certa?"]

Por isso vem a segunda fase. Pessoas de verdade escrevem milhares de exemplos de conversa, pergunta boa e resposta boa. E depois dão notas: entre essas duas respostas, qual é melhor?

[NA TELA: silhuetas de pessoas escrevendo respostas-modelo; depois duas respostas lado a lado com polegar pra cima/pra baixo. Legenda: "ajuste fino + RLHF (reforço com feedback humano)".]

O modelo é ajustado pra imitar o que os humanos preferiram. Tem muita gente de carne e osso por trás disso.

E o efeito é absurdo. Em 2022, a OpenAI mostrou que as pessoas preferiram as respostas de um modelo de um vírgula três bilhão de parâmetros, depois desse ajuste, às do GPT-3 original, de cento e setenta e cinco bilhões. Um modelo cem vezes menor ganhando, só porque aprendeu a ser assistente.

[NA TELA: balança — o modelo pequenininho "1,3 bi + ajuste" pesa mais que o gigante "175 bi"; troféu.]

Lembra do personagem do roteiro de teatro? É aqui que ele nasce. O "assistente" é um papel que o modelo aprendeu a interpretar, olhando milhares de exemplos humanos.

[LOOP FECHADO #6]

[DÚVIDA DO PÚBLICO: "Se muita gente publicar que a Terra é plana, dá pra enviesar o modelo?"]

E aquele comentário com mil curtidas, "se muita gente publicar que a Terra é plana, dá pra enviesar o modelo?", tem resposta: lixo entra, lixo sai. Por isso os dados são filtrados e ajustados com tanto cuidado.

Agora a gente tem a máquina inteira na mão. E dá pra responder as duas perguntas grandes. Por que ele inventa? E... gênio ou chute?

---

### BLOCO 7 — Por que ele inventa, e gênio ou chute (14:05–17:05)

[NA TELA: folha de prova de múltipla escolha com gabarito.]

Primeiro, a invenção. Em 2025, a própria OpenAI publicou um artigo sobre isso. E a explicação é quase constrangedora de tão humana.

Pensa numa prova de múltipla escolha que não desconta ponto por erro. Se você não sabe, o que você faz? Chuta. Deixar em branco garante zero. Chutar às vezes acerta.

[NA TELA: aluno de desenho chutando "C"; placar: "em branco = 0 · chute = às vezes 1".]

[DÚVIDA DO PÚBLICO: "Por que a IA não diz 'não sei'?"]

Os modelos foram treinados e avaliados num esquema parecido: "não sei" não ganha ponto, chute às vezes ganha. Então eles aprenderam a chutar com confiança.

Junta isso com o que a gente viu: a palavra mais plausível, num mapa onde tudo fica "muito perto" do lugar certo, sem nenhuma página dizendo "aqui eu não sei". O resultado é uma frase que soa perfeita e pode ser falsa.

[NA TELA: volta o print do Silvio Santos, agora anotado: "dado antigo" + "chute confiante" + "sem 'não sei'".]

[LOOP FECHADO #3]

Como uma professora comentou num desses vídeos: "se você não dominar o assunto, pode ser induzido a aprender errado".

Então ele é só um chute bem dado, né? Era exatamente isso que eu ia concluir. Até ver o que os pesquisadores encontraram quando abriram o modelo.

[RE-HOOK]
[SOM/RITMO: silêncio de 0,5 s; trilha muda para tom de "descoberta".]
[NA TELA: o modelo deitado numa maca de desenho; pesquisadores com lanternas entrando nos andares do prédio. Abre a porta do "quarto" do bloco 4.]

Em 2025, a Anthropic, a empresa do Claude, publicou um estudo rastreando o que acontece lá dentro enquanto o modelo escreve.

Pediram pra ele completar um poema em inglês. O primeiro verso terminava com "grab it". E antes de escrever qualquer palavra do segundo verso, lá dentro, o modelo já tinha escolhido como terminar: "rabbit". Coelho. Ele planejou a rima antes, e escreveu o verso inteiro pra chegar nela.

[NA TELA: verso 1 com tradução ("Ele viu uma cenoura e teve que pegar" — "grab it"); lá dentro acende um balão "rabbit 🐇" ANTES do verso 2 começar; depois o verso 2 se escreve terminando em "rabbit".]

Aí veio a cirurgia. Eles apagaram a ideia "rabbit" lá dentro. O modelo mudou de plano e terminou com "habit", hábito. Depois injetaram outra ideia, "green", verde. E ele reescreveu o verso pra terminar em "green".

[NA TELA: bisturi de desenho tirando o balão "rabbit"; aparece "habit"; seringa injetando "green"; o verso se reescreve.]
[SOM/RITMO: "snip" de tesoura, depois "pop".]

[LOOP FECHADO #5]

Outro teste. Pergunta: "qual é a capital do estado onde fica Dallas?". Dava pra ver o modelo dando dois passos lá dentro: primeiro, "Dallas fica no Texas". Depois, "a capital do Texas é Austin". E quando eles trocaram, lá dentro, "Texas" por "Califórnia"... a resposta virou Sacramento.

[NA TELA: Dallas → [Texas] → Austin, blocos acendendo em sequência; uma mão troca o bloco "Texas" por "Califórnia" e a saída vira "Sacramento".]

Isso não é um autocompletar de celular. É planejamento. Um raciocínio em etapas, acontecendo por dentro, antes da palavra sair.

E aquele "não sei" que faltava? O mesmo estudo encontrou algo como um freio de "não sei" ligado por padrão. Quando um nome parece familiar, esse freio desliga. Às vezes, desliga errado. Taí a alucinação, vista por dentro.

[NA TELA: freio de mão com etiqueta "NÃO SEI" puxado; um nome conhecido passa e solta o freio; o carro anda pra direção errada.]

Eles já tinham feito algo parecido em 2024: aumentaram o volume de uma única ideia dentro do Claude, a ponte Golden Gate. Por um dia, o modelo só falava da ponte. Chegou a dizer: "eu sou a ponte Golden Gate".

[NA TELA: botão de volume "PONTE GOLDEN GATE" girado no máximo; balão de chat: "Eu sou a ponte Golden Gate…"; rodapé "Anthropic, mai/2024 — demo de pesquisa por 24 h".]
[SOM/RITMO: risada curta.]

Então... gênio ou chute?

[NA TELA: as placas "GÊNIO" × "CHUTE" voltam; uma terceira placa amarela cai no meio.]

Nenhum dos dois. Ele é uma máquina que aprendeu a prever a próxima palavra tão bem, mas tão bem, que pra conseguir isso ela montou lá dentro coisas parecidas com planejar e raciocinar. E, ao mesmo tempo, ela não tem como saber quando está chutando.

[LOOP FECHADO #1]

Por isso ela resolve um problema difícil e erra uma coisa boba, no mesmo dia. Tem gente que chama isso de inteligência de queijo suíço: muito sólida em umas partes, cheia de buraco em outras.

[NA TELA: queijo suíço 3D girando; nas partes sólidas: "código", "resumo", "tradução"; nos buracos: "letras", "fatos recentes", "dizer não sei".]

---

### FECHAMENTO — Payoff e ponte (17:05–18:00)

E entender a máquina muda o jeito de usar.

Se ela relê a conversa toda, dê contexto. Quanto melhor o roteiro que você entrega, melhor ela completa.

Se ela precisa de espaço pra pensar, peça pra ela pensar passo a passo. É exatamente o que os modelos de raciocínio fazem sozinhos desde 2024: escrevem um rascunho antes de responder.

Se ela chuta com confiança, confira o que importa. Peça a fonte, ou ligue a busca.

[NA TELA: três cartões neo-brutais entrando um a um: "1. DÊ CONTEXTO" · "2. PEÇA O RASCUNHO" · "3. CONFIRA O QUE IMPORTA".]

O ChatGPT não é mágica e não é papagaio. É um arquivo de números que aprendeu a apostar na próxima palavra. E, de tanto apostar, aprendeu a planejar.

E sabe o mais legal? Um arquivo desses pode rodar no seu computador. Sem internet, sem assinatura. No próximo vídeo eu coloco um modelo aberto pra rodar aqui no meu PC, e a gente vai girar esse botão de temperatura com as próprias mãos. Tá aqui na tela.

[NA TELA: Tela Final com o card do próximo vídeo; o botão de temperatura do vídeo vira o botão do card.]
[SOM/RITMO: a trilha sobe e corta seco na última palavra.]
[PRODUÇÃO: se o vídeo "LLM no seu PC" ainda não existir na publicação, trocar a ponte pelo vídeo do Remotion ou por uma playlist, sem prometer o que não está no ar.]

## FIM DO ROTEIRO

---

## Cobertura da pesquisa (`01-pesquisa.md` §5)
| Dúvida | Onde | Status |
|---|---|---|
| A. Onde ficam os dados / como se atualiza (Silvio Santos) | Bloco 3, Bloco 6 | ✔ |
| B. Por que inventa / não diz "não sei" | Bloco 7 | ✔ |
| C. Entende ou é autocompletar? | Bloco 1 (abre), Bloco 7 (fecha) | ✔ |
| D. Interpreta um personagem? | Bloco 1, Bloco 6 | ✔ |
| E. Tokens, inglês × português, palavra em vários tokens, janela de contexto | Bloco 2, Bloco 5 | ✔ (tokens em IA de imagem: **fora** — muda de assunto) |
| F. Quem diz que a resposta está certa / trabalho humano / "Terra plana" | Bloco 6 | ✔ |
| G. Por que a conversa piora quando fica longa | — | **Fora**: evidência fraca para afirmar com segurança em 18 min; bom tema de comentário fixado/Short |
| H. Rodar local / criar API / RAG | Ponte final | Vira próximo vídeo |
| Memória / aprende comigo | Bloco 5 | ✔ |
| Respostas diferentes para a mesma pergunta | Bloco 5 | ✔ |

## Auditoria — 7 testes
1. **Promessa (0–10 s):** título "escolhe cada palavra" + capa "gênio ou chute?" → 1ª frase mostra as apostas; aos 30 s promete "gênio ou chute". ✔
2. **Mas/Portanto:** 1→2 "**mas** como ele lê? Ele não lê"; 2→3 "**mas** crachá não tem sentido → **então** como sabe que manga é fruta?"; 3→4 "**mas** manga tem dois sentidos"; 4→5 "depois do último andar (**portanto**) vira aposta"; 5→6 "**mas** se os números não mudam, de onde vieram?"; 6→7 "**portanto** dá pra responder"; 7 "era isso que eu ia concluir… **até**". ✔
3. **Loops & re-hook:** Loop Mestre aos 30 s; 6 loops, todos fechados (mapa acima); re-hooks em ~6:50 (atenção) e ~15:15 (cirurgia). ✔
4. **Faca:** cortes já aplicados (Golden Gate ficou curto; "tokens de imagem" e "conversa longa" cortados). Candidatos se precisar de mais 30–40 s: a fala sobre a BBC (Bloco 6) e o parágrafo do teclado de celular (Bloco 1). ✔
5. **Leitura falada:** frases de 6–20 palavras, 2ª pessoa, "bora", "olha", "taí", "pra". ⚠ Tom do canal ainda `parcial` → ler em voz alta e ajustar bordões.
6. **Dual-channel:** todo trecho tem `[NA TELA]` concreto; texto na tela ≤ 6 palavras (exceto citações curtas); fórmula só de relance. ✔
7. **Final sem penhasco:** clímax (cirurgia + veredito) entre 15:15 e 17:05; sem "então é isso"; 1 CTA (próximo vídeo). ✔

## Scorecard
| # | Critério | Nota |
|---|---|---|
| 1 | Conceito & ângulo | 1,0 — uma frase atravessando a máquina + loop "gênio ou chute" |
| 2 | Hook + confirmação | 1,0 |
| 3 | Progressão rápida | 1,0 — aos 2 min o espectador já "jogou" o jogo da previsão e viu o personagem |
| 4 | Mas/Portanto & Setup-Tensão-Payoff | 1,0 |
| 5 | Loops & re-hook | 1,0 |
| 6 | Fatos & dúvidas reais | 1,0 — tudo em `02-fatos.md`; números com ressalva marcados |
| 7 | Voz do canal & fala | 0,5 — perfil do canal parcial |
| 8 | Direção visual & carga | 1,0 |
| 9 | Ritmo & gordura | 0,5 — denso; validar na leitura cronometrada |
| 10 | Payoff final & CTA | 1,0 |
| | **Total** | **9,0 / 10** ✔ |
