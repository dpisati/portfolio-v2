"use client";

import { Flex } from "@once-ui-system/core";
import { type ComponentPropsWithoutRef, useEffect, useRef } from "react";
import styles from "./Home.module.scss";

type RevealProps = ComponentPropsWithoutRef<typeof Flex> & { delayMs?: number };

export function EntryReveal({ delayMs = 0, ...props }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || element.matches(":focus-within")) return;

    // On phones, stage the starting frame offscreen. A delayed reset after
    // the user has already read the first lines makes the content jump.
    const mobile = window.matchMedia("(max-width: 768px)");
    if (mobile.matches) {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.classList.add(styles.waiting);
    }

    // The staged translation itself moves the mobile trigger down by 30px.
    const inset = mobile.matches ? 0 : Math.min(128, Math.round(window.innerHeight * .16));
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      element.classList.remove(styles.waiting);
      if (!element.matches(":focus-within") && !motion.matches) {
        element.classList.add(styles.entered);
      }
    }, { rootMargin: `0px 0px -${inset}px 0px` });

    function finish() {
      observer.disconnect();
      element?.classList.remove(styles.waiting, styles.entered);
    }

    observer.observe(element);
    element.addEventListener("focusin", finish);
    motion.addEventListener("change", finish);
    mobile.addEventListener("change", finish);
    return () => {
      finish();
      element.removeEventListener("focusin", finish);
      motion.removeEventListener("change", finish);
      mobile.removeEventListener("change", finish);
    };
  }, []);

  return <Flex ref={ref} fillWidth {...props} style={{ ...props.style, animationDelay: `${delayMs}ms` }} />;
}
