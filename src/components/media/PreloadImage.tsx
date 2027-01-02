"use client";

import { getImageProps } from "next/image";
import { preload } from "react-dom";

/**
 * Asks the browser to fetch a page's main image first.
 * Runs on the client so that prefetching a link never downloads the linked page's image.
 * Once UI's Media has no `fetchPriority`. Use the same `src` and `sizes` as the image itself.
 */
export function PreloadImage({ src, sizes }: { src: string; sizes: string }) {
  const { props } = getImageProps({ src, sizes, alt: "", width: 0, height: 0 });
  preload(props.src, {
    as: "image",
    imageSrcSet: props.srcSet,
    imageSizes: sizes,
    fetchPriority: "high",
  });
  return null;
}
