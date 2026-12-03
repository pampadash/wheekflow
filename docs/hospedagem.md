# Hospedagem — Cloudflare Workers Static Assets Free (B20)

Consulta de 02/12/2026 às fontes oficiais. Não contratar, cadastrar cartão, criar projeto remoto, publicar ou ativar integração automática antes de autorização.

| Candidato | Condições verificadas | Observação |
| --- | --- | --- |
| Deploybase Free | 1 site, 100 GB/mês, 200 minutos de build/mês, sem cartão; plano declara ausência de cobrança por excedente. | CRONOSSOM pode ocupar a vaga da conta. Não criar conta duplicada nem migrar CRONOSSOM. |
| Cloudflare Workers Static Assets Free | Requisições a assets estáticos gratuitas e ilimitadas; 20.000 arquivos por versão no Free. | Recomendação técnica condicional; somente assets, sem script Worker, bindings, funções ou plano pago. |
| Cloudflare Pages Free | Requisições estáticas gratuitas e limite de 20.000 arquivos por site. | Alternativa estática. |

Configuração pretendida: Node 24, npm ci, npm run build, npm run check:build, saída dist. MPA: servir /, /termos/, /privacidade/, /cookies/ diretamente e retornar 404 para rota inexistente, sem fallback SPA. Para Cloudflare Workers, assets.directory=./dist, html_handling=auto-trailing-slash, not_found_handling=none; não há main de Worker. Não versionar configuração com domínio fictício. Definir WHEEKFLOW_SITE_ORIGIN somente depois de conhecer a origem real HTTPS. Gate check:release e autorização separados. Sem analytics, formulários, autenticação ou processamento remoto adicionado pelo app. Verificar analytics, logs, DPA, retenção, transferência internacional e cabeçalhos no provedor escolhido; revisar políticas legais antes de vigência. Revisar CSP com PDF/fontes/blob/data e estilos inline, não aplicar CSP estrita às cegas. HTTPS, nosniff, política de referrer e proteção de framing devem ser conferidos na entrega real.

Fontes:
- https://deploybase.eu/pricing
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/pages/platform/limits/
- https://docs.github.com/en/billing/how-tos/set-up-budgets

CI privada: execução 47015260012 no SHA 74edc5f retornou skipped, sem status de aprovação. Confirmar franquia disponível e orçamento com Stop usage when budget limit is reached; não ativar WHEEKFLOW_CI_ENABLED sem essa evidência. Não usar minutos pagos.

## Decisão de 03/12/2026
Usuário aprovou Cloudflare Workers Static Assets Free, licença proprietária e canal público de contato. Sem autorização de deploy. Configuração versionada em `wrangler.jsonc`: nome proposto wheekflow, origem workers.dev a definir pela conta, previews desativados, somente assets, MPA, 404 sem fallback SPA. Nenhum Worker remoto criado. Não conectar GitHub para deploy automático nesta fase. A versão inicial poderá ser publicada manualmente após aprovação e validação, com Wrangler autenticado na conta correta, sem incluir credenciais no repo. Confirmar disponibilidade do nome e subdomínio da conta no painel https://dash.cloudflare.com/ antes de definir WHEEKFLOW_SITE_ORIGIN. Não usar domínio fictício.

Cabeçalhos de produção em public/_headers: nosniff, referrer, proteção de framing, permissões câmera/microfone/geolocalização desabilitadas, CSP inicial limitada a object-src/base-uri/frame-ancestors/form-action (não restringe ainda todos os scripts/conexões); cache longo só para assets com hash. Conferir no host após autorização; Vite preview não interpreta regras Cloudflare. Não ativar analytics, Workers Paid ou outras funcionalidades. Confirmar logs, configurações de segurança, DPA e mecanismos aplicáveis de transferência internacional. Fontes: https://developers.cloudflare.com/workers/static-assets/headers/ ; https://www.cloudflare.com/privacypolicy/ ; https://www.cloudflare.com/pt-br/cloudflare-customer-dpa/ ; https://www.cloudflare.com/cookie-policy/ ; https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados .

Complemento B20: Cloudflare confirmada; repositório ficará público somente após deploy e revisão/autorizações separadas. E-mail e telefone públicos constam nos documentos jurídicos. Não tornar público nem criar Worker nesta etapa. A origem workers.dev real ainda depende da conta e do nome disponível.

## B21 — Consulta inicial ao painel, sem deploy (03/12/2026)
1. Entrar em https://dash.cloudflare.com/ e selecionar a conta correta. Criar conta gratuita apenas se necessário, sem contratar serviço ou inserir cartão.
2. Abrir Workers & Pages (menu de computação/Compute & AI, conforme interface). Verificar plano Workers Free, lista de aplicações e `Your subdomain`/Seu subdomínio. A documentação vigente indica Change ao lado de Your subdomain para configurar/alterar. Se já existir, não alterar; se não existir, informar o estado antes de registrar nome. 
3. Anotar apenas o subdomínio público, confirmar se nome wheekflow já aparece na conta e se há plano Free. Não enviar Account ID, tokens ou chaves, não criar aplicação, conectar GitHub, ativar plano pago ou clicar Deploy. Endereço pretendido https://wheekflow.<subdominio>.workers.dev depende da disponibilidade; não usar como canonical enquanto não confirmado.
4. Workers.dev é tratado como site gratuito para projetos não críticos, Cloudflare recomenda domínio próprio para produção crítica; aceitação do subdomínio gratuito é compromisso de custo zero, sem garantia de SLA. Registrar origem antes do build de release. Manual oficial atualizado 06/11/2026: https://developers.cloudflare.com/workers/configuration/routing/workers-dev/ .

B22: subdomínio confirmado pelo responsável: pampadash.workers.dev; nome wheekflow livre segundo lista consultada. Origem planejada https://wheekflow.pampadash.workers.dev, não publicada. No PowerShell: `$env:WHEEKFLOW_SITE_ORIGIN = 'https://wheekflow.pampadash.workers.dev'` antes de npm run validate. Não executar wrangler deploy antes da autorização. Subdomínio não comprova plano Free: conferir no painel antes de publicar. Após todos os gates, preferir upload pelo Wrangler local com versão conferida, sem integração automática do GitHub; instruções finais em etapa autorizada.

B23: responsável reportou limites compatíveis com Free, plano ainda não confirmado diretamente. Conferir Billing/Subscriptions e Workers Paid ausente. Segundo documentação oficial consultada em 03/12/2026: 100.000 requisições/dia de execução Worker no Free, 20.000 arquivos por versão, assets gratuitos/ilimitados. https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ ; https://developers.cloudflare.com/workers/platform/limits/ . Build local com origem planejada aprovado; não houve deploy.
