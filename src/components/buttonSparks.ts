export const ink = ["#15b9ad", "#26b4dd", "#a78bef"];

// Both card edges and action buttons use the same particles and SVG gradients.
export function scatterSparks(layer: Element, bounds: DOMRect, canvas: DOMRect, speed: number) {
  const left = bounds.left - canvas.left;
  const top = bounds.top - canvas.top;
  const {width: w, height: h} = bounds;
  // Start just under the edge. Keep lateral travel inside the viewport.
  for (let side = 0; side < 4; side++) {
    const vertical = side < 2;
    const sign = side % 2 ? 1 : -1;
    const count = vertical ? 13 : 7;
    const neighbour = vertical
      ? (sign < 0 ? top : canvas.height - top - h) > 0 && w > canvas.width * .8
      : (sign < 0 ? left : canvas.width - left - w) > 2;
    const space = sign < 0 ? bounds.left : innerWidth - bounds.right;
    for (let i = 0; i < count; i++) {
      // Mix scattered origins with loose spacing so each side still gets coverage.
      const fraction = .03 + .94 * (Math.random() < .35 ? Math.random() : (i + Math.random()) / count);
      const spark = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      const x = w * (vertical ? fraction : sign > 0 ? 1 : 0);
      const y = h * (vertical ? sign > 0 ? 1 : 0 : fraction);
      spark.setAttribute("cx", String(x));
      spark.setAttribute("cy", String(y));
      spark.setAttribute("r", String(5 + Math.random() * 7));
      spark.setAttribute("fill", `url(#spark-${(i + side) % ink.length})`);
      layer.appendChild(spark);
      const reach = vertical ? (neighbour ? 32 : 70) : Math.min(neighbour ? 14 : 42, space - 5);
      const distance = sign * Math.max(3, reach * (.16 + Math.random() ** 1.35 * .84));
      const spread = (fraction - .5) * 36 + (Math.random() - .5) * 58;
      const drift = vertical
        ? Math.max(6 - bounds.left - x, Math.min(innerWidth - bounds.left - x - 6, spread))
        : spread;
      const inset = -sign * (1 + Math.random() * 7);
      const flight = vertical ? [drift, distance] : [distance, drift];
      const animation = spark.animate([
        { transform: vertical ? `translateY(${inset}px)` : `translateX(${inset}px)`, opacity: 0 },
        { opacity: .55 + Math.random() * .45, offset: .25 + Math.random() * .25 },
        { transform: `translate(${flight[0]}px, ${flight[1]}px)`, opacity: 0 },
      ], { duration: 460 + Math.random() * 400, delay: Math.random() * 110, easing: "ease-out", fill: "both" });
      animation.playbackRate = speed;
      animation.onfinish = () => spark.remove();
    }
  }
}

export function burstAt(target: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !target.animate) return;
  const bounds = target.getBoundingClientRect();
  if (bounds.bottom < 0 || bounds.top > innerHeight) return;
  // Stay at the point of activation while the page scrolls to the selected work.
  const layer = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  layer.setAttribute("aria-hidden", "true");
  layer.classList.add("action-sparks");
  layer.style.left = bounds.left + "px";
  layer.style.top = bounds.top + "px";
  document.body.appendChild(layer);
  scatterSparks(layer, bounds, bounds, 1);
  const remove = () => layer.remove();
  window.setTimeout(remove, 1000);
  return remove;
}
