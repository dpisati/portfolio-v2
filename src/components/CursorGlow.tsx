"use client";

import { type ReactNode, useEffect, useRef } from "react";

export function CursorGlow({ page = false, tilt = false, children }: { page?: boolean; tilt?: boolean; children?: ReactNode } = {}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const glow = ref.current;
    const host = page ? document.documentElement : glow?.parentElement;
    if (!glow || !host) return;

    const motion = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const plane = tilt ? host.parentElement : null;
    let frame = 0;
    let x = 0;
    let y = 0;
    function reset() {
      if (tilt) {
        plane?.style.removeProperty("--tilt-x");
        plane?.style.removeProperty("--tilt-y");
      }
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
        // Measure the stationary wrapper so tilting never feeds back into the pointer position.
        const bounds = (plane?.parentElement ?? host).getBoundingClientRect();
        if (plane) {
          const axis = (value: number) => Math.max(-1, Math.min(1, value * 2 - 1));
          plane.style.setProperty("--tilt-x", axis((y - bounds.top) / bounds.height) * -8 + "deg");
          plane.style.setProperty("--tilt-y", axis((x - bounds.left) / bounds.width) * 11 + "deg");
        }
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
  }, [page, tilt]);

  return <span ref={ref} className={page ? "page-glow" : "cursor-glow"} aria-hidden="true">{children}</span>;
}
