# Contrato do documento oficial — V2

Referência V2 fornecida pelo responsável em 01/12/2026, substitui a V1 em novas emissões. DOCX `wheekflow-modelo-orcamento-personalizado-v2.docx` SHA-256 38a924cc0c4ffc2d3e063d38fcc9f39205fd51e3fbca9f9661d5c08af181afd1; PDF `wheekflow-modelo-orcamento-personalizado-v2.pdf` SHA-256 a1cf801a3819b6f7365984e2d44e0e150bb5d89151e26a054a3b2c3472f82ec4. Originais mantidos na conversa, fora do Git para evitar incluir metadados pessoais. PDF é referência visual, DOCX é referência estrutural. Não converter Word arbitrário em runtime.

## Layout
A4 retrato; margens laterais 51 pt e verticais 46,75 pt; rodapé 36 pt da borda inferior. Título em duas linhas: ORÇAMENTO Calibri Bold 27 pt, Nº Calibri Bold 18 pt, identificador Calibri 14,25 pt; Revisão Calibri Bold 27 pt e número Calibri 21,75 pt na linha seguinte; sem marcador • entre título e revisão; seções Calibri Bold 12 pt, corpo Arial 9 pt, rodapé Arial 8,25 pt. Texto preto #000000, rodapé #25282A; separador azul #4F81BD; cabeçalhos #E9ECEB, alternadas #F6F7F7, total #DDE3E1. Colunas partes 246,6/246,6 pt; itens 198,45/62,35/104,9/109,2 pt (quatro colunas; tabela recuada cerca de 9 pt dos lados; quantidade e valor unitário centralizados, total à direita); resumo 331,65/161,55 pt. Preservar pesos, itálicos, alinhamento e hierarquia; licença de Arial/Calibri e fidelidade ainda a resolver (não distribuir fontes proprietárias sem licença).

## Marcadores e mapeamento
- {{prestador.imagemLogo}}: imagem local opcional; PNG preferido, JPEG candidato; preservar proporção, sem lacuna se ausente.
- {{orcamento.id}}, {{orcamento.id.revisao}}, {{orcamento.dataEmissao}}, {{orcamento.dataValidade}}: identificação, revisão, emissão, validade.
- {{prestador.nome.razaoSocial}}, {{cliente.nome.razaoSocial}}: nome ou razão social conforme PF/PJ.
- {{prestador.nomeProfissional.fantasia}}, {{cliente.nomeFantasia.responsavel}}: nome profissional/fantasia/responsável, itálico; omitir se ausente.
- {{prestador.cpf.cnpj}}, {{cliente.cpf.cnpj}}: documento opcional; rótulo em negrito adaptado à pessoa.
- {{prestador.email}}, {{prestador.telefone.whatsapp}}, {{cliente.email}}, {{cliente.telefone.whatsapp}}: contatos opcionais, juntar apenas preenchidos.
- {{prestador.endereco.numero.complemento.bairro}}, {{cliente.endereco.numero.complemento.bairro}}: endereço composto opcional.
- {{prestador.cep}}, {{prestador.cidade.uf}}, {{prestador.pais}}, equivalentes cliente: composição sem separadores órfãos.
- {{titulo.projeto}} e {{categoria.tipoServico}}: título e categoria em negrito, separador apenas quando ambos presentes.
- {{descricaoGeral.trabalho.finalidade.limitesEscopo}}: descrição geral e escopo.
- Itens: {produto.servico}, {descricao.especificacoes}, {quantidade}, {0,00} (valor unitário/total por posição); repetir linhas conforme quantidade de itens, numeração automática e nome/descrição regulares, sem negrito. Não há campo de unidade na V2.
- Resumo: {descricao} e {0,00} resolvidos por contexto de subtotal, acréscimos/reajustes, taxas/despesas, descontos, total. Subtotal em itálico; total em negrito. Omitir ajustes vazios/zero quando não houver motivo para exibir.
- Condições: {forma.entrada.parcelas.vencimentos}, {prazo.marcoInicial.formato.meioEntrega}, {materiais.Incluidos.formatos.quantidadeRevisoes}, {limitesEscopo.condicoesAdicionais.despesasNaoIncluidas.seAplicavel}; rótulos em negrito e conteúdo regular.
- Rodapé: {nomeProfissional}, {contato}, {identificacao}; centralizado, sem separadores órfãos.
- Texto fixo em itálico: Este orçamento apresenta as condições comerciais propostas para o escopo descrito. Alterações de escopo, prazo ou condições poderão exigir novo orçamento, mediante acordo entre as partes.

Removido em relação ao modelo anterior: campo site de ambas as partes, título isolado substituído por identificação/revisão no título e logotipo fixo substituído por marcador. Não restaurar campos removidos no PDF. Marcadores não são caminhos literais nem comandos. Nenhum marcador residual no PDF. Não expor memória interna de cálculo. Snapshot de emissão, nome de arquivo pelo identificador sanitizado.

## Repetição e paginação (D12)
Permitir adição e remoção de itens, acréscimos, taxas, descontos, parcelas, entregáveis e outros grupos pertinentes. Sem limite artificial de página; repetir cabeçalhos de tabelas em continuação, manter resumo junto quando couber, rodapé consistente e evitar corte/sobreposição. Testar com/sem logo, PF/PJ, campos vazios, zero/um/muitos opcionais, remoção, descrições longas, multipágina, fontes, valores e totais.

## Compatibilidade documental
Novas emissões usam documentVersion:2. Snapshots existentes com documentVersion:1 permanecem com a renderização histórica e unidade legada. Rascunhos/modelos antigos podem manter a propriedade unit opcional, ignorada na interface e na saída V2; não destruir informações armazenadas. A prévia segue a estrutura V2, mas impressão multipágina, rodapé e fidelidade ainda precisam de validação. Não distribuir fontes proprietárias. O motor matemático permanece inalterado.

## Ajuste de cabeçalho V2 — D14
Por solicitação do responsável, logo opcional à esquerda do conjunto ORÇAMENTO/identificador e Revisão, alinhada à altura das duas linhas; proporção preservada, sem deformação. A linha azul ocupa a largura do cabeçalho sob o conjunto; datas abaixo. Sem logo, título ocupa toda a largura. Não alterar os demais campos da V2. Área nominal quadrada de 63,48 pt derivada da altura tipográfica (27 pt × 1,12 × 2 + 3 pt), com contenção para logos não quadradas. Validar em prévia e impressão.

## Motor de download direto (B09)
Implementação candidata pdfmake 0.3.15, tabelas com headerRows e linhas quebráveis, rodapé repetido, arquivo pelo identificador. Carlito e Arimo (Fontsource/OFL-1.1) como substitutos métricos de Calibri e Arial; carregar recursos empacotados na mesma origem, não transmitir dados a terceiros. Homologar renderização, fontes, acentos, símbolos, páginas longas, logo e comparação V2 antes de publicar. Referências: https://pdfmake.github.io/docs/document-definition-object/tables/ ; https://fontsource.org/fonts/carlito/about ; https://fontsource.org/fonts/arimo/about .

## D15 — Formatação de dados pessoais
CPF xxx.xxx.xxx-xx, CNPJ xx.xxx.xxx/xxxx-xx (aceita alfanumérico na base), CEP xxxxx-xxx e celular brasileiro +55 (xx) 9 xxxx-xxxx. Campos opcionais; DDD e últimos 8 algarismos separados, sem prefixos no editor. Nome profissional/fantasia opcional. Localidade atual manual e independente dos demais campos. Sem consulta cadastral. Registros legados permanecem legíveis; novas emissões e revisões validam os campos.

## D16 — Correção de campos
Número de endereço opcional, conforme D17: dígitos, dígitos com uma letra final ou S/N; e-mail PF ocupa duas colunas no editor, PJ mantém uma. DDD deve constar na lista de 67 códigos brasileiros em uso; validação local, sem inferir localidade. Dados históricos não são alterados; novas emissões/revisões exigem correção de preenchimento inválido.

## D17 — Correção do número de endereço
Usuário explicitamente solicita aceitar S/N e 12A. Permitir vazio, números inteiros como 0012, sufixo de uma letra ASCII (12A) e S/N. Normalizar letras para maiúsculas; permitir S e S/ durante digitação, não na emissão. Rejeitar texto arbitrário. Teclado de texto no campo; preservar histórico e backup. Demais validações D16 inalteradas.
