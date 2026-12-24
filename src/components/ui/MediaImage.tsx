import { getImageSrcSet, getImageUrl, type ContentImage } from "@/lib/media";

import styles from "./MediaImage.module.css";

export type MediaImageSize = "default" | "small" | "fill";

type MediaImageProps = {
  image: ContentImage;
  // Empty when the text around the picture already says what it shows.
  alt: string;
  // default: as wide as its place, in its own proportions · small: a card's
  // fixed height · fill: covers its parent.
  size?: MediaImageSize;
  className?: string;
};

// How wide the picture is on screen, so the browser can choose the right file.
const SIZES: Record<MediaImageSize, string> = {
  default: "(max-width: 1200px) 100vw, 1200px",
  small: "(max-width: 768px) 100vw, 420px",
  fill: "(max-width: 768px) 100vw, 640px",
};

// An uploaded picture. A plain <img>: the API has already made web-sized WebP
// copies, so Next.js has nothing left to optimize. width and height keep its
// place free until it loads (no layout shift).
export function MediaImage({ image, alt, size = "default", className }: MediaImageProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={getImageUrl(image)}
      srcSet={getImageSrcSet(image)}
      sizes={SIZES[size]}
      width={image.width}
      height={image.height}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={[styles.image, styles[size], className].filter(Boolean).join(" ")}
    />
  );
}
