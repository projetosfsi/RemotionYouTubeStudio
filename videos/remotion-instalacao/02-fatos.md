# Fatos e fontes — vídeo "Instalar o Remotion no Windows"
Consulta em 2026-12-06. Texto de terceiros tratado como dado. Fontes marcadas com a data de consulta.

| Afirmação do áudio | Veredito | Fonte / observação |
|---|---|---|
| Node.js é pré-requisito para rodar o Remotion localmente | ✔ | Docs "Creating a new project": exige Node 16+ (ou Bun 1.0.3+). https://www.remotion.dev/docs/ |
| Preferir a versão **LTS** (estável) do Node | ✔ | Página nodejs.org/en/download mostra "LTS" (captura 2026-12-06: v26.14.0 LTS). |
| Instalador `.msi` do Windows e/ou comando de instalação da própria página | ✔ | Página nodejs.org/en/download: "Windows Installer (.msi)" e bloco de comandos (fnm/winget). A página recomenda `.msi` para instalação do sistema. |
| Fechar e reabrir o terminal após instalar | ✔ (prática padrão) | PATH só é lido por terminais novos. Sem fonte oficial específica aberta. |
| Conferir com `node -v` | ✔ | Página nodejs.org (bloco "Verify the Node.js version"). |
| Botão direito → **Abrir no Terminal** (Windows 11) | ? | Não verificado em fonte primária. Depende do Windows Terminal estar instalado/padrão. |
| Em algumas versões do Windows 10 a opção não aparece | ? | Não verificado em fonte primária. Dito como "algumas versões" — manter a ressalva. |
| Comando `npx create-video@latest` | ✔ | https://www.remotion.dev/docs/ (seção "Wizard"). |
| O instalador é interativo: nome do projeto, template, instalar Agent Skills | ⚠ | Docs: wizard escolhe gerenciador de pacotes, template e se instala **Agent Skills**. A pergunta do **nome do projeto** não aparece na doc consultada; confirmar rodando na prática antes de mostrar na tela. |
| Template **Blank** (vem vazio) | ✔ | Docs: "The blank template renders an empty video until you add content." |
| Agent Skills instaladas no próprio setup | ✔ | Docs "Wizard": opção de instalar Agent Skills. |
| Whisper local para tempo por palavra, `public/` para o áudio | ✔ | `@remotion/captions` e `@remotion/whisper-webgpu` (projeto). Skill `remotion-captions`. Exige GPU compatível para WebGPU. |
| Remotion Studio abre no navegador (`npm run dev`) | ✔ | https://www.remotion.dev/docs/ |
| Um comando renderiza em **4K** | ✔ | `npx remotion render … --scale=2` a partir de composição 1080p (usado neste projeto). |
| Renderiza "**direto na placa de vídeo**" | ⚠ **Impreciso** | Por padrão o render é na **CPU**; GPU é opcional (`--gl=angle`) e ajuda WebGL/canvas/blur/sombras. Sugestão: dizer "renderiza no seu próprio PC". https://www.remotion.dev/docs/cli/render · https://www.remotion.dev/docs/webgl |
| "Sem pagar mensalidade" | ⚠ **Depende da licença** | Grátis para indivíduos e empresas com até 3 pessoas; 4+ precisam de licença paga ("Remotion for Creators" ~US$ 25/assento/mês segundo busca). https://www.remotion.dev/docs/license/faq · https://www.remotion.dev/docs/license/pricing |
| "Sem fila de servidor, sem marca d'água" | ✔ | Render local não tem fila nem marca d'água (licença permitindo uso). |

## O que corrigir / ressalvar
1. **Licença:** incluir na descrição e no comentário fixado a nota "grátis para indivíduos e times de até 3 pessoas; consulte a licença se sua empresa for maior" (link da licença). O áudio fala "sem mensalidade" sem ressalva.
2. **GPU:** o áudio diz "direto na placa de vídeo". Não regravar se não quiser; compensar na descrição ("renderiza localmente no seu PC") ou em comentário fixado/errata.
3. **Nome do projeto no instalador:** confirmar o fluxo real antes de afirmar na descrição.
4. **Versão do Node mostrada (v26.14.0):** vem da página no dia 2026-12-06; pode mudar.
