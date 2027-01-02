"use client";

import Image from "next/image";
import { type KeyboardEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import s from "./GalleryCarousel.module.scss";

export type GalleryImage = { src: string; alt: string; section: string };

// Some gallery entries only carry their file name, which is no use as a caption.
const isFileName = (alt: string) => /^\S+\.(png|jpe?g|webp|gif|svg)$/i.test(alt);

type Props = { images: GalleryImage[]; start: number; onClose: () => void };

/** Full screen viewer. Slides sit in a native scroll-snap track, so swipe and trackpad just work. */
export function GalleryCarousel({ images, start, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const target = useRef(start);
  const swiping = useRef(false);
  const [index, setIndex] = useState(start);
  const total = images.length;
  const { section, alt } = images[index];
  const caption = alt && !isFileName(alt) ? alt : "";

  function show(next: number, behavior: ScrollBehavior) {
    target.current = next;
    swiping.current = false;
    const element = track.current;
    element?.scrollTo({ left: next * element.clientWidth, behavior });
  }

  function move(delta: number) {
    const next = (target.current + delta + total) % total;
    const wraps = Math.abs(next - target.current) > 1;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    show(next, wraps || still ? "instant" : "smooth");
  }

  function handleScroll() {
    const element = track.current;
    if (!element?.clientWidth) return;
    const position = Math.round(element.scrollLeft / element.clientWidth);
    const visible = Math.max(0, Math.min(total - 1, position));
    setIndex(visible);
    // The arrows know where they are heading, a swipe only shows it by moving.
    if (swiping.current) target.current = visible;
  }

  function handleGesture() {
    swiping.current = true;
  }

  useLayoutEffect(() => {
    const element = dialog.current;
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element?.showModal();
    show(start, "instant");
    return () => {
      document.body.style.overflow = previousOverflow;
      element?.close();
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, [start]);

  // Keep the same image in view when the phone rotates or the window changes size.
  useEffect(() => {
    const realign = () => show(target.current, "instant");
    window.addEventListener("resize", realign);
    return () => window.removeEventListener("resize", realign);
  }, []);

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowRight") move(1);
    else if (event.key === "ArrowLeft") move(-1);
    else if (event.key === "Home") show(0, "instant");
    else if (event.key === "End") show(total - 1, "instant");
    else return;
    event.preventDefault();
  }

  return createPortal(
    <dialog
      ref={dialog}
      className={s.dialog}
      aria-label="Gallery viewer"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={handleKeyDown}
    >
      <div className={s.bar}>
        <span className={s.counter} aria-live="polite" aria-atomic="true">
          <strong>{section}</strong> {index + 1} / {total}
        </span>
        <button type="button" aria-label="Close gallery" onClick={onClose}>
          <FiX aria-hidden="true" />
        </button>
      </div>
      <div
        ref={track}
        className={s.track}
        tabIndex={-1}
        onScroll={handleScroll}
        onTouchStart={handleGesture}
        onWheel={handleGesture}
      >
        {images.map((image, i) => (
          // Clicking around the image closes the viewer. Escape and the button cover the keyboard.
          <div
            key={`${image.src}-${i}`}
            className={s.slide}
            aria-hidden={i !== index}
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            {Math.abs(i - index) <= 1 && (
              <Image
                src={image.src}
                alt={isFileName(image.alt) ? `${image.section} illustration` : image.alt}
                width={1920}
                height={1080}
                loading="eager"
                sizes="100vw"
                draggable={false}
              />
            )}
          </div>
        ))}
      </div>
      <p className={s.caption}>{caption}</p>
      {total > 1 && (
        <>
          <button
            type="button"
            className={s.previous}
            aria-label="Previous image"
            onClick={() => move(-1)}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button type="button" className={s.next} aria-label="Next image" onClick={() => move(1)}>
            <FiChevronRight aria-hidden="true" />
          </button>
        </>
      )}
    </dialog>,
    document.body,
  );
}
