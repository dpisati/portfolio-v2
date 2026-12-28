for (const pre of document.querySelectorAll("pre")) {
  const group = document.createElement("div"),
    tools = document.createElement("div"),
    button = document.createElement("button"),
    note = document.createElement("span");
  group.className = "command";
  tools.className = "tools";
  note.setAttribute("role", "status");
  button.type = "button";
  const label = () => {
    button.textContent =
      document.documentElement.lang === "en" ? "Copy" : "Copiar";
    note.textContent = "";
  };
  label();
  new MutationObserver(label).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  pre.before(group);
  group.append(tools, pre);
  tools.append(note, button);
  let reset;
  button.addEventListener("click", async () => {
    clearTimeout(reset);
    const pt = document.documentElement.lang === "pt-BR";
    try {
      await navigator.clipboard.writeText(
        pre.querySelector("code").textContent,
      );
      note.textContent = pt ? "Copiado ✓" : "Copied ✓";
    } catch {
      window.getSelection().selectAllChildren(pre);
      note.textContent = pt
        ? "Use Copiar no texto selecionado."
        : "Copy the selected text manually.";
    }
    reset = setTimeout(label, 3500);
  });
}
