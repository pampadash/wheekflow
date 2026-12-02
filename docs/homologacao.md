# Homologação antes da publicação

Status em 02/12/2026: 39 testes e build do head 43e5f89 aprovados pelo responsável; B13 (49 testes) e migração v3 ainda sem evidência de execução. Não confundir inspeção com execução.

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
