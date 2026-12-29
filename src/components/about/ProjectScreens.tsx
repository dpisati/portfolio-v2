"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiX } from "react-icons/fi";
import s from "./ProjectScreens.module.scss";

type Props = { company: string; caption?: string; projectHref?: string; images: { src: string; alt: string; sourceUrl?: string; sourceLabel?: string }[] };

export function ProjectScreens({ company, images, caption, projectHref }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const total = images.length;
  const sourceUrl = index === null ? undefined : images[index].sourceUrl;
  if (!total) return null;

  function move(delta: number) {
    setIndex(i => i === null ? null : (i + delta + total) % total);
  }

  return (
    <div data-reveal="" className={s.gallery}>
      <div className={s.strip} role="group" aria-label={company + " images"}>
        {images.slice(0, 4).map(({ src, alt }, i) => (
          <button type="button" key={src} aria-haspopup="dialog"
            aria-label={`Open ${company} image ${i + 1} of ${total}, ${alt}`}
            onClick={event => {
              trigger.current = event.currentTarget;
              setIndex(i);
              dialog.current?.showModal();
            }}>
            <Image src={src} alt="" fill sizes="(max-width: 520px) 42vw, 120px" />
            {i === 3 && total > 4 && <span aria-hidden="true" className={s.count}>+{total - 4}</span>}
          </button>
        ))}
      </div>
      {caption && <small className={s.caption}>{caption}</small>}
      <dialog ref={dialog} className={s.dialog} aria-label={company + " gallery"}
        onClose={() => {
          setIndex(null);
          trigger.current?.focus({ preventScroll: true });
        }}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={event => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}>
        <div className={s.panel}>
          <div className={s.bar + " " + s.title}>
            <strong>{company}</strong>
            {projectHref && (
              <Link data-spotlight="" href={projectHref} onClick={() => dialog.current?.close()}>
                View project details <span aria-hidden="true">→</span>
              </Link>
            )}
            <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()}>
              <FiX />
            </button>
          </div>
          <div className={s.stage}
            onTouchStart={({ touches }) => {
              touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
            }}
            onTouchEnd={({ changedTouches }) => {
              if (!touch.current) return;
              const dx = changedTouches[0].clientX - touch.current.x;
              const dy = changedTouches[0].clientY - touch.current.y;
              if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
              touch.current = null;
            }}>
            {index !== null && (
              <Image key={images[index].src} src={images[index].src} alt={images[index].alt}
                fill unoptimized loading="eager" />
            )}
          </div>
          <div className={s.bar}>
            {total > 1 && <button type="button" aria-label="Previous image" onClick={() => move(-1)}><FiChevronLeft /></button>}
            <span aria-live="polite" aria-atomic="true">
              {index !== null && `${index + 1} / ${total} · ${images[index].alt}`}
              {sourceUrl && (
                <> · <a href={sourceUrl} target="_blank" rel="noopener noreferrer">{images[index!].sourceLabel ?? "Phocas documentation"} <FiExternalLink size="1em" aria-hidden="true" style={{ verticalAlign: "-.1em", marginInlineStart: ".3em" }} /></a></>
              )}
            </span>
            {total > 1 && <button type="button" aria-label="Next image" onClick={() => move(1)}><FiChevronRight /></button>}
          </div>
        </div>
      </dialog>
    </div>
  );
}
