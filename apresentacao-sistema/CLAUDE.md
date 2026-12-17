# Apresentação do sistema Success – instruções para o Claude

Projeto **separado** da automação de testes (`C:\empresas\automacao-testes`). Aqui se cria a documentação de
**apresentação do sistema Success ERP**: um documento técnico (parceiros e novos funcionários) e um comercial (clientes). Ao começar, leia também o `ANDAMENTO.md`.

## Como trabalhar
- Responder **em português, linguagem simples**. O usuário é analista de testes, não desenvolvedor nem designer.
- Trabalho **colaborativo**: definir e aprovar o padrão antes de produzir; mostrar uma amostra antes de fazer tudo.
- Dados pessoais do usuário são privados (nada em serviços externos).

## Regras de conteúdo
- **Nada inventado.** Todo número, recurso ou cliente citado precisa de origem: `docs\3-conteudo-do-sistema.md`.
  Item marcado "a confirmar" não entra na versão final sem confirmação da empresa.
- **O site não prova que o recurso está atual.** Há textos antigos nele; conferir antes de usar.
- **Telas só com dados fictícios.** Nunca mostrar nome, CPF/CNPJ, telefone ou valores de cliente real.
- **Cliente citado ou logo de cliente** só com autorização da empresa.
- Não publicar nem enviar a apresentação para fora sem o usuário pedir.

## Regras que valem também aqui (vindas do projeto de testes)
- Capturar telas só na base `C:\Empresas\cooperdes`; nunca em base de cliente. Confirmar antes de usar a tela do PC.
- Não alterar parâmetros do sistema para tirar print. SVN e fontes: somente leitura.
- Senhas nunca em arquivos.

## Onde está cada coisa
| O quê | Onde |
|---|---|
| Situação, decisões e perguntas em aberto | `ANDAMENTO.md` |
| Como o mercado apresenta sistemas hoje | `docs\1-pesquisa-de-mercado.md` |
| Cores, logos, fontes, uso de imagens | `docs\2-identidade-visual.md` |
| O que o sistema faz e o que falta confirmar | `docs\3-conteudo-do-sistema.md` |
| Estrutura e regras dos dois documentos (proposta) | `docs\4-padrao-da-apresentacao.md` |
| Tamanho e recorte do piloto (Financeiro) | `docs\5-piloto-financeiro.md` |
| Logos para usar / imagens só para consulta | `marca\logos\` / `marca\referencia\` |
| Textos copiados do site em 17/12/2026 | `fontes\` |
| Funcionamento técnico do sistema (consulta) | `C:\empresas\automacao-testes\ENTENDIMENTO-SISTEMA.md` |
