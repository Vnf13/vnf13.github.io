/* ============================================================================
   HOME — números do GitHub + projetos em destaque
   ============================================================================ */

(async function () {
  const CFG = window.SITE_CONFIG;
  const destaquesEl = document.getElementById("destaques");
  const set = (id, valor) => { const el = document.getElementById(id); if (el) el.textContent = valor; };

  GH.usuario()
    .then(u => set("stat-anos", Math.max(1, new Date().getFullYear() - new Date(u.created_at).getFullYear())))
    .catch(() => {});

  try {
    const repos = await GH.repositorios();
    const proprios = repos.filter(r => !r.fork);

    // Números
    set("stat-repos", GH.fmtNum(repos.length));
    set("stat-langs", new Set(repos.map(r => r.language).filter(Boolean)).size);
    const ultimo = repos.map(r => r.pushed_at).filter(Boolean).sort().pop();
    set("stat-ultimo", ultimo ? GH.tempoAtras(ultimo).replace("há ", "") : "—");

    // Destaques: os definidos em config.js ou os mais estrelados/recentes
    let escolhidos = CFG.destaques
      .map(nome => repos.find(r => r.name === nome))
      .filter(Boolean);
    if (!escolhidos.length) {
      escolhidos = [...proprios].sort((a, b) =>
        b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at));
    }
    escolhidos = escolhidos.slice(0, CFG.qtdDestaques);

    destaquesEl.innerHTML = escolhidos.length
      ? escolhidos.map(GH.htmlCardRepo).join("")
      : '<p class="vazio">Nenhum repositório público ainda.</p>';
  } catch (err) {
    console.error(err);
    destaquesEl.innerHTML = `<p class="erro">Não foi possível carregar os projetos. ${GH.esc(err.message)}</p>`;
  }
})();
