"use client";

import { useEffect, useRef } from "react";
import styles from "./about.module.scss";

export function CareerProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = ref.current;
    const list = rail?.parentElement;
    if (!rail || !list) return;
    const markers = Array.from(list.querySelectorAll<HTMLElement>("[data-year]"));
    if (!markers.length) return;

    let frame = 0;
    let offsets: number[] = [];
    const update = () => {
      frame = 0;
      const cursor = window.innerHeight * .42 - list.getBoundingClientRect().top;
      const start = offsets[0];
      const length = offsets[offsets.length - 1] - start;
      const ratio = length > 0 ? Math.max(0, Math.min(1, (cursor - start) / length)) : 0;
      rail.style.setProperty("--progress", String(ratio));
      markers.forEach((el, i) => el.toggleAttribute("data-reached", offsets[i] <= cursor));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(() => {
      offsets = markers.map(el => el.offsetTop + el.offsetHeight / 2);
      rail.style.top = offsets[0] + "px";
      rail.style.height = offsets[offsets.length - 1] - offsets[0] + "px";
      schedule();
    });
    observer.observe(list);
    markers.forEach(el => observer.observe(el));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className={styles.rail} aria-hidden="true" />;
}
