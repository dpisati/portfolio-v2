"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

// Next's bundled React exposes ViewTransition before the stable React typings do.
type BoundaryProps = React.PropsWithChildren<{
  name?: string;
  enter?: string;
  exit?: string;
  share?: string;
  update?: string;
}>;
const Boundary = (React as typeof React & {
  ViewTransition?: React.ComponentType<BoundaryProps>;
}).ViewTransition;

let projectBack = false;

// React skips ViewTransition for the browser's own Back and Forward, so those
// pages would cut in abruptly. Fade the new page in instead, unless the browser
// already animates the gesture, as Safari does for a swipe.
function useHistoryFade(path: string) {
  const traversed = React.useRef(false);
  React.useEffect(() => {
    function onPopState(event: PopStateEvent) {
      traversed.current = !event.hasUAVisualTransition && !projectBack;
    }
    // Capture, to run before the router renders the page inside this same event.
    window.addEventListener("popstate", onPopState, true);
    return () => window.removeEventListener("popstate", onPopState, true);
  }, []);
  React.useLayoutEffect(() => {
    if (!traversed.current) return;
    traversed.current = false;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelector(".portfolio-content")?.animate({ opacity: [0, 1] }, { duration: 220, easing: "ease-out" });
  }, [path]);
}

export function PageTransition({ children }: React.PropsWithChildren) {
  const path = usePathname();
  useHistoryFade(path);
  if (!Boundary) return children;
  return (
    <Boundary key={path} enter="route-page" exit="route-page" update="none">
      {children}
    </Boundary>
  );
}

export function HeroTransition({ children }: React.PropsWithChildren) {
  if (!Boundary) return children;
  return (
    <Boundary name="daniel-hero" share="shared-daniel" enter="none" exit="none" update="none">
      {children}
    </Boundary>
  );
}

export function ProjectTransition({ slug, children }: React.PropsWithChildren<{ slug: string }>) {
  if (!Boundary) return children;
  return (
    <Boundary name={`cover-${slug}`} share="shared-cover" enter="none" exit="none" update="none">
      {children}
    </Boundary>
  );
}

// Next's history traversals commit outside React's transition lane. Wait only
// for that render, never for network or media, and keep the real back entry.
export function useProjectBack() {
  const path = usePathname();
  const finish = React.useRef<(() => void) | null>(null);
  React.useLayoutEffect(() => {
    finish.current?.();
  }, [path]);

  return (back: () => void) => {
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      back();
      return;
    }
    if (finish.current) return;
    projectBack = true;
    const committed = new Promise<void>(resolve => {
      const timer = window.setTimeout(() => finish.current?.(), 450);
      finish.current = () => {
        window.clearTimeout(timer);
        finish.current = null;
        projectBack = false;
        resolve();
      };
    });
    const transition = document.startViewTransition(() => {
      back();
      return committed;
    });
    transition.ready.catch(() => {}); // A second navigation may skip the animation.
  };
}
