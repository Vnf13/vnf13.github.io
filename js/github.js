/* ============================================================================
   GITHUB — funções compartilhadas (Home, Projetos e Dashboard)
   ----------------------------------------------------------------------------
   A API pública do GitHub permite ~60 requisições por hora sem login.
   Por isso as respostas ficam guardadas no navegador (localStorage) por
   30 minutos. Se o limite estourar, o site usa a última cópia guardada.
   ============================================================================ */

(function () {
  const CFG = window.SITE_CONFIG;
  const API = "https://api.github.com";
  const TTL = 30 * 60 * 1000; // 30 minutos

  function esc(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[c]);
  }

  function lerCache(chave) {
    try { return JSON.parse(localStorage.getItem(chave)); } catch (e) { return null; }
  }
  function gravarCache(chave, data) {
    try { localStorage.setItem(chave, JSON.stringify({ t: Date.now(), data })); } catch (e) { /* sem espaço / modo privado */ }
  }

  // Busca JSON com cache. "reduzir" encolhe a resposta antes de guardar.
  async function getJSON(url, reduzir = d => d) {
    const chave = "gh:" + url;
    const cache = lerCache(chave);
    if (cache && Date.now() - cache.t < TTL) return cache.data;

    try {
      const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) {
        throw new Error(res.status === 403 || res.status === 429
          ? "Limite de consultas da API do GitHub atingido. Tente de novo em alguns minutos."
          : `O GitHub respondeu com erro ${res.status}.`);
      }
      const data = reduzir(await res.json());
      gravarCache(chave, data);
      return data;
    } catch (err) {
      if (cache) return cache.data; // usa a cópia antiga em vez de falhar
      throw err;
    }
  }

  /* ---------------------------- consultas ----------------------------- */

  function usuario() {
    return getJSON(`${API}/users/${CFG.github}`);
  }

  async function repositorios() {
    const lista = await getJSON(`${API}/users/${CFG.github}/repos?per_page=100&sort=updated`, repos =>
      repos.map(r => ({
        name: r.name, description: r.description, html_url: r.html_url, homepage: r.homepage,
        language: r.language, stargazers_count: r.stargazers_count, forks_count: r.forks_count,
        created_at: r.created_at, updated_at: r.updated_at, pushed_at: r.pushed_at,
        fork: r.fork, archived: r.archived, topics: r.topics || [], languages_url: r.languages_url,
      })));
    return lista.filter(r => !CFG.ignorar.includes(r.name));
  }

  function eventos() {
    return getJSON(`${API}/users/${CFG.github}/events/public?per_page=100`, evs =>
      evs.map(e => ({
        type: e.type, repo: e.repo?.name, created_at: e.created_at,
        commits: e.payload?.size ?? e.payload?.commits?.length ?? 1,
        ref_type: e.payload?.ref_type, action: e.payload?.action,
      })));
  }

  // Soma os bytes de cada linguagem em todos os repositórios (exceto forks)
  async function linguagens(repos) {
    const totais = {};
    await Promise.all(repos.filter(r => !r.fork).map(async r => {
      try {
        const langs = await getJSON(r.languages_url);
        for (const [lang, bytes] of Object.entries(langs)) totais[lang] = (totais[lang] || 0) + bytes;
      } catch (e) { /* ignora um repositório que falhou */ }
    }));
    return totais;
  }

  /* ---------------------------- utilidades ---------------------------- */

  // Cores oficiais do GitHub para as linguagens mais comuns
  const CORES = {
    "JavaScript": "#f1e05a", "TypeScript": "#3178c6", "Python": "#3572A5", "Java": "#b07219",
    "HTML": "#e34c26", "CSS": "#663399", "SCSS": "#c6538c", "C#": "#178600", "PHP": "#4F5D95",
    "Jupyter Notebook": "#DA5B0B", "Shell": "#89e051", "PowerShell": "#012456", "Batchfile": "#C1F12E",
    "C": "#555555", "C++": "#f34b7d", "Kotlin": "#A97BFF", "Go": "#00ADD8", "Vue": "#41b883",
    "Dockerfile": "#384d54", "TSQL": "#e38c00", "PLpgSQL": "#336790", "Ruby": "#701516",
    "Dart": "#00B4AB", "Angular": "#dd0031",
  };
  function corLinguagem(nome) {
    if (!nome) return "#8b949e";
    if (CORES[nome]) return CORES[nome];
    let h = 0;
    for (const c of nome) h = (h * 31 + c.charCodeAt(0)) % 360;
    return `hsl(${h}, 55%, 55%)`;
  }

  function tempoAtras(data) {
    const seg = (Date.now() - new Date(data)) / 1000;
    const passos = [[31536000, "ano", "anos"], [2592000, "mês", "meses"], [86400, "dia", "dias"],
                    [3600, "hora", "horas"], [60, "minuto", "minutos"]];
    for (const [s, um, varios] of passos) {
      const n = Math.floor(seg / s);
      if (n >= 1) return `há ${n} ${n === 1 ? um : varios}`;
    }
    return "agora há pouco";
  }

  function fmtData(data) {
    return new Date(data).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
  }

  function fmtNum(n) {
    return Number(n || 0).toLocaleString("pt-BR");
  }

  // HTML de um cartão de repositório (Home e Projetos)
  function htmlCardRepo(r) {
    const topics = (r.topics || []).slice(0, 4).map(t => `<span class="tag">${esc(t)}</span>`).join("");
    const demo = r.homepage
      ? `<a href="${esc(r.homepage)}" target="_blank" rel="noopener">Ver online ↗</a>` : "";
    return `
      <article class="repo-card">
        <div class="repo-top">
          <svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.71 1.71.75.75 0 0 1-1.07 1.05A2.5 2.5 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.71A2.5 2.5 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.09a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/></svg>
          <h3><a href="${esc(r.html_url)}" target="_blank" rel="noopener">${esc(r.name)}</a></h3>
          ${r.archived ? '<span class="tag tag-muted">arquivado</span>' : ""}
        </div>
        <p class="repo-desc" title="${esc(r.description || "")}">${esc((r.description || "Sem descrição.").replace(/\*\*|__/g, ""))}</p>
        ${topics ? `<div class="tags">${topics}</div>` : ""}
        <div class="repo-meta">
          ${r.language ? `<span><i class="dot" style="background:${corLinguagem(r.language)}"></i>${esc(r.language)}</span>` : ""}
          <span title="Estrelas">★ ${fmtNum(r.stargazers_count)}</span>
          <span title="Forks">⑂ ${fmtNum(r.forks_count)}</span>
          <span class="muted">atualizado ${tempoAtras(r.pushed_at || r.updated_at)}</span>
        </div>
        <div class="repo-links">
          <a href="${esc(r.html_url)}" target="_blank" rel="noopener">Código ↗</a>
          ${demo}
        </div>
      </article>`;
  }

  window.GH = {
    esc, getJSON, usuario, repositorios, eventos, linguagens,
    corLinguagem, tempoAtras, fmtData, fmtNum, htmlCardRepo,
  };
})();
