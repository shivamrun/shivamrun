import Link from "next/link";
import type { ReactNode } from "react";

export function HomeSectionHeading({
  children,
  href,
  title,
}: {
  children: ReactNode;
  href: string;
  title: string;
}) {
  return (
    <div className="mb-3 flex flex-wrap items-baseline gap-3">
      <h2 className="text-xl font-semibold">{title}</h2>
      <Link className="underline" href={href}>
        {children}
      </Link>
    </div>
  );
}
