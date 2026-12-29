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

export function PageTransition({ children }: React.PropsWithChildren) {
  const path = usePathname();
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
    const committed = new Promise<void>(resolve => {
      const timer = window.setTimeout(() => finish.current?.(), 450);
      finish.current = () => {
        window.clearTimeout(timer);
        finish.current = null;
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
