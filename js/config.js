/* ============================================================================
   CONFIGURAÇÃO DO PORTFÓLIO
   ----------------------------------------------------------------------------
   Edite aqui o que muda com o tempo. As páginas leem estes valores.
   (É um .js e não um .json para funcionar também abrindo o arquivo com dois
   cliques, sem servidor — o navegador bloqueia fetch() de arquivos locais.)
   ============================================================================ */

window.SITE_CONFIG = {
  // Usuário do GitHub usado em Projetos, Dashboard e na Home
  github: "Vnf13",

  // Repositórios que NÃO devem aparecer no site
  ignorar: [
    "Lanchonete",
    "projeto_aula_ppw2_2020_01",
    "vnf13.github.io",
  ],

  // Projetos em destaque na Home (nomes exatos dos repositórios, na ordem).
  // Deixe vazio [] para escolher automaticamente (mais estrelas / mais recentes).
  destaques: [],

  // Quantos projetos mostrar na Home
  qtdDestaques: 3,
};
