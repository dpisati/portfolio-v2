const stage = document.querySelector(".stage"),
  choices = [...document.querySelectorAll(".deck button")],
  viewer = document.querySelector("dialog");
let request = 0;
choices.forEach((button) =>
  button.addEventListener("click", async () => {
    if (
      button.getAttribute("aria-pressed") === "true" &&
      !stage.hasAttribute("aria-busy")
    )
      return;
    const id = ++request;
    stage.setAttribute("aria-busy", "true");
    const loaded = await Promise.all(
      ["desktop", "mobile"].map(async (key) => {
        const image = new Image();
        image.src = button.dataset[key];
        image.alt = button.innerText + " · " + key;
        await image.decode();
        return image;
      }),
    ).catch(() => null);
    if (request !== id) return;
    stage.removeAttribute("aria-busy");
    document.querySelector(".tour-error").hidden = !!loaded;
    if (!loaded) return;
    choices.forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button)),
    );
    stage.classList.remove("fresh");
    stage
      .querySelectorAll("img")
      .forEach((img, i) => img.replaceWith(loaded[i]));
    void stage.offsetWidth;
    stage.classList.add("fresh");
  }),
);
stage.querySelectorAll("button").forEach((button) =>
  button.addEventListener("click", () => {
    const shot = button.firstElementChild.cloneNode(true);
    viewer.querySelector(".zoom").replaceChildren(shot);
    viewer.showModal();
    viewer.scrollTop = 0;
  }),
);
viewer.querySelector("button").onclick = () => viewer.close();
viewer.addEventListener("click", (e) => {
  if (e.target === viewer) viewer.close();
});
