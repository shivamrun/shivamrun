import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const navLinkClass =
  "rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2";

export function HomeNav() {
  return (
    <nav
      aria-label="Primary"
      className="flex items-start justify-between gap-4 text-sm"
    >
      <Link
        aria-label="Home"
        className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 mt-1"
        href="/"
      >
        <Image
          alt=""
          className="rounded-lg"
          height={80}
          src={site.icon}
          width={80}
        />
      </Link>

      <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2">
        <Link href="/projects" className={navLinkClass}>
          Projects
        </Link>
        <Link href="/writing" className={navLinkClass}>
          Writing
        </Link>
        {site.profiles.map(({ href, label }) => (
          <a
            className={`group inline-flex items-center gap-1 ${navLinkClass}`}
            href={href}
            key={href}
            rel="noopener noreferrer"
            target="_blank"
          >
            {label}
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        ))}
      </div>
    </nav>
  );
}
