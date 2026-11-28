/* Calendário mensal com as datas de todos os cursos.
   Endereço: pages/calendario.html  ou  pages/calendario.html?curso=<id> */
(function () {
  "use strict";
  const P = window.Plataforma;
  const esc = P.esc;
  const DIAS_SEMANA = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const MAX_CHIPS = 3;

  const el = {
    grade: document.getElementById("cal-grade"),
    titulo: document.getElementById("cal-titulo"),
    filtro: document.getElementById("cal-curso"),
    diaTitulo: document.getElementById("cal-dia-titulo"),
    diaEventos: document.getElementById("cal-dia-eventos"),
  };

  const parametros = new URLSearchParams(location.search);
  const estado = {
    cursoId: P.getCurso(parametros.get("curso")) ? parametros.get("curso") : "",
    ano: new Date().getFullYear(),
    mes: new Date().getMonth(),
    diaSelecionado: null, // null = mostra todas as datas do mês
  };

  // Filtro de curso
  el.filtro.innerHTML = `<option value="">Todos os cursos</option>` +
    P.cursos().map((c) => `<option value="${esc(c.id)}">${esc(c.nome)}</option>`).join("");
  el.filtro.value = estado.cursoId;
  el.filtro.addEventListener("change", () => {
    estado.cursoId = el.filtro.value;
    const url = new URL(location.href);
    if (estado.cursoId) url.searchParams.set("curso", estado.cursoId);
    else url.searchParams.delete("curso");
    history.replaceState(null, "", url);
    render();
  });

  document.getElementById("cal-anterior").addEventListener("click", () => mudarMes(-1));
  document.getElementById("cal-proximo").addEventListener("click", () => mudarMes(1));
  document.getElementById("cal-hoje").addEventListener("click", () => {
    const h = P.hoje();
    estado.ano = h.getFullYear();
    estado.mes = h.getMonth();
    estado.diaSelecionado = h;
    render();
  });

  el.grade.addEventListener("click", (e) => {
    const celula = e.target.closest("[data-dia]");
    if (!celula) return;
    const [a, m, d] = celula.dataset.dia.split("-").map(Number);
    const clicado = new Date(a, m, d);
    // Clicar de novo no mesmo dia volta para a lista do mês inteiro.
    estado.diaSelecionado = estado.diaSelecionado && P.mesmoDia(estado.diaSelecionado, clicado) ? null : clicado;
    if (m !== estado.mes) { estado.ano = a; estado.mes = m; }
    render();
  });

  function mudarMes(delta) {
    const d = new Date(estado.ano, estado.mes + delta, 1);
    estado.ano = d.getFullYear();
    estado.mes = d.getMonth();
    estado.diaSelecionado = null;
    render();
  }

  function render() {
    const eventos = P.eventos(estado.cursoId || null);
    const primeiro = new Date(estado.ano, estado.mes, 1);
    const inicio = new Date(estado.ano, estado.mes, 1 - primeiro.getDay());
    const diasNoMes = new Date(estado.ano, estado.mes + 1, 0).getDate();
    const totalCelulas = Math.ceil((primeiro.getDay() + diasNoMes) / 7) * 7;
    const h = P.hoje();

    el.titulo.textContent = P.maiuscula(P.fmtData(primeiro, "mes"));

    let html = DIAS_SEMANA.map((d) => `<div class="cal-cabecalho">${d}</div>`).join("");

    for (let i = 0; i < totalCelulas; i++) {
      const dia = new Date(inicio.getFullYear(), inicio.getMonth(), inicio.getDate() + i);
      const doDia = eventos.filter((e) => P.mesmoDia(e.data, dia));
      const classes = ["cal-dia"];
      if (dia.getMonth() !== estado.mes) classes.push("fora-do-mes");
      if (P.mesmoDia(dia, h)) classes.push("hoje");
      if (estado.diaSelecionado && P.mesmoDia(dia, estado.diaSelecionado)) classes.push("selecionado");
      if (doDia.length) classes.push("com-eventos");

      const chips = doDia.slice(0, MAX_CHIPS).map((e) => {
        const tipo = P.TIPOS_EVENTO[e.tipo] || P.TIPOS_EVENTO.evento;
        return `<span class="cal-chip" style="--cor:${esc(P.corDoCurso(e.curso))}" title="${esc(e.titulo)}">${tipo.icone} <span class="cal-chip-texto">${esc(e.titulo)}</span></span>`;
      }).join("");
      const mais = doDia.length > MAX_CHIPS ? `<span class="cal-mais">+${doDia.length - MAX_CHIPS}</span>` : "";
      const rotulo = `${P.fmtData(dia, "longo")}${doDia.length ? `, ${doDia.length} ${doDia.length === 1 ? "evento" : "eventos"}` : ""}`;

      html += `
        <button type="button" class="${classes.join(" ")}"
                data-dia="${dia.getFullYear()}-${dia.getMonth()}-${dia.getDate()}" aria-label="${esc(rotulo)}">
          <span class="cal-numero">${dia.getDate()}</span>
          <span class="cal-chips">${chips}${mais}</span>
        </button>`;
    }
    el.grade.innerHTML = html;

    // Lista abaixo da grade: dia selecionado ou mês inteiro
    let lista;
    if (estado.diaSelecionado) {
      el.diaTitulo.textContent = P.maiuscula(P.fmtData(estado.diaSelecionado, "longo"));
      lista = eventos.filter((e) => P.mesmoDia(e.data, estado.diaSelecionado));
    } else {
      el.diaTitulo.textContent = `Datas de ${P.fmtData(primeiro, "mes")}`;
      lista = eventos.filter((e) => e.data.getMonth() === estado.mes && e.data.getFullYear() === estado.ano);
    }
    el.diaEventos.innerHTML = lista.length
      ? lista.map((e) => P.htmlEvento(e, { mostrarCurso: !estado.cursoId })).join("")
      : `<li>${P.htmlVazio(estado.diaSelecionado ? "Nada marcado para este dia." : "Nada marcado para este mês.")}</li>`;
  }

  render();
})();
