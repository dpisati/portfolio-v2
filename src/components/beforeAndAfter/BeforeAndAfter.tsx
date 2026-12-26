"use client";

import {
  FiMousePointer,
  FiPlay,
  FiSquare,
  FiBell,
  FiCommand,
  FiGrid,
  FiSettings,
} from "react-icons/fi";
import Image from "next/image";
import classNames from "classnames";
import * as React from "react";
import styles from "./BeforeAndAfter.module.scss";

interface BeforeAndAfterProps extends React.HTMLAttributes<HTMLDivElement> {
  before: { src: string; alt?: string; label?: string };
  after: { src: string; alt?: string; label?: string };
  orientation?: "horizontal" | "vertical"; // horizontal: drag left-right; vertical: drag up-down
  /** initial position (0-1) */
  initial?: number;
  /** optional fixed aspect ratio such as 16/9 (number) or pass string like "16/9" */
  aspectRatio?: number | string;
  radius?: string;
  hover?: boolean; // hover mode vs drag (default true per request)
  /** wrap in browser-like frame */
  sidebarDetail?: boolean;
  frame?: boolean;
  frameTitle?: string;
  frameUrl?: string;
}

const captions: Record<string, string> = {
  "before-workboard-table.webp":
    "I made it easier to set up the table for the way you work. You can resize, reorder and pin columns, and see which filters are active at a glance. I also added a cross-board view so you can follow tasks across several boards without switching tabs.",
  "before-task.webp":
    "I gave the brief more space in the drawer. Headings, lists and links help teammates find the next step without leaving the board.",
  "before-email.webp":
    "I replaced the pop-up with a reading pane so you can reply to a message and still see what’s next in your inbox.",
  "before-builder.webp":
    "I brought the content blocks, email preview and formatting options together so you can see how a change looks as you make it.",
  "PWF_B_01.png":
    "I grouped related projects and used small colour cues to help people spot status changes as they scan the list.",
  "PWF_B_02.png":
    "I gave each card a consistent place for the deadline and the person responsible, so you can check both from the board.",
  "PWF_B_03.png":
    "I grouped tasks into sections so teammates can look through one part of a project at a time.",
  "PWF_B_04.png":
    "I lined up task names with their bars on the timeline to make it easier to see where work overlaps.",
  "01_B.png":
    "I put the risk breakdown beside the map so you can explore the numbers and keep the area in view.",
  "02_B.png":
    "I brought the property details and access chart into the same panel so you can check nearby routes as you read.",
  "03_B.png":
    "I added a preview alongside the hazard settings so you can check the scale before adding a layer.",
  "04_B.png":
    "I grouped assets by type and kept the selected layers visible while you choose what to add to the map.",
};

// Reserve space before the comparison screenshots scroll into view.
const mapSizes: Record<string, [number, number]> = {
  "01_B.png": [2018, 1310],
  "03_B.png": [1662, 1080],
  "04_B.png": [1662, 1080],
};

const HOVER_MIN = 0;
const HOVER_MAX = 1;

function SidebarDemo() {
  const [playing, setPlaying] = React.useState(false);
  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!reduced.matches);
    sync();
    reduced.addEventListener("change", sync);
    return () => reduced.removeEventListener("change", sync);
  }, []);
  return (
    <figure>
      <figcaption>
        <button
          type="button"
          aria-label={playing ? "Stop sidebar demo" : "Play sidebar demo"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <FiSquare size={12} /> : <FiPlay size={12} />} In action
        </button>
      </figcaption>
      <img
        loading="lazy"
        alt="The collapsed menu widens briefly on a quick pass and opens when the pointer stays."
        src={
          playing
            ? "/images/projects/syncaida/sidebar.gif"
            : "/images/projects/syncaida/sidebar-rail.png"
        }
      />
    </figure>
  );
}

export function BeforeAndAfter({ sidebarDetail, ...props }: BeforeAndAfterProps) {
  if (!sidebarDetail) return <Slider {...props} />;
  return (
    <section className={styles.navigation} aria-label="Syncaida sidebar navigation">
      <div className={styles.sidebarDetail}>
        {[props.before, props.after].map(({ src, alt, label }) => (
          <figure key={src}>
            <figcaption>{label}</figcaption>
            <img loading="lazy" decoding="async" src={src} alt={alt} />
          </figure>
        ))}
        <SidebarDemo />
      </div>
      <div className={styles.notes}>
        <h3 id="syncaida-navigation">Finding your way around Syncaida</h3>
        <dl className={styles.notes}>
          <div>
            <dt>
              <FiMousePointer /> A little room to pause
            </dt>
            <dd>
              I wanted to make it easy to reach the menu without opening it by accident. A quick
              pass widens the icon rail just a little. Rest your pointer there for 0.7 seconds and
              the full menu opens over the page. Move away and it folds back.
            </dd>
          </div>
          <div>
            <dt>
              <FiBell /> Notifications at the top
            </dt>
            <dd>
              I moved the bell from beside the profile at the bottom to the top of the sidebar, so
              you can check updates as you start your day.
            </dd>
          </div>
          <div>
            <dt>
              <FiCommand /> Shortcuts you can see
            </dt>
            <dd>
              I added <kbd>⌘ K</kbd> for search and <kbd>⌘ B</kbd> to collapse or reopen the
              sidebar. The hints sit beside each control, so there’s no need to memorise them.
            </dd>
          </div>
          <div>
            <dt>
              <FiGrid /> Smaller, quieter icons
            </dt>
            <dd>
              I made the icons a little smaller to give the labels more room. In a long list, I
              wanted the words to catch your eye first.
            </dd>
          </div>
          <div>
            <dt>
              <FiSettings /> Settings within reach
            </dt>
            <dd>
              I gave Settings a permanent spot above the profile, so it stays in view as you scroll
              through your workspace.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

const Slider: React.FC<BeforeAndAfterProps> = ({
  before,
  after,
  orientation = "horizontal",
  initial = before.src.endsWith("before-workboard-table.webp") ? 0.16 : 0.5,
  aspectRatio,
  radius = "var(--once-radius-m)",
  hover = true,
  frame,
  frameTitle,
  frameUrl,
  className,
  ...rest
}) => {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [value, setValue] = React.useState(() => Math.min(HOVER_MAX, Math.max(HOVER_MIN, initial)));

  const [mode, setMode] = React.useState("Compare");
  const filename = before.src.split("/").pop() ?? "";
  const caption = captions[filename];
  const [baseWidth, baseHeight] = mapSizes[filename] ?? [16, 9];
  const vertical = orientation === "vertical";

  React.useEffect(() => {
    setValue(Math.min(HOVER_MAX, Math.max(HOVER_MIN, initial)));
  }, [initial]);

  // Animate the actual mask and divider together without rendering React on every frame.
  const stopHint = React.useRef<() => void>(() => {});
  React.useEffect(() => {
    const el = ref.current;
    const line = el?.querySelector<HTMLElement>("." + styles.handleLine);
    const mask = el?.querySelector<HTMLElement>("." + styles.overlayContent);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!el || !line || !mask || motion.matches || !el.animate || !window.IntersectionObserver) return;

    const images = Array.from(el.querySelectorAll("img"));
    let visible = false;
    let done = false;
    let animations: Animation[] = [];
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .2;
      if (visible) demonstrate();
    }, { threshold: .2 });

    function demonstrate() {
      if (done || !visible || !images.every(img => img.complete && img.naturalWidth)) return;
      done = true;
      observer.disconnect();
      const rest = Math.max(0, Math.min(100, initial * 100));
      const positions = [rest, Math.min(18, rest), 78, rest];
      const offsets = [0, .2, .63, 1];
      const options = { duration: 1450, delay: 120 };
      const frames = positions.map((v, i) => ({
        offset: offsets[i], easing: "ease-in-out",
        ...(vertical ? { top: v + "%" } : { left: v + "%" }),
      }));
      animations = [
        line!.animate(frames, options),
        mask!.animate(positions.map((v, i) => ({
          offset: offsets[i], easing: "ease-in-out",
          clipPath: vertical ? `inset(0 0 ${100 - v}% 0)` : `inset(0 0 0 ${v}%)`,
        })), options),
      ];
    }

    const stop = () => {
      stopHint.current = () => {};
      done = true;
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      animations = [];
      images.forEach(img => img.removeEventListener("load", demonstrate));
      motion.removeEventListener("change", stop);
    };
    stopHint.current = stop;
    motion.addEventListener("change", stop);
    images.forEach(img => img.addEventListener("load", demonstrate));
    observer.observe(el);
    return stop;
  }, [before.src, after.src, initial, vertical]);

  // pointer / hover / touch handling
  React.useEffect(() => {
    if (mode !== "Compare") return;
    const el = ref.current;
    if (!el) return;

    function updateFromEvent(clientX: number, clientY: number) {
      stopHint.current();
      const rect = el!.getBoundingClientRect();
      let next: number;
      if (vertical) {
        next = (clientY - rect.top) / rect.height;
      } else {
        next = (clientX - rect.left) / rect.width;
      }
      next = Math.min(HOVER_MAX, Math.max(HOVER_MIN, next));
      setValue(next);
    }

    // Let the browser handle vertical scrolling and pinch zoom on touchscreens.
    let start: { x: number; y: number } | undefined;
    function onDown(event: PointerEvent) {
      if (!event.isPrimary) return;
      stopHint.current();
      start = { x: event.clientX, y: event.clientY };
      el?.setPointerCapture(event.pointerId);
    }
    function onMove(event: PointerEvent) {
      if (!event.isPrimary) return;
      if (event.pointerType === "mouse" && hover) {
        updateFromEvent(event.clientX, event.clientY);
        return;
      }
      if (!start) return;
      const dx = Math.abs(event.clientX - start.x);
      const dy = Math.abs(event.clientY - start.y);
      if (vertical ? dy > Math.max(dx, 4) : dx > Math.max(dy, 4)) {
        updateFromEvent(event.clientX, event.clientY);
      }
    }
    function onEnd() {
      start = undefined;
    }
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onEnd);
    el.addEventListener("pointercancel", onEnd);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onEnd);
      el.removeEventListener("pointercancel", onEnd);
    };
  }, [hover, vertical, mode]);

  const clipStyle = vertical
    ? { clipPath: `inset(0 0 ${(1 - value) * 100}% 0)` }
    : { clipPath: `inset(0 0 0 ${value * 100}%)` };

  const aspect = React.useMemo(() => {
    if (!aspectRatio) return undefined;
    if (typeof aspectRatio === "number") return `${aspectRatio}`;
    return aspectRatio;
  }, [aspectRatio]);

  const containerStyle: React.CSSProperties = {
    borderRadius: radius,
    // Only apply aspect-ratio if provided; otherwise intrinsic base image height drives layout
    ...(aspect ? { aspectRatio: aspect } : {}),
  };

  const lineStyle: React.CSSProperties = vertical
    ? { top: `${value * 100}%`, left: 0, transform: "translateY(-1px)" }
    : { left: `${value * 100}%`, top: 0, transform: "translateX(-1px)" };

  const comparisonCore = (
    <div
      ref={ref}
      className={classNames(styles.container, vertical && styles.vertical, className)}
      style={containerStyle}
      data-mode={mode}
      role={mode === "Compare" ? "slider" : undefined}
      tabIndex={mode === "Compare" ? 0 : undefined}
      aria-label={frameTitle || before.alt || "Compare images"}
      aria-orientation={mode === "Compare" ? orientation : undefined}
      aria-valuenow={mode === "Compare" ? Math.round(value * 100) : undefined}
      onFocus={() => stopHint.current()}
      onKeyDown={event => {
        const change = { ArrowLeft: -.05, ArrowRight: .05, ArrowDown: -.05, ArrowUp: .05,
          Home: -1, End: 1 }[event.key];
        if (change === undefined || mode !== "Compare") return;
        event.preventDefault();
        stopHint.current();
        setValue(v => Math.max(0, Math.min(1, v + change)));
      }}
      {...rest}
    >
      <div className={styles.base} aria-label={before.label || "Before"}>
        <Image
          src={before.src}
          alt={before.alt || before.label || "Before"}
          draggable={false}
          width={baseWidth}
          height={baseHeight}
          sizes="(max-width: 1200px) 100vw, 1200px"
        />
        {!frame && before.label && <span className={styles.label}>{before.label}</span>}
      </div>
      <div className={styles.overlay} aria-label={after.label || "After"}>
        <div className={styles.overlayContent} style={clipStyle}>
          <Image
            src={after.src}
            alt={after.alt || after.label || "After"}
            draggable={false}
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        </div>
        {!frame && after.label && (
          <span className={classNames(styles.label, styles.after)}>{after.label}</span>
        )}
      </div>
      <div className={styles.handleLineWrapper}>
        <div className={styles.handleLine} style={lineStyle} />
      </div>
    </div>
  );

  if (frame) {
    return (
      <figure className={styles.figure}>
        {caption && <figcaption>{caption}</figcaption>}
        <div
          className={styles.appFrame}
          data-title={frameTitle}
          data-url={frameUrl}
        >
          <div className={styles.appFrameBar}>
            <div className={styles.appFrameButtons}>
              <span />
              <span />
              <span />
            </div>
            {frameTitle && <div className={styles.appFrameTitle}>{frameTitle}</div>}
            {frameUrl && <div className={styles.appFrameUrl}>{frameUrl}</div>}
            <div className={styles.controls} role="group" aria-label={frameTitle || before.alt}>
              {["Before", "Compare", "After"].map((choice) => (
                <button
                  key={choice}
                  type="button"
                  aria-pressed={mode === choice}
                  onClick={() => {
                    stopHint.current();
                    setMode(choice);
                    setValue(choice === "Before" ? 1 : choice === "After" ? 0 : initial);
                  }}
                >
                  {choice}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.appFrameContent}>{comparisonCore}</div>
        </div>
      </figure>
    );
  }

  return comparisonCore;
};
