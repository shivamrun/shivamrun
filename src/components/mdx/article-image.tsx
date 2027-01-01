import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function ArticleImage({
  alt = "",
  className,
  decoding = "async",
  loading = "lazy",
  ...props
}: ComponentPropsWithoutRef<"img">) {
  return (
    // biome-ignore lint/performance/noImgElement: Markdown images can use remote URLs and omit intrinsic dimensions.
    <img
      {...props}
      alt={alt}
      className={cn(
        "inline-block h-auto max-w-full rounded-lg border border-border/70 bg-muted/50 p-0.5 sm:p-1.5 align-middle",
        className,
      )}
      data-slot="article-image"
      decoding={decoding}
      loading={loading}
    />
  );
}

export function Figure({
  alt,
  caption,
  height,
  src,
  width,
}: {
  alt: string;
  caption?: ReactNode;
  height: number;
  src: string;
  width: number;
}) {
  return (
    <figure>
      <ArticleImage alt={alt} height={height} src={src} width={width} />
      {caption != null && (
        <figcaption className="mt-2 text-center text-xs text-muted-foreground wrap-anywhere">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
