"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function ProjectNavIcon({
  children,
  icons,
}: {
  children: ReactNode;
  icons: Record<string, string>;
}) {
  const icon = icons[usePathname()];
  if (!icon) return children;

  return (
    <Image
      alt=""
      className="size-20 rounded-lg object-contain"
      height={80}
      src={icon}
      unoptimized
      width={80}
    />
  );
}
