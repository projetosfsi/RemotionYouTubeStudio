# Publicação — Remotion no Windows (Parte 1)
Pronto para copiar. Nada foi publicado. Baseado em `01-pesquisa.md`, `02-fatos.md`, `03-embalagem.md` e nos tempos reais do áudio.

## Título
**Principal:** `Como instalar o Remotion no Windows (do zero, com IA)` (53)
**Variante para Testar e comparar:** `Remotion do zero: crie vídeos com IA no seu PC (Windows)` (56)

## Capas (Testar e comparar, até 3)
`out/thumbs/remotion-instalacao/A.jpg`, `B.jpg`, `C.jpg` (1920×1080, JPG < 2 MB). Subir as 3 capas, ou cruzar título × capa conforme o Studio permitir (não editar durante o teste).

## Descrição
```
Como instalar o Remotion no Windows do zero: Node.js, terminal e o instalador com Agent Skills, para criar vídeos com IA em código, sem timeline.
Links e comandos oficiais abaixo ↓ | Parte 2 (o prompt exato e os bastidores): comente "parte 2".

▶ O que você vai ver
Instalar o Node.js (LTS), criar a pasta do projeto, abrir o terminal nela (Windows 11 e Windows 10), rodar o instalador do Remotion, escolher o template Blank e instalar as Agent Skills. No final, o fluxo: áudio → IA → Remotion Studio → render em 4K.

🔗 Links oficiais
Node.js (download): https://nodejs.org/en/download
Remotion (instalação): https://www.remotion.dev/docs/
Licença do Remotion: https://www.remotion.dev/docs/license/faq

⌨ Comandos usados
npx create-video@latest
node -v

ℹ Sobre a licença: o Remotion é gratuito para pessoas e empresas com até 3 pessoas; acima disso é necessária uma licença paga. Confira o link da licença acima.
ℹ O render roda no seu próprio computador, sem fila de servidor e sem marca d'água. Por padrão ele usa a CPU; a GPU é opcional.

⏱ Capítulos
00:00 Gancho: pasta vazia vira vídeo em 4K
00:23 O que você vai montar (Parte 1)
00:56 Pré-requisito: Node.js
01:08 Baixar e instalar o Node.js (LTS)
01:53 Fechar o terminal e conferir com node -v
02:17 Criar a pasta do projeto
02:32 Abrir o terminal na pasta (Windows 11)
02:46 Windows 10: PowerShell e cd
03:22 Instalar o Remotion (npx create-video@latest)
03:46 Assistente: template Blank e Agent Skills
04:42 Deu erro? Comente aqui
04:57 Como a IA monta o vídeo (áudio, Whisper, Studio)
06:04 Render em 4K
06:34 Links e Parte 2

#Remotion #NodeJS #Windows
```
Checagem dos capítulos: começa em 00:00, 14 itens, em ordem, todos com ≥ 10 s (menor: 00:56→01:08 = 12 s).

## Tags (poucas, só variações de grafia/termo)
`remotion, instalar remotion, remotion windows, remotion do zero, remotion tutorial, create-video, node.js windows, agent skills`

## Comentário fixado
```
Em qual etapa você travou? Cola aqui a mensagem de erro (Node, PowerShell ou instalador) que eu respondo.

Quer a Parte 2 com o prompt exato e os bastidores das animações? Comenta "parte 2".

Licença: o Remotion é grátis para pessoas e times de até 3 pessoas; acima disso veja a licença (link na descrição).
```
**Errata opcional (recomendada):** no áudio é dito que o render roda "direto na placa de vídeo" e "sem pagar mensalidade". Para ficar preciso: adicionar ao comentário/descrição que o render usa a CPU por padrão (GPU é opcional) e a ressalva de licença acima (já na descrição e no comentário).

## Antes de publicar — conferir
1. O vídeo mostra, no instalador, "What would you like to name your project?". A documentação consultada não cita essa pergunta; rodar `npx create-video@latest` uma vez e confirmar o texto real (ou ajustar a cena em `src/video-v2/desktopScenes.tsx`).
2. A versão do Node que aparece (v26.14.0) é do dia 2026-12-06.
3. Capas: subir A, B e C no teste (A = pessoa apresentando o logo, B = resultado/tela sem rosto, C = choque). O logotipo do Remotion nas capas A e C vem do repositório oficial de marca; os termos de uso do logo não foram confirmados.

## Pós-publicação (primeiras 24 h)
Ver CTR de Home e Sugeridos e a retenção aos 30 s. Se fraco, rodar Testar e comparar (até ~2 semanas; vencedor por tempo de exibição). Não mudar título/capa durante o teste. Responder comentários nas primeiras horas.
