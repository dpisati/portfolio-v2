"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

export const isProjectDetail = (path: string) => /^\/projects\/[^/]+\/?$/.test(path);

type Origin = { detail: string; url: string; y: number };

export function ScrollToTop() {
  const pathname = usePathname();
  const pending = useRef<Origin | null>(null);
  const restore = useRef<Origin | null>(null);

  useEffect(() => {
    // Only a same-tab link in this document establishes an internal origin.
    function capture(event: MouseEvent) {
      pending.current = null;
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || (link.target && link.target !== "_self") || link.origin !== location.origin) return;
      if (isProjectDetail(link.pathname) && link.pathname !== location.pathname) {
        pending.current = { detail: link.pathname, url: location.href, y: window.scrollY };
      }
    }
    document.addEventListener("click", capture, true);
    return () => document.removeEventListener("click", capture, true);
  }, []);

  useLayoutEffect(() => {
    const clicked = pending.current;
    pending.current = null;
    if (clicked && clicked.detail === pathname) {
      history.replaceState({ ...history.state, portfolioOrigin: clicked }, "");
    }
    const origin: Origin | undefined = history.state?.portfolioOrigin;
    function onPop() {
      if (origin?.detail === pathname && origin.url === location.href) restore.current = origin;
    }
    window.addEventListener("popstate", onPop);

    const previous = restore.current;
    restore.current = null;
    if (previous?.url === location.href) {
      window.scrollTo({ top: previous.y, behavior: "instant" });
    } else if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    return () => window.removeEventListener("popstate", onPop);
  }, [pathname]);

  return null;
}
