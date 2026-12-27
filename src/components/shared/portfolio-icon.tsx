import Image, { type ImageProps } from "next/image";

const iconSize = 75;

export function PortfolioIcon({
  src,
  alt = "",
  unoptimized,
}: Pick<ImageProps, "src" | "unoptimized"> & { alt?: string }) {
  return (
    <Image
      alt={alt}
      className="shrink-0 rounded-lg object-contain"
      height={iconSize}
      src={src}
      style={{ width: iconSize, height: iconSize }}
      unoptimized={unoptimized}
      width={iconSize}
    />
  );
}
