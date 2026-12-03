# Avaliação atual — Eurobase Free (B36)

Operador Giovanni Liber, Polônia; Gravelines, França. Infraestrutura OVHcloud e Scaleway na UE. Arquivos públicos hospedados; conteúdo de orçamentos permanece no navegador. DPA descreve IP, localização derivada, URL, user agent, referenciador e tamanho de resposta em logs. Limpeza elegível após 30 dias, antecipável por volume ou atrasável por falhas; não há garantia de prazo único para cópias externas. Termos seção 8 remete ao DPA, cuja incorporação depende do acordo aceito; não presumir evidência individual. Integração GitHub envolve dados administrativos de repo/deploy nos EUA/global, não dados dos clientes do aplicativo; avaliar separadamente de hospedagem europeia e suporte. Adequação UE conforme Res. ANPD 32/2026 dentro do escopo. Não declarar certificação LGPD. Sem Stripe/upgrade, analytics, funções ou envio remoto de orçamentos pelo app. Conferir configuração de logs/cookies e requests reais após deploy autorizado. Fontes: https://eurobase.dev/legal/privacy ; https://eurobase.dev/legal/dpa ; https://eurobase.dev/legal/terms ; https://eurobase.dev/legal/subprocessors ; https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados .

## Histórico de avaliação (provedores anteriores)

# Avaliação de privacidade — statichost.eu (B29)

03/12/2026. Provedor sueco Variable Object Assignment. Hospeda apenas arquivos públicos; IP para entrega de conteúdo, segundo política sem armazenar dados pessoais de visitantes, tratamento UE/EEE, estatísticas anônimas, logs não pessoais até sete dias conforme FAQ. DPA publicado identifica papéis controlador/operador, IP, Hetzner na Alemanha e BunnyWay na Eslovênia; restringe fluxos fora do EEE nas condições do instrumento. A cláusula 4.1 estabelece vigência na última assinatura, não presumir formalização. Verificar no cadastro. Adequação UE/EEE abrangido: Resolução CD/ANPD 32/2026, art. 33 I LGPD. Não dispensa obrigações de segurança/transparência/base legal e não cobre automaticamente suporte via e-mail/telefone. Não habilitar CDN mundial/analytics adicionais; verificar cookies e headers na publicação. Sem certificação integral.

Fontes: https://www.statichost.eu/privacy/ ; https://www.statichost.eu/faq/ ; https://www.statichost.eu/dpa/ ; https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados .

## Histórico: avaliação Cloudflare (provedor não selecionado)

# Avaliação de privacidade da hospedagem — B27

Data: 03/12/2026. Escopo: Workers Static Assets Free, aplicação local-first sem Worker script, autenticação, API, publicidade, analytics ou dados de orçamentos enviados pela aplicação.

| Fluxo | Dados e finalidade | Avaliação |
| --- | --- | --- |
| Upload de build | HTML/CSS/JS, fontes e imagens públicas | Hospedagem efetiva de conteúdo; não publicar backups, dados reais ou segredos. |
| Acesso HTTPS | IP, navegador, URL/horário e sinais técnicos necessários à entrega/segurança | Possível tratamento pela Cloudflare em sua infraestrutura internacional; registros próprios do provedor não excluídos. |
| Orçamentos/PDF | Perfil, clientes, CPF/CNPJ, preços, logo e documentos | IndexedDB e geração no dispositivo; não há API de envio da aplicação. Exportação e compartilhamento dependem do usuário. |
| Suporte | Dados voluntariamente comunicados por e-mail/telefone | Fluxo distinto, sujeito aos serviços de comunicação e à política de conservação aprovada. |

## Verificação contratual

O DPA público v6.4, efetivo 03/04/2026, integra Self-Serve e prevê deveres de proteção de dados. A documentação LGPD da Cloudflare informa tratamento de metadados nos EUA/Europa; não é uma decisão de adequação da ANPD. A seção 7.3 do DPA prevê conformidade com a lei aplicável quando o Global PRP não é reconhecido. Não identificamos cláusulas brasileiras incorporadas explicitamente ou outro mecanismo brasileiro determinado para este serviço no texto público.

A Resolução ANPD 19/2024 distingue transferência entre agentes (art. 5º) de coleta direta pelo agente no exterior (art. 6º). Esta última não caracteriza transferência, mas continua sujeita à LGPD quando aplicável. O fluxo direto navegador→Cloudflare reduz a exposição, porém não basta para concluir, sem análise dos papéis e operações, que todo tratamento de metadados constitui coleta direta. A ANPD reconhece adequação da UE pela Resolução 32/2026 e informa não ter reconhecido cláusulas-padrão estrangeiras equivalentes. DPF e SCCs europeias não são automaticamente mecanismos brasileiros.

## Medidas e pendências

- Plano Free, ausência de aplicações e subdomínio confirmados nas capturas do titular; nenhum identificador administrativo arquivado.
- Configuração proposta: observability.enabled=false, sem exportação de logs, Worker script, bindings ou analytics. Não afeta registros próprios da infraestrutura.
- A resposta da IA do provedor não é parecer vinculante nem comprovação contratual específica.
- Consulta ao canal de privacidade sobre classificação dos fluxos, mecanismo brasileiro aplicável e retenção de metadados. Não contratar recursos adicionais.
- Após publicação autorizada, conferir cookies, requisições, headers e configuração do serviço. Não inventar duração de logs ou prometer ausência total de registros.
- Minutas ainda não vigentes e gate mantido até decisão fundamentada. Sem certificação LGPD.

## Fontes oficiais consultadas

- https://www.cloudflare.com/cloudflare-customer-dpa/
- https://www.cloudflare.com/trust-hub/brazil-lgpd/
- https://www.cloudflare.com/privacypolicy/
- https://www.cloudflare.com/gdpr/subprocessors/
- https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-19-de-23-de-agosto-de-2024
- https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados
- https://developers.cloudflare.com/workers/observability/logs/workers-logs/
- https://developers.cloudflare.com/workers/wrangler/configuration/
