import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import { isExternalLink } from "@/lib/site";

export function ExternalLinkArrow({
  href,
  className,
}: {
  href?: string;
  className?: string;
}) {
  if (!isExternalLink(href)) return null;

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
