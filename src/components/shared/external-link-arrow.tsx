import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

export function ExternalLinkArrow({
  href,
  className,
}: {
  href?: string;
  className?: string;
}) {
  const url = href ? URL.parse(href, site.url) : null;
  if (
    !url ||
    (url.protocol !== "https:" && url.protocol !== "http:") ||
    url.origin === site.url
  ) {
    return null;
  }

  return (
    <ArrowUpRight
      aria-hidden="true"
      className={cn(
        "inline-block size-3.5 ms-1 align-text-bottom transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none",
        className,
      )}
    />
  );
}
