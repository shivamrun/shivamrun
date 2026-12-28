import { ArrowUpRight } from "lucide-react";
import { SiteAnchor } from "@/components/shared/site-anchor";
import { isExternalLink, site } from "@/lib/site";

export function ContactLinks({ includeRss = false }: { includeRss?: boolean }) {
  const links = [...site.profiles];
  if (site.email) {
    links.unshift({ label: "Email", href: `mailto:${site.email}` });
  }
  if (includeRss && site.rss) links.push({ label: "RSS", href: site.rss });
  if (links.length === 0) return null;

  return (
    <ul
      aria-label="Contact and subscription links"
      className="-ms-1 flex min-w-0 flex-wrap items-center gap-x-1 sm:ms-0 sm:gap-x-2 sm:gap-y-1"
    >
      {links.map(({ label, href }) => (
        <li key={href}>
          <SiteAnchor
            className="group inline-flex min-h-9 items-center gap-1 px-1 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-8 sm:px-2"
            href={href}
          >
            {label}
            {isExternalLink(href) && (
              <ArrowUpRight
                aria-hidden="true"
                className="size-3 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 sm:size-3.5"
              />
            )}
          </SiteAnchor>
        </li>
      ))}
    </ul>
  );
}
