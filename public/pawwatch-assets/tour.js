const viewer = document.querySelector("dialog");
document.querySelectorAll(".shot").forEach((button) =>
  button.addEventListener("click", () => {
    const image = button.querySelector(".phone").cloneNode(true);
    const shot = image.querySelector("img");
    shot.alt = button.innerText;
    shot.loading = "eager";
    if (shot.dataset.src) shot.src = shot.dataset.src;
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
let inView = !("IntersectionObserver" in window);
if (!inView) {
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    refreshMotion();
  }).observe(document.querySelector(".hero"));
}
document.addEventListener("visibilitychange", refreshMotion);
function drift(icon, from = { translate: "0% 0%", rotate: "0deg", scale: 1 }) {
  if (!inView || document.hidden || reduceMotion.matches || !icon.clientWidth) return;
  const random = (limit) => (2 * Math.random() - 1) * limit;
  const to = {
    translate: random(18) + "% " + random(19) + "%",
    rotate: random(12) + "deg",
    scale: 1 + random(0.1),
  };
  const transform = ({translate,rotate,scale}) =>
    "translate(" + translate.replace(" ", ", ") + ") rotate(" + rotate + ") scale(" + scale + ")";
  const flight = icon.animate([from,to].map(point=>({transform:transform(point)})), {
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

// Native lazy loading can preload the entire gallery on a tall phone.
const gallery = document.querySelectorAll(".shots img[data-src]");
function loadShot(img) {
  img.src = img.dataset.src;
  img.removeAttribute("data-src");
}
if ("IntersectionObserver" in window) {
  const near = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      near.unobserve(entry.target);
      loadShot(entry.target);
    }
  }, {rootMargin:"360px"});
  gallery.forEach(img=>near.observe(img));
} else gallery.forEach(loadShot);
