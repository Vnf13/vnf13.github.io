/* ============================================================================
   DASHBOARD DO GITHUB
   Cada bloco carrega de forma independente: se um falhar, os outros aparecem.
   ============================================================================ */

(function () {
  const $ = id => document.getElementById(id);
  const css = nome => getComputedStyle(document.documentElement).getPropertyValue(nome).trim();
  const temChart = typeof window.Chart !== "undefined";

  if (temChart) {
    Chart.defaults.color = css("--muted");
    Chart.defaults.font.family = css("--font");
    Chart.defaults.borderColor = css("--border");
  }

  const erro = msg => `<span class="erro">${GH.esc(msg)}</span>`;

  /* ------------------------------ Perfil ------------------------------ */
  GH.usuario().then(u => {
    $("perfil").innerHTML = `
      <img src="${GH.esc(u.avatar_url)}" alt="Avatar de ${GH.esc(u.login)}" width="84" height="84">
      <div class="info">
        <h2>${GH.esc(u.name || u.login)}</h2>
        <a class="login" href="${GH.esc(u.html_url)}" target="_blank" rel="noopener">@${GH.esc(u.login)}</a>
        ${u.bio ? `<p class="bio">${GH.esc(u.bio)}</p>` : ""}
        <div class="meta">
          ${u.location ? `<span>📍 ${GH.esc(u.location)}</span>` : ""}
          ${u.company ? `<span>🏢 ${GH.esc(u.company)}</span>` : ""}
          <span>📅 No GitHub desde ${GH.fmtData(u.created_at)}</span>
          <span>👥 ${GH.fmtNum(u.following)} seguindo</span>
        </div>
      </div>
      <a class="btn btn-ghost btn-sm" href="${GH.esc(u.html_url)}" target="_blank" rel="noopener">Ver no GitHub ↗</a>`;
    $("k-seguidores").textContent = GH.fmtNum(u.followers);
    $("k-anos").textContent = Math.max(1, new Date().getFullYear() - new Date(u.created_at).getFullYear());
  }).catch(e => { $("perfil").innerHTML = erro("Perfil indisponível. " + e.message); });

  /* ------------------------ Repositórios e afins ---------------------- */
  GH.repositorios().then(repos => {
    $("k-repos").textContent = GH.fmtNum(repos.length);

    renderTabela(repos);
    renderAnos(repos);
    GH.linguagens(repos).then(renderLinguagens)
      .catch(e => { $("lista-langs").innerHTML = `<li>${erro(e.message)}</li>`; });
  }).catch(e => {
    $("tabela-repos").innerHTML = `<tr><td colspan="5">${erro(e.message)}</td></tr>`;
    $("lista-langs").innerHTML = `<li>${erro(e.message)}</li>`;
  });

  function renderTabela(repos) {
    const linhas = [...repos].sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at)).map(r => `
      <tr>
        <td><a href="${GH.esc(r.html_url)}" target="_blank" rel="noopener">${GH.esc(r.name)}</a>${r.fork ? ' <span class="tag tag-muted">fork</span>' : ""}</td>
        <td>${r.language ? `<i class="dot" style="background:${GH.corLinguagem(r.language)}"></i> ${GH.esc(r.language)}` : '<span class="muted">—</span>'}</td>
        <td class="num">${GH.fmtNum(r.stargazers_count)}</td>
        <td class="num">${GH.fmtNum(r.forks_count)}</td>
        <td class="muted">${GH.tempoAtras(r.pushed_at || r.updated_at)}</td>
      </tr>`);
    $("tabela-repos").innerHTML = linhas.join("") || '<tr><td colspan="5" class="vazio">Nenhum repositório.</td></tr>';
  }

  function renderLinguagens(totais) {
    $("k-langs").textContent = Object.keys(totais).length;
    const soma = Object.values(totais).reduce((a, b) => a + b, 0);
    if (!soma) { $("lista-langs").innerHTML = '<li class="vazio">Sem dados de linguagens.</li>'; return; }

    let itens = Object.entries(totais).sort((a, b) => b[1] - a[1]);
    if (itens.length > 7) {
      const outras = itens.slice(6).reduce((s, [, v]) => s + v, 0);
      itens = [...itens.slice(0, 6), ["Outras", outras]];
    }
    const cor = nome => nome === "Outras" ? "#5a636e" : GH.corLinguagem(nome);

    $("lista-langs").innerHTML = itens.map(([nome, bytes]) => {
      const pct = (bytes / soma) * 100;
      return `
        <li>
          <i class="dot" style="background:${cor(nome)}"></i>
          <span>${GH.esc(nome)}</span>
          <span class="pct">${pct.toFixed(1).replace(".", ",")}%</span>
          <div class="barra"><span style="width:${pct}%;background:${cor(nome)}"></span></div>
        </li>`;
    }).join("");

    if (!temChart) return;
    new Chart($("grafico-langs"), {
      type: "doughnut",
      data: {
        labels: itens.map(([n]) => n),
        datasets: [{
          data: itens.map(([, v]) => v),
          backgroundColor: itens.map(([n]) => cor(n)),
          borderColor: css("--surface"),
          borderWidth: 3,
          hoverOffset: 6,
        }],
      },
      options: {
        cutout: "68%",
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: c => ` ${c.label}: ${((c.parsed / soma) * 100).toFixed(1).replace(".", ",")}%` } },
        },
      },
    });
  }

  function renderAnos(repos) {
    if (!temChart || !repos.length) return;
    const contas = {};
    repos.forEach(r => { const a = new Date(r.created_at).getFullYear(); contas[a] = (contas[a] || 0) + 1; });
    const primeiro = Math.min(...Object.keys(contas).map(Number));
    const atual = new Date().getFullYear();
    const anos = [];
    for (let a = primeiro; a <= atual; a++) anos.push(a);

    new Chart($("grafico-anos"), {
      type: "bar",
      data: {
        labels: anos,
        datasets: [{
          label: "Repositórios",
          data: anos.map(a => contas[a] || 0),
          backgroundColor: css("--primary"),
          borderRadius: 6,
          maxBarThickness: 42,
        }],
      },
      options: {
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true, ticks: { precision: 0 } },
        },
      },
    });
  }

  /* ------------------------- Eventos (feed + mapa) -------------------- */
  GH.eventos().then(evs => {
    renderFeed(evs);
    renderHeatmap(evs);
  }).catch(e => {
    $("feed").innerHTML = `<li>${erro(e.message)}</li>`;
    $("heatmap-sub").innerHTML = erro(e.message);
  });

  function descreverEvento(e) {
    const repo = `<a href="https://github.com/${GH.esc(e.repo)}" target="_blank" rel="noopener">${GH.esc(e.repo.split("/")[1] || e.repo)}</a>`;
    const acoes = { opened: "abriu", closed: "fechou", reopened: "reabriu", merged: "mesclou" };
    switch (e.type) {
      case "PushEvent": return ["⬆", `${e.commits} commit${e.commits === 1 ? "" : "s"} em ${repo}`];
      case "CreateEvent": return ["✚", `criou ${e.ref_type === "repository" ? "o repositório" : (e.ref_type === "branch" ? "uma branch em" : "uma tag em")} ${repo}`];
      case "DeleteEvent": return ["✕", `removeu ${e.ref_type === "branch" ? "uma branch" : "uma tag"} de ${repo}`];
      case "WatchEvent": return ["★", `deu estrela em ${repo}`];
      case "ForkEvent": return ["⑂", `fez fork de ${repo}`];
      case "PullRequestEvent": return ["⇄", `${acoes[e.action] || e.action} um pull request em ${repo}`];
      case "IssuesEvent": return ["!", `${acoes[e.action] || e.action} uma issue em ${repo}`];
      case "PublicEvent": return ["🌐", `tornou ${repo} público`];
      case "ReleaseEvent": return ["🏷", `publicou uma release em ${repo}`];
      default: return ["•", `${GH.esc(e.type.replace("Event", ""))} em ${repo}`];
    }
  }

  function renderFeed(evs) {
    const itens = evs.slice(0, 8).map(e => {
      const [ic, txt] = descreverEvento(e);
      return `<li><span class="ic">${ic}</span><span>${txt}</span><time datetime="${GH.esc(e.created_at)}">${GH.tempoAtras(e.created_at)}</time></li>`;
    });
    $("feed").innerHTML = itens.join("") || '<li class="vazio">Nenhuma atividade pública recente.</li>';
  }

  function chaveDia(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function renderHeatmap(evs) {
    const porDia = {};
    evs.forEach(e => {
      const k = chaveDia(new Date(e.created_at));
      porDia[k] = (porDia[k] || 0) + (e.type === "PushEvent" ? e.commits : 1);
    });

    // 13 semanas, colunas de domingo a sábado, terminando hoje
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    const inicio = new Date(hoje);
    inicio.setDate(hoje.getDate() - (12 * 7 + hoje.getDay()));

    const nivel = n => n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 9 ? 3 : 4;
    const celulas = [];
    let total = 0;
    for (let d = new Date(inicio); d <= hoje; d.setDate(d.getDate() + 1)) {
      const n = porDia[chaveDia(d)] || 0;
      total += n;
      const rotulo = `${n} contribuiç${n === 1 ? "ão" : "ões"} em ${d.toLocaleDateString("pt-BR")}`;
      celulas.push(`<i data-n="${nivel(n)}" title="${rotulo}"></i>`);
    }
    $("heatmap").innerHTML = celulas.join("");

    // Resumo ao lado do mapa
    const diasAtivos = Object.keys(porDia).filter(k => k >= chaveDia(inicio)).length;
    let seq = 0, maior = 0;
    for (let d = new Date(inicio); d <= hoje; d.setDate(d.getDate() + 1)) {
      seq = porDia[chaveDia(d)] ? seq + 1 : 0;
      maior = Math.max(maior, seq);
    }
    const porRepo = {};
    evs.forEach(e => { porRepo[e.repo] = (porRepo[e.repo] || 0) + 1; });
    const topo = Object.entries(porRepo).sort((a, b) => b[1] - a[1])[0];
    const commits = evs.filter(e => e.type === "PushEvent").reduce((s, e) => s + e.commits, 0);
    const item = (rotulo, valor) => `<div><dt>${rotulo}</dt><dd>${valor}</dd></div>`;
    $("resumo-atividade").innerHTML = [
      item("Commits", GH.fmtNum(commits)),
      item("Dias com atividade", GH.fmtNum(diasAtivos)),
      item("Maior sequência", `${maior} dia${maior === 1 ? "" : "s"}`),
      item("Repositório mais ativo", topo ? GH.esc(topo[0].split("/")[1] || topo[0]) : "—"),
    ].join("");
    $("heatmap-sub").textContent = `${GH.fmtNum(total)} contribuições públicas nas últimas 13 semanas`;
  }
})();
