import { imgSrc, imgSrcSet } from "../lib/assets";

type PictureProps = {
  name: string;
  widths: number[];
  sizes: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  draggable?: boolean;
};

/**
 * Responsive WebP image. `width`/`height` provide the intrinsic aspect ratio
 * so the browser can reserve space before the file arrives.
 */
export default function Picture({
  name,
  widths,
  sizes,
  alt,
  className,
  width,
  height,
  loading = "lazy",
  fetchPriority = "auto",
  draggable = false,
}: PictureProps) {
  return (
    <img
      className={className}
      src={imgSrc(name, widths)}
      srcSet={imgSrcSet(name, widths)}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      draggable={draggable ? undefined : false}
    />
  );
}
