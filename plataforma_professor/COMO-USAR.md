# Como usar a plataforma — Guia do Professor

Guia prático para **lançar conteúdo** no site: materiais, atividades, provas, datas e avisos.

> Quer entender como o código funciona ou mudar o visual? Veja o [`README.md`](README.md). Este guia é só para o uso do dia a dia.

---

## Sumário

- [O básico: onde tudo é lançado](#o-básico-onde-tudo-é-lançado)
- [Antes de começar: as 5 regras](#antes-de-começar-as-5-regras)
- [Lançamentos](#lançamentos)
  - [1. Publicar um material (slides, PDF, vídeo, link)](#1-publicar-um-material-slides-pdf-vídeo-link)
  - [2. Publicar um arquivo do próprio site (dataset, código)](#2-publicar-um-arquivo-do-próprio-site-dataset-código)
  - [3. Criar um módulo novo](#3-criar-um-módulo-novo)
  - [4. Deixar um módulo pronto para liberar depois](#4-deixar-um-módulo-pronto-para-liberar-depois)
  - [5. Lançar uma atividade com prazo](#5-lançar-uma-atividade-com-prazo)
  - [6. Marcar uma prova ou data importante](#6-marcar-uma-prova-ou-data-importante)
  - [7. Marcar um feriado ou dia sem aula para todos](#7-marcar-um-feriado-ou-dia-sem-aula-para-todos)
  - [8. Publicar um aviso](#8-publicar-um-aviso)
  - [9. Criar um núcleo novo](#9-criar-um-núcleo-novo)
  - [10. Preencher turma, horário e local de um núcleo](#10-preencher-turma-horário-e-local-de-um-núcleo)
- [Corrigir, adiar ou apagar um lançamento](#corrigir-adiar-ou-apagar-um-lançamento)
- [Colocar no ar (publicar no GitHub)](#colocar-no-ar-publicar-no-github)
- [Links prontos para mandar para a turma](#links-prontos-para-mandar-para-a-turma)
- [Rotina sugerida](#rotina-sugerida)
- [Deu errado? Checklist rápido](#deu-errado-checklist-rápido)

---

## O básico: onde tudo é lançado

Todo lançamento é feito em **um único arquivo**:

```
js/dados.js
```

Abra esse arquivo em qualquer editor de texto. O **VS Code** é o recomendado, porque mostra os erros em vermelho. Também dá para editar direto no site do GitHub ([veja aqui](#colocar-no-ar-publicar-no-github)).

Dentro dele, cada núcleo é um bloco parecido com este:

```js
{
  id: "nf1",
  nome: "Utilização de Linguagem para Análise de Dados",
  sigla: "NF1",
  ...
  modulos: [ ... ],      ← materiais (slides, PDFs, datasets...)
  atividades: [ ... ],   ← atividades com prazo de entrega
  eventos: [ ... ],      ← provas e datas importantes
  avisos: [ ... ],       ← avisos para a turma
},
```

**Para lançar algo, você encontra o núcleo certo e cola o item dentro da lista certa.** Só isso.

Os núcleos cadastrados hoje:

| Sigla | `id` (para encontrar no arquivo) | Nome |
|---|---|---|
| NF1 | `nf1` | Utilização de Linguagem para Análise de Dados |
| NF3 | `nf3-consultas` | Criação e Estruturação de Banco de Dados por Meio de Consultas |
| NF3 | `nf3-desnormalizacao` | Desnormalização do Banco de Dados Utilizando Dataset |

> **Dica:** use **Ctrl + F** e busque pelo `id` (ex.: `nf3-consultas`) para ir direto ao núcleo.

---

## Antes de começar: as 5 regras

Quase todo problema vem de uma destas. Vale a pena decorar:

1. **Datas** sempre como `"AAAA-MM-DD"`, com zeros: `"2026-03-05"` ✅ — `"5/3/2026"` ❌ — `"2026-3-5"` ❌
2. **Horas** sempre como `"HH:MM"`: `"19:00"` ✅ — `"19h"` ❌
3. **Todo texto entre aspas:** `titulo: "Aula 2"` ✅ — `titulo: Aula 2` ❌
4. **Vírgula depois de cada item.** Entre um `{ }` e outro sempre vai vírgula:
   ```js
   atividades: [
     { titulo: "Atividade 1", ... },   ← vírgula
     { titulo: "Atividade 2", ... },   ← vírgula (no último também pode)
   ],
   ```
5. **Se o texto tiver aspas**, troque as de fora por aspas simples: `titulo: 'Leitura do texto "Big Data"'`

Linhas que começam com `//` são **comentários**: o site ignora. Você pode usá-las para deixar lembretes.

---

## Lançamentos

> Em todos os exemplos abaixo, **copie o bloco**, cole no lugar indicado e troque os textos.

### 1. Publicar um material (slides, PDF, vídeo, link)

**Onde:** dentro de `materiais: [ ]` de um módulo, no núcleo desejado.

```js
{
  tipo: "slides",
  titulo: "Slides — Aula 2",
  descricao: "Tipos de dados e variáveis.",
  url: "https://docs.google.com/presentation/d/...",
  adicionado: "2026-12-01",
},
```

| Campo | O que colocar |
|---|---|
| `tipo` | `slides`, `pdf`, `video`, `link`, `codigo`, `manual` ou `dataset` (muda o ícone) |
| `titulo` | Nome que o aluno vê |
| `descricao` | Opcional. Frase curta embaixo do título |
| `url` | O link. Se deixar `""`, o material aparece apagado como **"Em breve"** |
| `adicionado` | Opcional. Data de hoje: mostra o selo verde **NOVO** por 7 dias |

**⚠️ Links do Google Drive / Slides / Docs:** antes de colar, clique em **Compartilhar → Acesso geral → "Qualquer pessoa com o link" → Leitor**. Sem isso, o aluno verá "Você precisa de permissão".

**Truque para preparar a aula:** lance o material com `url: ""` antes da aula. Ele aparece como "Em breve". Depois é só colar o link.

---

### 2. Publicar um arquivo do próprio site (dataset, código)

Para arquivos que ficam **dentro do projeto**, como os CSVs da pasta `DataSet`:

1. Coloque o arquivo na pasta `DataSet/` (ex.: `DataSet/CSV/vendas.csv`).
2. Lance o material com o **caminho a partir da pasta principal**, sem `http`:

```js
{
  tipo: "dataset",
  titulo: "vendas.csv",
  descricao: "Base de vendas usada no exercício 3.",
  url: "DataSet/CSV/vendas.csv",
},
```

Com `tipo: "dataset"` e um caminho interno, o clique **baixa** o arquivo direto.

> Evite espaços e acentos no nome dos arquivos novos (`tabela-itens.csv` em vez de `tabela de itens.csv`). Funciona dos dois jeitos, mas sem espaços é mais seguro em links.

---

### 3. Criar um módulo novo

Módulos são os **blocos** da aba Conteúdo (ex.: "Módulo 2 — Pandas"), que agrupam materiais.

**Onde:** dentro de `modulos: [ ]` do núcleo. Eles aparecem **na ordem em que estão no arquivo**.

```js
{
  titulo: "Módulo 2 — Manipulando dados com Pandas",
  descricao: "Filtros, agrupamentos e limpeza de dados.",
  materiais: [
    { tipo: "slides", titulo: "Slides — Aula 3", descricao: "", url: "https://..." },
    { tipo: "pdf",    titulo: "Lista de exercícios", descricao: "", url: "https://..." },
  ],
},
```

Nos núcleos NF3, que ainda estão vazios, você vai encontrar assim:

```js
modulos: [
  // { titulo: "Módulo 1 — ...", descricao: "", materiais: [ ... ] },
],
```

Apague a linha com `//` e cole o módulo no lugar.

---

### 4. Deixar um módulo pronto para liberar depois

Adicione `liberarEm` ao módulo. Até essa data, o aluno vê só o título com um cadeado 🔒 e "Disponível a partir de...". No dia, ele abre **sozinho**, sem você precisar fazer nada.

```js
{
  titulo: "Módulo 3 — Visualização de dados",
  descricao: "",
  liberarEm: "2026-12-15",
  materiais: [ ... ],
},
```

> ⚠️ **Não use isso para esconder gabarito ou prova.** O módulo fica oculto na página, mas quem souber abrir o código-fonte do site consegue ver os links. Para conteúdo sigiloso, só lance no dia.

---

### 5. Lançar uma atividade com prazo

**Onde:** dentro de `atividades: [ ]` do núcleo.

```js
{
  titulo: "Atividade 1 — Explorando um CSV",
  tipo: "atividade",
  descricao: "Carregue o arquivo no JupyterLab e responda às perguntas.",
  entrega: "2026-12-12",
  hora: "23:59",
  urlEnunciado: "https://docs.google.com/document/d/...",
  urlEntrega: "https://forms.gle/...",
},
```

| Campo | O que colocar |
|---|---|
| `tipo` | `atividade`, `trabalho` ou `prova` |
| `entrega` | Data limite |
| `hora` | Opcional. Sem hora, o prazo vai até **23:59** do dia |
| `urlEnunciado` | Link do enunciado. Vira o botão **📄 Ver enunciado** |
| `urlEntrega` | Onde o aluno entrega (Google Forms, Classroom, Drive, e-mail). Vira o botão **📤 Entregar** |

**O que acontece sozinho:**
- A atividade entra **automaticamente no calendário** e em "Próximas datas". Não precisa lançar de novo em eventos.
- O status muda sozinho: **verde** (aberta) → **amarelo** (faltam 3 dias ou menos) → **cinza** (encerrada).
- Depois do prazo, o botão **Entregar some** e a atividade vai para "Atividades encerradas".
- O cartão do núcleo na página inicial mostra quantas atividades estão abertas.

**Sugestão para receber entregas:** crie um Google Forms com uma pergunta de "Upload de arquivo" e cole o link em `urlEntrega`. As respostas vão para o seu Drive organizadas por aluno.

Para entrega por e-mail: `urlEntrega: "mailto:seu-email@exemplo.com?subject=Atividade 1 - NF1"`

---

### 6. Marcar uma prova ou data importante

**Onde:** dentro de `eventos: [ ]` do núcleo.

```js
{ data: "2026-12-11", hora: "19:00", titulo: "Prova 1", tipo: "prova", descricao: "Conteúdo dos módulos 1 e 2." },
```

| `tipo` | Aparece como |
|---|---|
| `prova` | 🧪 Prova |
| `aula` | 🎓 Aula especial (aula no laboratório, palestra, visita...) |
| `feriado` | 🏖️ Sem aula |
| `evento` | 📌 Evento (qualquer outra coisa) |

`hora` e `descricao` são opcionais. A data aparece no calendário com a cor do núcleo, e o aluno pode clicar em **+ Agenda** para salvar no Google Agenda dele.

> **Prova: `atividades` ou `eventos`?** Se a prova tem **enunciado/entrega online**, lance em `atividades` com `tipo: "prova"`. Se é prova **presencial**, lance em `eventos`. Não lance nos dois, ou ela aparece duplicada no calendário.

---

### 7. Marcar um feriado ou dia sem aula para todos

Para datas que valem para **todos os núcleos**, use `eventosGerais`, logo no começo do arquivo:

```js
eventosGerais: [
  { data: "2026-12-25", titulo: "Natal — sem aula", tipo: "feriado" },
  { data: "2027-01-01", titulo: "Ano Novo — sem aula", tipo: "feriado" },
],
```

Se for **sem aula em um núcleo só**, lance em `eventos` daquele núcleo, com `tipo: "feriado"`.

---

### 8. Publicar um aviso

**Aviso de um núcleo:** dentro de `avisos: [ ]` do núcleo.
**Aviso para todos:** dentro de `avisosGerais: [ ]`, no começo do arquivo.

```js
{
  data: "2026-12-01",
  titulo: "Aula de hoje no Laboratório 2",
  texto: "Hoje a aula será no laboratório 2.\nTragam o pendrive com os arquivos.",
},
```

- `\n` dentro do texto **quebra a linha**.
- Os avisos aparecem do mais novo para o mais antigo. A página inicial mostra os **4 mais recentes** de todos os núcleos, e a aba **Avisos** de cada núcleo mostra todos os dele.
- Avisos antigos podem ser apagados quando não fizerem mais sentido.

---

### 9. Criar um núcleo novo

1. No **final** do `dados.js` existe um bloco **"Novo núcleo"** nos modelos comentados. Copie-o.
2. Cole dentro da lista `cursos: [ ]`, **depois do último núcleo** (antes do `],` que fecha a lista).
3. Troque os campos:

```js
{
  id: "nf4",
  nome: "Nome do núcleo",
  sigla: "NF4",
  descricao: "",
  turma: "",
  horario: "",
  local: "",
  modulos: [],
  atividades: [],
  eventos: [],
  avisos: [],
},
```

**Sobre o `id`:** é o "endereço" do núcleo (`curso.html?id=nf4`). Use só **letras minúsculas, números e hífen**, sem espaços nem acentos, e **nunca repita** um `id`. Depois que mandar o link para a turma, **evite mudar o `id`**, porque o link antigo para de funcionar.

**Cor:** não precisa definir. O site escolhe sozinho pela ordem: 1º ciano, 2º roxo, 3º azul, 4º verde, 5º rosa, 6º amarelo, 7º laranja. Para fixar uma cor, adicione por exemplo `cor: "#3ecd5e",`.

O núcleo novo aparece **automaticamente** na página inicial, no calendário e no filtro de núcleos. Não é preciso criar nenhuma página.

---

### 10. Preencher turma, horário e local de um núcleo

São campos do próprio núcleo. O que estiver preenchido aparece no cartão da página inicial e no topo da página do núcleo:

```js
descricao: "Fundamentos de Python aplicados à análise de dados.",
turma: "Turma A — 2026/2",
horario: "Terças, 19h às 22h",
local: "Laboratório 3",
```

---

## Corrigir, adiar ou apagar um lançamento

| Quero... | Faça |
|---|---|
| **Adiar um prazo** | Troque a data em `entrega` (atividade) ou `data` (evento). O status e o calendário se ajustam sozinhos. Vale lançar um aviso avisando a turma. |
| **Corrigir um link** | Troque o `url`. |
| **Tirar um material do ar** | Apague o bloco `{ ... },` dele. Ou, para guardar para depois, coloque `//` no começo de cada linha. |
| **Esconder um módulo inteiro por um tempo** | Coloque um `liberarEm` com uma data futura. |
| **Reordenar módulos ou materiais** | Recorte e cole o bloco na posição desejada. Eles aparecem na ordem do arquivo. |
| **Reordenar núcleos na página inicial** | Mesma coisa, dentro de `cursos: [ ]`. ⚠️ Sem `cor` fixa, as cores automáticas trocam junto. |

**Ao apagar um bloco**, apague do `{` até o `},` correspondente. Se sobrar um `{` ou `}` perdido, o site quebra.

---

## Colocar no ar (publicar no GitHub)

As alterações só aparecem para os alunos depois de enviadas ao GitHub (`github.com/Vnf13/Prof.vnf`). Há dois jeitos:

### Jeito A — Direto pelo site do GitHub (mais simples)

1. Abra o repositório no GitHub e entre em `js/dados.js`.
2. Clique no **lápis ✏️** (Edit this file).
3. Faça o lançamento.
4. Clique em **Commit changes...**, escreva o que mudou (ex.: `NF1: slides da aula 3`) e confirme.
5. Em **1 a 3 minutos** o site é atualizado.

Para enviar **arquivos** (CSV, PDF): entre na pasta desejada (ex.: `DataSet/CSV`) → **Add file → Upload files**.

### Jeito B — No computador (VS Code + Git)

1. Edite o `dados.js` no seu computador.
2. Abra o `index.html` com dois cliques e confira se ficou certo.
3. Envie:
   ```bash
   git add .
   git commit -m "NF1: slides da aula 3"
   git push
   ```

> **O site mudou para você, mas não para o aluno?** É cache do navegador. Peça para ele apertar **Ctrl + F5**.

---

## Links prontos para mandar para a turma

Troque `ENDERECO-DO-SITE` pelo endereço do seu site no GitHub Pages (ex.: `https://vnf13.github.io/Prof.vnf`).

| Para | Link |
|---|---|
| Página inicial | `ENDERECO-DO-SITE/` |
| Página do NF1 | `ENDERECO-DO-SITE/pages/curso.html?id=nf1` |
| Página do NF3 — Consultas | `ENDERECO-DO-SITE/pages/curso.html?id=nf3-consultas` |
| Página do NF3 — Desnormalização | `ENDERECO-DO-SITE/pages/curso.html?id=nf3-desnormalizacao` |
| Atividades do NF1 (abre direto na aba) | `ENDERECO-DO-SITE/pages/curso.html?id=nf1#atividades` |
| Avisos do NF1 | `ENDERECO-DO-SITE/pages/curso.html?id=nf1#avisos` |
| Calendário só do NF1 | `ENDERECO-DO-SITE/pages/calendario.html?curso=nf1` |
| Calendário geral | `ENDERECO-DO-SITE/pages/calendario.html` |

As terminações `#conteudo`, `#atividades`, `#calendario` e `#avisos` funcionam para qualquer núcleo.

---

## Rotina sugerida

**No início do semestre / núcleo**
- [ ] Criar o núcleo (ou conferir se já existe) e preencher turma, horário e local
- [ ] Lançar todas as provas e datas que já são conhecidas em `eventos`
- [ ] Lançar feriados em `eventosGerais`
- [ ] Criar os módulos já com `liberarEm`, se quiser liberar aos poucos
- [ ] Publicar um aviso de boas-vindas e mandar o link do núcleo para a turma

**Antes de cada aula**
- [ ] Lançar os slides/materiais da aula (com `adicionado` para o selo NOVO)
- [ ] Conferir se os links do Drive estão como "Qualquer pessoa com o link"

**Ao passar uma atividade**
- [ ] Criar o Forms de entrega
- [ ] Lançar a atividade com `entrega`, `urlEnunciado` e `urlEntrega`
- [ ] (Opcional) Publicar um aviso

**De vez em quando**
- [ ] Apagar avisos antigos
- [ ] Conferir o calendário do mês

---

## Deu errado? Checklist rápido

**A página ficou vazia ou os núcleos sumiram**
→ Há um erro de digitação no `dados.js`. Abra o site, aperte **F12 → Console** e procure a mensagem vermelha com o número da linha (ex.: `dados.js:87`). Confira essa linha e a de cima. Na maioria das vezes, falta uma **vírgula** ou sobra/falta uma **aspa** ou **chave `}`**.

> Se estiver editando no GitHub e não achar o erro, você pode desfazer: no repositório, abra `js/dados.js` → **History** → abra a versão anterior e copie o conteúdo de volta.

**A data apareceu no dia errado ou não apareceu**
→ Confira o formato: `"2026-12-05"` (ano-mês-dia, com zeros e entre aspas).

**A atividade não aparece no calendário**
→ Confira se o campo se chama `entrega` (não `data`) e se a data está no formato certo.

**O aluno clica no slide e aparece "Você precisa de permissão"**
→ Compartilhamento do Google Drive. Mude para **"Qualquer pessoa com o link"**.

**O núcleo abre "Curso não encontrado"**
→ O `id` no link não bate com o do `dados.js`. Confira letra por letra.

**O selo NOVO não aparece**
→ O campo `adicionado` precisa ter uma data dos últimos 7 dias.

**O botão Entregar sumiu**
→ O prazo passou. Para reabrir, mude a data em `entrega`.
