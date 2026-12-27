import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const avatar = { alt: "Shivam Gupta", height: 80, width: 80, src: site.icon };
const navLinkClass =
  "text-muted-foreground transition-colors hover:text-foreground";

export function HomeNav() {
  return (
    <nav className="flex items-start justify-between mt-4">
      <Image {...avatar} className="rounded-lg z-1" />
      <Image
        {...avatar}
        className="rounded-lg absolute blur-lg saturate-200 brightness-50"
      />

      <div className="flex flex-col items-end gap-2 text-sm">
        <div className="flex items-center gap-5">
          <Link href="/projects" className={navLinkClass}>
            Projects
          </Link>
          <Link href="/writing" className={navLinkClass}>
            Writing
          </Link>
          {site.profiles.map(({ href, label }) => (
            <a
              className="group inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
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
      </div>
    </nav>
  );
}
