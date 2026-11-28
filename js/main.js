/* ============================================================================
   COMPORTAMENTOS COMUNS A TODAS AS PÁGINAS
   - menu "hambúrguer" no celular
   - ano automático no rodapé
   - animação suave quando as seções aparecem na tela
   ============================================================================ */

(function () {
  // Menu no celular
  const botao = document.querySelector(".nav-toggle");
  const menu = document.getElementById("menu");
  if (botao && menu) {
    botao.addEventListener("click", () => {
      const aberto = menu.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", aberto);
    });
    menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      menu.classList.remove("aberto");
      botao.setAttribute("aria-expanded", "false");
    }));
  }

  // Ano do rodapé
  document.querySelectorAll("[data-ano]").forEach(el => { el.textContent = new Date().getFullYear(); });

  // Elementos com class="reveal" aparecem ao rolar a página
  const itens = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const obs = new IntersectionObserver(entradas => {
      entradas.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    itens.forEach(el => obs.observe(el));
  } else {
    itens.forEach(el => el.classList.add("visivel"));
  }

  // Botões "copiar" (ex.: e-mail na página de contato)
  document.querySelectorAll("[data-copiar]").forEach(btn => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copiar);
        const original = btn.textContent;
        btn.textContent = "Copiado ✓";
        setTimeout(() => { btn.textContent = original; }, 1800);
      } catch (e) { /* navegador sem permissão de cópia */ }
    });
  });
})();
