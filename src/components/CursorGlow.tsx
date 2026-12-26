"use client";

import { type ReactNode, useEffect, useRef } from "react";

export function CursorGlow({ page = false, children }: { page?: boolean; children?: ReactNode } = {}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const glow = ref.current;
    const host = page ? document.documentElement : glow?.parentElement;
    if (!glow || !host) return;

    const motion = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    let x = 0;
    let y = 0;
    function reset() {
      if (page) glow?.removeAttribute("data-visible");
      cancelAnimationFrame(frame);
      frame = 0;
    }
    const move = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        if (page) {
          glow.style.transform = "translate3d(" + x + "px," + y + "px,0)";
          glow.dataset.visible = "true";
          frame = 0;
          return;
        }
        const bounds = host.getBoundingClientRect();
        glow.style.setProperty("--glow-x", `${x - bounds.left}px`);
        glow.style.setProperty("--glow-y", `${y - bounds.top}px`);
        frame = 0;
      });
    };
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    return () => {
      reset();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
    };
  }, [page]);

  return <span ref={ref} className={page ? "page-glow" : "cursor-glow"} aria-hidden="true">{children}</span>;
}
