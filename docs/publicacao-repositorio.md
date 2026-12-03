# Revisão antes da abertura do repositório

Decisão do responsável em 03/12/2026: licença proprietária, aplicação de acesso gratuito, repositório público **somente após o deploy autorizado**. A mudança de visibilidade requer conferência final e autorização específica. Não alterar a visibilidade nesta etapa.

O repositório público permite leitura e fork no GitHub conforme seus termos, sem licença geral de código aberto. A licença própria não restringe permissões legais nem licenças de terceiros. O código entregue ao navegador já será tecnicamente acessível quando o site estiver no ar.

## Gate de exposição

- [ ] Deploy inicial autorizado, executado e homologado.
- [ ] Revisar todos os refs, histórico Git, branches, tags, mensagens de commit, autores e e-mails; verificar que não há segredos, dados de clientes, backups, arquivos de configuração pessoal ou documentos privados.
- [ ] Revisar conteúdo de issues, PRs (incluindo comentários, anexos e diffs), wiki, releases e histórico/logs/artefatos de Actions. Uma árvore atual limpa não comprova ausência de exposição histórica.
- [ ] Revisar CONTEXTO-IA.md, AGENTS.md e documentação para evitar dados privados e referências a espaços privados. Contato público expressamente autorizado pode permanecer. Não copiar conversas privadas ou links de espaços privados.
- [ ] Verificar titularidade dos materiais e distribuição dos avisos de terceiros; conferir LICENSE, README e documentos vigentes.
- [ ] Caso haja credenciais, revogar/rotacionar e avaliar remediação antes de abrir. Não reescrever histórico, apagar registros ou alterar compartilhamento sem autorização.
- [ ] Confirmar configurações de segurança, branch protection, permissões de Actions e limites de custo após mudança.
- [ ] Solicitar autorização final de mudança para público e conferir visibilidade efetiva.

Em 03/12/2026: inspeção preliminar da árvore no SHA 71c4731 (83 blobs) não encontrou nomes de arquivos típicos de .env, chaves, bancos, backups, PDF/DOCX/ZIP. Inspeção por nome, não auditoria de conteúdo ou histórico. GitHub confirma visibilidade privada. A revisão completa permanece pendente.

Fontes:
- https://docs.github.com/en/site-policy/github-terms/github-terms-of-service
- https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository
- https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility
