"use client";

import { usePathname } from "next/navigation";
import { PortfolioIcon } from "@/components/shared/portfolio-icon";
import { cn } from "@/lib/utils";

export function ProjectNavIcon({
  avatarSrc,
  icons,
}: {
  avatarSrc: string;
  icons: Record<string, string>;
}) {
  const activeSrc = icons[usePathname()] ?? avatarSrc;
  const sources = new Set([avatarSrc, ...Object.values(icons)]);

  return (
    <span className="grid">
      {Array.from(sources, (src) => (
        <span
          className={cn(
            "col-start-1 row-start-1 motion-safe:transition-opacity motion-safe:duration-200",
            src === activeSrc ? "opacity-100" : "opacity-0",
          )}
          key={src}
        >
          <PortfolioIcon src={src} unoptimized={src !== avatarSrc} />
        </span>
      ))}
    </span>
  );
}
