/* Página inicial = página de Cursos: cards dos cursos (topo) e quadro com próximas datas e avisos (abaixo). */
(function () {
  "use strict";
  const P = window.Plataforma;
  const site = P.dados.site || {};

  if (site.titulo) document.title = `Cursos - ${site.titulo}`;

  // Cards dos cursos
  const cursos = P.cursos();
  document.getElementById("lista-cursos").innerHTML = cursos.length
    ? cursos.map(cardCurso).join("")
    : P.htmlVazio("Nenhum curso cadastrado ainda. Adicione um em js/dados.js.");

  // Próximas datas (de todos os cursos)
  const proximas = P.proximosEventos(6);
  document.getElementById("proximas-datas").innerHTML = proximas.length
    ? proximas.map((ev) => P.htmlEvento(ev, { mostrarCurso: true })).join("")
    : `<li>${P.htmlVazio("Nenhuma data marcada por enquanto.")}</li>`;

  // Avisos mais recentes
  const avisos = P.avisos().slice(0, 4);
  document.getElementById("avisos").innerHTML = avisos.length
    ? avisos.map((a) => P.htmlAviso(a, { mostrarCurso: true })).join("")
    : P.htmlVazio("Nenhum aviso no momento.");

  function cardCurso(curso) {
    const nMateriais = P.contarMateriais(curso);
    const nAbertas = P.contarAtividadesAbertas(curso);
    const meta = [
      curso.turma && `👥 ${curso.turma}`,
      curso.horario && `🕒 ${curso.horario}`,
      curso.local && `📍 ${curso.local}`,
    ].filter(Boolean);

    return `
      <a class="curso-card" href="pages/curso.html?id=${encodeURIComponent(curso.id)}" style="--cor:${P.esc(P.corDoCurso(curso))}">
        <div class="curso-card-topo">
          <span class="curso-sigla">${P.esc(curso.sigla || curso.nome.slice(0, 2).toUpperCase())}</span>
          <span class="curso-abrir" aria-hidden="true">Acessar →</span>
        </div>
        <h3>${P.esc(curso.nome)}</h3>
        ${curso.descricao ? `<p>${P.esc(curso.descricao)}</p>` : ""}
        ${meta.length ? `<ul class="curso-meta">${meta.map((m) => `<li>${P.esc(m)}</li>`).join("")}</ul>` : ""}
        <div class="curso-contadores">
          <span>📚 ${nMateriais} ${nMateriais === 1 ? "material" : "materiais"}</span>
          <span${nAbertas ? ' class="destaque"' : ""}>📝 ${nAbertas} ${nAbertas === 1 ? "atividade aberta" : "atividades abertas"}</span>
        </div>
      </a>`;
  }
})();
