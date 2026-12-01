# Contrato do documento oficial

Referência fornecida pelo responsável em 01/12/2026, substitui o modelo inicial. DOCX SHA-256 fde11bdca37f8cd1fcbd2357a4921c476cb94bdf1f7e8651ba26c945865ac3be; PDF SHA-256 6dcb8a76e7024f7bce138904a93e9099b55d2fb1f4f8e2d479e5dc248b29ad72. Originais mantidos na conversa, fora do Git para evitar incluir metadados pessoais. PDF é referência visual, DOCX é referência estrutural. Não converter Word arbitrário em runtime.

## Layout
A4 retrato; margens laterais 51 pt e verticais 46,75 pt; rodapé 36 pt da borda inferior. Título Calibri 27 pt, ORÇAMENTO e Revisão em negrito, Nº e valores normais; seções Calibri Bold 12 pt, corpo Arial 9 pt, rodapé Arial 8,25 pt. Texto #25282A; separador azul #4F81BD; cabeçalhos #E9ECEB, alternadas #F6F7F7, total #DDE3E1. Colunas partes 246,6/246,6 pt; itens 198,45/42,5/39,7/104,9/107,7 pt; resumo 331,65/161,55 pt. Preservar pesos, itálicos, alinhamento e hierarquia; licença de Arial/Calibri e fidelidade ainda a resolver (não distribuir fontes proprietárias sem licença).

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
- Itens: {produto.servico}, {descricao.especificacoes}, {un.}, {qtd.}, {0,00} (valor unitário/total por posição); repetir linhas conforme quantidade de itens, numeração automática.
- Resumo: {descricao} e {0,00} resolvidos por contexto de subtotal, acréscimos/reajustes, taxas/despesas, descontos, total. Subtotal em itálico; total em negrito. Omitir ajustes vazios/zero quando não houver motivo para exibir.
- Condições: {forma.entrada.parcelas.vencimentos}, {prazo.marcoInicial.formato.meioEntrega}, {materiais.Incluidos.formatos.quantidadeRevisoes}, {limitesEscopo.condicoesAdicionais.despesasNaoIncluidas.seAplicavel}; rótulos em negrito e conteúdo regular.
- Rodapé: {nomeProfissional}, {contato}, {identificacao}; centralizado, sem separadores órfãos.
- Texto fixo: Este orçamento apresenta as condições comerciais propostas para o escopo descrito. Alterações de escopo, prazo ou condições poderão exigir novo orçamento, mediante acordo entre as partes.

Removido em relação ao modelo anterior: campo site de ambas as partes, título isolado substituído por identificação/revisão no título e logotipo fixo substituído por marcador. Não restaurar campos removidos no PDF. Marcadores não são caminhos literais nem comandos. Nenhum marcador residual no PDF. Não expor memória interna de cálculo. Snapshot de emissão, nome de arquivo pelo identificador sanitizado.

## Repetição e paginação (D12)
Permitir adição e remoção de itens, acréscimos, taxas, descontos, parcelas, entregáveis e outros grupos pertinentes. Sem limite artificial de página; repetir cabeçalhos de tabelas em continuação, manter resumo junto quando couber, rodapé consistente e evitar corte/sobreposição. Testar com/sem logo, PF/PJ, campos vazios, zero/um/muitos opcionais, remoção, descrições longas, multipágina, fontes, valores e totais.
