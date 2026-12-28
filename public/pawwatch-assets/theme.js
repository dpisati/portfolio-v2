(() => {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  const key = document.currentScript.dataset.product + ".landing.theme";
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  const preferred = () => system.matches ? "dark" : "light";
  function apply() {
    const mode = choice === "light" || choice === "dark" ? choice : preferred();
    root.dataset.theme = mode;
    root.style.colorScheme = mode;
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.media = meta.dataset.mode === mode ? "all" : "not all";
    }
    const button = document.querySelector(".theme-toggle");
    if (!button) return;
    button.setAttribute("aria-pressed", String(mode === "dark"));
    const pt = root.lang.startsWith("pt");
    button.setAttribute("aria-label", pt ? "Tema escuro" : "Dark theme");
    button.title = mode === "dark" ? (pt ? "Usar tema claro" : "Use light theme") :
      (pt ? "Usar tema escuro" : "Use dark theme");
  }
  apply();
  system.addEventListener("change", apply);
  document.addEventListener("DOMContentLoaded", () => {
    new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ["lang"] });
    document.querySelector(".theme-toggle").addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      choice = next === preferred() ? null : next;
      try {
        if (choice) localStorage.setItem(key, choice);
        else localStorage.removeItem(key);
      } catch {}
      apply();
    });
    apply();
  });
})();
