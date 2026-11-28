# V.N.F.13 — Plataforma de Aulas

Plataforma web para organizar as aulas por **curso** (inspirada no Moodle). Cada curso tem sua própria página com materiais (slides, datasets, códigos, manuais), atividades com prazo, calendário e avisos. Os alunos acessam tudo pelo navegador, sem login.

O site é **100% estático** (HTML, CSS e JavaScript puro, sem servidor, sem banco de dados e sem dependências). Ele pode ser hospedado de graça no **GitHub Pages** e também funciona abrindo o `index.html` direto no computador.

> **Resumo da manutenção:** no dia a dia você só edita **um arquivo**: [`js/dados.js`](js/dados.js). Todas as páginas são montadas automaticamente a partir dele.

> 📘 **Este README é o guia de desenvolvimento** (como o código funciona). Para o passo a passo de **lançar materiais, atividades, provas e avisos**, veja o [**COMO-USAR.md**](COMO-USAR.md).

---

## Sumário

1. [Estrutura de pastas](#1-estrutura-de-pastas)
2. [Como o site funciona](#2-como-o-site-funciona)
3. [As páginas](#3-as-páginas)
4. [Guia de edição do `dados.js`](#4-guia-de-edição-do-dadosjs)
5. [Como o calendário funciona](#5-como-o-calendário-funciona)
6. [Estilos e cores](#6-estilos-e-cores)
7. [Testar no computador e publicar](#7-testar-no-computador-e-publicar)
8. [Limitações conhecidas](#8-limitações-conhecidas)
9. [Resolução de problemas](#9-resolução-de-problemas)
10. [Ideias para o futuro](#10-ideias-para-o-futuro)

---

## 1. Estrutura de pastas

```
Prof.vnf-main/
├── index.html              Página inicial = página de Cursos (cards + quadro de datas e avisos)
├── README.md               Este arquivo
│
├── js/
│   ├── dados.js            ⭐ TODO O CONTEÚDO do site (cursos, materiais, atividades, datas, avisos)
│   ├── core.js             Funções compartilhadas: datas, links, menu, rodapé, HTML de eventos/avisos
│   ├── inicio.js           Monta a página inicial (Cursos)
│   ├── curso.js            Monta a página de um curso (abas)
│   ├── calendario.js       Monta o calendário mensal
│   └── copy.js             Botão "Copiar código" (página de exemplo Python)
│
├── pages/
│   ├── curso.html          Página genérica de curso — o curso vem pelo endereço (?id=...)
│   ├── calendario.html     Calendário mensal de todos os cursos
│   ├── manual.html         Manual de instalação do JupyterLab (conteúdo fixo)
│   ├── exemplo-python.html Exemplo de código Python (conteúdo fixo)
│   └── materiais.html      Página antiga — agora só redireciona para o NF1
│
├── css/
│   ├── style.css           Base: cores, fontes, menu, botões, seções, rodapé (mesmo padrão do portfólio)
│   ├── plataforma.css      Cards de curso, abas, materiais, atividades, eventos, avisos, calendário
│   └── code-style.css      Blocos de código e manual
│
├── assets/icons/logo.svg   Logotipo
└── DataSet/                Arquivos de dados usados nas aulas (CSV, JSON, XML, Parquet)
```

---

## 2. Como o site funciona

A ideia principal é **separar o conteúdo da apresentação**:

- **Conteúdo** (o que muda toda semana) → `js/dados.js`
- **Apresentação** (como aparece na tela) → os outros arquivos JS, os HTML e os CSS

Os arquivos HTML são praticamente "esqueletos" vazios, com lugares marcados por `id` (ex.: `<div id="lista-cursos">`). Quando a página abre, o JavaScript lê os dados e preenche esses lugares.

### Ordem de carregamento

Toda página carrega os scripts nesta ordem (no final do `<body>`):

```html
<script src="js/dados.js"></script>   <!-- 1. cria window.PLATAFORMA com os dados -->
<script src="js/core.js"></script>    <!-- 2. cria window.Plataforma com as funções e desenha menu/rodapé -->
<script src="js/inicio.js"></script>  <!-- 3. script específico da página -->
```

```
 dados.js ──► window.PLATAFORMA (objeto com os dados)
                   │
 core.js  ──► lê os dados ──► window.Plataforma (funções prontas: eventos(), avisos(), htmlEvento()...)
                   │          └─► desenha o menu (#topo) e o rodapé (#rodape)
                   │
 inicio.js / curso.js / calendario.js ──► usam window.Plataforma para montar o conteúdo da página
```

### Por que `dados.js` e não `dados.json`?

Um arquivo `.json` precisaria ser carregado com `fetch()`, e o navegador **bloqueia** o `fetch()` quando você abre o site direto do computador (`file://`). Com um `.js` que define `window.PLATAFORMA = {...}`, o site funciona **tanto online quanto abrindo o arquivo com dois cliques**. Além disso, o `.js` aceita **comentários** (`// ...`), o que ajuda a deixar lembretes nos dados.

### Os atributos do `<body>`

```html
<body data-root=".." data-page="cursos">
```

- **`data-root`**: caminho até a raiz do site. É `.` no `index.html` e `..` nas páginas dentro de `pages/`. O `core.js` usa esse valor para montar links corretos de qualquer página (função `resolverUrl`). Assim, no `dados.js` você sempre escreve os caminhos **a partir da raiz** (ex.: `pages/manual.html`) e não precisa se preocupar com `../`.
- **`data-page`**: qual item do menu fica destacado (`cursos` ou `calendario`). O menu tem só esses dois itens: a página inicial **é** a página de cursos.

### O objeto `window.Plataforma` (em `core.js`)

Funções principais que as páginas usam:

| Função | O que faz |
|---|---|
| `cursos()` / `getCurso(id)` | Lista todos os cursos / busca um curso pelo `id` |
| `eventos(cursoId?)` | Junta **atividades + eventos do curso + eventos gerais** em uma única lista ordenada por data |
| `proximosEventos(limite, cursoId?)` | Só os eventos de hoje em diante |
| `avisos(cursoId?)` | Avisos ordenados do mais recente para o mais antigo |
| `statusAtividade(atividade)` | Retorna `aberta`, `urgente` (≤ 3 dias), `encerrada` ou `sem-prazo` |
| `moduloLiberado(modulo)` | `true` se o módulo não tem `liberarEm` ou se a data já chegou |
| `parseData("2026-12-05", "19:00")` | Converte o texto em data **no fuso local** (veja a [seção 5](#5-como-o-calendário-funciona)) |
| `fmtData(data, estilo)` | Formata em português: `curto`, `longo`, `completo` ou `mes` |
| `googleAgendaUrl(evento)` | Gera o link "+ Agenda" que adiciona a data ao Google Agenda do aluno |
| `htmlEvento()` / `htmlAviso()` | Geram o HTML de um item de data / aviso (reaproveitados em várias páginas) |
| `esc(texto)` | "Escapa" o texto antes de colocá-lo no HTML (evita que um `<` quebre a página) |

---

## 3. As páginas

### Cursos — página inicial (`index.html` + `js/inicio.js`)

Não existe mais uma página "Início" separada: o site já abre na lista de cursos. O endereço continua o mesmo (`index.html`), então links antigos seguem funcionando.

1. **Cursos** (topo): um card por curso, em grade (3 por linha no computador, 1 no celular). Cada cartão mostra sigla, nome, descrição, turma/horário/local e dois contadores: quantos **materiais** estão liberados e quantas **atividades estão abertas** (fica amarelo quando há alguma).
2. **Quadro de avisos** (embaixo), em duas colunas (no celular vira uma só):
   - **Próximas datas**: as 6 próximas datas de todos os cursos, com link para o calendário completo.
   - **Avisos**: os 4 avisos mais recentes (gerais + de todos os cursos).

### Curso (`pages/curso.html?id=<id>` + `js/curso.js`)

Existe **um único arquivo** `curso.html` para todos os cursos. O curso exibido depende do endereço: `curso.html?id=nf1` mostra o curso cujo `id` é `nf1`. Por isso, **criar um curso novo não exige criar nenhum HTML**.

Cabeçalho com a cor do curso, seguido de 4 **abas**:

| Aba | Conteúdo |
|---|---|
| **Conteúdo** | Módulos (blocos que abrem e fecham) com a lista de materiais. Módulos com `liberarEm` no futuro aparecem com 🔒 e a data de liberação. Material sem `url` aparece apagado como "Em breve". |
| **Atividades** | Cartões com status colorido (verde = aberta, amarelo = prazo próximo, cinza = encerrada), prazo, descrição e botões **Ver enunciado**, **Entregar** e **Google Agenda**. Encerradas ficam recolhidas no final. |
| **Calendário** | Datas futuras do curso em lista + link para o calendário mensal já filtrado. Datas passadas ficam recolhidas. |
| **Avisos** | Todos os avisos do curso. |

A aba aberta fica no endereço (`#atividades`, `#calendario`...). Assim você pode mandar para a turma um link que já abre na aba certa, por exemplo:
`.../pages/curso.html?id=nf1#atividades`

### Calendário (`pages/calendario.html` + `js/calendario.js`)

Visão mensal com as datas de todos os cursos. Detalhes na [seção 5](#5-como-o-calendário-funciona).

### Páginas de conteúdo fixo (`manual.html`, `exemplo-python.html`)

Continuam sendo HTML escrito à mão, mas agora usam o menu e o rodapé automáticos e têm um link "← Voltar para o NF1". Elas aparecem como materiais do curso no `dados.js`. Para criar uma página assim, copie uma delas, troque o conteúdo do `<main>` e adicione-a como material.

---

## 4. Guia de edição do `dados.js`

### Regras de ouro

- **Datas** sempre como `"AAAA-MM-DD"` → `"2026-12-05"`
- **Horas** sempre como `"HH:MM"` → `"19:00"` (opcional)
- Textos entre aspas `"..."`. Se o texto tiver aspas, use `\"` ou troque por aspas simples `'...'`
- **Vírgula** entre itens de uma lista e entre campos de um objeto
- Links começando com `http` abrem em **nova aba**. Links sem `http` são arquivos do próprio site, escritos a partir da raiz (`pages/manual.html`, `DataSet/CSV/arquivo.csv`)
- Campos vazios (`""`) simplesmente não aparecem na tela

### Estrutura geral

```js
window.PLATAFORMA = {
  site:          { titulo, subtitulo },
  avisosGerais:  [ ...avisos que não são de um curso... ],
  eventosGerais: [ ...datas que valem para todos (feriados, recesso)... ],
  cursos:        [ ...cursos... ],
};
```

### Criar um curso novo

Os cursos **não são componentes HTML copiados**. São itens da lista `cursos: [ ... ]` do `dados.js`. O `inicio.js` percorre essa lista e gera um cartão para cada item (`cursos.map(cardCurso)`), e o `curso.html` mostra o curso indicado no endereço. Ou seja: **adicionar um item à lista = novo cartão na página inicial + nova página de curso**, sem tocar em HTML.

Para isso, copie o bloco do **"Curso de Exemplo"** inteiro (de `{` até `},`) e altere os campos. Só `id` e `nome` são obrigatórios. Os demais são opcionais, e o que estiver vazio não aparece. Exemplo completo:

```js
{
  id: "banco-de-dados",          // ⚠️ único, sem espaços nem acentos — vai no endereço
  nome: "Banco de Dados",
  sigla: "BD",                    // aparece no selo colorido
  cor: "#4c49ea",                 // opcional — sem ele, a cor é escolhida automaticamente
  descricao: "Modelagem e SQL.",
  turma: "Turma B — 2026/2",
  horario: "Segundas, 19h às 22h",
  local: "Lab 2",
  modulos: [ ... ],
  atividades: [ ... ],
  eventos: [ ... ],
  avisos: [ ... ],
},
```

**Cores automáticas:** se o curso não tiver `cor`, o `core.js` atribui a próxima da paleta `PALETA_CURSOS`, na ordem em que os cursos aparecem na lista: 1º ciano `#00bcd4`, 2º roxo `#952aff`, 3º azul `#4c49ea`, 4º verde `#3ecd5e`, 5º rosa `#cd3e94`, 6º amarelo `#f9b234`, 7º laranja `#e44002`. Depois do 7º, a paleta recomeça. Para mudar a ordem ou as cores, edite `PALETA_CURSOS` no início do `js/core.js`.

> Como a cor automática depende da **posição** do curso na lista, reordenar os cursos troca as cores. Se quiser que um curso mantenha sempre a mesma cor, defina `cor` nele.

> ⚠️ Se você mudar o `id` de um curso, links antigos para ele param de funcionar (a página mostra "Curso não encontrado" com a lista de cursos).

### Módulos e materiais

```js
modulos: [
  {
    titulo: "Módulo 3 — Visualização",
    descricao: "Gráficos com Matplotlib e Seaborn.",
    liberarEm: "2026-12-15",          // opcional: fica com 🔒 até essa data
    materiais: [
      {
        tipo: "slides",                // define o ícone e a etiqueta (tabela abaixo)
        titulo: "Slides — Aula 5",
        descricao: "Tipos de gráfico.",
        url: "https://docs.google.com/...",
        adicionado: "2026-12-15",      // opcional: mostra o selo NOVO por 7 dias
      },
    ],
  },
],
```

| `tipo` | Ícone | Observação |
|---|---|---|
| `slides` | 📊 | |
| `pdf` | 📄 | |
| `dataset` | 🗂️ | Se for arquivo do próprio site, o clique **baixa** o arquivo |
| `codigo` | 💻 | |
| `manual` | 📘 | |
| `video` | 🎬 | |
| `link` | 🔗 | Usado também quando o tipo não é reconhecido |

Para adicionar um tipo novo, inclua-o em `TIPOS_MATERIAL` no início do `js/core.js`.

**Dica:** para preparar o conteúdo antes da aula, deixe `url: ""`. O material aparece como "Em breve", e depois é só colar o link.

### Atividades

```js
atividades: [
  {
    titulo: "Atividade 2 — Gráficos",
    tipo: "atividade",               // "atividade" | "trabalho" | "prova"
    descricao: "Crie 3 gráficos a partir do dataset.",
    entrega: "2026-12-12",
    hora: "23:59",                   // opcional; sem hora, o prazo é 23:59 do dia
    urlEnunciado: "https://...",     // botão "Ver enunciado" (some se vazio)
    urlEntrega: "https://forms...",  // botão "Entregar" (some se vazio ou encerrada)
  },
],
```

O status é calculado **automaticamente** pela data e hora do computador de quem acessa:

- **Aberta** (verde): faltam mais de 3 dias
- **Prazo próximo** (amarelo): faltam 3 dias ou menos
- **Encerrada** (cinza): o prazo passou. O botão "Entregar" some.

Toda atividade com `entrega` aparece **automaticamente no calendário**. Não é preciso cadastrá-la de novo em `eventos`.

### Eventos (datas importantes)

```js
eventos: [
  { data: "2026-12-11", hora: "19:00", titulo: "Prova 1", tipo: "prova", descricao: "Módulos 1 e 2." },
  { data: "2026-12-18", titulo: "Não haverá aula", tipo: "feriado" },
],
```

| `tipo` | Ícone | Rótulo |
|---|---|---|
| `atividade` | 📝 | Entrega de atividade |
| `trabalho` | 📦 | Entrega de trabalho |
| `prova` | 🧪 | Prova |
| `aula` | 🎓 | Aula especial |
| `feriado` | 🏖️ | Sem aula |
| `evento` | 📌 | Evento (padrão) |

Um evento pode ter `url` opcional: o título vira um link. Datas que valem para **todos os cursos** (feriado, recesso) vão em `eventosGerais`, na parte de cima do arquivo. Elas aparecem com a cor padrão e a etiqueta "Geral".

### Avisos

```js
avisos: [
  { data: "2026-12-01", titulo: "Aula no Lab 2", texto: "Hoje a aula será no laboratório 2.\nTragam pendrive." },
],
```

`\n` dentro do texto quebra a linha. Avisos sem curso vão em `avisosGerais`.

---

## 5. Como o calendário funciona

O calendário (`js/calendario.js`) não tem dados próprios. Ele reúne datas que já existem no `dados.js`.

### De onde vêm as datas

A função `eventos()` do `core.js` percorre o `dados.js` e junta três fontes em uma única lista, ordenada por data:

```
cursos[].atividades[]  ──(campo "entrega")──┐
cursos[].eventos[]     ──(campo "data")─────┼──► lista única { data, hora, titulo, tipo, curso } ──► ordenada
eventosGerais[]        ──(campo "data")─────┘
```

Cada item guarda uma referência ao seu **curso**, e é daí que vem a **cor** usada no calendário, nas listas e na borda dos cartões.

### O problema do fuso horário (e por que existe `parseData`)

Em JavaScript, `new Date("2026-12-05")` é interpretado como **meia-noite em UTC**. No Brasil (UTC−3), isso vira **21h do dia 4**, e a prova apareceria no dia errado! Por isso o `core.js` tem a função `parseData`, que separa ano, mês e dia e cria a data no **fuso local**:

```js
const [a, m, d] = "2026-12-05".split("-").map(Number);
new Date(a, m - 1, d);   // 5 de dezembro, 00:00 no horário de quem acessa
```

(O `m - 1` existe porque, no JavaScript, os meses vão de **0** (janeiro) a **11** (dezembro).)

**Sempre use `parseData` em vez de `new Date("...")`** ao mexer no código.

### Como a grade do mês é montada

A cada mudança (trocar de mês, filtrar curso, clicar em um dia), a função `render()` redesenha tudo:

1. **Primeiro dia do mês:** `new Date(ano, mes, 1)`. O `getDay()` diz em que dia da semana ele cai (0 = domingo ... 6 = sábado).
2. **Onde a grade começa:** a grade sempre começa num **domingo**. Se o dia 1 cai numa terça (`getDay() = 2`), a grade começa 2 dias antes, no domingo do mês anterior: `new Date(ano, mes, 1 - 2)`. O JavaScript entende "dia −1" e volta para o mês anterior sozinho.
3. **Quantas células:** dias de "sobra" no início + dias do mês, arredondado para cima até completar semanas de 7. Um mês ocupa 5 ou 6 linhas (35 ou 42 células).
   - Total de dias do mês: `new Date(ano, mes + 1, 0).getDate()` (o "dia 0" do mês seguinte é o último dia deste mês).
4. **Para cada célula:** procura na lista os eventos daquele dia (`mesmoDia`) e marca as classes CSS:
   - `fora-do-mes`: dias do mês anterior/seguinte (ficam apagados)
   - `hoje`: o número ganha um círculo ciano
   - `selecionado`: borda destacada no dia clicado
   - Mostra até **3 etiquetas** (chips) coloridas por dia. Se houver mais, aparece "+N".
5. **Lista abaixo da grade:** se nenhum dia está selecionado, mostra **todas as datas do mês**. Ao clicar em um dia, mostra só as daquele dia. Clicar de novo no mesmo dia volta para o mês inteiro.

### Estado e controles

Tudo que o calendário precisa lembrar fica no objeto `estado`:

```js
const estado = { cursoId: "", ano: 2026, mes: 11, diaSelecionado: null };
```

- **‹ ›** mudam `mes` (o `new Date(ano, mes + 1, 1)` cuida da virada de ano)
- **Hoje** volta ao mês atual e seleciona o dia de hoje
- **Filtro de curso** muda `cursoId` e grava no endereço (`calendario.html?curso=nf1`), então o link filtrado pode ser compartilhado. A aba Calendário de cada curso usa exatamente esse link.

### No celular

Em telas menores que 760px, o CSS (`plataforma.css`, final do arquivo) transforma as etiquetas em **pontinhos coloridos**, e os detalhes ficam na lista abaixo da grade.

### Botão "+ Agenda"

Cada data futura tem um botão que abre o Google Agenda já preenchido (título + curso, data, descrição). É só um link no formato
`https://calendar.google.com/calendar/render?action=TEMPLATE&text=...&dates=...`,
montado por `googleAgendaUrl()`. Datas com hora viram um compromisso de 1 hora; datas sem hora viram "dia inteiro". Não precisa de conta nem de configuração do seu lado.

---

## 6. Estilos e cores

O visual segue o **mesmo padrão do portfólio** (tema escuro, ciano `#00bcd4`, fontes Inter e JetBrains Mono), mas a plataforma tem **os próprios arquivos de CSS**: mudar o portfólio não muda a plataforma, e vice-versa. Se quiser manter os dois iguais depois de mexer nas cores, copie os valores do `:root`.

- **`css/style.css`**: base — variáveis de cor no `:root` (`--bg`, `--surface`, `--border`, `--text`, `--muted`, `--primary`, `--ok`, `--alerta`...), fontes (carregadas do Google Fonts pelo `@import` no topo), menu fixo com botão ☰ no celular, botões `.btn-primary` / `.btn-secundario`, seções (`.section`, `.section-alt`, `.page-hero`) e rodapé.
- **`css/plataforma.css`**: componentes da plataforma, por seções comentadas (Cursos, Eventos, Avisos, Página do curso, Atividades, Calendário, Responsivo).
- **`css/code-style.css`**: blocos de código com botão "Copiar" e o texto do manual.

O menu e o rodapé são gerados pelo `core.js` (`renderTopo` e `renderRodape`); para mudar os itens do menu, edite a lista `itens` em `renderTopo`.

**Volta ao portfólio:** o **ícone** do menu (e o link "← Voltar ao portfólio" do rodapé) leva para o endereço em `site.portfolio`, no topo do `dados.js` (hoje `"../index.html"`, um nível acima da pasta da plataforma). O **nome** "V.N.F.13" continua levando à página de cursos. Para esconder o atalho, deixe `portfolio: ""`.

**Ícone da aba:** `assets/icons/favicon.svg` é o logo sobre fundo escuro (o `logo.svg` é branco e sumiria em abas claras). É uma **cópia idêntica** do favicon do portfólio — se trocar um, copie para o outro.

**A cor de cada curso** chega ao CSS pela variável `--cor`, que o JavaScript coloca direto no elemento:

```html
<a class="curso-card" style="--cor:#00bcd4">
```

e o CSS usa `var(--cor)` em bordas, selos, abas e etiquetas do calendário. Por isso, trocar `cor` no `dados.js` muda a cor do curso em todo o site.

---

## 7. Testar no computador e publicar

### Testar

Dê **dois cliques no `index.html`**. Como não há `fetch()`, funciona sem servidor.

Se preferir simular o site online (recomendado antes de publicar), na pasta do projeto rode:

```bash
python -m http.server 8000
```

e acesse `http://localhost:8000`.

Depois de editar o `dados.js`, **atualize a página** (F5). Se algo não aparecer, veja a [seção 9](#9-resolução-de-problemas).

### Publicar no GitHub Pages

1. Envie os arquivos para o repositório (o `index.html` precisa estar na **raiz**).
2. No GitHub: **Settings → Pages → Branch: `main` / `(root)` → Save**.
3. Em alguns minutos o site fica em `https://<seu-usuario>.github.io/<repositorio>/`.

Cada `git push` com o `dados.js` atualizado atualiza o site. Também dá para editar o `dados.js` **direto pelo site do GitHub** (ícone de lápis), sem instalar nada.

---

## 8. Limitações conhecidas

- **Sem login e sem entrega de arquivos pelo site.** As entregas são feitas por links externos (`urlEntrega`: Google Forms, Classroom, Drive, e-mail). Isso foi uma escolha para manter o site gratuito e sem servidor.
- **Módulos com `liberarEm` ficam ocultos, mas não secretos.** O conteúdo está no `dados.js`, e qualquer pessoa que abra o código-fonte consegue ver. Não coloque gabaritos ali antes da hora.
- **Status e datas usam o relógio de quem acessa.** Se o computador do aluno estiver com a data errada, ele verá o status errado.
- **Um erro de digitação no `dados.js` derruba o site inteiro** (as páginas ficam vazias). Veja abaixo como encontrar o erro.

---

## 9. Resolução de problemas

**A página ficou vazia / sem cursos.**
Quase sempre é um erro de digitação no `dados.js` (vírgula faltando, aspas não fechadas, `}` a mais). Para encontrar:
1. Abra o site e aperte **F12** → aba **Console**.
2. Vai aparecer uma mensagem em vermelho, como `Uncaught SyntaxError: Unexpected token ... dados.js:87`. O número é a **linha** do erro.
3. Confira essa linha e a anterior. O erro mais comum é esquecer a vírgula entre dois `{ ... }`.

Editores como o **VS Code** sublinham esses erros em vermelho enquanto você digita.

**O curso mostra "Curso não encontrado".**
O `id` no endereço não bate com nenhum `id` do `dados.js` (confira maiúsculas, acentos e hifens).

**Uma data aparece no dia errado.**
Confira o formato `"AAAA-MM-DD"` (com zeros: `"2026-03-05"`, não `"2026-3-5"`).

**A atividade aparece como encerrada antes da hora.**
Confira o campo `hora`. Sem ele, o prazo é 23:59 do dia.

**Mudei o CSS/JS e nada mudou.**
O navegador guardou a versão antiga em cache. Use **Ctrl + F5**.

---

## 10. Ideias para o futuro

Melhorias que podem ser adicionadas mantendo o site estático:

- **Busca** de materiais na página inicial (filtrar por título em todos os cursos)
- **Exportar o calendário** como arquivo `.ics` (importa de uma vez no Google Agenda/Outlook)
- **Marcar materiais como vistos** no navegador do aluno (`localStorage`)
- **Modo claro** (tema alternativo usando as variáveis CSS)

Se um dia for necessário **login, envio de atividades e notas pelo próprio site**, o caminho natural é manter este front-end e ligar um serviço como **Supabase** ou **Firebase** (banco de dados + autenticação, com plano gratuito), substituindo o `dados.js` por consultas a esse serviço. As funções do `core.js` já isolam o acesso aos dados, então a mudança fica concentrada ali.
