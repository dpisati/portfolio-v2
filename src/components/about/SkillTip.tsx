"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./about.module.scss";

export function SkillTip({ title, description, children }: {
  title: string;
  description: ReactNode;
  children: ReactNode;
}) {
  const id = "skill-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function place() {
    const tip = panel.current;
    const button = trigger.current;
    if (!tip || !button) return;
    const rect = button.getBoundingClientRect();
    const centre = rect.left + rect.width / 2;
    const left = Math.max(12, Math.min(centre - tip.offsetWidth / 2, document.documentElement.clientWidth - tip.offsetWidth - 12));
    const above = rect.top > tip.offsetHeight + 90;
    tip.style.left = left + "px";
    tip.style.top = (above ? rect.top - tip.offsetHeight : rect.bottom) + "px";
  }

  function show() {
    clearTimeout(timer.current);
    panel.current?.showPopover();
    place();
  }

  function hide() {
    clearTimeout(timer.current);
    panel.current?.hidePopover();
  }

  useEffect(() => {
    const tip = panel.current!;
    const sync = () => {
      if (tip.matches(":popover-open")) {
        window.addEventListener("resize", place);
        window.addEventListener("scroll", place, { passive: true });
      } else {
        window.removeEventListener("resize", place);
        window.removeEventListener("scroll", place);
      }
    };
    tip.addEventListener("toggle", sync);
    return () => {
      clearTimeout(timer.current);
      tip.removeEventListener("toggle", sync);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place);
    };
  }, []);

  return (
    <li onPointerEnter={e => { if (e.pointerType === "mouse") show(); }}
      onPointerLeave={e => { if (e.pointerType === "mouse") timer.current = setTimeout(hide, 100); }}>
      <button ref={trigger} className={styles.skillButton} type="button"
        aria-describedby={id} popoverTarget={id}
        onFocus={e => { if (e.currentTarget.matches(":focus-visible")) show(); }}
        onBlur={hide}
        onClick={e => {
          e.preventDefault();
          if (panel.current?.matches(":popover-open") && e.detail > 0) hide();
          else show();
        }}>
        {children}
      </button>
      <div id={id} ref={panel} role="tooltip" popover="auto" className={styles.skillTip}>
        <div><strong>{title}</strong>{description}</div>
      </div>
    </li>
  );
}
