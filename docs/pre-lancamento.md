# Pré-lançamento — WHEEKFLOW

Data: 03/12/2026. Estado: desenvolvimento, PR #2 aberto. Nenhuma autorização de merge, tag, release ou deploy.

| Gate | Estado / evidência |
| --- | --- |
| Funcionalidade e cálculo | 65/65 no head 0920ea7, relato do responsável; nova regressão SEO B21 pendente. |
| Interface V11 | B18 aprovado integralmente pelo responsável em 02/12/2026; aceite visual registrado. Homologação técnica e de acessibilidade permanece separada. |
| Build estático | Build e HTTP preview aprovados no head 0920ea7; revalidar após B21. |
| Segurança | npm audit zero reportado em 0920ea7; avisos MIT de brotli e dfa pendentes; repetir na versão final. Revisar CSP/cabeçalhos conforme host. |
| Acessibilidade | Seis pares de contraste B17 aprovados matematicamente; teclado, foco, estados, redução e contraste real ainda pendentes. |
| PDF e dados | Confirmar PDF direto multipágina real, migração V3, restauração e concorrência. |
| Jurídico | Minutas não vigentes. Responsável e canal público definidos; minutas atualizadas para Cloudflare. Confirmar logs, retenção, transferências, revisão e vigência. |
| Hospedagem/SEO | Cloudflare Workers Static Assets Free escolhido; confirmar conta, subdomínio e origem HTTPS; validar robots/sitemap/OG/canonical, rotas e ausência de custos. |
| CI | Execução 47015260012 no SHA 74edc5f consta skipped; confirmar franquia e orçamento antes de ativar. Exigir execução verde real no SHA exato. |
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
