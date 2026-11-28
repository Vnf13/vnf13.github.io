/* ============================================================================
   NÚCLEO DA PLATAFORMA
   Funções compartilhadas por todas as páginas: leitura dos dados, datas,
   menu, rodapé e pedaços de HTML reaproveitados (eventos, avisos...).
   Normalmente você não precisa mexer aqui — edite apenas js/dados.js.
   ============================================================================ */
(function () {
  "use strict";

  const DADOS = window.PLATAFORMA || { site: {}, cursos: [] };
  const ROOT = (document.body.dataset.root || ".").replace(/\/$/, "");
  const DIA_MS = 86400000;

  // Cores automáticas: cursos sem o campo "cor" recebem a próxima cor desta lista,
  // na ordem em que aparecem em dados.js (o 1º ciano, o 2º roxo, o 3º azul...).
  const PALETA_CURSOS = ["#00bcd4", "#952aff", "#4c49ea", "#3ecd5e", "#cd3e94", "#f9b234", "#e44002"];
  (DADOS.cursos || []).forEach((curso, i) => {
    if (!curso.cor) curso.cor = PALETA_CURSOS[i % PALETA_CURSOS.length];
  });

  const TIPOS_MATERIAL = {
    slides:  { icone: "📊", rotulo: "Slides" },
    pdf:     { icone: "📄", rotulo: "PDF" },
    dataset: { icone: "🗂️", rotulo: "Dataset" },
    codigo:  { icone: "💻", rotulo: "Código" },
    manual:  { icone: "📘", rotulo: "Manual" },
    video:   { icone: "🎬", rotulo: "Vídeo" },
    link:    { icone: "🔗", rotulo: "Link" },
  };

  const TIPOS_EVENTO = {
    atividade: { icone: "📝", rotulo: "Entrega de atividade" },
    trabalho:  { icone: "📦", rotulo: "Entrega de trabalho" },
    prova:     { icone: "🧪", rotulo: "Prova" },
    aula:      { icone: "🎓", rotulo: "Aula especial" },
    feriado:   { icone: "🏖️", rotulo: "Sem aula" },
    evento:    { icone: "📌", rotulo: "Evento" },
  };

  /* ---------------------------- utilidades ---------------------------- */

  function esc(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[c]);
  }

  // Converte "AAAA-MM-DD" (+ "HH:MM") em Date no fuso local (sem o deslocamento de UTC).
  function parseData(texto, hora) {
    if (!texto) return null;
    const [a, m, d] = String(texto).split("-").map(Number);
    if (!a || !m || !d) return null;
    const data = new Date(a, m - 1, d);
    if (hora) {
      const [h, min] = String(hora).split(":").map(Number);
      data.setHours(h || 0, min || 0, 0, 0);
    }
    return data;
  }

  function inicioDoDia(data) {
    const d = new Date(data);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function hoje() { return inicioDoDia(new Date()); }

  function diasAte(data) {
    return Math.round((inicioDoDia(data) - hoje()) / DIA_MS);
  }

  function mesmoDia(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  const FORMATOS = {
    curto:   { day: "2-digit", month: "short" },
    longo:   { weekday: "long", day: "numeric", month: "long" },
    completo:{ day: "2-digit", month: "2-digit", year: "numeric" },
    mes:     { month: "long", year: "numeric" },
  };

  function fmtData(data, estilo = "longo") {
    return new Intl.DateTimeFormat("pt-BR", FORMATOS[estilo]).format(data);
  }

  function relativo(data) {
    const n = diasAte(data);
    if (n === 0) return "hoje";
    if (n === 1) return "amanhã";
    if (n === -1) return "ontem";
    return n > 0 ? `em ${n} dias` : `há ${-n} dias`;
  }

  function maiuscula(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  }

  /* ------------------------------ links ------------------------------- */

  function ehExterno(url) { return /^https?:/i.test(url || ""); }

  function resolverUrl(url) {
    if (!url) return "";
    if (/^(https?:|mailto:|#)/i.test(url)) return url;
    return ROOT + "/" + url.replace(/^\.?\//, "");
  }

  function attrsLink(url) {
    const externo = ehExterno(url) ? ' target="_blank" rel="noopener"' : "";
    return `href="${esc(resolverUrl(url))}"${externo}`;
  }

  /* ------------------------------ dados ------------------------------- */

  function cursos() { return DADOS.cursos || []; }

  function getCurso(id) { return cursos().find((c) => c.id === id) || null; }

  function corDoCurso(curso) { return (curso && curso.cor) || "#00bcd4"; }

  function moduloLiberado(modulo) {
    const data = parseData(modulo.liberarEm);
    return !data || data <= new Date();
  }

  // Prazo efetivo de uma atividade: sem hora informada, vale até 23:59 do dia.
  function prazoAtividade(atividade) {
    return parseData(atividade.entrega, atividade.hora || "23:59");
  }

  function statusAtividade(atividade) {
    const prazo = prazoAtividade(atividade);
    if (!prazo) return { codigo: "sem-prazo", rotulo: "Sem prazo" };
    if (prazo < new Date()) return { codigo: "encerrada", rotulo: "Encerrada" };
    if (diasAte(prazo) <= 3) return { codigo: "urgente", rotulo: "Prazo próximo" };
    return { codigo: "aberta", rotulo: "Aberta" };
  }

  function contarMateriais(curso) {
    return (curso.modulos || [])
      .filter(moduloLiberado)
      .reduce((total, m) => total + (m.materiais || []).length, 0);
  }

  function contarAtividadesAbertas(curso) {
    return (curso.atividades || []).filter((a) => {
      const s = statusAtividade(a).codigo;
      return s === "aberta" || s === "urgente";
    }).length;
  }

  // Junta atividades, eventos de cada curso e eventos gerais em uma lista ordenada.
  function eventos(cursoId) {
    const lista = [];

    cursos().forEach((curso) => {
      if (cursoId && curso.id !== cursoId) return;

      (curso.atividades || []).forEach((a) => {
        const data = parseData(a.entrega, a.hora);
        if (!data) return;
        lista.push({
          data, hora: a.hora, titulo: a.titulo, tipo: a.tipo || "atividade",
          descricao: a.descricao, curso, url: `pages/curso.html?id=${encodeURIComponent(curso.id)}#atividades`,
        });
      });

      (curso.eventos || []).forEach((e) => {
        const data = parseData(e.data, e.hora);
        if (!data) return;
        lista.push({ data, hora: e.hora, titulo: e.titulo, tipo: e.tipo || "evento", descricao: e.descricao, curso, url: e.url });
      });
    });

    (DADOS.eventosGerais || []).forEach((e) => {
      const data = parseData(e.data, e.hora);
      if (!data) return;
      lista.push({ data, hora: e.hora, titulo: e.titulo, tipo: e.tipo || "evento", descricao: e.descricao, curso: null, url: e.url });
    });

    return lista.sort((a, b) => a.data - b.data);
  }

  function proximosEventos(limite, cursoId) {
    const h = hoje();
    const futuros = eventos(cursoId).filter((e) => e.data >= h);
    return limite ? futuros.slice(0, limite) : futuros;
  }

  function avisos(cursoId) {
    const lista = [];
    cursos().forEach((curso) => {
      if (cursoId && curso.id !== cursoId) return;
      (curso.avisos || []).forEach((a) => lista.push({ ...a, curso, dataObj: parseData(a.data) }));
    });
    if (!cursoId) {
      (DADOS.avisosGerais || []).forEach((a) => lista.push({ ...a, curso: null, dataObj: parseData(a.data) }));
    }
    return lista.sort((a, b) => (b.dataObj || 0) - (a.dataObj || 0));
  }

  /* -------------------------- Google Agenda --------------------------- */

  function googleAgendaUrl(ev) {
    const pad = (n) => String(n).padStart(2, "0");
    const ymd = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
    const ymdhm = (d) => `${ymd(d)}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

    let datas;
    if (ev.hora) {
      const fim = new Date(ev.data.getTime() + 60 * 60000);
      datas = `${ymdhm(ev.data)}/${ymdhm(fim)}`;
    } else {
      const fim = new Date(ev.data);
      fim.setDate(fim.getDate() + 1);
      datas = `${ymd(ev.data)}/${ymd(fim)}`;
    }

    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: ev.curso ? `${ev.titulo} — ${ev.curso.nome}` : ev.titulo,
      dates: datas,
      details: ev.descricao || "",
    });
    return "https://calendar.google.com/calendar/render?" + params.toString();
  }

  /* ------------------------ pedaços de HTML --------------------------- */

  function htmlEvento(ev, opcoes = {}) {
    const tipo = TIPOS_EVENTO[ev.tipo] || TIPOS_EVENTO.evento;
    const passado = (ev.hora ? ev.data : new Date(ev.data.getTime() + DIA_MS - 1)) < new Date();
    const nomeCurso = opcoes.mostrarCurso ? (ev.curso ? ev.curso.nome : "Geral") : "";
    const quando = [maiuscula(fmtData(ev.data, "longo")), ev.hora, relativo(ev.data)].filter(Boolean).join(" · ");
    const titulo = ev.url ? `<a ${attrsLink(ev.url)}>${esc(ev.titulo)}</a>` : esc(ev.titulo);

    return `
      <li class="evento${passado ? " passado" : ""}" style="--cor:${esc(corDoCurso(ev.curso))}">
        <div class="evento-data" aria-hidden="true">
          <span class="evento-dia">${ev.data.getDate()}</span>
          <span class="evento-mes">${esc(fmtData(ev.data, "curto").split(" ").pop().replace(".", ""))}</span>
        </div>
        <div class="evento-info">
          <span class="evento-tipo">${tipo.icone} ${esc(tipo.rotulo)}${nomeCurso ? " · " + esc(nomeCurso) : ""}</span>
          <strong class="evento-titulo">${titulo}</strong>
          <span class="evento-quando">${esc(quando)}</span>
        </div>
        ${passado ? "" : `<a class="evento-agenda" href="${esc(googleAgendaUrl(ev))}" target="_blank" rel="noopener" title="Adicionar ao Google Agenda">+ Agenda</a>`}
      </li>`;
  }

  function htmlAviso(aviso, opcoes = {}) {
    const nomeCurso = opcoes.mostrarCurso ? (aviso.curso ? aviso.curso.nome : "Geral") : "";
    const data = aviso.dataObj ? fmtData(aviso.dataObj, "completo") : "";
    const texto = esc(aviso.texto || "").replace(/\n/g, "<br>");
    return `
      <article class="aviso" style="--cor:${esc(corDoCurso(aviso.curso))}">
        <span class="aviso-meta">${esc([data, nomeCurso].filter(Boolean).join(" · "))}</span>
        <h3>${esc(aviso.titulo)}</h3>
        ${texto ? `<p>${texto}</p>` : ""}
      </article>`;
  }

  function htmlVazio(mensagem) {
    return `<p class="vazio">${esc(mensagem)}</p>`;
  }

  /* -------------------------- menu e rodapé --------------------------- */

  function renderTopo() {
    const el = document.getElementById("topo");
    if (!el) return;
    const pagina = document.body.dataset.page || "";
    const site = DADOS.site || {};
    // A página inicial (index.html) É a página de cursos.
    const itens = [
      ["cursos", "Cursos", "index.html"],
      ["calendario", "Calendário", "pages/calendario.html"],
    ];

    // O ícone leva ao portfólio (site principal); o nome leva à página de cursos.
    const icone = `<img src="${esc(resolverUrl("assets/icons/logo.svg"))}" alt="">`;
    const linkIcone = site.portfolio
      ? `<a href="${esc(resolverUrl(site.portfolio))}" class="logo-portfolio" title="Voltar ao portfólio" aria-label="Voltar ao portfólio">${icone}</a>`
      : icone;

    el.classList.add("site-header");
    el.innerHTML = `
      <nav class="container navbar" aria-label="Navegação principal">
        <div class="logo-link">
          ${linkIcone}
          <a href="${esc(resolverUrl("index.html"))}" class="logo-nome">${esc(site.titulo || "Plataforma de Aulas")}</a>
        </div>
        <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="menu" aria-label="Abrir menu">☰</button>
        <ul class="menu" id="menu">
          ${itens.map(([id, rotulo, url]) => `
            <li><a href="${esc(resolverUrl(url))}"${id === pagina ? ' class="active" aria-current="page"' : ""}>${rotulo}</a></li>
          `).join("")}
        </ul>
      </nav>`;

    // Menu "hambúrguer" no celular
    const botao = el.querySelector(".nav-toggle");
    const menu = el.querySelector(".menu");
    botao.addEventListener("click", () => {
      const aberto = menu.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", String(aberto));
    });
  }

  function renderRodape() {
    const el = document.getElementById("rodape");
    if (!el) return;
    const site = DADOS.site || {};
    el.classList.add("site-footer");
    el.innerHTML = `
      <div class="container">
        <p>© ${new Date().getFullYear()} ${esc(site.titulo || "Plataforma de Aulas")}</p>
        ${site.portfolio ? `<a href="${esc(resolverUrl(site.portfolio))}">← Voltar ao portfólio</a>` : ""}
      </div>`;
  }

  renderTopo();
  renderRodape();

  window.Plataforma = {
    dados: DADOS, TIPOS_MATERIAL, TIPOS_EVENTO,
    esc, parseData, inicioDoDia, hoje, diasAte, mesmoDia, fmtData, relativo, maiuscula,
    ehExterno, resolverUrl, attrsLink,
    cursos, getCurso, corDoCurso, moduloLiberado, prazoAtividade, statusAtividade,
    contarMateriais, contarAtividadesAbertas, eventos, proximosEventos, avisos,
    googleAgendaUrl, htmlEvento, htmlAviso, htmlVazio,
  };
})();
