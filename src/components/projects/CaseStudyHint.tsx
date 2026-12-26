"use client";

import { useEffect, useRef } from "react";
import styles from "./ProjectPreviewCard.module.scss";

export function CaseStudyHint({ featured }: { featured?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hint = ref.current;
    if (!featured || !hint || !("IntersectionObserver" in window)) return;

    const mobile = matchMedia("(max-width: 768px) and (hover: none) and (prefers-reduced-motion: no-preference)");
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      if (entry.intersectionRatio < .55 || !mobile.matches) return;
      timer = setTimeout(() => {
        hint.dataset.preview = "true";
        observer.disconnect();
      }, 550);
    }, { threshold: .55, rootMargin: "0px 0px -88px" });

    function sync() {
      clearTimeout(timer);
      observer.disconnect();
      if (mobile.matches && hint && !hint.dataset.preview) observer.observe(hint);
    }
    sync();
    mobile.addEventListener("change", sync);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      mobile.removeEventListener("change", sync);
    };
  }, [featured]);

  return (
    <div ref={ref} aria-hidden="true" className={styles.overlay}>
      <span>Read case study <span>→</span></span>
    </div>
  );
}
