# Pré-lançamento — WHEEKFLOW

Data: 03/12/2026. Estado: desenvolvimento, PR #2 aberto. Nenhuma autorização de merge, tag, release ou deploy.

| Gate | Estado / evidência |
| --- | --- |
| Funcionalidade e cálculo | 67/67 no head d66a42e, relato do responsável. |
| Interface V11 | B18 aprovado integralmente pelo responsável em 02/12/2026; aceite visual registrado. Homologação técnica e de acessibilidade permanece separada. |
| Build estático | Build com origem e HTTP preview aprovados no head d66a42e. |
| Segurança | npm audit zero reportado e 24 avisos de terceiros sem pendências em d66a42e; repetir na versão final. Revisar CSP/cabeçalhos conforme host. |
| Acessibilidade | Seis pares de contraste B17 aprovados matematicamente; teclado, foco, estados, redução e contraste real ainda pendentes. |
| PDF e dados | Testes dev de PDF e migração V3/concorrência aprovados por relato no 8651301; PDFs não anexados para inspeção independente. |
| Jurídico | Minutas não vigentes. Responsável e canal público definidos; minutas atualizadas para Cloudflare. Confirmar logs, retenção, transferências, revisão e vigência. |
| Hospedagem/SEO | Origem planejada validada localmente; confirmar Workers Free em Billing/Subscriptions. Validar entrega real após deploy autorizado. |
| CI | CI #20 tentativa 2: success no SHA 8ca0185, logs confirmados. Revalidar após revisão jurídica e candidato de release. |
| Release | Licença proprietária aprovada; confirmar versão inicial, integração e tag após todos os gates e autorização. Repositório público somente depois do deploy, revisão e autorização específica. |

## Sequência curta

1. Executar npm ci, npm run validate, npm audit e npm run dev; verificar rotas e UI. Servir npm run preview e conferir documentos.
2. Homologar PDF e backup com dados fictícios, ambos temas, desktop/mobile, foco e movimento reduzido.
3. Definir hospedagem, domínio, canal institucional e condições legais. Revisar minutas e configurar origem real.
4. Confirmar franquia CI sem gastos, habilitar job e exigir execução verde.
5. Revisar PR, autorizar merge e versão; publicar somente mediante autorização específica e conferir site público.

Não usar dados reais durante a homologação. Não confundir build local com deploy nem inspeção com teste executado.

Antes do deploy, com origem real configurada e minutas revisadas, execute npm run check:release. O gate recusa ausência de origem ou marcadores de minuta. Não substitui aprovação legal, CI ou autorização de publicação.

B19: validate inclui smoke HTTP do preview, avisos de terceiros gerados no build. Revisar docs/dependencias.md e docs/hospedagem.md. Cloudflare Workers Static Assets Free aprovado em B20; sem autorização de deploy. Não publicar minutas.

B20: configuração estática e cabeçalhos preparados, licença proprietária registrada e minutas atualizadas. Confirmar origem HTTPS na conta Cloudflare, sem criar deployment, verificar condições efetivas de privacidade, executar suíte esperada 65, build, smoke, auditoria e CI. Depois da aprovação jurídica e técnica, solicitar autorização separada para merge/tag/deploy.

Após o deploy autorizado e homologação pública, revisar [exposição do repositório](publicacao-repositorio.md) antes de alterar visibilidade. Não confundir acesso ao código com licença aberta. Canal público de e-mail e telefone confirmados pelo responsável; minutas seguem não vigentes até revisão final.

B21: Head 0920ea7: npm ci adicionou 42 pacotes, audit 43, 0 vulnerabilidades, aviso esbuild postinstall não autorizado (build passou). npm run validate 65/65 testes, 18211,1169 ms; Vite 7.3.8, 72 módulos, build 57,92 s; chrome JS gzip 72,89 KB + home 25,59 KB; PDF lazy 318,51 KB gzip (aviso chunk >500 KB), Lenis lazy 5,46 KB gzip. Avisos de terceiros: 24 pacotes, pendências brotli@2.2.0 e dfa@2.0.0. check:build PASS e smoke HTTP /, /termos/, /privacidade/, /cookies/, assets e 404 PASS; npm audit zero reportado. Não equivale a CI, PDF real multipágina, auditoria WCAG, host público ou release.
Manter gate check:release para avisos ausentes. Obter textos originais e proveniência por versão antes de incorporar; não fabricar copyright nem usar licença genérica. Tag anotada v1.0.0 somente após aprovação de versão, CI verde, main estável, revisão legal/origem; não criar tag nesta etapa.

B22: origem planejada https://wheekflow.pampadash.workers.dev; subdomínio confirmado, aplicação ainda não criada. Avisos complementares de dependências preparados com fontes e versões exatas, aguardam build e revisão; 67 testes esperados. Nenhum deploy autorizado.


## B23 — Validação local com origem de produção (03/12/2026)
Head d66a42ed4ebf332d2f52d63d1ed264fd6b0933c7: responsável executou validate com WHEEKFLOW_SITE_ORIGIN=https://wheekflow.pampadash.workers.dev. 67/67 testes, 14089,0787 ms; Vite 7.3.8, 72 módulos, build 24,82 s; 24 avisos de terceiros, 0 pendências; check:build PASS; smoke HTTP /, /termos/, /privacidade/, /cookies/, assets e 404 PASS; npm audit 0 vulnerabilidades reportadas. PDF lazy 857,20 KB/gzip 318,51 KB, aviso chunk >500 KB não bloqueante. Não equivale a CI, avaliação jurídica, host real, PDF renderizado ou migração V3.
Usuário considera plano gratuito por limites de 100k/200k; 100.000 requisições/dia de execução Worker compatíveis com Free, 20.000 arquivos por versão, requisições a assets grátis e ilimitadas segundo docs Cloudflare; não inferir plano efetivo pelos números nem identificar 200k sem rótulo. Confirmar Billing/Subscriptions sem Workers Paid. Adicionadas fixtures PDF exclusivamente dev, sem alterar IndexedDB, usando issue e downloadQuote reais, dois PDFs sintéticos: curto sem logo R$440,00 e longo com logo canvas, 40 itens, R$6.720,00; teste de total na fixture. Roteiro final enxuto com migração V3 isolada, revisão dos documentos legais, controle de custos GitHub e autorização. Fixtures não executadas neste ambiente; build anterior aprovado, arquivos dev fora das entradas MPA, verificar no navegador. Sem alterar dependências, motor PDF, cálculo, UI ou minutas; nenhuma ativação CI, merge, tag, release, deploy ou mudança de visibilidade.

### Última rodada antes da aprovação jurídica e CI
1. npm run dev; abrir /tests/browser/storage.html e /tests/browser/pdf.html. Guardar resultado PASS do armazenamento e os dois PDFs fictícios para inspeção. Não usar dados reais.
2. Conferir plano Workers Free em Cloudflare Billing/Subscriptions e ausência de Workers Paid. Não mudar serviços. Conferir GitHub Billing and licensing: franquia de Actions disponível e orçamento com bloqueio de gasto excedente; não ativar variável sem confirmação.
3. Ler as três minutas em /termos/, /privacidade/, /cookies/. Aprovar conteúdo ou solicitar correções; definir condições de tratamento técnico/suporte, retenção, instrumentos de transferência internacional, vigência vinculada à publicação. Não remover marcadores de minuta antes da aprovação.
4. Após aprovação, preparar candidato 1.0.0, executar validação/CI no SHA exato e solicitar merge/tag/release/deploy separados.

## B24 — Homologação de navegador e orçamento GitHub (03/12/2026)
Responsável confirmou aprovação dos testes de armazenamento e geração de PDF (dois cenários fictícios), head 8651301, Vite dev 1819 ms. Registro por relato; PDFs não anexados nesta interação, sem inspeção independente de paginação. Gravação do faturamento examinada: GitHub Free, mensalidade US$0, consumo corrente US$0/no usage found, tela Licensing exibe 2.000 minutos/mês, Budgets and alerts exibe orçamento Actions US$0/US$0 e Usage blocked, alertas de consumo incluído ativados. Documentação vigente: franquia Free US$12 computação/mês, equivalente a 2.000 min runner Linux padrão US$0,006/min; orçamento pessoal impõe hard stop. Fontes https://docs.github.com/en/billing/reference/product-usage-included ; https://docs.github.com/en/billing/how-tos/set-up-budgets ; https://docs.github.com/en/billing/concepts/product-billing/github-actions . Evidência financeira suficiente para tentar CI gratuita; não aumentar orçamento nem cadastrar cartão. Gravação não copiada ao repo/Notion. Banner informa necessidade de 2FA até 14/01/2027; recomendar configuração pelo titular sem compartilhar códigos. Workflow mantém gate WHEEKFLOW_CI_ENABLED e recebe origem planejada https://wheekflow.pampadash.workers.dev para verificar metadados reais no CI; sem publicação ou segredo. Conector não oferece escrita de variáveis Actions, orientar Settings > Secrets and variables > Actions > Variables > New repository variable, nome WHEEKFLOW_CI_ENABLED, valor true. Reexecutar workflow do head atual se opção disponível ou próximo commit autorizado dispara PR. Exigir job efetivamente executado e aprovado, não skipped. Ainda pendentes aprovação jurídica, confirmação Workers Free, CI verde, versão/merge/tag/release/deploy autorizados e revisão de exposição posterior. Última suíte integral 67/67 no d66a42e; não presumir CI aprovada. Sem mudanças em aplicação, dependências, PDF ou armazenamento.

## B25 — CI efetiva e revisão jurídica (03/12/2026)
CI WHEEKFLOW #20, run 47172219648, tentativa 2, job 144493323027, head 8ca018530aa87e8889f51dbd41cfa47a781dd7d9, concluída 03/12/2026 15:25:45 BRT, success; 25s totais/19s job (captura e API). Logs: 67/67 testes, build Vite 2,84s, 24 avisos/0 pendências, check:build PASS, HTTP quatro entradas/assets/404 PASS, npm audit 0 vulnerabilidades reportadas, origem planejada definida no ambiente CI. Nenhuma etapa skipped. Não equivale a homologação Cloudflare ou jurídica.
Responsável solicitou prosseguir. Revisão textual das três minutas, ainda não vigentes: explicitar gratuidade, ausência de transação, condições comerciais e CDC art. 40 quando aplicável; diferenciar dados locais do tratamento técnico do provedor e suporte. Proposta de bases legais: execução de serviço/procedimentos solicitados quando aplicável, legítimo interesse condicionado à necessidade/balanceamento para segurança e suporte, obrigação legal quando exigida; não usar consentimento genérico. Conservação de suporte proposta pelo tempo necessário à resolução e cumprimento de obrigações/exercício regular de direitos; eliminar ou anonimizar quando cessar fundamento, sem inventar período de logs da Cloudflare. DPA público incorpora salvaguardas contratuais, mas não comprova por si só mecanismo válido de transferência internacional conforme LGPD arts. 33–36 e Res. ANPD 19/2024. Verificar aplicação concreta, papéis e mecanismos, configurações técnicas e retenção, inclusive cookies, antes da vigência. Fontes https://www.cloudflare.com/cloudflare-customer-dpa/ ; https://www.cloudflare.com/trust-hub/brazil-lgpd/ ; https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados ; LGPD. Aprovação do responsável e confirmação do plano Cloudflare continuam pendentes. Não afirmar conformidade integral nem remover gate. Nenhuma mudança de versão, merge, tag, release, deploy ou visibilidade; CI anterior verde no SHA 8ca0185, novo commit precisa nova CI.
