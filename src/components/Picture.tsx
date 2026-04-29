import { ImgHTMLAttributes } from "react";

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  /** WebP source (preferred). */
  webp: string;
  /** Original (jpg/png) fallback used as <img src>. */
  src: string;
  /** Optional className applied to the wrapper <picture>. */
  pictureClassName?: string;
};

/**
 * Renders a <picture> with a WebP source and a JPG/PNG fallback.
 * All other props (className, width, height, loading, etc.) go to the <img>.
 */
export default function Picture({
  webp,
  src,
  pictureClassName,
  alt = "",
  ...imgProps
}: Props) {
  return (
    <picture className={pictureClassName}>
      <source srcSet={webp} type="image/webp" />
      <img src={src} alt={alt} {...imgProps} />
    </picture>
  );
}
