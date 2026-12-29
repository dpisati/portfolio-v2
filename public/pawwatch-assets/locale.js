const languages = document.querySelectorAll(".language a");
const isInstallPage = document.currentScript.hasAttribute("data-install");
const installLanguageKey = "pawwatch.install.language";

function defaultLanguage() {
  if (!isInstallPage) return navigator.language;
  try {
    return localStorage.getItem(installLanguageKey) || "en";
  } catch {
    return "en";
  }
}

function selectLanguage() {
  const code =
    new URLSearchParams(location.search).get("lang") || defaultLanguage();
  document.documentElement.lang = code.startsWith("pt") ? "pt-BR" : "en";
  document.querySelectorAll('a[href*="/pawwatch/install"]').forEach((a) => {
    const url = new URL(a.href);
    url.searchParams.set("lang", document.documentElement.lang.slice(0, 2));
    a.href = url.href;
  });
  languages.forEach((link) => {
    if (link.hreflang === document.documentElement.lang)
      link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}
selectLanguage();
languages.forEach((link) =>
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)
      return;
    event.preventDefault();
    if (isInstallPage) {
      try { localStorage.setItem(installLanguageKey, link.hreflang); } catch {}
    }
    if (link.hasAttribute("aria-current")) return;
    const url = new URL(location.href);
    url.searchParams.set("lang", link.hreflang.slice(0, 2));
    history.pushState(null, "", url);
    selectLanguage();
  }),
);
window.addEventListener("popstate", selectLanguage);
