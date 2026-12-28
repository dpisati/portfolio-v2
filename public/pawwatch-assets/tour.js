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

// Give each sketch an independent path. Percentages keep motion proportional on phones.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const sketches = document.querySelectorAll(".hero .doodle");
const flights = new Map();
function drift(icon, from = { translate: "0% 0%", rotate: "0deg", scale: 1 }) {
  if (reduceMotion.matches || !icon.clientWidth) return;
  const random = (limit) => (2 * Math.random() - 1) * limit;
  const to = {
    translate: random(18) + "% " + random(19) + "%",
    rotate: random(12) + "deg",
    scale: 1 + random(0.1),
  };
  const flight = icon.animate([from, to], {
    duration: 2100 + Math.random() * 3500,
    easing: "ease-in-out",
    fill: "forwards",
  });
  flights.set(icon, flight);
  flight.onfinish = () => {
    flight.cancel();
    drift(icon, to);
  };
}
function refreshMotion() {
  for (const flight of flights.values()) {
    flight.onfinish = null;
    flight.cancel();
  }
  flights.clear();
  sketches.forEach((el) => drift(el));
}
reduceMotion.addEventListener("change", refreshMotion);
matchMedia("(max-width:650px)").addEventListener("change", refreshMotion);
refreshMotion();
