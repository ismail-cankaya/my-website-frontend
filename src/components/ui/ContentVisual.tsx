import type { ContentImage } from "@/lib/media";

import { MediaImage, type MediaImageSize } from "./MediaImage";
import { ProductMock, type ProductMockVariant } from "./ProductMock";

type ContentVisualProps = {
  image: ContentImage | null | undefined;
  alt?: string;
  // The drawing shown when there is no uploaded picture.
  drawing: ProductMockVariant;
  size?: MediaImageSize;
  className?: string;
};

// The picture of a project or post: the uploaded one, or its drawing.
export function ContentVisual({ image, alt = "", drawing, size, className }: ContentVisualProps) {
  return image ? (
    <MediaImage image={image} alt={alt} size={size} className={className} />
  ) : (
    <ProductMock variant={drawing} size={size} className={className} />
  );
}
