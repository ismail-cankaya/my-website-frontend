// Pictures and documents uploaded from the panel. The API serves them; the
// browser asks for them at the site's own address (/api/v1, next.config.ts).

const MEDIA_PATH = "/api/v1/media";

// The backend also makes a small copy of every picture, this many pixels wide.
const SMALL_WIDTH = 800;

// A picture as content refers to it: its id and its size in pixels.
export type ContentImage = {
  id: string;
  width: number;
  height: number;
};

export function getImageUrl(image: ContentImage): string {
  return `${MEDIA_PATH}/${image.id}.webp`;
}

/** Both sizes for the browser to choose from; undefined when the picture is already small. */
export function getImageSrcSet(image: ContentImage): string | undefined {
  if (image.width <= SMALL_WIDTH) return undefined;
  return `${MEDIA_PATH}/${image.id}-800.webp ${SMALL_WIDTH}w, ${getImageUrl(image)} ${image.width}w`;
}

export function getDocumentUrl(id: string): string {
  return `${MEDIA_PATH}/${id}.pdf`;
}
