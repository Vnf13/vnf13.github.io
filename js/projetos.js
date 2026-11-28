/* ============================================================================
   PROJETOS — lista com busca, filtro por linguagem e ordenação
   ============================================================================ */

(async function () {
  const lista = document.getElementById("lista-projetos");
  const busca = document.getElementById("busca");
  const ordem = document.getElementById("ordem");
  const filtroEl = document.getElementById("filtro-langs");
  const contagem = document.getElementById("contagem");

  let repos = [];
  let linguagem = ""; // "" = todas

  function render() {
    const termo = busca.value.trim().toLowerCase();
    let itens = repos.filter(r =>
      (!linguagem || r.language === linguagem) &&
      (!termo || [r.name, r.description, ...(r.topics || [])].join(" ").toLowerCase().includes(termo)));

    const criterios = {
      recentes: (a, b) => new Date(b.pushed_at) - new Date(a.pushed_at),
      estrelas: (a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at),
      nome: (a, b) => a.name.localeCompare(b.name, "pt-BR"),
    };
    itens.sort(criterios[ordem.value]);

    contagem.textContent = `${itens.length} de ${repos.length} projetos`;
    lista.innerHTML = itens.length
      ? itens.map(GH.htmlCardRepo).join("")
      : '<p class="vazio">Nenhum projeto encontrado com esse filtro.</p>';
  }

  function renderFiltros() {
    const contas = {};
    repos.forEach(r => { if (r.language) contas[r.language] = (contas[r.language] || 0) + 1; });
    const langs = Object.entries(contas).sort((a, b) => b[1] - a[1]);

    filtroEl.innerHTML = [
      `<button type="button" class="filtro-lang" data-lang="" aria-pressed="true">Todas</button>`,
      ...langs.map(([l, n]) => `
        <button type="button" class="filtro-lang" data-lang="${GH.esc(l)}" aria-pressed="false">
          <i class="dot" style="background:${GH.corLinguagem(l)}"></i>${GH.esc(l)} <span class="muted">${n}</span>
        </button>`),
    ].join("");

    filtroEl.addEventListener("click", e => {
      const btn = e.target.closest(".filtro-lang");
      if (!btn) return;
      linguagem = btn.dataset.lang;
      filtroEl.querySelectorAll(".filtro-lang").forEach(b => b.setAttribute("aria-pressed", b === btn));
      render();
    });
  }

  try {
    repos = await GH.repositorios();
    renderFiltros();
    render();
    busca.addEventListener("input", render);
    ordem.addEventListener("change", render);
  } catch (err) {
    console.error(err);
    lista.innerHTML = `<p class="erro">Não foi possível carregar os repositórios. ${GH.esc(err.message)}</p>`;
  }
})();
