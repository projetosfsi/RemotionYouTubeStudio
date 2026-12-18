# Como o ChatGPT escolhe cada palavra — roteiro para leitura

## Abertura

Você digita "Batatinha quando nasce"... e o ChatGPT faz mais de cem mil apostas em menos de um segundo. Só uma sobrevive.

Mas qual... e por quê?

Só que essa mesma máquina... teve gente que perguntou pra ela se o Silvio Santos estava vivo. E ela respondeu que sim. Com toda a certeza do mundo.

E não foi mentira. Pra mentir, precisa saber a verdade. Ela só fez exatamente aquilo pra que foi construída.

Então hoje a gente vai abrir o ChatGPT por dentro. Sem matemática, prometo. A gente vai seguir uma frase do Enter até a resposta. E no final você vai conseguir responder a pergunta que mais dá briga nos comentários de qualquer vídeo de IA:

isso aí é um gênio... ou é um chute muito bem dado?

## Ele só faz uma coisa

Vamos começar pelo que ele faz por fora. E eu vou te contar uma coisa que parece decepcionante: ele só faz uma coisa.

Ele olha pro texto que já existe e chuta qual é o próximo pedacinho. Só isso.

Bora testar com você. Completa aí: "Batatinha quando nasce..."

"Se esparrama pelo chão." Você nem pensou, né? Seu cérebro já viu esse começo tantas vezes que o resto veio sozinho.

O modelo faz igualzinho, só que com notas. Pra cada palavra possível ele dá uma probabilidade. "Se": quase certeza. "Vai": bem menos. "Pizza": praticamente zero.

Ele escolhe uma, cola no final do texto... e roda tudo de novo pra escolher a próxima. E de novo. E de novo.

É por isso que a resposta aparece "digitando" na sua tela. Não é efeito especial. Ela está sendo escolhida pedaço por pedaço, enquanto você olha.

E aí vem a frase que todo mundo repete nos comentários: "ah, então é só um autocompletar de celular turbinado".

Metade disso é verdade. Mas tenta escrever uma mensagem só clicando na sugestão do meio do teclado. Em três toques vira um loop sem sentido.

E o ChatGPT escreve código, resume contrato, explica física. Com o mesmo truque de "qual é o próximo pedaço".

E tem um detalhe que mostra que ele é bem mais esquisito do que um autocompletar.

Pra ele, a sua conversa é um roteiro de teatro. Tem as falas do "usuário" e as falas do "assistente". Só que as do assistente estão rasgadas. O trabalho dele é completar o roteiro.

Tanto que um espectador contou, num vídeo gringo: se você deixa o modelo continuar escrevendo depois que a resposta acabou, ele começa a inventar as suas falas. Ele passa a interpretar você.

Ou seja: o "assistente" é um personagem que ele aprendeu a interpretar. Guarda essa ideia, que ela volta.

Mas se ele só completa texto... como é que ele lê o que você escreveu? Primeira surpresa: ele não lê.

## Ele não lê palavras

Computador não entende letra. Só entende número. Então, quando você aperta Enter, a primeira coisa que acontece é a sua frase ser picotada.

Esses pedaços se chamam tokens. E um token nem sempre é uma palavra. Palavra comum costuma virar um pedaço só. Palavra mais rara ou mais comprida é quebrada em vários.

Cada pedaço ganha um número de identificação. Tipo um RG.

E o modelo tem um dicionário desses pedaços. O GPT-2, de 2019, tinha uns cinquenta mil. Os modelos de hoje têm na faixa de cem mil a duzentos mil.

E lembra das cem mil apostas do começo? É daqui que elas vêm. A cada passo, ele dá uma nota pra cada pedaço desse dicionário. Todos. Toda vez.

Isso explica uma coisa que apareceu muito nos comentários: "pergunta em inglês gasta menos token". É verdade, com asterisco.

Como a maior parte do que ele leu estava em inglês, o dicionário tem mais pedaços prontos em inglês. O português costuma ser picotado em mais partes. Algo como vinte e cinco a quarenta por cento a mais, dependendo do modelo.

Na prática? Pra você, conversando no chat, quase não muda nada. Faz diferença pra quem paga por token numa API. Não precisa sair traduzindo seu prompt.

E foi esse picotador que causou um dos erros mais famosos da IA.

Por muito tempo, se você perguntasse quantas letras R tem em "strawberry", morango em inglês, vários modelos respondiam dois. São três.

Como uma coisa que escreve código erra o que uma criança acerta? Porque ela nunca viu as letras. Ela vê blocos. É como alguém te entregar a palavra embrulhada em caixas fechadas e perguntar quantos R tem lá dentro.

Os modelos mais novos já acertam essa. Mas o motivo continua valendo, e explica um monte de erro esquisito com letras, contas e rimas.

Beleza. A frase virou uma fila de números. Mas tem um problema: esses números são só crachás. O token quatro mil e um e o quatro mil e dois podem não ter nada a ver um com o outro. Número de RG não diz nada sobre a pessoa.

Então como ele sabe que "manga" tem a ver com "fruta"?

## O mapa das palavras

Aqui entra a parte mais bonita. Cada token troca o crachá por um endereço num mapa. Pensa num mapa do Brasil, só que de palavras. Palavra parecida mora perto. Manga, banana e caju moram no mesmo bairro. Camisa e calça, em outro.

Só que esse mapa não tem só duas direções, norte-sul e leste-oeste. Tem milhares.

No GPT-3, cada pedaço de palavra virava uma lista de doze mil, duzentos e oitenta e oito números. Doze mil coordenadas! Ninguém consegue imaginar isso. Então a gente desenha em 3D e finge.

E o mais louco: as direções desse mapa têm significado.

Pega a seta que sai de "França" e vai até "Paris". É a direção "capital de". Agora cola essa mesma seta em "Itália". Cai pertinho de... Roma.

Ninguém programou isso. Apareceu sozinho, só de ler texto. Tem um exemplo clássico, de 2013: rei, menos homem, mais mulher, dá um ponto muito perto de rainha.

Repara no "muito perto". Não é exato. E isso vai importar daqui a pouco.

E isso responde uma dúvida dos comentários, que outro espectador respondeu certinho: "ele não guarda os textos, guarda os padrões". Não tem uma pasta com a Wikipédia lá dentro. Tem esse mapa de relações, guardado como números.

Se você já usou o ComfyUI aqui do canal, você sabe: o "modelo" é aquele arquivo enorme de vários gigas. Com LLM é igual. Um modelo aberto famoso, o Llama 2 de setenta bilhões de parâmetros, era um arquivo de cento e quarenta gigas. Lá dentro não tem texto. Só número.

Mas olha o problema. Lembra da manga?

"Comi uma manga e sujei a manga da camisa." Mesma palavra, mesmo token, mesmo ponto de partida no mapa. Só que uma é fruta e a outra é roupa.

Como é que a máquina descobre qual é qual?

## Atenção: as palavras conversam

E é aqui que está a invenção que fez tudo isso explodir. Em 2017, oito pesquisadores publicaram um artigo com um título meio atrevido: "Attention Is All You Need". Atenção é tudo que você precisa.

É dele que vem o T do GPT: Transformer.

E a ideia é simples de explicar. Antes de decidir qualquer coisa, cada palavra olha pras outras palavras da frase e pergunta: "quem aqui muda o meu sentido?"

O segundo "manga" acende um holofote e sai procurando. "Comi"? Pouco a ver. "Sujei"? Talvez. "Camisa"? Opa!

"Camisa" responde: "eu sou roupa!" E esse "manga" é empurrado, lá no mapa, do bairro das frutas pro bairro das roupas.

Por dentro, isso funciona com três coisas que todo token carrega. Pensa num escritório cheio de pastas com post-it.

Um post-it com uma pergunta: "o que eu procuro?". Uma etiqueta: "o que eu sou". E uma pasta: "o que eu tenho pra te passar". A pergunta do "manga" combina muito com a etiqueta do "camisa". Então ele puxa bastante coisa da pasta do "camisa". Pronto. Isso é atenção.

E não é um holofote só. São vários ao mesmo tempo, cada um procurando uma coisa: um procura quem fez a ação, outro procura quando, outro procura do que a gente está falando. No GPT-3 eram noventa e seis holofotes trabalhando juntos.

Depois da atenção, cada palavra passa por uma segunda etapa, que funciona como uma memória de fatos.

Pesquisas indicam que é ali que fica guardada boa parte do que o modelo "sabe". Se a frase é "Ayrton Senna corria de...", é nessa parte que "Fórmula 1" vem à tona.

Atenção, memória. Atenção, memória. No GPT-3, esse sanduíche era empilhado noventa e seis vezes. A cada andar, o sentido de cada palavra fica mais rico. Lá embaixo, "manga" é só manga. Lá em cima, ela é "a manga da camisa que eu sujei comendo uma manga".

E aqui vem um detalhe que pouca gente conta: nem quem cria esses modelos conseguia ler o que acontece em cada andar. Sabiam montar o prédio, mas não o que tinha nos quartos.

Até que pesquisadores começaram a fazer, quase literalmente, uma cirurgia nesses modelos: trocar uma ideia lá dentro e ver a resposta mudar. Daqui a pouco eu te mostro o que eles acharam. E isso muda a resposta do "gênio ou chute".

## A aposta, o botão de ousadia e a "memória"

Depois do último andar, a última palavra da frase chega lá em cima carregando o sentido da frase inteira. E aí ela vira a aposta.

Lembra das cem mil apostas? É aqui. Pra cada pedaço do dicionário, uma probabilidade. E quem sobrevive? Na maioria das vezes, uma das mais prováveis.

Eu falei "na maioria das vezes" de propósito. Porque não é sempre a favorita. Tem um botão aqui chamado temperatura.

Temperatura baixa: ele quase sempre pega a favorita. Fica previsível. "Batatinha quando nasce, se esparrama pelo chão." Sempre.

Temperatura alta: as barrinhas ficam mais parecidas entre si, e as opções improváveis ganham chance. "Batatinha quando nasce... abre um podcast."

Por isso a mesma pergunta te dá respostas diferentes. Tem um sorteio controlado acontecendo a cada pedaço. É isso que deixa o texto natural. E é também uma das portas por onde o erro entra.

Agora uma coisa que quase ninguém sabe. Essa máquina inteira, o picotador, o mapa, os andares, roda de novo pra cada pedacinho da resposta. E toda vez ela relê tudo: a sua pergunta, a resposta até ali, a conversa inteira.

Ele não lembra da conversa. Ele relê a conversa. Esse espaço que ele consegue reler se chama janela de contexto. Na data desta gravação, os modelos de ponta aguentam um milhão de tokens. Mais de meio milhão de palavras.

E quando você abre uma conversa nova, ele não sabe quem você é. Aquela "memória" dos aplicativos é tipo um bloco de anotações que o app guarda separado e coloca na conversa quando acha útil.

E conversar com ele não é treinar ele. Os números lá dentro não mudam enquanto você conversa.

Mas então... se os números não mudam com a conversa, de onde eles vieram? Quem montou esse mapa, esses holofotes, esse prédio? Ninguém escreveu isso à mão. Ele aprendeu. E o jeito que ele aprendeu é exatamente o motivo de ter dito que o Silvio Santos estava vivo.

## Como ele aprendeu

No começo, o modelo é um painel com bilhões de botõezinhos girados ao acaso. No GPT-3 eram cento e setenta e cinco bilhões. Esses botões são os tais parâmetros.

Aí começa o jogo mais repetitivo da história. Pega um texto da internet. Esconde a próxima palavra. Pede pra ele chutar.

Errou? Cada um daqueles bilhões de botões gira um tiquinho, na direção que teria deixado o chute um pouco melhor. E repete. Bilhões e bilhões de vezes.

Um comentário num vídeo gringo resumiu isso melhor que muito professor: "joga uma quantidade absurda de energia e de dados numa caixa preta e chacoalha até sair algo parecido com o que você quer".

É piada, mas nem tão longe. O GPT-3 foi treinado com trezentos bilhões de tokens. Pela conta de um canal gringo de matemática, uma pessoa levaria mais de dois mil e seiscentos anos lendo sem parar.

E aqui a gente já consegue entender o Silvio Santos.

O treino para numa data. Tudo que aconteceu depois, o modelo simplesmente não viu. Se ele aprendeu sobre o Silvio Santos antes da notícia da morte, pra ele o Silvio continua vivo. E como ele não tem um "não sei" automático, ele completa o roteiro com o que é mais provável a partir do que leu.

E quando a busca está ligada? Aí o sistema pesquisa e cola o resultado dentro da conversa. E o modelo relê, igualzinho a gente viu.

Só que tem um problema. Esse modelo que só aprendeu a completar a internet é um péssimo assistente.

Você pergunta "qual a capital da França?" e ele pode responder "qual a capital da Alemanha? Qual a capital da Itália?". Porque, na internet, uma pergunta dessas costuma aparecer no meio de uma lista de exercícios.

Por isso vem a segunda fase. Pessoas de verdade escrevem milhares de exemplos de conversa, pergunta boa e resposta boa. E depois dão notas: entre essas duas respostas, qual é melhor?

O modelo é ajustado pra imitar o que os humanos preferiram. Tem muita gente de carne e osso por trás disso.

E o efeito é absurdo. Em 2022, a OpenAI mostrou que as pessoas preferiram as respostas de um modelo de um vírgula três bilhão de parâmetros, depois desse ajuste, às do GPT-3 original, de cento e setenta e cinco bilhões. Um modelo cem vezes menor ganhando, só porque aprendeu a ser assistente.

Lembra do personagem do roteiro de teatro? É aqui que ele nasce. O "assistente" é um papel que o modelo aprendeu a interpretar, olhando milhares de exemplos humanos.

E aquele comentário com mil curtidas, "se muita gente publicar que a Terra é plana, dá pra enviesar o modelo?", tem resposta: lixo entra, lixo sai. Por isso os dados são filtrados e ajustados com tanto cuidado.

Agora a gente tem a máquina inteira na mão. E dá pra responder as duas perguntas grandes. Por que ele inventa? E... gênio ou chute?

## Por que ele inventa, e gênio ou chute

Primeiro, a invenção. Em 2025, a própria OpenAI publicou um artigo sobre isso. E a explicação é quase constrangedora de tão humana.

Pensa numa prova de múltipla escolha que não desconta ponto por erro. Se você não sabe, o que você faz? Chuta. Deixar em branco garante zero. Chutar às vezes acerta.

Os modelos foram treinados e avaliados num esquema parecido: "não sei" não ganha ponto, chute às vezes ganha. Então eles aprenderam a chutar com confiança.

Junta isso com o que a gente viu: a palavra mais plausível, num mapa onde tudo fica "muito perto" do lugar certo, sem nenhuma página dizendo "aqui eu não sei". O resultado é uma frase que soa perfeita e pode ser falsa.

Como uma professora comentou num desses vídeos: "se você não dominar o assunto, pode ser induzido a aprender errado".

Então ele é só um chute bem dado, né? Era exatamente isso que eu ia concluir. Até ver o que os pesquisadores encontraram quando abriram o modelo.

Em 2025, a Anthropic, a empresa do Claude, publicou um estudo rastreando o que acontece lá dentro enquanto o modelo escreve.

Pediram pra ele completar um poema em inglês. O primeiro verso terminava com "grab it". E antes de escrever qualquer palavra do segundo verso, lá dentro, o modelo já tinha escolhido como terminar: "rabbit". Coelho. Ele planejou a rima antes, e escreveu o verso inteiro pra chegar nela.

Aí veio a cirurgia. Eles apagaram a ideia "rabbit" lá dentro. O modelo mudou de plano e terminou com "habit", hábito. Depois injetaram outra ideia, "green", verde. E ele reescreveu o verso pra terminar em "green".

Outro teste. Pergunta: "qual é a capital do estado onde fica Dallas?". Dava pra ver o modelo dando dois passos lá dentro: primeiro, "Dallas fica no Texas". Depois, "a capital do Texas é Austin". E quando eles trocaram, lá dentro, "Texas" por "Califórnia"... a resposta virou Sacramento.

Isso não é um autocompletar de celular. É planejamento. Um raciocínio em etapas, acontecendo por dentro, antes da palavra sair.

E aquele "não sei" que faltava? O mesmo estudo encontrou algo como um freio de "não sei" ligado por padrão. Quando um nome parece familiar, esse freio desliga. Às vezes, desliga errado. Taí a alucinação, vista por dentro.

Eles já tinham feito algo parecido em 2024: aumentaram o volume de uma única ideia dentro do Claude, a ponte Golden Gate. Por um dia, o modelo só falava da ponte. Chegou a dizer: "eu sou a ponte Golden Gate".

Então... gênio ou chute?

Nenhum dos dois. Ele é uma máquina que aprendeu a prever a próxima palavra tão bem, mas tão bem, que pra conseguir isso ela montou lá dentro coisas parecidas com planejar e raciocinar. E, ao mesmo tempo, ela não tem como saber quando está chutando.

Por isso ela resolve um problema difícil e erra uma coisa boba, no mesmo dia. Tem gente que chama isso de inteligência de queijo suíço: muito sólida em umas partes, cheia de buraco em outras.

## Payoff e ponte

E entender a máquina muda o jeito de usar.

Se ela relê a conversa toda, dê contexto. Quanto melhor o roteiro que você entrega, melhor ela completa.

Se ela precisa de espaço pra pensar, peça pra ela pensar passo a passo. É exatamente o que os modelos de raciocínio fazem sozinhos desde 2024: escrevem um rascunho antes de responder.

Se ela chuta com confiança, confira o que importa. Peça a fonte, ou ligue a busca.

O ChatGPT não é mágica e não é papagaio. É um arquivo de números que aprendeu a apostar na próxima palavra. E, de tanto apostar, aprendeu a planejar.

E sabe o mais legal? Um arquivo desses pode rodar no seu computador. Sem internet, sem assinatura. No próximo vídeo eu coloco um modelo aberto pra rodar aqui no meu PC, e a gente vai girar esse botão de temperatura com as próprias mãos. Tá aqui na tela.
