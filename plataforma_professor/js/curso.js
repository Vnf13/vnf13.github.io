/* Página de um curso: abas Conteúdo, Atividades, Calendário e Avisos.
   Endereço: pages/curso.html?id=<id-do-curso>#<aba> */
(function () {
  "use strict";
  const P = window.Plataforma;
  const esc = P.esc;
  const site = P.dados.site || {};
  const main = document.getElementById("conteudo-curso");

  const id = new URLSearchParams(location.search).get("id");
  const curso = P.getCurso(id);

  if (!curso) {
    main.innerHTML = `
      <section class="section">
        <div class="container">
          <h1>Curso não encontrado</h1>
          <p>O endereço pode estar incompleto ou o curso foi removido. Escolha um dos cursos abaixo:</p>
          <ul class="lista-simples">
            ${P.cursos().map((c) => `<li><a href="curso.html?id=${encodeURIComponent(c.id)}">${esc(c.nome)}</a></li>`).join("")}
          </ul>
        </div>
      </section>`;
    return;
  }

  document.title = `${curso.nome} - ${site.titulo || "Plataforma de Aulas"}`;
  const cor = P.corDoCurso(curso);
  const eventosCurso = P.eventos(curso.id);
  const avisosCurso = P.avisos(curso.id);
  const meta = [
    curso.turma && `👥 ${curso.turma}`,
    curso.horario && `🕒 ${curso.horario}`,
    curso.local && `📍 ${curso.local}`,
  ].filter(Boolean);

  const ABAS = [
    { id: "conteudo",   rotulo: "Conteúdo",   html: htmlConteudo },
    { id: "atividades", rotulo: "Atividades", html: htmlAtividades, contador: P.contarAtividadesAbertas(curso) },
    { id: "calendario", rotulo: "Calendário", html: htmlCalendario },
    { id: "avisos",     rotulo: "Avisos",     html: htmlAvisos, contador: avisosCurso.length },
  ];

  main.innerHTML = `
    <section class="curso-cabecalho" style="--cor:${esc(cor)}">
      <div class="container">
        <a class="voltar" href="../index.html">← Todos os cursos</a>
        <div class="curso-titulo">
          <span class="curso-sigla">${esc(curso.sigla || curso.nome.slice(0, 2).toUpperCase())}</span>
          <h1>${esc(curso.nome)}</h1>
        </div>
        ${curso.descricao ? `<p>${esc(curso.descricao)}</p>` : ""}
        ${meta.length ? `<ul class="curso-meta">${meta.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>` : ""}
      </div>
    </section>

    <div class="abas-barra" style="--cor:${esc(cor)}">
      <div class="container">
        <div class="abas" role="tablist" aria-label="Seções do curso">
          ${ABAS.map((a) => `
            <button type="button" role="tab" class="aba" id="aba-${a.id}" data-aba="${a.id}" aria-controls="painel-${a.id}">
              ${a.rotulo}${a.contador ? ` <span class="aba-contador">${a.contador}</span>` : ""}
            </button>`).join("")}
        </div>
      </div>
    </div>

    <section class="section secao-curso" style="--cor:${esc(cor)}">
      <div class="container">
        ${ABAS.map((a) => `
          <div role="tabpanel" class="painel-aba" id="painel-${a.id}" aria-labelledby="aba-${a.id}" hidden>
            ${a.html()}
          </div>`).join("")}
      </div>
    </section>`;

  /* ----------------------------- abas ----------------------------- */

  function ativarAba(abaId, atualizarEndereco) {
    if (!ABAS.some((a) => a.id === abaId)) abaId = ABAS[0].id;
    ABAS.forEach((a) => {
      const botao = document.getElementById(`aba-${a.id}`);
      const ativo = a.id === abaId;
      botao.setAttribute("aria-selected", String(ativo));
      botao.tabIndex = ativo ? 0 : -1;
      document.getElementById(`painel-${a.id}`).hidden = !ativo;
    });
    if (atualizarEndereco) history.replaceState(null, "", `#${abaId}`);
  }

  const lista = main.querySelector(".abas");
  lista.addEventListener("click", (e) => {
    const botao = e.target.closest(".aba");
    if (botao) ativarAba(botao.dataset.aba, true);
  });
  // Navegação por setas do teclado entre as abas
  lista.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const atual = ABAS.findIndex((a) => document.getElementById(`aba-${a.id}`).getAttribute("aria-selected") === "true");
    const prox = (atual + (e.key === "ArrowRight" ? 1 : -1) + ABAS.length) % ABAS.length;
    ativarAba(ABAS[prox].id, true);
    document.getElementById(`aba-${ABAS[prox].id}`).focus();
  });
  window.addEventListener("hashchange", () => ativarAba(location.hash.slice(1), false));
  ativarAba(location.hash.slice(1), false);

  /* --------------------------- conteúdo --------------------------- */

  function htmlConteudo() {
    const modulos = curso.modulos || [];
    if (!modulos.length) return P.htmlVazio("Nenhum material publicado ainda.");

    return modulos.map((m) => {
      if (!P.moduloLiberado(m)) {
        return `
          <div class="modulo-bloco bloqueado">
            <span class="modulo-cadeado" aria-hidden="true">🔒</span>
            <div>
              <strong>${esc(m.titulo)}</strong>
              <small>Disponível a partir de ${esc(P.fmtData(P.parseData(m.liberarEm), "longo"))}</small>
            </div>
          </div>`;
      }
      const materiais = m.materiais || [];
      return `
        <details class="modulo-bloco" open>
          <summary>
            <span class="modulo-titulo">${esc(m.titulo)}</span>
            <span class="modulo-qtd">${materiais.length} ${materiais.length === 1 ? "item" : "itens"}</span>
          </summary>
          ${m.descricao ? `<p class="modulo-descricao">${esc(m.descricao)}</p>` : ""}
          ${materiais.length
            ? `<ul class="lista-materiais">${materiais.map(htmlMaterial).join("")}</ul>`
            : P.htmlVazio("Sem materiais neste módulo ainda.")}
        </details>`;
    }).join("");
  }

  function htmlMaterial(mat) {
    const tipo = P.TIPOS_MATERIAL[mat.tipo] || P.TIPOS_MATERIAL.link;
    const adicionado = P.parseData(mat.adicionado);
    const novo = adicionado && P.diasAte(adicionado) > -7 && P.diasAte(adicionado) <= 0;
    const conteudo = `
      <span class="material-icone" aria-hidden="true">${tipo.icone}</span>
      <span class="material-texto">
        <strong>${esc(mat.titulo)}${novo ? ' <span class="selo-novo">novo</span>' : ""}</strong>
        ${mat.descricao ? `<small>${esc(mat.descricao)}</small>` : ""}
      </span>`;

    if (!mat.url) {
      return `<li><div class="material indisponivel">${conteudo}<span class="material-tipo">Em breve</span></div></li>`;
    }
    const externo = P.ehExterno(mat.url);
    const download = !externo && mat.tipo === "dataset" ? " download" : "";
    return `
      <li>
        <a class="material" ${P.attrsLink(mat.url)}${download}>
          ${conteudo}
          <span class="material-tipo">${esc(tipo.rotulo)}${externo ? " ↗" : download ? " ⬇" : ""}</span>
        </a>
      </li>`;
  }

  /* -------------------------- atividades -------------------------- */

  function htmlAtividades() {
    const atividades = (curso.atividades || []).slice();
    if (!atividades.length) return P.htmlVazio("Nenhuma atividade publicada.");

    // Abertas primeiro (prazo mais próximo no topo), depois encerradas (mais recente no topo).
    const abertas = atividades.filter((a) => P.statusAtividade(a).codigo !== "encerrada")
      .sort((a, b) => (P.prazoAtividade(a) || Infinity) - (P.prazoAtividade(b) || Infinity));
    const encerradas = atividades.filter((a) => P.statusAtividade(a).codigo === "encerrada")
      .sort((a, b) => P.prazoAtividade(b) - P.prazoAtividade(a));

    return `
      ${abertas.length ? `<div class="lista-atividades">${abertas.map(htmlAtividade).join("")}</div>`
                       : P.htmlVazio("Nenhuma atividade aberta no momento. 🎉")}
      ${encerradas.length ? `
        <details class="passados">
          <summary>Atividades encerradas (${encerradas.length})</summary>
          <div class="lista-atividades">${encerradas.map(htmlAtividade).join("")}</div>
        </details>` : ""}`;
  }

  function htmlAtividade(a) {
    const status = P.statusAtividade(a);
    const prazo = P.prazoAtividade(a);
    const tipo = P.TIPOS_EVENTO[a.tipo] || P.TIPOS_EVENTO.atividade;
    const textoPrazo = prazo
      ? `Entrega: ${P.fmtData(prazo, "longo")} às ${a.hora || "23:59"} (${P.relativo(prazo)})`
      : "Sem data de entrega";

    const acoes = [];
    if (a.urlEnunciado) acoes.push(`<a class="btn-secundario" ${P.attrsLink(a.urlEnunciado)}>📄 Ver enunciado</a>`);
    if (a.urlEntrega && status.codigo !== "encerrada") acoes.push(`<a class="btn-primary" ${P.attrsLink(a.urlEntrega)}>📤 Entregar</a>`);
    if (prazo && status.codigo !== "encerrada") {
      acoes.push(`<a class="btn-secundario" href="${esc(P.googleAgendaUrl({ data: prazo, hora: a.hora || "23:59", titulo: a.titulo, descricao: a.descricao, curso }))}" target="_blank" rel="noopener">📅 Google Agenda</a>`);
    }

    return `
      <article class="atividade status-${status.codigo}">
        <div class="atividade-topo">
          <span class="chip chip-${status.codigo}">${esc(status.rotulo)}</span>
          <span class="atividade-tipo">${tipo.icone} ${esc(a.tipo === "prova" ? "Prova" : a.tipo === "trabalho" ? "Trabalho" : "Atividade")}</span>
        </div>
        <h3>${esc(a.titulo)}</h3>
        <p class="atividade-prazo">${esc(P.maiuscula(textoPrazo))}</p>
        ${a.descricao ? `<p>${esc(a.descricao)}</p>` : ""}
        ${acoes.length ? `<div class="atividade-acoes">${acoes.join("")}</div>` : ""}
      </article>`;
  }

  /* -------------------------- calendário -------------------------- */

  function htmlCalendario() {
    const h = P.hoje();
    const futuros = eventosCurso.filter((e) => e.data >= h);
    const passados = eventosCurso.filter((e) => e.data < h).reverse();

    return `
      ${futuros.length
        ? `<ul class="lista-eventos">${futuros.map((e) => P.htmlEvento(e)).join("")}</ul>`
        : P.htmlVazio("Nenhuma data futura marcada para este curso.")}
      <a class="link-mais" href="calendario.html?curso=${encodeURIComponent(curso.id)}">Ver no calendário mensal →</a>
      ${passados.length ? `
        <details class="passados">
          <summary>Datas passadas (${passados.length})</summary>
          <ul class="lista-eventos">${passados.map((e) => P.htmlEvento(e)).join("")}</ul>
        </details>` : ""}`;
  }

  /* ---------------------------- avisos ---------------------------- */

  function htmlAvisos() {
    return avisosCurso.length
      ? `<div class="lista-avisos">${avisosCurso.map((a) => P.htmlAviso(a)).join("")}</div>`
      : P.htmlVazio("Nenhum aviso para este curso.");
  }
})();
