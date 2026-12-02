/* ============================================================================
   DADOS DA PLATAFORMA
   ----------------------------------------------------------------------------
   Este é o ÚNICO arquivo que você precisa editar para manter o site.
   Todas as páginas (início, cursos e calendário) são montadas a partir daqui.

   Regras rápidas:
   - Datas sempre no formato "AAAA-MM-DD"  (ex.: "2026-12-05")
   - Horas sempre no formato "HH:MM"       (ex.: "19:00") — opcional
   - Links que começam com http(s) abrem em nova aba.
     Links sem http são caminhos dentro do próprio site (ex.: "pages/manual.html").
   - Não esqueça a vírgula entre um item e outro!
   - Linhas começando com // são comentários: não aparecem no site.

   Passo a passo de cada lançamento: COMO-USAR.md
   Como o código funciona (para desenvolver): README.md
   ============================================================================ */

window.PLATAFORMA = {

  site: {
    titulo: "V.N.F.13",
    // Endereço do portfólio (site principal). O ícone do menu e o rodapé levam para ele.
    // "../index.html" = um nível acima da pasta da plataforma. Deixe "" para esconder o atalho.
    portfolio: "../index.html",
  },

  // Avisos que aparecem na página inicial e não pertencem a um núcleo específico.
  avisosGerais: [
    {
      data: "2026-11-27",
      titulo: "Nova plataforma no ar!",
      texto: "Agora cada núcleo tem sua própria página com materiais, atividades e calendário. Escolha o seu logo acima.",
    },
  ],

  // Datas que valem para todos os núcleos (feriados, recesso, semana de provas...).
  eventosGerais: [
    // { data: "2026-12-25", titulo: "Natal — sem aula", tipo: "feriado" },
  ],

  /* --------------------------------------------------------------------------
     NÚCLEOS DE ENSINO
     Cada item desta lista vira um cartão na página inicial e uma página própria.
     Para criar um novo, copie o bloco MODELO no final do arquivo.
     -------------------------------------------------------------------------- */
  cursos: [

    /* ============================== NF1 ============================== */
    {
      id: "nf1",                         // usado no endereço: curso.html?id=nf1 (sem espaços/acentos)
      nome: "Utilização de Linguagem para Análise de Dados",
      sigla: "NF1",
      // cor: "#00bcd4",                 // opcional: sem "cor", o site escolhe uma automaticamente
      descricao: "",
      turma: "",                         // ex.: "Turma A — 2026/2"
      horario: "",                       // ex.: "Terças, 19h às 22h"
      local: "",                         // ex.: "Laboratório 3"

      modulos: [
        {
          titulo: "Introdução à Análise de Dados",
          descricao: "O que é análise de dados e preparação do ambiente.",
          materiais: [
            {
              tipo: "slides",
              titulo: "Slides — Aula 1",
              descricao: "Apresentação introdutória: o que é análise de dados.",
              url: "https://docs.google.com/presentation/d/1Xhsw36nnxidTy0r3Mg1MV7ydks-rjGn_/edit?usp=sharing&ouid=114420601902661850065&rtpof=true&sd=true",
            },
            {
              tipo: "manual",
              titulo: "Manual de instalação do JupyterLab",
              descricao: "Passo a passo para instalar o Anaconda e abrir o JupyterLab.",
              url: "pages/manual.html",
            },
            {
              tipo: "codigo",
              titulo: "Exemplo de análise em Python",
              descricao: "Script completo e comentado com Pandas, Seaborn e Matplotlib.",
              url: "pages/exemplo-python.html",
            },
            {
              tipo: "dataset",
              titulo: "DataSets da disciplina",
              descricao: "Arquivos CSV, JSON, XML e Parquet usados nas aulas.",
              url: "https://github.com/Vnf13/Prof.vnf/tree/main/DataSet",
            },
          ],
        },
      ],

      atividades: [],
      eventos: [],
      avisos: [],
    },

    /* ======================= NF3 — Consultas ======================= */
    {
      id: "nf3-consultas",
      nome: "Criação e Estruturação de Banco de Dados por Meio de Consultas",
      sigla: "NF3",
      descricao: "",
      turma: "",
      horario: "",
      local: "",

      modulos: [
        {
          titulo: "Ambiente Virtual para análise de Dados",
          descricao: "Utilizando o Codespace para analise de dados com MySQL",
          materiais: [
            {
              tipo: "manual",
              titulo: "MANUAL DE INSTALAÇÃO E CONFIGURAÇÃO DO MYSQL",
              descricao: "Como montar um ambiente virtual para analise de dados com MySQL.",
              url: "https://docs.google.com/document/d/1g1I1X-w35nhdFarYGf2ke4gF89HMoZL4BEqEvVcQZPE/edit?usp=sharing",
            },
                           {
              tipo: "slides",
              titulo: "Slides — Propriedades AICD.",
              descricao: "Apresentação introdutória: AICD.",
              url: "https://docs.google.com/presentation/d/1cC-azs0_1-vvVwFQ2d_qL_lz0IgGMHAi/edit?usp=sharing&ouid=114420601902661850065&rtpof=true&sd=true",
            },
             {
              tipo: "manual",
              titulo: "Propriedades AICD.",
              descricao: "Compreendendo a importancia da segurança nas transações.",
              url: "https://docs.google.com/document/d/1QlltNicaXSbg0I5C1P7Tcy5btMABKy-9L0Iaig9VaQ0/edit?usp=sharing",
            },
          ],
        },],

      atividades: [{
         titulo: "Atividade I — Simulado do ENADE teórico e pratico",
         tipo: "atividade",
         descricao: "Questões praticas e teoricas baseado na dinamica das provas do ENAD.",
         urlEnunciado: "https://docs.google.com/document/d/1PUUzyoURRzQbaLvIFy06JkFauVunXYwT/edit?usp=sharing&ouid=114420601902661850065&rtpof=true&sd=true",
         urlEntrega: "mailto:vinicius.nascimento.professor@uniatenas.inf.br?subject=Entrega%20de%20Atividade",
            },
                   {
         titulo: "Atividade II — Visões (Views) e Segurança Lógica de Dados",
         tipo: "atividade",
         descricao: "Questões praticas e teoricas baseado na dinamica das provas do ENAD, voltado para criação de Trigger e Views.",
         urlEnunciado: "https://docs.google.com/document/d/1kJTiIkAP6B87tt95BY3MIGErjNGU-57Ry2NZ2jJgTE4/edit?usp=sharing",
         urlEntrega: "mailto:vinicius.nascimento.professor@uniatenas.inf.br?subject=Entrega%20de%20Atividade",
},
      ],
      eventos: [],
      avisos: [],
    },

    /* ==================== NF3 — Desnormalização ==================== */
    {
      id: "nf3-desnormalizacao",
      nome: "Desnormalização do Banco de Dados Utilizando Dataset",
      sigla: "NF3",
      descricao: "",
      turma: "",
      horario: "",
      local: "",
       
      modulos: [
        {
          titulo: "Ambiente Virtual para análise de Dados",
          descricao: "Utilizando o CodEspace para analise de dados com MySQL e Python.",
          materiais: [
            {
              tipo: "manual",
              titulo: "MANUAL DE CONFIGURAÇÃO DO AMBIENTE PYTHON E JUPYTER NOTEBOOK",
              descricao: "Como montar um ambiente virtual para analise de dados com Phyton",
              url: "https://docs.google.com/document/d/1xkKwWRyHBmrYUecEkQhrqskJzaldd8XlgNhWVyDtTEM/edit?usp=sharing",
            },
            {
              tipo: "manual",
              titulo: "MANUAL DE INSTALAÇÃO E CONFIGURAÇÃO DO MYSQL",
              descricao: "Como montar um ambiente virtual para analise de dados com MySQL.",
              url: "https://docs.google.com/document/d/1g1I1X-w35nhdFarYGf2ke4gF89HMoZL4BEqEvVcQZPE/edit?usp=sharing",
            },
          ],
        },
      ],
       
      atividades: [{
         titulo: "Atividade I — Construindo DataSet de Empresas por Região",
         tipo: "atividade",
         descricao: "Utilizando o Google Places API vamos criar um dataset com os dados de empresas na região, com o objetivo de ser utilizado em analise de dados.",
         urlEnunciado: "https://docs.google.com/document/d/10XhdSxt9GbMVwC2LJUwa_SICUJ5e3WvS/edit?usp=sharing&ouid=114420601902661850065&rtpof=true&sd=true",
         urlEntrega: "mailto:vinicius.nascimento.professor@uniatenas.inf.br?subject=Entrega%20de%20Atividade",
            },
                   {
         titulo: "Atividade II — Sincronismo com Trigger",
         tipo: "atividade",
         descricao: "Utilizando o mesmo database da ultima aula, realizar a sincronização por procedure.",
         urlEnunciado: "https://docs.google.com/document/d/10ZZi7i1qFEG1nahqcH32ugpI5ZXOV4nz/edit?usp=sharing&ouid=114420601902661850065&rtpof=true&sd=true",
         urlEntrega: "mailto:vinicius.nascimento.professor@uniatenas.inf.br?subject=Entrega%20de%20Atividade",
},
                  {
         titulo: "Atividade III — Sincronismo com Procedure",
         tipo: "atividade",
         descricao: "Utilizando o mesmo database da ultima aula, realizar a sincronização por procedure.",
         urlEnunciado: "https://docs.google.com/document/d/1c3y08FN-z5-Bblg83fz9XTyoZSo3jMLI/edit?usp=sharing&ouid=114420601902661850065&rtpof=true&sd=true",
         urlEntrega: "mailto:vinicius.nascimento.professor@uniatenas.inf.br?subject=Entrega%20de%20Atividade",
},],
      eventos: [
         { 
            data: "2026-12-08", hora: "19:00", titulo: "Avaliação Global", tipo: "prova", descricao: "Conteúdo dos dois ciclos." 
         },
      ],
       
      avisos: [],
    },

  ],
};

/* ============================================================================
   MODELOS PARA COPIAR (tudo abaixo é comentário — não aparece no site)
   ============================================================================

   ---- Novo núcleo (cole dentro da lista "cursos", com vírgula antes) ----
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

   ---- Módulo com materiais (dentro de "modulos") ----
    {
      titulo: "Módulo 2 — Nome do módulo",
      descricao: "",
      liberarEm: "2026-12-08",          // opcional: fica com 🔒 até essa data
      materiais: [
        // tipo: slides | pdf | dataset | codigo | manual | video | link
        { tipo: "slides",  titulo: "Slides — Aula 2", descricao: "", url: "https://..." },
        { tipo: "dataset", titulo: "conjunto-dados.csv", descricao: "", url: "DataSet/CSV/conjunto-dados.csv" },
      ],
    },

   ---- Atividade (dentro de "atividades") ----
    {
      titulo: "Atividade 1 — ...",
      tipo: "atividade",                // atividade | trabalho | prova
      descricao: "",
      entrega: "2026-12-04",
      hora: "23:59",                    // opcional; sem hora vale até 23:59
      urlEnunciado: "",                 // link do enunciado
      urlEntrega: "",                   // link de entrega (Forms, Classroom...)
    },

   ---- Data importante (dentro de "eventos") ----
    // tipo: prova | aula | feriado | evento
    { data: "2026-12-11", hora: "19:00", titulo: "Prova 1", tipo: "prova", descricao: "" },

   ---- Aviso (dentro de "avisos") ----
    { data: "2026-12-01", titulo: "Título do aviso", texto: "Texto do aviso." },
*/
