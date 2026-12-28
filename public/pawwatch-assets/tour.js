const viewer = document.querySelector("dialog");
document.querySelectorAll(".shot").forEach((button) =>
  button.addEventListener("click", () => {
    const image = button.querySelector(".phone").cloneNode(true);
    image.querySelector("img").alt = button.innerText;
    viewer.querySelector(".zoom").replaceChildren(image);
    viewer.showModal();
    viewer.scrollTop = 0;
  }),
);
viewer.querySelector("button").onclick = () => viewer.close();
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});
