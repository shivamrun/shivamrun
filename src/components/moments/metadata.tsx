import Image from "next/image";
import { ExternalLinkArrow } from "@/components/shared/external-link-arrow";
import { SiteAnchor } from "@/components/shared/site-anchor";
import { formatDate } from "@/lib/format-date";
import type { Moment } from "@/lib/moments";

export function MomentDate({
  date,
  location,
}: {
  date: string;
  location?: string;
}) {
  return (
    <span className="text-sm text-muted-foreground">
      <time dateTime={date}>{formatDate(date, { includeTime: true })}</time>
      {location && ` · ${location}`}
    </span>
  );
}

export function MomentLinks({ links }: Pick<Moment, "links">) {
  if (!links?.length) return null;

  return (
    <ul
      aria-label="Moment links"
      className="flex flex-wrap gap-x-3 gap-y-1 text-sm sm:ms-auto sm:justify-end"
    >
      {links.map(({ label, href }) => (
        <li key={`${label}:${href}`}>
          <SiteAnchor
            href={href}
            className="group link-underline text-muted-foreground transition-colors hover:text-foreground!"
          >
            {label}
            <ExternalLinkArrow href={href} />
          </SiteAnchor>
        </li>
      ))}
    </ul>
  );
}

export function MomentAvatars({ people }: Pick<Moment, "people">) {
  if (!people?.length) return null;

  return (
    <span className="flex flex-wrap gap-y-1 ps-2">
      {people.map(({ name, avatar }) => (
        <Image
          key={avatar}
          src={avatar}
          alt={name}
          title={name}
          width={56}
          height={56}
          className="-ms-2 size-12 rounded-full bg-muted object-cover ring-2 ring-background sm:size-14"
        />
      ))}
    </span>
  );
}

export function PhotoCaption({ caption }: { caption?: string }) {
  if (!caption) return null;
  return (
    <figcaption className="mt-1 text-center text-xs text-muted-foreground wrap-anywhere">
      {caption.split(/(\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g).map((part) => {
        const link = /^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/.exec(part);
        return link ? (
          <SiteAnchor
            key={part}
            href={link[2]}
            className="link-underline hover:text-foreground!"
          >
            {link[1]}
          </SiteAnchor>
        ) : (
          part
        );
      })}
    </figcaption>
  );
}
