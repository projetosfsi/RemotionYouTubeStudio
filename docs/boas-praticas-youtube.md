# Boas práticas YouTube - tutorial técnico longo pt-BR (pesquisa em 2026-12-06)

Legenda: [EVIDÊNCIA] = documentação oficial YouTube / Creator Insider (via fonte citada). [FOLCLORE] = blogs/gurus/vendors de ferramentas, sem dado primário.
Limitação: WebSearch é US-only; não achei dado primário sobre CTR por tamanho de título, nem sobre pt-BR especificamente. Nada de números de CTR/retenção "típicos" é oficial.

## 1. Algoritmo
- [EVIDÊNCIA] YouTube diz que recomendações usam histórico de visualização, curtidas, "não tenho interesse", inscrições e pesquisas de satisfação; também reputação/qualidade do canal e avaliadores externos. Home = personalizado; Próximo/Sugeridos = baseado no vídeo atual + histórico; Busca = relevância, engajamento e qualidade. (https://www.youtube.com/howyoutubeworks/product-features/recommendations/ - versão pt-BR lida em 2026-12)
- [EVIDÊNCIA] Pesquisas de satisfação são sinal além de "tempo assistido" (mesma página).
- [FOLCLORE] "Em 2026 satisfação substituiu watch time", pesos exatos, fórmulas (creatorsignal.io, viralsliceco.com, outlierkit.com). Pesos nunca foram publicados. Mudança de out/2026 em Shorts originais: só blogs (outlierkit, milx.app), irrelevante p/ vídeo longo.
- [EVIDÊNCIA] O próprio Test & Compare escolhe vencedor por watch time share, não CTR (ver 6): sinal de que o YouTube prioriza engajamento sobre clique.
- Implicação: clique prometido deve ser entregue (título/capa fiéis ao conteúdo), senão satisfação cai.

## 2. Hooks (0-30 s) e Roteiro
> **DOCUMENTO MESTRE OBRIGATÓRIO:** Para qualquer tarefa envolvendo **roteiro, hook, re-hook, retenção ou narrativa**, leia **`.agents/skills/yt-script/guia-mestre-roteiros.md`** em conjunto com a skill `yt-script`, as 24 fórmulas de `hooks.json` e o avaliador `hookscore.py` (100% pt-BR). Ele reúne a neurociência da atenção (Stephens/Hasson, Gruber 2014, Loewenstein, Kahneman Pico-Fim, Mayer Multimídia, Guo 2014 MIT/edX), Matriz de 7 Nichos, Conselho de 6 Arquétipos de Roteirista, *Story Wrapping*, *Mas/Portanto*, bateria de 7 testes e Scorecard 0–10.

- [EVIDÊNCIA fraca] Creator Insider teria dito "estabeleça valor em ~7 s" (só via blog; não verifiquei o vídeo). O relatório de retenção do Studio tem marcador "Intro" (~30 s) - conferir nele.
- [FOLCLORE] Limiares "retenção >70% aos 30 s", ">50% aos 10-15 s", "33% saem em 30 s": repetidos sem fonte (gyre.pro, monitoryt.com, creator-playbook.com). Use como comparação interna com seus próprios vídeos, não meta absoluta.
- [FOLCLORE, consenso amplo] Cortar logo/vinheta/"fala galera", mostrar o resultado final pronto, prometer o que será feito e o que o espectador consegue ao final, abrir loop (resultado antes, explicação depois), colocar animação de marca depois do hook. Para tutorial: demo do resultado em 5-10 s + "vamos fazer em X min".
- Medir: Studio > Análise > Engajamento > retenção; olhar a queda nos primeiros 30 s vs. seus vídeos anteriores.

## 3. Títulos, Embalagem e SEO
> **DOCUMENTO MESTRE OBRIGATÓRIO:** Para qualquer tarefa envolvendo **títulos, embalagem, descrição, capítulos, SEO ou publicação**, leia **`.agents/skills/yt-publish/guia-mestre-titulos-embalagem.md`** em conjunto com a skill `yt-publish`, as 20 fórmulas de `titulos.json` e o avaliador `titlescore.py` (100% pt-BR). Ele reúne a ciência cognitiva do clique (Robertson 2023 *Nature Human Behaviour*, Alter & Oppenheimer 2009, Loewenstein 1994, Janiszewski & Uy 2008), Triângulo de Embalagem (Capa ↔ Título ↔ Hook), Busca vs. Home, truncamento real (50 chars mobile), SEO + *Google Key Moments*, *Testar e Comparar*, 7 testes e Scorecard 0–10.

- [EVIDÊNCIA] Ajuda do YouTube: títulos precisos e curtos, palavras mais importantes primeiro, CAIXA ALTA/emoji com moderação (https://support.google.com/youtube/answer/12340300 - página de dicas de título/capa). Avaliar CTR de Home/Sugeridos nas primeiras 24 h em vídeos com muitas impressões; CTR de Inscrições para público fiel.
- [FOLCLORE] Truncamento: mobile ~45-55 caracteres, desktop busca ~60-70; limite técnico 100 (clickyapps.com, fluxnote.io, rankstreak.in). Sem estudo rigoroso; é heurística. Regra segura: palavra-chave + promessa nos primeiros ~45-50 caracteres.
- [FOLCLORE] Números, "como fazer X em Y", ano; sem dado de CTR confiável. Melhor: testar com Test & Compare (título), variantes realmente diferentes.
- Complementaridade [FOLCLORE]: título = o quê/palavra-chave (busca); capa = emoção/resultado visual em 1-3 palavras que NÃO repetem o título. Ex.: título "Como criar X com Y (passo a passo)" / capa "SEM CÓDIGO?" ou o resultado visual.

## 4. Descrição, tags, capítulos
- [EVIDÊNCIA] Capítulos: primeiro timestamp 00:00, mínimo 3 timestamps em ordem crescente, cada capítulo >= 10 s; manual sobrepõe automático; sem strikes ativos (https://support.google.com/youtube/answer/9884579).
- [EVIDÊNCIA] Tags têm papel pequeno; título, capa e descrição pesam mais; úteis p/ erros de grafia comuns; tag-stuffing viola política de spam (https://support.google.com/youtube/answer/146402).
- [FOLCLORE] Só ~100-150 caracteres aparecem antes de "mostrar mais" (kinsta, semrush pt: estimativas variam). Coloque nas 2 primeiras linhas: palavra-chave + o que o vídeo entrega + link principal. Links/repo/downloads logo depois, capítulos, depois contexto.
- [FOLCLORE] Hashtags: 3-5 relevantes; as 3 primeiras aparecem acima do título; excesso (>15) pode ser ignorado (socialk.it, semrush pt). Limite de 15 não confirmado na ajuda oficial.
- Português: título e descrição em pt-BR, mantendo termos técnicos consagrados em inglês (ver 8). Usar legendas/idioma do vídeo definidos no Studio.

## 5. Comentário fixado / comentários
- Não achei fonte oficial tratando comentário fixado como sinal de ranking. [FOLCLORE] Resposta rápida e fixar comentário com pergunta/links aumenta interação. [EVIDÊNCIA] apenas: engajamento e feedback entram na avaliação de busca/recomendação (página howyoutubeworks), sem peso conhecido.
- Boas perguntas (heurística): específica e respondível em 1 linha ("qual ferramenta você usa hoje: A ou B?"), não "gostaram?". Usar também para links, erratas e prometer próximo vídeo.
- Comentários são fonte de dúvidas para próximos vídeos; Ask Studio pode resumir comentários (https://support.google.com/youtube/answer/16291691).

## 6. Capas e Test & Compare
> **DOCUMENTO MESTRE OBRIGATÓRIO:** Para qualquer tarefa envolvendo **thumbnail, capa, miniatura, CTR ou embalagem visual**, leia **`.agents/skills/yt-thumbnail/guia-mestre-thumbnails.md`** em conjunto com a skill `yt-thumbnail` (e `yt-publish`). Ele contém o deep research completo (papers do YouTube/Google/Netflix, neurociência visual, psicologia cognitiva, Teste dos 50% para TV, Matriz agnóstica de nicho, 5 fontes de referência + engenharia reversa, rotina em 9 etapas, bateria de 7 testes visuais e scorecard 0–10).

- [EVIDÊNCIA] Specs oficiais: JPG ou PNG, 16:9, recomendado 3840x2160 (mínimo 640 px largura), até 50 MB no desktop; upload personalizado exige conta verificada (https://support.google.com/youtube/answer/72431). Para o teste: manter >= 1280x720.
- [EVIDÊNCIA] Test & Compare (https://support.google.com/youtube/answer/16391400; Search Engine Journal 2025-12-04 citando Creator Insider): até 3 variantes de título e/ou capa; só desktop/Studio, requer recursos avançados; só vídeos longos públicos (live archive ok; não Shorts, Premiere em andamento, "para crianças", conteúdo adulto, privado); dura até ~2 semanas (pode ser dias, depende de impressões); vencedor por watch time share, não CTR; resultados Winner / Performed Same / Inconclusive (inconclusivo mantém a primeira versão); mudar título/capa durante o teste cancela; variantes muito parecidas atrasam; qualquer variante < 1280x720 faz todas caírem para 480p; um pequeno grupo de controle vê o padrão e fica fora do resultado.
- [FOLCLORE, consenso] 1 ideia por capa; rosto/emoção ou resultado visual; texto <= 3-4 palavras; alto contraste; legível em ~150 px de largura; evitar cantos onde a duração do vídeo cobre; não repetir o título. Erros: texto pequeno, muitos elementos, mentir sobre conteúdo.
- Dica de teste: variar uma dimensão grande (conceito/enquadramento), não cor sutil.

## 7. Pesquisa de tema e Discovery (Estágio 0)
> **DOCUMENTO MESTRE OBRIGATÓRIO:** Para qualquer tarefa envolvendo **discovery de temas, ideias de vídeo, o que gravar ou demanda latente**, leia **`.agents/skills/yt-discover/guia-mestre-discovery.md`** em conjunto com a skill `yt-discover`, `containers.json` e o comando `npm run yt -- discover`. Ele reúne a ciência da viralidade (Berger & Milkman 2012, MAYA Hekkert 2003 / Uzzi 2013, Conflito Cognitivo Muller 2008), Termômetro de Threads/Respostas (Poché 2017, Hessel & Lee 2019, Minot 2021), *Small-Channel Breakout* VTS (Borghol 2012), *Content Decay* (Covington 2016 `example age = 0`), 6 Kill Gates binários e Scorecard 0–100.

- [EVIDÊNCIA] Studio: aba Inspiração/Pesquisa mostra "pesquisas dos seus espectadores" (28 dias) e tópicos; YouTube informou desativação gradual da Inspiração a partir de ago/2026 em favor do Ask Studio (ideias, títulos, resumo de comentários) (https://support.google.com/youtube/answer/15575509 e /16291691). Disponibilidade por idioma/região incerta: verifique no seu Studio.
- [FOLCLORE] Outliers: vídeo com >= ~3x a média/mediana dos últimos ~20 vídeos do mesmo canal; vale estudar o porquê (tema, formato, empacotamento) (1of10.com, vidiq). Não há métrica oficial; ferramentas são vendors. Um "Research" tab com multiplicador de outlier no Studio (set/2026) só aparece em blog (outlierkit), não confirmado.
- Validação manual: autocomplete do YouTube (letras a-z após o termo), top resultados da busca (idade, views vs. inscritos do canal), comentários de vídeos grandes com "dúvida" não resolvida, seus próprios comentários. Concorrência: ler capa+título+primeiros 30 s+capítulos do top 5 e achar lacuna (mais atual, mais completo, em pt-BR).

## 8. Brasil / pt-BR
- Não achei dado quantitativo recente. [FOLCLORE/observação] Muitos tutoriais técnicos em inglês: existe lacuna de conteúdo em pt-BR; desenvolvedores buscam termos em inglês (ex.: "commit", "props") misturados ao português (dio.me). Prática: título em pt-BR com o termo técnico em inglês original (como a pessoa digita), conferir autocomplete nas duas línguas. Sazonalidade: sem evidência; checar Google Trends (Brasil, YouTube) para temas sazonais.

## Checklist de pacote de publicação
1. Título: palavra-chave + promessa nos primeiros ~45-50 caracteres, preciso, sem caixa alta excessiva, pt-BR; (opcional) 2-3 variantes no Test & Compare.
2. Capa: 1 ideia, <=3-4 palavras que complementam (não repetem) o título, contraste, legível pequena; 1920x1080/3840x2160 16:9, JPG/PNG < 50 MB (>=1280x720 para teste).
3. Descrição: 2 primeiras linhas com keyword + entrega; link principal/repo; capítulos (00:00, >=3, >=10 s cada); 3-5 hashtags; sem stuffing.
4. Tags: poucas, só grafias alternativas/termos; não gaste tempo.
5. Comentário fixado: pergunta específica + link/errata/próximo vídeo; responder comentários nas primeiras horas.
6. Primeiros 30 s: resultado final mostrado em ~5-10 s, promessa clara, zero logo/enrolação, mesmo termo do título falado cedo.
7. Pós-publicação: olhar CTR (Home/Sugeridos 24 h), retenção nos 30 s e nos picos de queda; rodar Test & Compare se CTR/retenção fraca.

## Fontes (acesso 2026-12-06)
- https://www.youtube.com/howyoutubeworks/product-features/recommendations/
- https://support.google.com/youtube/answer/16391400 (A/B test titles & thumbnails)
- https://www.searchenginejournal.com/youtube-title-a-b-testing-rolls-out-globally-to-creators/562571/ (2025-12-04)
- https://support.google.com/youtube/answer/72431 (thumbnails), /9884579 (chapters), /146402 (tags), /12340300 (title/thumbnail tips), /15575509 (Inspiration), /16291691 (Ask Studio)
- Vendors/blogs (FOLCLORE): outlierkit.com, creatorsignal.io, viralsliceco.com, clickyapps.com, fluxnote.io, rankstreak.in, kinsta.com/pt, pt.semrush.com, socialk.it, 1of10.com, vidiq.com, dio.me
