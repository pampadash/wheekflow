# WHEEKFLOW

*Nem todo valor é apenas um número*

Ferramenta de precificação e orçamentos profissionais para design gráfico, web design e serviços correlatos. Local-first, sem backend e sem PWA.

## Estado
Desenvolvimento 0.1.0, não lançado. Branch funcional com editor, cálculo, perfil profissional, IndexedDB, histórico, modelos e prévia A4 para impressão/salvar PDF pelo navegador. Primeira entrega funcional aprovada localmente em 80e76a3 (13/13 testes, build em 5,30 s). Modelo documental V2 adotado, revisão de layout pendente. PDF direto e backup implementados; homologação de PDF multipágina, guia ampliado, documentos legais e CI em validação ou desenvolvimento. Não utilizar dados reais nesta etapa.

## Desenvolvimento
Node.js 24 e npm. Execute `npm ci`, `npm test`, `npm run build` e `npm run dev`. Lockfile versionado. Validação local reportada pelo responsável: Node 24.18.0, 8/8 testes, TypeScript e build Vite 7.3.8 aprovados; 0 vulnerabilidades reportadas na instalação. Instalação limpa com `npm ci`, testes e build aprovados em validação local reportada; protótipo aceito pelo responsável. CI e merge ainda pendentes. Consulte CONTEXTO-IA.md para evidências e limitações.

## Referências
- [Notion — fundamentação e continuidade](https://app.notion.com/p/429272055e228136bf73d42bd8525c35)
- [CRONOSSOM v1.0.0](https://github.com/pampadash/gerador-cronogramas-sonoplastia/tree/v1.0.0), commit 699740cc67e02095a9a09cb28f675da478d35f32.
- [Contrato do PDF](docs/modelo-orcamento.md)
- [Continuidade](CONTEXTO-IA.md)

## PDF direto (em validação)
A branch inclui pdfmake e fontes Fontsource. O lockfile já foi versionado; utilize `npm ci` para instalações limpas. Download direto e fallback de impressão disponíveis no histórico; validar PDF real antes de uso. Carlito e Arimo são substitutos métricos, não fontes proprietárias originais.

## Validação de campos
Documentos brasileiros e contatos opcionais são validados localmente quando preenchidos, na nova emissão. O sistema não consulta cadastros nem confirma titularidade ou existência. O lockfile do motor PDF foi registrado em f4f9fc7; npm install não é necessário se as dependências já estiverem atualizadas.

## Concorrência local
O IndexedDB v3 impede sobrescrita por uma aba desatualizada. Em conflito, exporte o estado não salvo e recarregue os dados persistidos; não há mesclagem automática. Feche versões antigas antes de atualizar. Com Vite dev, o teste isolado está em `/tests/browser/storage.html`; utiliza banco aleatório exclusivo, excluído ao final. Não é incluído no build de produção.

## Histórico e lixeira
10 orçamentos ativos, até 10 versões ativas por orçamento. Excluir move à lixeira; restaurar verifica vagas; purga é definitiva. Backups incluem a lixeira. Se um backup exceder os limites ativos, a importação será rejeitada sem substituir dados. Feche abas antigas antes de migrar o banco.

## Documentos legais e homologação
Minutas estáticas em `/termos/`, `/privacidade/` e `/cookies/` (não vigentes). Revisar identificação, contato, hospedagem e LGPD antes do deploy. Roteiro: [docs/homologacao.md](docs/homologacao.md).

## CI
Workflow `.github/workflows/wheekflow-ci.yml`. O job fica bloqueado até `WHEEKFLOW_CI_ENABLED=true` nas variáveis do repositório. Antes de ativar, verificar saldo incluído e orçamento que bloqueie gastos adicionais. Uma execução ignorada não valida o código. Exigir job efetivamente aprovado no SHA do PR antes de merge estável.

## Experiência visual
Abertura e navegação baseadas na linguagem editorial final do CRONOSSOM V11. Movimento por rolagem nativa, sem WebGL/vídeo/novas dependências. Homologação visual em ambos os temas pendente.

A hero animada não depende de tela cheia: a altura útil ajusta a composição, e o modo estático decorre da preferência de movimento reduzido. O usuário pode ativar efeitos apenas na sessão.

## SEO e documentos estáticos
Vite MPA com quatro entradas HTML. Para build de publicação, defina WHEEKFLOW_SITE_ORIGIN com a origem HTTPS confirmada. O sitemap e canonical usam essa origem; sem ela não há URLs inventadas. robots.txt permite rastreamento. Fontes Inter/Anton locais e favicon conforme tema do navegador. As minutas legais permanecem não vigentes até revisão.

As imagens OG clara e escura são PNGs 1200×630, com SVGs de apoio. O tema do navegador determina o favicon; a plataforma de compartilhamento escolhe a imagem OG. Use `npm ci` após esta atualização e confirme que o host serve as quatro entradas HTML diretamente.
