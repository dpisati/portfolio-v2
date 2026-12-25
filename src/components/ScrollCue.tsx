"use client";

import styles from "./DanielScene.module.scss";

export function ScrollCue() {
  return (
    <a
      href="#how-i-think"
      className={styles.scrollCue}
      aria-label="Scroll to How I think"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const { hash } = event.currentTarget;
        const section = document.getElementById(hash.slice(1));
        if (!section) return;

        event.preventDefault();
        if (window.location.hash !== hash) window.history.pushState(null, "", hash);
        section.focus({ preventScroll: true });
        section.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
          block: "start",
        });
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 4v15m-6-6 6 6 6-6" />
      </svg>
    </a>
  );
}
