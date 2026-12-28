import Image from "next/image";
import { ExternalLinkArrow } from "@/components/shared/external-link-arrow";
import { SiteAnchor } from "@/components/shared/site-anchor";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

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
        "mb-2 list-['-_'] space-y-1 ps-4 text-[15px] marker:text-muted-foreground",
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
          <SiteAnchor
            className="group text-muted-foreground transition-colors hover:text-foreground"
            href={milestone.source}
          >
            Source
            <span className="sr-only"> for {project.name} milestone</span>
            <ExternalLinkArrow href={milestone.source} />
          </SiteAnchor>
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
          <SiteAnchor
            className={cn(
              "group wrap-anywhere text-muted-foreground transition-colors hover:text-foreground",
              isMetadata &&
                "inline-block py-3 underline decoration-muted-foreground/50 underline-offset-4 sm:py-0",
            )}
            href={href}
          >
            {label}
            <span className="sr-only"> for {project.name}</span>
            <ExternalLinkArrow href={href} />
          </SiteAnchor>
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
