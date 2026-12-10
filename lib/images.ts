import { getImageProps } from "next/image";

/** Site images (/public) and CMS uploads can go through Next's image optimizer; anything else can't. */
const OPTIMIZABLE = /^(\/(?!\/)|https:\/\/(www\.)?vdentaleg\.com\/uploads\/)/i;

export type OptimizedImage = { src: string; srcSet?: string; sizes?: string };

/**
 * src/srcSet/sizes for a plain <img> so the browser downloads a resized, compressed (WebP/AVIF)
 * copy that fits the slot instead of the original upload. The element and its classes stay as
 * they are, so layout doesn't change. SVGs, data URLs and other hosts pass through untouched.
 *
 * `sizes` describes the rendered width, e.g. "(min-width: 1024px) 560px, 100vw".
 */
export function optimizedImage(
  src: string | null | undefined,
  sizes: string,
): OptimizedImage {
  if (!src) return { src: "" };
  if (!OPTIMIZABLE.test(src) || /\.svg(\?|#|$)/i.test(src)) return { src };
  const { props } = getImageProps({
    src,
    alt: "",
    fill: true,
    sizes,
    quality: 75,
  });
  return { src: props.src, srcSet: props.srcSet, sizes: props.sizes };
}
