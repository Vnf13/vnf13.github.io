# V.N.F.13: Portfólio de Vinicius Nascimento

Site pessoal (portfólio) publicado no **GitHub Pages** em `https://vnf13.github.io/`.

O site é **100% estático**: HTML, CSS e JavaScript puro, sem servidor, sem banco de dados e sem etapa de build. As páginas de Projetos, Dashboard e parte da Home leem os dados **ao vivo da API pública do GitHub**.

Dentro desta pasta também fica a **Plataforma de Aulas** (`plataforma_professor/`). Ela é um **sistema separado**: tem os próprios arquivos, os próprios estilos e a própria documentação. O portfólio só aponta um link para a home dela.

> **Resumo da manutenção**
> - Repositórios escondidos e projetos em destaque → [`js/config.js`](js/config.js)
> - Textos da Home → [`index.html`](index.html)
> - Texto "Sobre", trajetória e tecnologias → [`pages/sobre.html`](pages/sobre.html)
> - Cores e fontes → início de [`css/style.css`](css/style.css)
> - Plataforma de Aulas → **não é aqui**: veja [`plataforma_professor/README.md`](plataforma_professor/README.md)

---

## Sumário

1. [Estrutura de pastas](#1-estrutura-de-pastas)
2. [Relação com a Plataforma de Aulas](#2-relação-com-a-plataforma-de-aulas)
3. [As páginas](#3-as-páginas)
4. [Como o JavaScript funciona](#4-como-o-javascript-funciona)
5. [Configuração (`config.js`)](#5-configuração-configjs)
6. [Tarefas comuns de edição](#6-tarefas-comuns-de-edição)
7. [Estilos e cores](#7-estilos-e-cores)
8. [Testar no computador](#8-testar-no-computador)
9. [Publicar no GitHub Pages](#9-publicar-no-github-pages)
10. [Rotina de manutenção periódica](#10-rotina-de-manutenção-periódica)
11. [Limitações conhecidas](#11-limitações-conhecidas)
12. [Resolução de problemas](#12-resolução-de-problemas)

---

## 1. Estrutura de pastas

```
vnf13.github.io-main/
├── index.html              Home do portfólio
├── README.md               Este arquivo
├── Start.bat               Sobe um servidor local para testar (Windows)
│
├── pages/
│   ├── sobre.html          Sobre mim, trajetória, tecnologias, certificados
│   ├── projetos.html       Todos os repositórios (busca + filtro + ordenação)
│   ├── dashboard.html      Dashboard do GitHub (gráficos, atividade, tabela)
│   └── contato.html        E-mail, LinkedIn e GitHub
│
├── css/
│   ├── style.css           Estilo de TODO o site (cores, menu, cards, seções...)
│   └── dashboard.css       Estilo extra, só da página Dashboard
│
├── js/
│   ├── config.js           ⭐ Configuração: usuário, repositórios ignorados, destaques
│   ├── github.js           Funções que conversam com a API do GitHub (+ cache)
│   ├── main.js             Comportamentos comuns: menu do celular, ano, animações, "copiar"
│   ├── home.js             Números e projetos em destaque da Home
│   ├── projetos.js         Lista, busca e filtros da página Projetos
│   └── dashboard.js        Monta o Dashboard
│
├── assets/
│   ├── icons/logo.svg      Logotipo do menu (branco, fundo transparente)
│   ├── icons/favicon.svg   Ícone da aba (logo sobre fundo escuro; cópia idêntica na plataforma)
│   └── images/
│       └── perfil.png      Foto usada no site (Home, Sobre e pré-visualização de links)
│
└── plataforma_professor/   ⚠ Sistema separado (Plataforma de Aulas)
```

---

## 2. Relação com a Plataforma de Aulas

| | Portfólio | Plataforma de Aulas |
|---|---|---|
| Pasta | raiz (`/`) | `plataforma_professor/` |
| Endereço | `vnf13.github.io/` | `vnf13.github.io/plataforma_professor/` |
| Home | `index.html` | `plataforma_professor/index.html` |
| Estilos | `css/style.css` | `plataforma_professor/css/...` (cópia própria) |
| Documentação | este README | `plataforma_professor/README.md` e `COMO-USAR.md` |

**Regras para não misturar os dois:**

- O portfólio **só tem links** para `plataforma_professor/index.html`: o botão "Plataforma de Aulas" do menu, o bloco da Home, os cards "Ensino" e o rodapé. Ele **não lê** os dados dos cursos.
- Alterar `css/style.css` do portfólio **não muda** a plataforma, e o contrário também vale.
- Os dois têm um `index.html`. Isso **não é conflito**, porque cada um fica na sua pasta.
- Se um dia a plataforma mudar de pasta, procure por `plataforma_professor/index.html` em todos os `.html` do portfólio e atualize o caminho. Hoje ele aparece em todas as 5 páginas.

---

## 3. As páginas

Todas as páginas têm o mesmo **cabeçalho** (menu) e o mesmo **rodapé**, escritos direto no HTML. Por isso, ao mudar um link do menu ou do rodapé, **repita a mudança nos 5 arquivos**: `index.html` e os 4 de `pages/`.

> Atenção aos caminhos: no `index.html` os links são `pages/sobre.html` e `plataforma_professor/index.html`. Dentro de `pages/` são `sobre.html` e `../plataforma_professor/index.html`.

| Página | Conteúdo fixo (você edita no HTML) | Conteúdo automático (vem do GitHub) |
|---|---|---|
| **Home** (`index.html`) | apresentação, "Onde eu atuo", bloco da plataforma, tecnologias, contato | 4 números (repositórios, linguagens, anos no GitHub, último push) e os projetos em destaque |
| **Sobre** | todo o texto, trajetória, tecnologias, link dos certificados | nada |
| **Projetos** | título e texto do topo | todos os cards, filtros de linguagem, contagem |
| **Dashboard** | títulos dos painéis | perfil, números, gráficos, mapa de atividade, últimas ações, tabela |
| **Contato** | tudo | nada |

### Scripts que cada página carrega

No final de cada `<body>` aparecem os scripts, nesta ordem:

| Página | Scripts |
|---|---|
| Home | `config.js` → `github.js` → `main.js` → `home.js` |
| Projetos | `config.js` → `github.js` → `main.js` → `projetos.js` |
| Dashboard | Chart.js (CDN) → `config.js` → `github.js` → `main.js` → `dashboard.js` |
| Sobre / Contato | só `main.js` |

**A ordem importa:** `github.js` usa o que `config.js` cria, e os scripts de página usam o que `github.js` cria.

---

## 4. Como o JavaScript funciona

```
config.js  ──► window.SITE_CONFIG   (usuário, ignorados, destaques)
                     │
github.js  ──► window.GH            (busca dados no GitHub, guarda em cache, gera HTML dos cards)
                     │
home.js / projetos.js / dashboard.js ──► usam GH.* para preencher a página
```

O HTML tem lugares "vazios" marcados por `id` (ex.: `<div id="destaques">`). O JavaScript busca os dados e preenche esses lugares.

### Funções de `window.GH` (em `github.js`)

| Função | O que faz |
|---|---|
| `GH.usuario()` | Dados do perfil (nome, avatar, seguidores, data de criação da conta) |
| `GH.repositorios()` | Lista de repositórios **já sem os ignorados** do `config.js` |
| `GH.eventos()` | Últimos eventos públicos (commits, branches, estrelas...) |
| `GH.linguagens(repos)` | Soma dos bytes de cada linguagem em todos os repositórios (exceto forks) |
| `GH.corLinguagem(nome)` | Cor oficial do GitHub para a linguagem (ou uma cor fixa gerada a partir do nome) |
| `GH.htmlCardRepo(repo)` | HTML do cartão de um repositório (usado na Home e em Projetos) |
| `GH.tempoAtras(data)` | "há 3 dias", "há 1 ano"... |
| `GH.fmtData(data)` / `GH.fmtNum(n)` | Formatação em português |
| `GH.esc(texto)` | "Escapa" textos antes de colocá-los no HTML (segurança) |

### Cache e limite da API

A API do GitHub sem login permite **60 consultas por hora por visitante**. O Dashboard faz uma consulta por repositório para saber as linguagens, então sem cache esse limite acabaria rápido. Por isso:

- Toda resposta fica guardada no navegador (`localStorage`, chaves que começam com `gh:`) por **30 minutos**. O valor está na constante `TTL`, no início de `github.js`.
- Se o GitHub recusar a consulta (limite estourado ou fora do ar), o site **usa a última cópia guardada**, mesmo vencida.
- Só aparece uma mensagem de erro se não houver nenhuma cópia guardada.

Consequência: **uma mudança feita no GitHub pode levar até 30 minutos para aparecer** no site. Para ver na hora, veja a [seção 12](#12-resolução-de-problemas).

---

## 5. Configuração (`config.js`)

```js
window.SITE_CONFIG = {
  github: "Vnf13",            // usuário do GitHub

  ignorar: [                  // repositórios que NÃO aparecem no site
    "Lanchonete",
    "projeto_aula_ppw2_2020_01",
    "vnf13.github.io",
  ],

  destaques: [],              // projetos da Home, na ordem. [] = automático
  qtdDestaques: 3,            // quantos mostrar na Home
};
```

- **`ignorar`**: o nome precisa ser **exatamente** igual ao do GitHub, com maiúsculas e minúsculas. Os ignorados somem da Home, de Projetos e do Dashboard. Na contagem de linguagens eles também não entram.
- **`destaques`**: exemplo: `["plataforma_professor", "RTC_documentos", "Portal_Fiscal"]`. Nomes que não existirem são simplesmente pulados. Com a lista vazia, o site escolhe os que têm mais estrelas e, no empate, os atualizados mais recentemente (forks ficam de fora).
- Não esqueça a **vírgula** entre os itens e as **aspas** em volta dos nomes.

---

## 6. Tarefas comuns de edição

### Atualizar o texto de apresentação
- Home: `index.html`, bloco `<!-- HERO -->` (título, parágrafo `.lead` e a "pílula" de status "Estudando...").
- Sobre: `pages/sobre.html`, os parágrafos dentro de `<div class="texto">`.

### Adicionar ou remover uma tecnologia
As tecnologias aparecem em **dois lugares**: Home (seção `TECNOLOGIAS`) e Sobre. Edite os dois.

```html
<span class="chip">🐍 Python · Pandas</span>              <!-- já usa -->
<span class="chip estudando">🛡️ Cibersegurança</span>   <!-- estudando: borda tracejada -->
```
Quando terminar de estudar algo, basta tirar o `estudando` da classe.

### Adicionar uma etapa na trajetória (Sobre)
Copie um `<li>` dentro de `<ol class="timeline">`. O mais recente fica no topo:

```html
<li>
  <span class="quando">2025 — atual</span>
  <h3>Cargo — Empresa</h3>
  <p>O que você fez / tecnologias usadas.</p>
</li>
```

### Trocar a foto
Substitua `assets/images/perfil.png` mantendo o **mesmo nome**. Use uma imagem **quadrada**, de cerca de 800×800 px. Prefira um arquivo leve (até ~300 KB): fotos muito pesadas deixam a Home lenta no celular. Ela é usada na Home, no Sobre e na pré-visualização de links (`og:image`).

### Mudar e-mail, LinkedIn ou link dos certificados
Esses links estão escritos direto no HTML. Use a busca do editor (VS Code: `Ctrl+Shift+F`) pelo valor antigo e troque em todos os arquivos:
- e-mail: `nascimento.13.v@gmail.com` (Home, Contato e rodapés)
- LinkedIn: `vinicius-nascimento-ferreira-9407bb197`
- certificados: link do Google Drive em `pages/sobre.html`

### Adicionar um item no menu
1. Acrescente o `<li>` no `<ul class="menu">` das **5 páginas**, com o caminho certo para cada uma (veja a [seção 3](#3-as-páginas)).
2. Na página nova, coloque `class="active" aria-current="page"` no link dela.

### Criar uma página nova
1. Copie `pages/contato.html` (é a mais simples) com o novo nome.
2. Troque `<title>`, `<meta name="description">` e o conteúdo de `<main>`.
3. Ajuste o link ativo do menu e adicione a página ao menu das outras (passo anterior).

### Melhorar como os projetos aparecem
O conteúdo dos cards vem **do GitHub**, não daqui. Na página de cada repositório, clique na engrenagem ⚙ ao lado de **About** e preencha:
- **Description**: o texto do card. Sem ela aparece "Sem descrição."
- **Website**: cria o link "Ver online ↗" no card.
- **Topics**: viram as etiquetas do card (até 4) e também entram na busca.

---

## 7. Estilos e cores

As cores e fontes ficam em variáveis no início de `css/style.css`:

| Variável | Uso |
|---|---|
| `--bg`, `--bg-2` | Fundo da página / fundo das seções alternadas |
| `--surface`, `--surface-2` | Fundo dos cartões / detalhes internos |
| `--border` | Bordas |
| `--text`, `--muted` | Texto principal / texto secundário |
| `--primary` | **Ciano da marca** (botões, links, destaques) |
| `--accent` | Amarelo de destaque |
| `--font`, `--mono` | Fontes Inter e JetBrains Mono (carregadas do Google Fonts) |
| `--max` | Largura máxima do conteúdo |

Mudou `--primary` → muda o site inteiro. Os gráficos do Dashboard também leem essas variáveis.

Classes úteis para montar seções novas:

| Classe | Efeito |
|---|---|
| `section` / `section-alt` | Seção com espaçamento / com fundo alternado |
| `container` | Centraliza e limita a largura |
| `section-head` + `eyebrow` | Cabeçalho de seção com o "// subtítulo" em ciano |
| `card`, `grid-3`, `grid-auto` | Cartões e grades |
| `btn btn-primary` / `btn btn-ghost` / `btn-sm` | Botões |
| `chip`, `tag` | Etiquetas |
| `reveal` | O elemento aparece suavemente ao rolar a página |

O layout se adapta em **900 px** (vira uma coluna) e em **760 px** (aparece o menu ☰).

---

## 8. Testar no computador

As páginas usam `fetch()` para buscar os dados no GitHub. O jeito mais confiável de testar é com um **servidor local**:

1. Dê **dois cliques em `Start.bat`**. Ele sobe um servidor na pasta do projeto e abre `http://localhost:5500/`. É preciso ter o **Python** instalado.
2. Para parar, feche a janela preta do terminal.

Alternativa: a extensão **Live Server** do VS Code.

Abrir o `index.html` com dois cliques (`file://`) também funciona na maioria dos navegadores, mas use o servidor para ter certeza.

**Antes de publicar, confira:**
- [ ] As 5 páginas abrem e o menu leva a todas elas.
- [ ] O botão "Plataforma de Aulas" abre a plataforma, a partir da Home e de uma página em `pages/`.
- [ ] Projetos e Dashboard carregam os dados (sem mensagem vermelha).
- [ ] No celular: no Chrome/Edge, `F12` → ícone de celular (`Ctrl+Shift+M`), largura ~390 px. O menu ☰ abre e nada "vaza" para os lados.
- [ ] O console (`F12` → aba *Console*) não mostra erros em vermelho.

---

## 9. Publicar no GitHub Pages

O repositório no GitHub se chama `vnf13.github.io`. Por isso o site fica na raiz: `https://vnf13.github.io/`.

1. Envie as alterações para a branch principal (`git add .` → `git commit -m "..."` → `git push`, ou pelo GitHub Desktop).
2. Em **Settings → Pages**, a fonte deve estar em *Deploy from a branch* → `main` / `(root)`.
3. A atualização leva de 1 a 3 minutos. Se a página antiga continuar aparecendo, recarregue com `Ctrl+F5`.

A plataforma vai junto no mesmo envio e fica em `https://vnf13.github.io/plataforma_professor/`.

> Se o repositório `plataforma_professor` (ou `Prof.vnf`) também tiver GitHub Pages ativado, ele terá **outro endereço**. O link do portfólio sempre usa a **cópia que está dentro desta pasta**.

---

## 10. Rotina de manutenção periódica

### Sempre que criar ou terminar um projeto
- [ ] No GitHub: preencher **Description**, **Topics** e, se tiver, **Website** do repositório.
- [ ] Decidir se ele vai para os `destaques` ou para `ignorar` no `config.js`.

### Mensal
- [ ] Abrir Home, Projetos e Dashboard e conferir se os dados carregam.
- [ ] Revisar a lista `ignorar` (repositórios de teste, forks, trabalhos antigos).
- [ ] Atualizar a "pílula" de status da Home ("Estudando ...") se o foco mudou.
- [ ] Clicar nos links externos (LinkedIn, certificados no Drive) para ver se continuam abrindo.

### Semestral
- [ ] Atualizar **Sobre**: texto, trajetória e tecnologias (Home **e** Sobre).
- [ ] Mover tecnologias de "estudando" para "já uso".
- [ ] Trocar a foto, se quiser.
- [ ] Revisar os textos de "Onde eu atuo" e do bloco da Plataforma de Aulas na Home.
- [ ] Rodar o checklist da [seção 8](#8-testar-no-computador) também no celular.

### Anual
- [ ] **Chart.js**: o Dashboard usa uma versão fixa (`chart.js@4.4.1`, em `pages/dashboard.html`). Fixar a versão evita que uma atualização da biblioteca quebre o site. Atualize só se precisar de algo novo, e teste o Dashboard depois.
- [ ] Ver se a API do GitHub mudou algo (sinal: Dashboard ou Projetos param de carregar; veja a [seção 12](#12-resolução-de-problemas)).
- [ ] Adicionar cores de linguagens novas que você passou a usar no objeto `CORES` de `github.js`. As que não estão na lista recebem uma cor automática.

> O **ano do rodapé** é atualizado sozinho, não precisa mexer.

---

## 11. Limitações conhecidas

- **Limite da API**: 60 consultas/hora por visitante sem login. O cache de 30 minutos resolve o uso normal. Quem abrir o Dashboard pela primeira vez com muitos repositórios gasta várias consultas de uma vez.
- **Mapa de atividade**: a API pública só mostra os **últimos ~90 dias** e até 300 eventos públicos. Commits em repositórios **privados** não aparecem, então o mapa pode mostrar menos atividade do que o gráfico do seu perfil no GitHub.
- **Linguagens**: o GitHub mede em bytes de código. Arquivos grandes (HTML gerado, notebooks, scripts AutoHotkey) "pesam" mais que o tempo dedicado a eles. Para tirar um repositório da conta, coloque-o em `ignorar`.
- **Menu e rodapé repetidos** nas 5 páginas: a troca precisa ser manual em cada uma. Mantido assim de propósito, para ficar simples de entender sem JavaScript.
- **Sem formulário de contato**: o site é estático. O contato é por `mailto:` e pelos links.

---

## 12. Resolução de problemas

| Sintoma | Causa provável | Solução |
|---|---|---|
| "Limite de consultas da API do GitHub atingido" | Muitas consultas na última hora | Esperar até 1 hora. Os visitantes que já têm cache não são afetados. |
| Mudei algo no GitHub e o site não atualizou | Cache de 30 minutos | Esperar, ou `F12` → *Application* → *Local Storage* → apagar as chaves `gh:...` e recarregar |
| Um repositório que deveria sumir continua aparecendo | Nome diferente no `ignorar` | Copiar o nome exato da URL do repositório (maiúsculas contam) |
| Gráficos do Dashboard não aparecem, mas as listas sim | Chart.js não carregou (sem internet ou CDN fora do ar) | Recarregar. As listas e números funcionam sem ele. |
| Página sem estilo / imagens quebradas | Caminho relativo errado | Na raiz use `css/...`; em `pages/` use `../css/...` |
| Link "Plataforma de Aulas" dá 404 | Pasta renomeada ou movida | Ver a [seção 2](#2-relação-com-a-plataforma-de-aulas) |
| Menu ☰ não abre no celular | Erro de JavaScript ou `main.js` não carregado | `F12` → *Console*: verificar o erro e se o `<script src="...main.js">` está no fim do `<body>` |
| Alteração não aparece no site publicado | Cache do navegador ou deploy em andamento | `Ctrl+F5`; conferir a aba *Actions* do repositório no GitHub |
