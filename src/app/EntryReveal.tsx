"use client";

import { useEffect } from "react";
import styles from "./Home.module.scss";

const interval = 140;
const maxWait = 980;

// One clock per page, so neighbouring blocks don't restart the stagger
// when they cross the viewport boundary a frame or two apart.
export function RevealSequence() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const positions = steps.map(step => step.getBoundingClientRect().top);
    // Continue the hero's CSS sequence if the next section is already visible.
    const hero = document.querySelector(".portfolio-intro");
    const remaining = hero?.getAnimations({ subtree: true }).filter(animation =>
      animation.effect?.getTiming().iterations === 1
    ).map(animation =>
      (animation.effect?.getTiming().delay ?? 0) - Number(animation.currentTime) + interval
    ) ?? [];
    let nextStart = performance.now() + Math.max(0, ...remaining);
    let timer: number | undefined;
    const queue = new Set<HTMLElement>();

    function schedule() {
      if (!queue.size || timer !== undefined) return;
      const wait = Math.max(0, nextStart - performance.now());
      // Don't wait for an offscreen hero after a quick swipe or anchor jump.
      timer = window.setTimeout(() => {
        timer = undefined;
        const step = steps.find(item => queue.has(item));
        if (!step) return;
        queue.delete(step);
        observer.unobserve(step);
        step.classList.add(styles.entered);
        step.classList.remove(styles.waiting);
        nextStart = performance.now() + Math.min(interval, maxWait / Math.max(1, queue.size));
        schedule();
      }, window.scrollY > 0 ? Math.min(interval, wait) : wait);
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const step = entry.target as HTMLElement;
        if (!step.classList.contains(styles.waiting)) continue;
        if (entry.isIntersecting) queue.add(step);
        else if (queue.has(step)) finish(step);
      }
      schedule();
    });

    function finish(step: HTMLElement) {
      observer.unobserve(step);
      step.classList.remove(styles.waiting, styles.entered, styles.offscreen);
      queue.delete(step);
    }
    function onFocus(event: FocusEvent) {
      const target = (event.target as Element).closest<HTMLElement>("[data-reveal]");
      if (target) finish(target);
    }
    function stop() {
      window.clearTimeout(timer);
      observer.disconnect();
      steps.forEach(finish);
      document.removeEventListener("focusin", onFocus);
      motion.removeEventListener("change", stop);
    }

    steps.forEach((step, index) => {
      if (step.matches(":focus-within") || positions[index] < 0) return;
      // Never move text that is already visible on load or history navigation.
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
