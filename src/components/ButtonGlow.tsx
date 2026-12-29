"use client";

import { useEffect } from "react";

// Delegate once so dynamically opened dialogs and contact feedback work too.
export function ButtonGlow() {
  useEffect(() => {
    const motion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let current: HTMLElement | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;

    function move(event: PointerEvent) {
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!current) return;
        const bounds = current.getBoundingClientRect();
        current.style.setProperty("--spot-x", (100 * (x - bounds.left)) / bounds.width + "%");
        current.style.setProperty("--spot-y", (100 * (y - bounds.top)) / bounds.height + "%");
        current.dataset.lit = "";
      });
    }

    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!current) return;
      delete current.dataset.lit;
      current.removeEventListener("pointermove", move);
      current.removeEventListener("pointerleave", clear);
      current = null;
    }

    function enter(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== "mouse") return;
      const next = event.target instanceof Element
        ? event.target.closest<HTMLElement>("[data-spotlight]:not(:disabled)") : null;
      if (next === current) return;
      clear();
      if (!next) return;
      current = next;
      next.addEventListener("pointermove", move, { passive: true });
      next.addEventListener("pointerleave", clear);
      move(event);
    }

    document.addEventListener("pointerover", enter);
    motion.addEventListener("change", clear);
    window.addEventListener("blur", clear);
    return () => {
      clear();
      document.removeEventListener("pointerover", enter);
      motion.removeEventListener("change", clear);
      window.removeEventListener("blur", clear);
    };
  }, []);
  return null;
}
