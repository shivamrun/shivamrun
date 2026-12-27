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
      className="size-12 shrink-0 rounded-lg object-contain sm:size-[75px]"
      height={iconSize}
      src={src}
      unoptimized={unoptimized}
      width={iconSize}
    />
  );
}
