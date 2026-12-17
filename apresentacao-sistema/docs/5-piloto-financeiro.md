# Piloto: módulo Financeiro – dimensionamento

Levantado em 17/12/2026, só por leitura dos fontes (`C:\Fontes\success\TRUNK`). Conferir nas telas ao escrever.

## Tamanho real
- **96 parâmetros** nas abas "Financeiro 1/3, 2/3 e 3/3" dos Parâmetros do Sistema: 44 + 35 + 17 (`Utilit\ParamSis.prg:67` em diante).
- O código do módulo também consulta parâmetros de outras abas. Só entram quando afetarem o Financeiro.

| Grupo (menu `Finance\MnuFin.prg`) | O que tem |
|---|---|
| **Contas correntes** | Plano de contas, centro de custo, histórico padrão, contas contábeis, movimento diário, **desmembramento** |
| Contas a receber | Títulos, cheques, duplicata, promissória, carnê, boleto, cobrança, baixas, consolidação, estorno |
| Contas a pagar | Títulos, cheques, baixas, estorno |
| Bancos | Cadastro, conciliação por extrato (OFX) |
| Relatórios | Balancete, centro de custo, a pagar, a receber, comissões, resumos, espelho do caixa |

## Amostra técnica sugerida: Contas correntes
É a base do módulo, inclui o exemplo do desmembramento e tem cadastro, rotina e relatório.
1. Visão do grupo e ordem de preenchimento.
2. Cadastros: plano de contas, centro de custo, histórico padrão.
3. Movimento diário: campos, origem automática x manual, exclusão.
4. Desmembramento: troca conta e centro de custo de lançamentos já feitos (`Finance\Da0042.prg`).
   O próprio sistema avisa "Processo crítico" antes de efetivar; investigar se dá para desfazer.
5. 5 a 8 parâmetros ligados ao assunto, com o impacto de cada opção. Ex.: [266], nível de segurança para excluir
   lançamentos (já estudado no projeto de testes).
