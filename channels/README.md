# Canais

Cada canal tem **um arquivo de perfil** `channels/<slug>.md` (slug em minúsculas, sem espaços). O perfil guarda persona, público, tom, links e regras do canal — tudo que as skills precisam para escrever "na voz certa".

- Listar canais conhecidos e o andamento dos vídeos: `npm run status`
- Criar canal novo: copiar `_template.md` para `channels/<slug>.md` e preencher (o agente pergunta o que faltar).
- O **canal ativo é por sessão**: o usuário diz qual canal em cada conversa. Cada vídeo registra o seu canal em `videos/<slug>/00-ideia.md` (`canal: <slug>`).
- Dados de canal concorrente ou próprio vão para o banco (`node --disable-warning=ExperimentalWarning research/yt-research.mjs channel "@handle"` — sempre com `"@handle"` entre aspas no PowerShell); o perfil aqui é a identidade editorial, não métricas.
- Perfis **inferidos** (rascunho) trazem a marca `status: rascunho` — confirmar com o dono antes de confiar.
