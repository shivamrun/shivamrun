import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

function ExternalLinkArrow({ href }: { href: string }) {
  const url = URL.parse(href, site.url);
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
      className="inline-block size-3.5 ms-1 align-text-bottom transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  );
}

export function ProjectHighlights({
  highlights,
  className,
}: {
  highlights: Project["highlights"];
  className?: string;
}) {
  if (!highlights?.length) return null;

  return (
    <ul
      aria-label="Project highlights"
      className={cn(
        "mb-2 list-['-_'] space-y-1 ps-5 text-[15px] -ml-1.5",
        className,
      )}
    >
      {highlights.map((highlight) => (
        <li key={highlight}>{highlight}</li>
      ))}
    </ul>
  );
}

export function ProjectDetails({ project }: { project: Project }) {
  const { categories, highlights, milestone } = project;

  return (
    <>
      <ProjectHighlights highlights={highlights} />
      {categories && categories.length > 0 && (
        <ul
          aria-label="Categories"
          className="mt-1.5 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground"
        >
          {categories.map((category) => (
            <li
              key={category}
              className="flex items-center gap-2 before:content-['·'] first:before:content-none"
            >
              {category}
            </li>
          ))}
        </ul>
      )}
      {milestone && (
        <p className="mt-1 text-sm">
          <strong>{milestone.value}</strong> · {milestone.period} ·{" "}
          <a
            className="group text-muted-foreground transition-colors hover:text-foreground"
            href={milestone.source}
          >
            Source
            <span className="sr-only"> for {project.name} milestone</span>
            <ExternalLinkArrow href={milestone.source} />
          </a>
        </p>
      )}
    </>
  );
}

export function ProjectLinks({
  project,
  className,
  variant = "default",
}: {
  project: Project;
  className?: string;
  variant?: "default" | "metadata";
}) {
  if (!project.links?.length) return null;

  const isMetadata = variant === "metadata";

  return (
    <ul
      aria-label={`Links for ${project.name}`}
      className={cn("flex flex-wrap gap-x-3 gap-y-1 text-sm", className)}
    >
      {project.links.map(({ label, href }) => (
        <li key={`${label}:${href}`}>
          <a
            className={cn(
              "group wrap-anywhere text-muted-foreground transition-colors hover:text-foreground",
              isMetadata &&
                "underline decoration-muted-foreground/50 underline-offset-4",
            )}
            href={href}
          >
            {label}
            <span className="sr-only"> for {project.name}</span>
            <ExternalLinkArrow href={href} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ProjectCover({ project }: { project: Project }) {
  const { artwork } = project;
  if (artwork?.kind !== "image") return null;

  return (
    <Image
      alt={artwork.alt}
      className="mt-4 h-auto max-h-96 max-w-full object-contain"
      height={artwork.height}
      src={artwork.src}
      unoptimized
      width={artwork.width}
    />
  );
}
