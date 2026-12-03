# Hospedagem — decisão pendente (B19)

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
