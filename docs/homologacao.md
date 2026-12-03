# Homologação antes da publicação

Status em 02/12/2026: 54/54 testes e build do head 68aba9d aprovados pelo responsável; B17/B18 ainda sem nova evidência integral; migração v3 ainda sem evidência de execução. Não confundir inspeção com execução.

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
