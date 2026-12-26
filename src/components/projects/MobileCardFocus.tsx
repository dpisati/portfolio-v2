"use client";

import { useEffect } from "react";

// One observer per page keeps adjacent cards from competing for attention.
export function MobileCardFocus() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const mobile = matchMedia("(max-width: 768px) and (hover: none) and (prefers-reduced-motion: no-preference)");
    const cards = document.querySelectorAll<HTMLElement>("[data-mobile-card]");
    const visible = new Set<HTMLElement>();
    let current: HTMLElement | undefined;
    let timer: ReturnType<typeof setTimeout>;
    function select(next?: HTMLElement) {
      if (next === current) return;
      clearTimeout(timer);
      if (current) {
        delete current.dataset.activeCard;
        const previous = current.querySelector<HTMLElement>("[data-preview]");
        if (previous) previous.dataset.preview = "done";
      }
      current = next;
      if (!next) return;
      next.dataset.activeCard = "true";
      const hint = next.querySelector<HTMLElement>("[data-case-hint]");
      if (hint && !hint.dataset.preview) {
        timer = setTimeout(() => { hint.dataset.preview = "true"; }, 550);
      }
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const card = entry.target as HTMLElement;
        if (entry.isIntersecting) visible.add(card);
        else visible.delete(card);
      }
      const bottom = innerHeight - 88;
      let best: HTMLElement | undefined;
      let score = 0;
      for (const card of visible) {
        const rect = card.getBoundingClientRect();
        const height = Math.min(bottom, rect.bottom) - Math.max(0, rect.top);
        if (height < Math.min(rect.height, bottom) * .35) continue;
        const area = height * rect.width;
        const rank = area - Math.abs(rect.top + rect.bottom - bottom) * .1;
        if (rank > score) {
          best = card;
          score = rank;
        }
      }
      select(best);
    }, { threshold: Array.from({ length: 41 }, (_, i) => i / 40), rootMargin: "0px 0px -88px" });
    function reset() {
      observer.disconnect();
      visible.clear();
      select();
    }
    function sync() {
      reset();
      if (mobile.matches) cards.forEach(card => observer.observe(card));
    }
    sync();
    mobile.addEventListener("change", sync);
    return () => {
      reset();
      mobile.removeEventListener("change", sync);
    };
  }, []);
  return null;
}
