# Anexo interno: comprovação da amostra de contas correntes

**Uso interno. Não entregar a parceiros nem a clientes.** Fontes em `C:\Fontes\success\TRUNK`, revisão 8598, lidos em
17/12/2026 (somente leitura). Nada foi testado com o sistema aberto.

## Onde cada regra está
| Regra do guia | Fonte |
|---|---|
| Saldo não atualiza no lançamento; pergunta ao abrir | `Finance\Da0008.prg:16-20` |
| Grupo precisa existir e não estar bloqueado | `Finance\Da0008.prg:146-152` |
| Exclusão de conta: parâmetros, filhas, histórico, saldo | `Finance\Da0008.prg:244-280`, `:400` |
| Rateio só na versão Office | `Finance\Da0008.prg:115` |
| Conta/centro bloqueado só avisa | `Lib\Rotinas.prg:387-388`, `:411-412` |
| Histórico padrão preenche o lançamento | `Lib\Funcoes.prg:6111` |
| Totais e linhas seguem a permissão do usuário | `Finance\Da0009.prg:152-157` |
| Dia de trabalho; exclusão de automático [266] | `Finance\Da0009.prg:314-323` |
| Centro de custo obrigatório [257] | `Finance\Da0009.prg:375-377` |
| Sinal contrário [305] | `Finance\Da0009.prg:417-418` |
| Recibo [216] | `Finance\Da0009.prg:397`, `Finance\Dabx11.prg:1260` |
| Desmembramento: o que grava | `Finance\Da0042.prg:363-420` |
| Validação [399]: histórico e exportação | `Lib\Funcoes.prg:8644-8676`, `Finance\Du0009.prg:388-415` |
| Contas padrão obrigatórias e com 6 dígitos | `Utilit\ParamSis.prg:205-222`, `:811-825` |
| Alerta de [93] abaixo de 12 meses | `Utilit\ParamSis.prg:625-626` |
| Limpeza na virada mensal [93] | `Basico\Du0004.prg:114`, `:240` |
| Cálculo e centro de custo vazio | `Finance\Du0001.prg:244-268` |
| Relatórios recalculam um mês | `Finance\Dl0004.prg:39`, `Finance\Dr0012.prg:56`, `Finance\Dr0028.prg:46` |

## A confirmar com o sistema aberto
1. Usar conta bloqueada em um lançamento: avisa e grava mesmo assim?
2. Saldo anterior depois da limpeza do parâmetro 93: continua certo?

## Achados para o desenvolvedor (pela leitura do código; falta reproduzir)
1. **Desmembramento não registra a troca de sinal no log.** A tela diz que todas as modificações são registradas, mas a
   comparação usa o sinal atual (posição 09), e não o novo (posição 16). `Finance\Da0042.prg:378`
2. **Log do desmembramento com a conta da linha errada.** O cabeçalho usa a linha selecionada na tela, e não a que está
   sendo gravada. `Finance\Da0042.prg:375`
3. **Trocar o sinal de um lançamento de baixa pode não atualizar a baixa.** O sistema procura em pagar ou receber já pelo
   sinal novo. `Finance\Da0042.prg:384-397`
4. **Estornar a seleção pode trazer a descrição de outro lançamento**, pois procura só pelo número do documento.
   `Finance\Da0042.prg`, rotina de estorno da seleção
5. **Conta "Depósito Cheque" [242] pode ficar vazia.** A validação do campo confere o [18]. `Utilit\ParamSis.prg:220`
6. **"Txa operação" [457] não passa pela conferência de 6 dígitos** feita nas outras contas. `Utilit\ParamSis.prg:811-825`
