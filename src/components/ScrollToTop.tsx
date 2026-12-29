"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

export const isProjectDetail = (path: string) => /^\/projects\/[^/]+\/?$/.test(path);

type Origin = { detail: string; url: string; y: number };

export function ScrollToTop() {
  const pathname = usePathname();
  const lastPath = useRef(pathname);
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
    const from = lastPath.current;
    lastPath.current = pathname;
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
    // Explicit list links create a new entry, so popstate alone misses them.
    if (pathname === "/projects" && isProjectDetail(from)) {
      const target = from.replace(/\/$/, "");
      const showCard = () => {
        const card = Array.from(document.links).find(link => link.pathname === target);
        if (!card) return false;
        const rect = card.getBoundingClientRect();
        const mobile = matchMedia("(max-width: 768px)").matches;
        const top = mobile ? 12 : 96;
        const bottom = window.innerHeight - (mobile ? 88 : 12);
        const space = bottom - top;
        if (rect.top < top || rect.bottom > bottom) {
          const desired = top + Math.max(0, (space - rect.height) / 2);
          window.scrollBy({ top: rect.top - desired, behavior: "instant" });
        }
        return true;
      };
      if (previous?.url === location.href) {
        window.scrollTo({ top: previous.y, behavior: "instant" });
      }
      // Next may scroll during commit or stream the grid after this effect.
      const observer = new MutationObserver(() => {
        if (showCard()) observer.disconnect();
      });
      if (!showCard()) observer.observe(document.body, { childList: true, subtree: true });
      const frame = requestAnimationFrame(showCard);
      return () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        window.removeEventListener("popstate", onPop);
      };
    }
    if (previous?.url === location.href) {
      window.scrollTo({ top: previous.y, behavior: "instant" });
    } else if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    return () => window.removeEventListener("popstate", onPop);
  }, [pathname]);

  return null;
}
