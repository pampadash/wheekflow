# Homologação antes da publicação

Status em 03/12/2026: 67/67 testes, build com origem, check:build, HTTP preview e audit aprovados no head d66a42e; migração V3 e PDF dev aprovados por relato no 8651301; sem anexos para inspeção independente. Não confundir inspeção com execução.

## Testes de aceitação
- Exportar backup fictício, fechar abas antigas e atualizar. Executar npm test e npm run build.
- Com Vite dev, abrir /tests/browser/storage.html: esperar PASS das migrações v1/v2 e concorrência.
- Preencher e-mail PF/PJ, escolher DDD 91 pela busca, domínio personalizado .org.br, limpar ambos, verificar avisos abaixo e modal de emissão inválida.
- Conferir rolagem independente e leitura da prévia, inclusive teclado e tela de 320 px.
- Criar 10 grupos e tentar o 11º; criar 10 versões no mesmo grupo e tentar outra; remover uma, revisar a partir de versão ativa, restaurar com e sem vaga, purgar somente seleção fictícia. Exportar/restaurar backup com lixeira.
- Baixar PDF pelo botão Baixar PDF, com e sem logotipo, itens longos e vários itens suficientes para três páginas. Conferir PDF real A4, texto selecionável, cabeçalho repetido, rodapé, fontes, acentos, totais e nome. Não confundir com impressão.
- Verificar páginas legais /termos/, /privacidade/, /cookies/ no dev e no build estático, links, tema e teclado.

## Bloqueios de lançamento
- Confirmar identidade e canal institucional de contato, hospedagem, registros técnicos, retenção, transferências, termos do provedor e custo zero; revisar minutas e vigência.
- Aprovar o refinamento visual completo baseado no CRONOSSOM (hero animada, transições, claro/escuro, responsividade, contraste e movimento reduzido).
- CI verde no SHA exato, homologação integrada, dependências/licenças, segurança, SEO e documentação.
- Autorização separada de merge, versão/tag/release e deploy.

## Hero reconstruída — B16
- Abrir em janela comum (sem F11), 100% de zoom, nos dois temas. Rolar lentamente e rapidamente, inclusive para cima: quatro capítulos, rotação da marca, trilhos de cálculo e fluxo de emissão. Repetir em tela cheia e redimensionar durante a narrativa.
- Verificar viewport de 1280×540, 1280×600, 1280×719, 1440×900 e 390×844 (dimensões CSS, não resolução física). A animação não deve ser desativada por dimensão. Texto, botões, símbolo e rodapé devem permanecer legíveis e sem colisão no estado estável de cada ato. Conferir foco e acesso a todos os CTAs.
- Testar Explorar a experiência, Ir ao espaço de trabalho, voltar ao Início, preferência de movimento reduzido e opt-in nesta sessão; observar ausência de loop de animação após repouso.
- A representação de composição é decorativa, não gráfico de valores reais. Conferir fidelidade ao movimento de referência V11 e aprovar a direção de arte antes do deploy.

## B17
Testar npm ci, 58 testes, build, dev e preview das quatro entradas; links em nova aba, favicon em tema do navegador, metadados e sitemap com origem de publicação, teclado e contraste, fades e 3D, morph/fallback, rolagem suave e movimento reduzido. Não publicar minutas sem revisão e aprovação.

Validar PNGs de compartilhamento, resposta HTTP das três rotas, contraste real em estados interativos e ausência de regressão da impressão; configurar WHEEKFLOW_SITE_ORIGIN apenas com domínio confirmado.

## B18
Verificar assinatura ORÇAMENTOS, expansão da navbar, indicador e foco horizontal, rodapé flutuante, troca jurídica sem remontar navbar, histórico voltar/avançar e links diretos /?pagina=..., CTA hero→título e cliques consecutivos (incluindo WebKit fallback), profundidade de duas lâminas e Lenis opcional. Executar npm run validate e npm run preview; conferir artefatos MPA e dados fictícios. Consultar docs/pre-lancamento.md para gates.

## B19
Aceite visual integral B18 registrado. Executar npm run validate (inclui HTTP preview, arquivos e 404) e npm audit; verificar avisos de terceiros em dist/third-party-notices.txt. Homologar PDF e migração v3 com dados fictícios. CI 47015260012 skipped, não verde. Escolher provedor, origem e canal de contato, revisar minutas e confirmar licença própria.

## B20 — Preparação Cloudflare e jurídica (03/12/2026)
Executar npm run validate (65 testes esperados), npm audit; conferir licença, avisos de terceiros e minutas com contato. Confirmar arquivo _headers no build e configuração estática. O preview local não prova aplicação dos headers Cloudflare; após autorização de deploy, conferir HTTP, CSP, PDF, cache, cookies e ausência de analytics no host real. CI e origem ainda pendentes.

## B21 — Evidência integral local
Head 0920ea7: npm ci adicionou 42 pacotes, audit 43, 0 vulnerabilidades, aviso esbuild postinstall não autorizado (build passou). npm run validate 65/65 testes, 18211,1169 ms; Vite 7.3.8, 72 módulos, build 57,92 s; chrome JS gzip 72,89 KB + home 25,59 KB; PDF lazy 318,51 KB gzip (aviso chunk >500 KB), Lenis lazy 5,46 KB gzip. Avisos de terceiros: 24 pacotes, pendências brotli@2.2.0 e dfa@2.0.0. check:build PASS e smoke HTTP /, /termos/, /privacidade/, /cookies/, assets e 404 PASS; npm audit zero reportado. Não equivale a CI, PDF real multipágina, auditoria WCAG, host público ou release.
B21 acrescenta um teste JSON-LD (66 esperados); execução integral pendente. Nenhum ajuste visual. Validar novamente após solucionar avisos.

B22: validar com WHEEKFLOW_SITE_ORIGIN=https://wheekflow.pampadash.workers.dev; conferir 67 testes, 0 avisos pendentes esperados (não comprovados), canonical/OG/sitemap e HTTP local. Minutas ainda não vigentes; check:release deve bloquear.


## B23 — Validação local com origem de produção (03/12/2026)
Head d66a42ed4ebf332d2f52d63d1ed264fd6b0933c7: responsável executou validate com WHEEKFLOW_SITE_ORIGIN=https://wheekflow.pampadash.workers.dev. 67/67 testes, 14089,0787 ms; Vite 7.3.8, 72 módulos, build 24,82 s; 24 avisos de terceiros, 0 pendências; check:build PASS; smoke HTTP /, /termos/, /privacidade/, /cookies/, assets e 404 PASS; npm audit 0 vulnerabilidades reportadas. PDF lazy 857,20 KB/gzip 318,51 KB, aviso chunk >500 KB não bloqueante. Não equivale a CI, avaliação jurídica, host real, PDF renderizado ou migração V3.
Usuário considera plano gratuito por limites de 100k/200k; 100.000 requisições/dia de execução Worker compatíveis com Free, 20.000 arquivos por versão, requisições a assets grátis e ilimitadas segundo docs Cloudflare; não inferir plano efetivo pelos números nem identificar 200k sem rótulo. Confirmar Billing/Subscriptions sem Workers Paid. Adicionadas fixtures PDF exclusivamente dev, sem alterar IndexedDB, usando issue e downloadQuote reais, dois PDFs sintéticos: curto sem logo R$440,00 e longo com logo canvas, 40 itens, R$6.720,00; teste de total na fixture. Roteiro final enxuto com migração V3 isolada, revisão dos documentos legais, controle de custos GitHub e autorização. Fixtures não executadas neste ambiente; build anterior aprovado, arquivos dev fora das entradas MPA, verificar no navegador. Sem alterar dependências, motor PDF, cálculo, UI ou minutas; nenhuma ativação CI, merge, tag, release, deploy ou mudança de visibilidade.

PDF: abrir /tests/browser/pdf.html no dev, baixar TESTE-PDF-CURTO.pdf e TESTE-PDF-LONGO-R02.pdf, verificar R$ 440,00 e R$ 6.720,00, A4, texto selecionável, ausência de truncamento, logo e cabeçalho de tabela repetido, rodapé. A quantidade de páginas depende da renderização real; se não atingir três, ampliar fixture. Nenhum PDF gravado no banco.

## B24 — Homologação de navegador e orçamento GitHub (03/12/2026)
Responsável confirmou aprovação dos testes de armazenamento e geração de PDF (dois cenários fictícios), head 8651301, Vite dev 1819 ms. Registro por relato; PDFs não anexados nesta interação, sem inspeção independente de paginação. Gravação do faturamento examinada: GitHub Free, mensalidade US$0, consumo corrente US$0/no usage found, tela Licensing exibe 2.000 minutos/mês, Budgets and alerts exibe orçamento Actions US$0/US$0 e Usage blocked, alertas de consumo incluído ativados. Documentação vigente: franquia Free US$12 computação/mês, equivalente a 2.000 min runner Linux padrão US$0,006/min; orçamento pessoal impõe hard stop. Fontes https://docs.github.com/en/billing/reference/product-usage-included ; https://docs.github.com/en/billing/how-tos/set-up-budgets ; https://docs.github.com/en/billing/concepts/product-billing/github-actions . Evidência financeira suficiente para tentar CI gratuita; não aumentar orçamento nem cadastrar cartão. Gravação não copiada ao repo/Notion. Banner informa necessidade de 2FA até 14/01/2027; recomendar configuração pelo titular sem compartilhar códigos. Workflow mantém gate WHEEKFLOW_CI_ENABLED e recebe origem planejada https://wheekflow.pampadash.workers.dev para verificar metadados reais no CI; sem publicação ou segredo. Conector não oferece escrita de variáveis Actions, orientar Settings > Secrets and variables > Actions > Variables > New repository variable, nome WHEEKFLOW_CI_ENABLED, valor true. Reexecutar workflow do head atual se opção disponível ou próximo commit autorizado dispara PR. Exigir job efetivamente executado e aprovado, não skipped. Ainda pendentes aprovação jurídica, confirmação Workers Free, CI verde, versão/merge/tag/release/deploy autorizados e revisão de exposição posterior. Última suíte integral 67/67 no d66a42e; não presumir CI aprovada. Sem mudanças em aplicação, dependências, PDF ou armazenamento.


## B25 — CI efetiva e revisão jurídica (03/12/2026)
CI WHEEKFLOW #20, run 47172219648, tentativa 2, job 144493323027, head 8ca018530aa87e8889f51dbd41cfa47a781dd7d9, concluída 03/12/2026 15:25:45 BRT, success; 25s totais/19s job (captura e API). Logs: 67/67 testes, build Vite 2,84s, 24 avisos/0 pendências, check:build PASS, HTTP quatro entradas/assets/404 PASS, npm audit 0 vulnerabilidades reportadas, origem planejada definida no ambiente CI. Nenhuma etapa skipped. Não equivale a homologação Cloudflare ou jurídica.
Responsável solicitou prosseguir. Revisão textual das três minutas, ainda não vigentes: explicitar gratuidade, ausência de transação, condições comerciais e CDC art. 40 quando aplicável; diferenciar dados locais do tratamento técnico do provedor e suporte. Proposta de bases legais: execução de serviço/procedimentos solicitados quando aplicável, legítimo interesse condicionado à necessidade/balanceamento para segurança e suporte, obrigação legal quando exigida; não usar consentimento genérico. Conservação de suporte proposta pelo tempo necessário à resolução e cumprimento de obrigações/exercício regular de direitos; eliminar ou anonimizar quando cessar fundamento, sem inventar período de logs da Cloudflare. DPA público incorpora salvaguardas contratuais, mas não comprova por si só mecanismo válido de transferência internacional conforme LGPD arts. 33–36 e Res. ANPD 19/2024. Verificar aplicação concreta, papéis e mecanismos, configurações técnicas e retenção, inclusive cookies, antes da vigência. Fontes https://www.cloudflare.com/cloudflare-customer-dpa/ ; https://www.cloudflare.com/trust-hub/brazil-lgpd/ ; https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados ; LGPD. Aprovação do responsável e confirmação do plano Cloudflare continuam pendentes. Não afirmar conformidade integral nem remover gate. Nenhuma mudança de versão, merge, tag, release, deploy ou visibilidade; CI anterior verde no SHA 8ca0185, novo commit precisa nova CI.
