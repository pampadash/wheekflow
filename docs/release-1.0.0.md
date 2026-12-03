# WHEEKFLOW 1.0.0 — notas candidatas

Preparadas em 03/12/2026. Não representam uma release ou tag publicada.

## Entrega inicial

- Precificação por hora, complexidade, urgência e extras; valores monetários exatos.
- Orçamentos PF/PJ, itens, condições, ajustes, prévia comercial e PDF A4 direto, com logo opcional.
- Histórico de até dez orçamentos ativos e dez versões ativas por orçamento, revisões, modelos e lixeira.
- Armazenamento local IndexedDB v3, backup JSON validado e proteção contra gravações concorrentes.
- Experiência editorial responsiva, temas, hero, morph e rolagem suave opcional; suporte a movimento reduzido.
- Documentos legais, SEO, assets locais, licença proprietária e hospedagem estática.

## Limitações conhecidas

Sem backend, conta, PWA, sincronização entre dispositivos ou garantia de uso offline. Backup JSON não criptografado. Não é ferramenta fiscal nem consulta cadastral externa. Acessibilidade não certificada. PDF carregado sob demanda. Avisos de terceiros distribuídos no build.

## Aprovação de publicação

Condições gerais aprovadas em 03/12/2026. Hospedagem Eurobase Free, projeto em Gravelines, origem https://wheekflow.eurobase.dev; documentos candidatos revisados com vigência na primeira publicação oficial autorizada. Revisão do responsável e CI final pendentes. Candidato deve passar CI no SHA exato; merge, tag anotada v1.0.0, release e deploy dependem de autorização específica. Não publicar minutas. Repositório continuará privado até depois de deploy homologado e revisão de exposição.

## B29 — Migração planejada para statichost.eu (03/12/2026)
Responsável autorizou mudança de hospedagem sem deploy e confirmou Deploybase ocupado pelo CRONOSSOM. statichost.eu Hobby selecionado condicionalmente a custo zero; um site, 10 GB de tráfego, 100 minutos de build, HTTPS, CDN europeia, sem cartão. FAQ informa ausência de bloqueio automático de excedentes; pricing oferece limite mediante contato com suporte. Não aceitar cobrança ou upgrade. Política oficial declara IP processado para entrega, sem armazenamento pessoal de visitas, UE/EEE, estatísticas anônimas; FAQ declara logs não pessoais até 7 dias. DPA público identifica Hetzner (Alemanha) e BunnyWay (Eslovênia), cláusula 4.1 prevê vigência na última assinatura; não declarar assinado ou automaticamente incorporado. Res. ANPD 32/2026 adequação UE/EEE abrangido, não certifica conformidade integral nem fluxos de suporte. Verificar condições no cadastro, possibilidade de DPA eletrônico e controle de custo; não criar site/upload ainda. Origem pretendida https://wheekflow.statichost.eu depende de disponibilidade; não usar como definitiva até confirmação. CI usa vars.WHEEKFLOW_SITE_ORIGIN, vazia até titular configurar; gate release exige origem HTTPS statichost.eu e minutas finalizadas. _headers global * conforme documentação; cache de assets com hash preservado; checker/teste adaptados a host estático. Wrangler antigo preservado sem uso, não executar. Minutas atualizadas, não vigentes. Upload futuro exclusivamente conteúdo de dist na raiz do ZIP, sem Git, credenciais ou automação de deploy. Sem mudança no motor, UI, dados, dependências ou versão. CI anterior 47177029287 success; nova CI necessária, 68 testes esperados. Sem merge/tag/release/deploy/visibilidade.

## B36 — Destino atual
B36 — Eurobase Free (03/12/2026): projeto criado em Gravelines, origem https://wheekflow.eurobase.dev, formulário de primeiro deploy com repo pampadash/wheekflow, main, raiz /, detecção alta. DATABASE_URL é exemplo, nenhuma variável secreta. Configuração Wrangler somente assets, build.command com origem fixa e check:release; CI sem deploy. Minutas revistas para o provedor atual, com vigência vinculada à publicação oficial autorizada da 1.0.0, sem declarar publicação ou aceite individual do DPA. A CI B32 47188646834 foi success; candidato B36 requer nova CI. Não integrar, taguear ou publicar sem revisão e autorização específica; verificar headers, rotas, 404, cookies, logs, quota e tráfego na homologação. Nenhuma alteração de motor, PDF, dados ou dependências.
