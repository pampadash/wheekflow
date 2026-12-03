<div align="center">
  <img src="public/wheekflow.svg" alt="Símbolo oficial do WHEEKFLOW" width="100" />
  <h1>WHEEKFLOW</h1>
  <p><strong>ORÇAMENTOS</strong></p>
  <p><em>Nem todo valor é apenas um número.</em></p>
  <p>Precifique, organize e revise seus serviços em um único espaço de trabalho.</p>
  <p><strong>React · TypeScript · Vite · IndexedDB · pdfmake</strong></p>
</div>

---

## Sobre

O WHEEKFLOW é uma aplicação web para precificação e elaboração de orçamentos de design gráfico, web design e serviços correlatos. Combina uma experiência editorial responsiva com cálculo exato de valores, histórico de versões e emissão local de PDF.

> **Estado (03/12/2026):** candidato 1.0.0 não lançado. Eurobase Free confirmado, projeto criado em Gravelines e primeiro deploy ainda não efetuado. CI B32 aprovada; nova CI necessária.

## O que você pode fazer

| Área | Recursos |
| --- | --- |
| **Precificar** | Cálculo por hora, complexidade, urgência, extras, ajustes e prévia comercial. |
| **Orçamentos** | Emissão de PDF, histórico agrupado, até 10 grupos ativos e 10 versões ativas por grupo. |
| **Modelos** | Escopos e parâmetros reutilizáveis sem alterar versões emitidas. |
| **Lixeira** | Recuperação de grupos ou versões conforme capacidade; purga com confirmação. |
| **Guia** | Metodologia e exemplos de precificação. |
| **Configurações** | Perfil profissional, backup JSON e proteção contra sobrescrita concorrente. |
| **Experiência** | Temas claro, escuro e automático; hero animada, morph, rolagem suave opcional e movimento reduzido. |

## Interface

<div align="center">
  <img src="public/wheekflow-og-dark.png" alt="Identidade WHEEKFLOW em tema escuro" width="48%" />
  <img src="public/wheekflow-og-light.png" alt="Identidade WHEEKFLOW em tema claro" width="48%" />
</div>

*Imagens de identidade e compartilhamento, não capturas da interface. A experiência é inspirada no CRONOSSOM V11, com fontes locais Inter e Anton, componentes flutuantes e movimento progressivo. Capturas de homologação ainda pendentes.*

## Dados, privacidade e documentos

Dados armazenados no IndexedDB v3, sem conta ou banco remoto de orçamentos. Exportação e importação de backup JSON não criptografado, com validação e confirmação. Faça cópias de segurança e feche versões antigas antes de atualizar. Em conflito entre abas, exporte dados não salvos e recarregue; não há mesclagem automática. O PDF é gerado no dispositivo (Carlito e Arimo como substitutos métricos). Não há PWA nem garantia de funcionamento offline.

## Desenvolvimento

Requisitos: Node.js 24, npm e Git.

```bash
npm ci
npm run dev
```

Para validar e servir o build estático:

```bash
npm run validate
npm run preview
```

## Qualidade e testes

Última evidência integral: 67/67 testes Node, build 24,82 s, check:build, HTTP preview, 24 avisos de terceiros sem pendências e npm audit sem vulnerabilidades reportadas em d66a42e. Origem de produção validada localmente. Teste isolado de migração e concorrência: `/tests/browser/storage.html` no dev; utiliza banco descartável. Acessibilidade não certificada. CI condicionada à variável `WHEEKFLOW_CI_ENABLED=true`; franquia e orçamento Actions US$0 com bloqueio verificados em B24. CI ativada e executada com sucesso em B25; revalidar o SHA do candidato. Job ignorado não equivale a validação.

## Estrutura

```text
public/               Identidade, favicon, OG e arquivos públicos
src/
  components/         Campos, modais e prévia comercial
  documents/          Definição e geração PDF
  experience/         Navegação, identidade, motion e jurídicos
  pricing/            Motor matemático exato
  quotes/             Dados, validação, histórico e versões
  storage/            IndexedDB e backup
termos/               Termos de Uso e Serviço (HTML)
privacidade/          Política de Privacidade (HTML)
cookies/              Cookies e armazenamento (HTML)
scripts/              Metadados e verificação do build
tests/                Testes Node e navegador isolado
docs/                 Contrato documental e homologação
```

## Documentação

- [Contrato do PDF](docs/modelo-orcamento.md)
- [Roteiro de homologação](docs/homologacao.md)
- [Registro de pré-lançamento](docs/pre-lancamento.md)
- [Continuidade técnica](CONTEXTO-IA.md)
- [Histórico de alterações](CHANGELOG.md)
- [Referência visual CRONOSSOM v1.0.0](https://github.com/pampadash/gerador-cronogramas-sonoplastia/tree/v1.0.0)

## Publicação e versões

O build MPA deve servir as quatro entradas HTML diretamente. Configure `WHEEKFLOW_SITE_ORIGIN` com a origem HTTPS confirmada para gerar canonical, sitemap e metadados absolutos. Sem origem, o build local é válido, mas não está pronto para publicação. Documentos legais candidatos revisados, com vigência vinculada à publicação oficial autorizada; revisar antes de integrar. As versões oficiais seguem SemVer 2.0.0 com tags anotadas `vMAJOR.MINOR.PATCH` na main, após validação e autorização.

## Créditos

**Idealização, autoria, desenvolvimento e design:** Yan William Veloso da Costa (Amarath Pampadash).

---

<div align="center"><strong>WHEEKFLOW · ORÇAMENTOS</strong><br />Do valor à proposta.</div>

O comando `npm run check:release` é um gate técnico adicional: exige a origem HTTPS e rejeita minutas marcadas como não vigentes. Não dispara deploy.

## Dependências e hospedagem
[Inventário de licenças](docs/dependencias.md) · [Alternativas gratuitas de hospedagem](docs/hospedagem.md). O build gera `third-party-notices.txt` com avisos dos pacotes instalados. `npm run validate` também testa as respostas HTTP do preview local, sem publicar o site.

## Licença e contato
Código próprio sob [licença proprietária](LICENSE); as dependências e fontes mantêm suas licenças. A publicação gratuita está em preparação para Eurobase Free, exclusivamente assets estáticos. Contato público: [yanveloso1611@gmail.com](mailto:yanveloso1611@gmail.com) · +55 (91) 9 8074-2854. O repositório permanecerá privado até depois do deploy autorizado e da revisão de exposição pública. A futura visibilidade pública não equivale a código aberto; são respeitadas as permissões de visualização e fork do GitHub. Não há autorização de deploy ou de mudança de visibilidade nesta etapa. Consulte [revisão prévia à abertura do repositório](docs/publicacao-repositorio.md).

Origem do projeto: `https://wheekflow.eurobase.dev` (publicação não realizada). Avisos complementares versionados em `third-party/`, com proveniência e integridade vinculadas ao lockfile. Não constituem licença do código próprio.

Homologação de PDF real: `/tests/browser/pdf.html` no dev gera dois documentos fictícios pelo mesmo motor da aplicação, sem gravar dados no IndexedDB. Conferir arquivos baixados, não apenas a prévia de impressão.

CI validada: [execução #20](https://github.com/pampadash/wheekflow/actions/runs/47172219648), 67 testes e build com origem, 24 avisos sem pendências.

**Hospedagem atual planejada:** Eurobase Free, GitHub limitado ao repositório WHEEKFLOW, branch main e build Wrangler somente assets. statichost.eu e Cloudflare são referências históricas. [Roteiro](docs/hospedagem.md).

B32: origem candidata usada na CI e exigida no gate de release. O endereço só será considerado público após criação autorizada e homologação. Não publicar minutas.
