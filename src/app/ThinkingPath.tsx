"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Home.module.scss";

function connections(cards: HTMLElement[], width: number) {
  const [design, build, review] = cards;
  const x = (card: HTMLElement, fraction = .5) => card.offsetLeft + card.offsetWidth * fraction;
  const bottom = (card: HTMLElement) => card.offsetTop + card.offsetHeight;

  // Stacked cards have no connecting path or animation loop.
  if (build.offsetTop !== design.offsetTop) return { paths: [], route: "" };

  const y = design.offsetTop;
  const base = bottom(design);
  const start = x(design, .29);
  const enter = x(build, .35);
  const exit = x(build, .65);
  const turn = x(review, .71);
  const depth = y + Math.min(build.offsetHeight * .7, 112);
  // Long Bézier handles give each crest a soft tip and a narrower neck.
  const paths = [
    `M ${start} ${y}
      C ${start} ${y * .72} ${width * .014} ${y * .77} ${width * .035} ${y * .49}
      S ${width * .177} ${y * .08} ${width * .203} ${y * .49}
      S ${width * .292} ${y * .7} ${width * .317} ${y * .48}
      C ${width * .37} ${y * .02} ${enter} ${y * .42} ${enter} ${y}`,
    `M ${exit} ${y}
      C ${exit} ${y * .21} ${width * .632} ${y * .28} ${width * .687} ${y * .58}
      S ${width * .762} ${y * .35} ${width * .81} ${y * .25}
      C ${width * .885} ${y * .07} ${width * .998} ${y * .38} ${width * .958} ${y * .67}
      C ${width * .938} ${y * .815} ${turn} ${y * .8} ${turn} ${y}`,
    `M ${turn} ${base}
      C ${turn} ${base + y * .39} ${width * 1.04} ${base + y * .64} ${width * .893} ${base + y * .82}
      S ${width * .787} ${base + y * .24} ${width * .707} ${base + y * .24}
      S ${width * .64} ${base + y * .74} ${width * .54} ${base + y * .74}
      S ${width * .39} ${base - y * .16} ${width * .325} ${base + y * .49}
      C ${width * .261} ${base + y * 1.13} ${width * .027} ${base + y * .91} ${width * .04} ${base + y * .42}
      C ${width * .047} ${base + y * .16} ${start} ${base + y * .29} ${start} ${base}`,
  ];
  // Enter and leave vertically, with the turn hidden behind the Build card.
  const dive = `C ${enter} ${depth} ${exit} ${depth}`;
  const route = [paths[0], paths[1].replace(/^M/, dive), paths[2].replace(/^M/, "L")].join(" ");
  return { paths, route: route + " Z" };
}

const ink = ["#15b9ad", "#26b4dd", "#a78bef"];

// Keep the sparks in the SVG behind the cards, outside the hit area.
function pulseCard(svg: SVGSVGElement, card: HTMLElement, index: number, speed = 1) {
  const colour = ink[index];
  const layer = card.parentElement!.querySelector("[data-sparks]")!;
  const pulse = card.animate([
    { boxShadow: `0 0 0 1px ${colour}, 0 0 22px ${colour}77` },
    { boxShadow: `0 0 0 6px ${colour}00, 0 0 32px ${colour}00` },
  ], { duration: 520, easing: "ease-out" });

  const bounds = card.parentElement!.parentElement!.getBoundingClientRect();
  const canvas = svg.parentElement!.getBoundingClientRect();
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
  pulse.playbackRate = speed;
  return pulse;
}

// Sample once per layout. Both pen strokes and the travelling arrow follow
// the same displaced points, with a short falloff at the card edges.
function animateInk(svg: SVGSVGElement, paths: string[], route: string) {
  const panel = svg.parentElement!;
  const motion = svg.querySelector("animateMotion")!;
  const groups = svg.querySelectorAll("mask > g");
  const width = svg.clientWidth;
  const curves = paths.map((path, i) => {
    const [line, sketch, ...tips] = groups[i].querySelectorAll("path");
    tips.forEach(tip => tip.removeAttribute("d"));
    line.setAttribute("d", path);
    const length = line.getTotalLength();
    const count = Math.ceil(length / 7);
    const points = Array.from({length: count + 1}, (_, n) => {
      const distance = length * n / count;
      const {x, y} = line.getPointAtLength(distance);
      const a = line.getPointAtLength(Math.max(0, distance - 1));
      const b = line.getPointAtLength(Math.min(length, distance + 1));
      const weight = Math.min(1, distance / 40, (length - distance) / 40);
      return {x, y, nx: (a.y - b.y) * weight / 2, ny: (b.x - a.x) * weight / 2,
        phase: distance / 68 + i * 2, bend: 0};
    });
    const markers = i === 2
      ? [.15, .39, .67, .87]
      : length < 290 ? [.29, .73] : [.19, .54, .82];
    const placeTips = (coords: string[]) => {
      markers.forEach((fraction, index) => {
        const n = Math.round((coords.length - 1) * fraction);
        tips[index].setAttribute("d", "M " + coords[n - 1] + " L " + coords[n]);
      });
    };
    return {line, sketch, points, placeTips, path};
  });
  const pointerRadius = 135;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let pointer: PointerEvent | null = null;
  let frame = 0, visible = false, last = 0;
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "touch") pointer = event;
  };
  const leave = () => { pointer = null; };
  const traveller = motion.parentNode as SVGGElement;
  const cards = panel.querySelectorAll<HTMLElement>(".thinking-card");
  let activePulse: Animation | undefined;
  let lastHit = -1;
  const clearSparks = () => panel.querySelectorAll("[data-sparks]").forEach(layer => layer.replaceChildren());
  const trigger = (index: number) => {
    clearSparks();
    activePulse?.cancel();
    activePulse = pulseCard(svg, cards[index], index);
  };
  const draw = (time: number) => {
    frame = requestAnimationFrame(draw);
    if (time - last < 16) return;
    const ease = 1 - Math.exp(-Math.min(time - last, 50) / 90);
    last = time;
    // The arrow tip reaches the card 12px before its centre, even on a bent path.
    const position = traveller.getCTM();
    if (position) {
      const hit = curves.findIndex(({points}) => {
        const end = points[points.length - 1];
        return Math.hypot(position.e - end.x, position.f - end.y) <= 13;
      });
      if (hit >= 0 && hit !== lastHit) trigger((hit + 1) % cards.length);
      lastHit = hit;
    }
    const rect = pointer && svg.getBoundingClientRect();
    const px = pointer && rect ? pointer.clientX - rect.left : -1000;
    const py = pointer && rect ? pointer.clientY - rect.top : -1000;
    let track = route;
    for (const {line, sketch, points, placeTips, path} of curves) {
      const coords = points.map(p => {
        const dx = px - p.x, dy = py - p.y;
        const influence = Math.max(0, 1 - (dx * dx + dy * dy) / (pointerRadius * pointerRadius));
        p.bend += (18 * influence ** 2 - p.bend) * ease;
        const offset = 5 * Math.sin(time * .0012 + p.phase) + p.bend;
        const x = Math.min(width - 11, p.x + p.nx * offset);
        return x.toFixed(1) + " " + (p.y + p.ny * offset).toFixed(1);
      });
      const d = "M " + coords.join(" L ");
      line.setAttribute("d", d);
      sketch.setAttribute("d", d);
      placeTips(coords);
      // The hidden connectors replace the M command between visible paths.
      track = track.replace(path.slice(1), d.slice(1));
    }
    motion.setAttribute("path", track);
  };
  // Seek on this SVG's own timeline, including the hidden links behind cards.
  const launch = (event: MouseEvent) => {
    const button = event.target instanceof Element && event.target.closest("button[data-step]");
    if (!button || reduced.matches) return;
    const index = Number(button.getAttribute("data-step"));
    trigger(index);
    const track = motion.getAttribute("path")!;
    const segment = curves[index].line.getAttribute("d")!.slice(1);
    const start = track.indexOf(segment);
    if (start < 0) return;
    const measure = document.createElementNS("http://www.w3.org/2000/svg", "path");
    measure.setAttribute("d", track);
    const length = measure.getTotalLength();
    const firstPoint = segment.trim().split(/\s+/).slice(0, 2).join(" ");
    measure.setAttribute("d", track.slice(0, start) + " " + firstPoint);
    svg.setCurrentTime(motion.getSimpleDuration() * (measure.getTotalLength() + 12) / length);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    if (visible && !reduced.matches) {
      svg.unpauseAnimations();
      frame = requestAnimationFrame(draw);
    } else {
      svg.pauseAnimations();
      leave();
      activePulse?.cancel();
      clearSparks();
    }
    if (reduced.matches) {
      curves.forEach(({line, sketch, points, placeTips, path}) => {
        line.setAttribute("d", path);
        sketch.setAttribute("d", path);
        placeTips(points.map(({x, y}) => x + " " + y));
      });
      motion.setAttribute("path", route);
    }
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(svg);
  panel.addEventListener("click", launch);
  panel.addEventListener("pointermove", move);
  panel.addEventListener("pointerleave", leave);
  reduced.addEventListener("change", sync);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    activePulse?.cancel();
    clearSparks();
    panel.removeEventListener("click", launch);
    panel.removeEventListener("pointermove", move);
    panel.removeEventListener("pointerleave", leave);
    reduced.removeEventListener("change", sync);
  };
}

function previewSteps(svg: SVGSVGElement) {
  const mobile = matchMedia("(max-width: 900px) and (hover: none) and (prefers-reduced-motion: no-preference)");
  const cards = svg.parentElement!.querySelectorAll<HTMLElement>(".thinking-card");
  let index = 0;
  let timer: ReturnType<typeof setTimeout>;
  let nextTime = 0;
  let animations: Animation[] = [];
  const observer = new IntersectionObserver(([entry]) => {
    clearTimeout(timer);
    if (!mobile.matches || entry.intersectionRatio < .4) return;
    timer = setTimeout(() => {
      const card = cards[index];
      const plane = card.parentElement!;
      const icon = card.querySelector(".thinking-icon")!;
      const timing = { duration: 640, easing: "ease-in-out" };
      animations = [
        pulseCard(svg, card, index, 1.4),
        plane.animate([
          { transform: "none" },
          { transform: "perspective(760px) translateY(-4px) rotateX(5deg) rotateY(-4deg)" },
          { transform: "none" },
        ], timing),
        icon.animate([{ transform: "none" }, { transform: "rotate(-5deg) scale(1.1)" }, { transform: "none" }], timing),
      ];
      observer.disconnect();
      nextTime = performance.now() + 720;
      index++;
      if (cards[index]) observer.observe(cards[index]);
    }, Math.max(250, nextTime - performance.now()));
  }, { threshold: .4, rootMargin: "0px 0px -88px" });

  function stop() {
    observer.disconnect();
    clearTimeout(timer);
    animations.forEach(animation => animation.cancel());
    svg.parentElement?.querySelectorAll("[data-sparks]").forEach(layer => layer.replaceChildren());
  }
  function sync() {
    stop();
    if (mobile.matches && cards[index]) observer.observe(cards[index]);
  }
  sync();
  mobile.addEventListener("change", sync);
  return () => {
    stop();
    mobile.removeEventListener("change", sync);
  };
}

export function ThinkingPath() {
  const ref = useRef<SVGSVGElement>(null);
  const [{ paths, route }, setGeometry] = useState<{ paths: string[]; route: string }>({ paths: [], route: "" });
  useEffect(() => {
    const panel = ref.current?.parentElement;
    if (!panel) return;
    const cards = Array.from(panel.querySelectorAll<HTMLElement>("." + styles.thinkingStep));
    if (cards.length !== 3) return;
    const observer = new ResizeObserver(() => setGeometry(connections(cards, panel.clientWidth)));
    [panel, ...cards].forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    if (paths.length) return animateInk(ref.current, paths, route);
    if ("IntersectionObserver" in window) return previewSteps(ref.current);
  }, [paths, route]);

  return (
    <svg ref={ref} aria-hidden="true" className={styles.thinkingPath}>
      <defs>
        {ink.map((colour, index) => (
          <radialGradient key={colour} id={`spark-${index}`}>
            <stop stopColor="white" />
            <stop offset=".18" stopColor={colour} />
            <stop offset=".24" stopColor={colour} stopOpacity=".85" />
            <stop offset=".35" stopColor={colour} stopOpacity=".38" />
            <stop offset="1" stopColor={colour} stopOpacity="0" />
          </radialGradient>
        ))}
        <linearGradient id="thinking-flow" gradientUnits="userSpaceOnUse" x2="100%" y2="30%">
          <stop stopColor="#15b9ad" />
          <stop offset=".5" stopColor="#26b4dd" />
          <stop offset="1" stopColor="#a78bef" />
        </linearGradient>
        <radialGradient id="thinking-halo">
          <stop stopColor="#abf7ff" stopOpacity=".95" />
          <stop offset=".42" stopColor="#45d6f4" stopOpacity=".56" />
          <stop offset="1" stopColor="#26b4dd" stopOpacity="0" />
        </radialGradient>
        <marker id="thinking-tip" orient="auto" markerUnits="userSpaceOnUse"
          markerWidth="24" markerHeight="22" refX="12" refY="11">
          <path d="M3 3 Q11 5 21 11 Q12 14 4 20 L9 11 Z" fill="white" />
        </marker>
      </defs>
      {/* The fixed tips share the exact gradient of the line. */}
      <mask id="thinking-ink" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
        {paths.map((path, index) => (
          <g key={index} stroke="white">
            <path d={path} strokeWidth="2.5" />
            <path d={path} strokeWidth="1.2" opacity=".75" pathLength="100"
              strokeDasharray="13 6 24 15 2 6 18 16" transform="translate(1.1 -1.4)" />
            {Array.from({ length: index === 2 ? 4 : 3 }, (_, n) => (
              <path key={n} stroke="none" markerEnd="url(#thinking-tip)" />
            ))}
          </g>
        ))}
      </mask>
      <rect width="100%" height="100%" fill="url(#thinking-flow)" mask="url(#thinking-ink)" />
      {paths.length > 0 && (
        <g className={styles.traveller}>
          <circle r="24" fill="url(#thinking-halo)">
            <animate attributeName="r" values="18;31;18" dur="2.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values=".23;.72;.23" dur="2.6s" repeatCount="indefinite" />
          </circle>
          <path d="M-10 -9 Q1 -7 12 0 Q1 4 -9 10 L-4 0Z" fill="currentColor" stroke="var(--page-background)" strokeWidth="1" />
          <animateMotion path={route} rotate="auto" dur="10.3s" repeatCount="indefinite" />
        </g>
      )}
    </svg>
  );
}

// Small pen sketches echo the three actions without adding another set of labels.
export function ThinkingSketch({ step }: { step: number }) {
  return (
    <svg aria-hidden="true" width="32" height="32" viewBox="0 0 36 36"
      className="thinking-icon" style={{ flex: "none", color: "var(--brand-on-background-medium)" }}
      stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {step === 0 ? (
        <>
          <path d="M5 26 L7 19 Q16 9 23 4 Q26 2 30 8 L14 24 Z M7 19 Q12 19 14 24 M20 7 L26 12 M11 21 L22 10" />
          <path d="M4 31 Q10 27 17 30 T32 28 M26 19 L30 17 M23 23 L28 24" />
        </>
      ) : step === 1 ? (
        <>
          <path d="M4 10 Q11 6 18 4 L32 10 L18 16 Z M4 10 L5 25 L18 32 L31 25 L32 10 M18 16 L18 32 M5 18 L18 24 L31 18" />
          <path d="M11 7 L25 13 L25 20 M11 21 L11 27" />
        </>
      ) : (
        <>
          <path d="M2 19 Q16 1 34 18 Q18 35 2 19 Z M12 18 C12 8 25 9 25 18 S12 27 12 18 Z" />
          <path d="M16 18 L18 20 L22 15 M18 5 L18 2 M9 8 L6 5 M27 8 L30 5 M13 30 Q19 32 24 29" />
        </>
      )}
    </svg>
  );
}
