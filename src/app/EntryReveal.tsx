"use client";

import { Flex } from "@once-ui-system/core";
import { type ComponentPropsWithoutRef, useEffect, useRef } from "react";
import styles from "./Home.module.scss";

export function EntryReveal(props: ComponentPropsWithoutRef<typeof Flex>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (element.matches(":focus-within") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      element.classList.add(styles.entered);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <Flex ref={ref} fillWidth {...props} />;
}
