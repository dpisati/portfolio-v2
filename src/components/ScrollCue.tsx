"use client";

import { burstAt } from "./buttonSparks";
import styles from "./DanielScene.module.scss";

export function ScrollCue({ label }: { label?: string }) {
  return (
    <a
      href="#selected-work"
      data-spotlight={label ? "solid" : undefined}
      className={label ? styles.workLink : styles.scrollCue}
      aria-label={label ?? "Scroll to selected work"}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const { hash } = event.currentTarget;
        const section = document.getElementById(hash.slice(1));
        if (!section) return;

        event.preventDefault();
        if (label) burstAt(event.currentTarget);
        if (window.location.hash !== hash) window.history.pushState(null, "", hash);
        section.focus({ preventScroll: true });
        section.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
          block: "start",
        });
      }}
    >
      {label ?? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 4v15m-6-6 6 6 6-6" />
      </svg>}
    </a>
  );
}
