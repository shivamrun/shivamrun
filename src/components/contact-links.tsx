import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";

export function ContactLinks({ includeRss = false }: { includeRss?: boolean }) {
  const links = [...site.profiles];
  if (site.email) {
    links.unshift({ label: "Email", href: `mailto:${site.email}` });
  }
  if (includeRss && site.rss) links.push({ label: "RSS", href: site.rss });
  if (links.length === 0) return null;

  return (
    <ul className="contact-links">
      {links.map(({ label, href }) => (
        <li key={href}>
          <a
            className={buttonVariants({
              className: "px-0",
              size: "sm",
              variant: "link",
            })}
            href={href}
          >
            {label}
            <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
          </a>
        </li>
      ))}
    </ul>
  );
}
