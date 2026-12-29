"use client";

import { useEffect } from "react";
import styles from "./Home.module.scss";

const interval = 140;
const scrollBudget = 220;

// One clock per page, so neighbouring blocks don't restart the stagger
// when they cross the viewport boundary a frame or two apart.
export function RevealSequence() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const sections = document.querySelectorAll<HTMLElement>(
      "[data-scene], .mindset-title, .mindset-closing, [data-scroll-cue]",
    );
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-motion-paused", !entry.isIntersecting);
      }
    });
    sections.forEach(el => observer.observe(el));
    return () => {
      observer.disconnect();
      sections.forEach(el => el.removeAttribute("data-motion-paused"));
    };
  }, []);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const positions = steps.map(step => step.getBoundingClientRect().top);
    const isHome = Boolean(document.querySelector(".portfolio-intro"));
    let nextStart = 0;
    // Let the compositor handle the stagger. A fast swipe should never
    // leave a backlog of timers for sections the reader has already passed.
    const observer = new IntersectionObserver(entries => {
      const incoming = entries.filter(entry => entry.isIntersecting);
      if (!incoming.length) return;
      const now = performance.now();
      const scrolling = isHome || window.scrollY > 0;
      const budget = scrolling ? scrollBudget : 980;
      const lead = Math.min(scrolling ? 60 : budget, Math.max(0, nextStart - now));
      const gap = Math.min(interval, (budget - lead) / Math.max(1, incoming.length - 1));

      // Observe in document order, including when several sections arrive together.
      incoming.forEach(({ target }, index) => {
        const step = target as HTMLElement;
        if (!step.classList.contains(styles.waiting)) return;
        observer.unobserve(step);
        const delay = lead + index * gap;
        step.style.setProperty("--entry-delay", delay + "ms");
        step.classList.add(styles.entered);
        step.classList.remove(styles.waiting);
        nextStart = now + delay + interval;
      });
    }, { rootMargin: "0px 0px 64px" });

    function finish(step: HTMLElement) {
      observer.unobserve(step);
      step.classList.remove(styles.waiting, styles.entered, styles.offscreen);
      step.style.removeProperty("--entry-delay");
    }
    function onFocus(event: FocusEvent) {
      const target = (event.target as Element).closest<HTMLElement>("[data-reveal]");
      if (target) finish(target);
    }
    function stop() {
      observer.disconnect();
      steps.forEach(finish);
      document.removeEventListener("focusin", onFocus);
      motion.removeEventListener("change", stop);
    }

    steps.forEach((step, index) => {
      if (step.matches(":focus-within") || positions[index] < 0) return;
      // Keep visible homepage content at its server-rendered opacity through hydration.
      if (isHome && positions[index] < innerHeight) return;
      if (positions[index] >= innerHeight) step.classList.add(styles.offscreen);
      step.classList.add(styles.waiting);
      observer.observe(step);
    });
    document.addEventListener("focusin", onFocus);
    motion.addEventListener("change", stop);
    return stop;
  }, []);
  return null;
}
