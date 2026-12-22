import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/projects";

export function ProjectDetails({ project }: { project: Project }) {
  const { categories, links, milestone } = project;

  return (
    <>
      {categories && categories.length > 0 && (
        <ul aria-label="Categories" className="mt-1.5 flex flex-wrap gap-1">
          {categories.map((category) => (
            <li key={category}>
              <Badge
                className="h-auto min-h-5 max-w-full whitespace-normal"
                variant="secondary"
              >
                {category}
              </Badge>
            </li>
          ))}
        </ul>
      )}
      {milestone && (
        <p className="project-milestone">
          <strong>{milestone.value}</strong> · {milestone.period} ·{" "}
          <a className="project-inline-link" href={milestone.source}>
            Source
            <span className="sr-only"> for {project.name} milestone</span>
          </a>
        </p>
      )}
      {links && links.length > 0 && (
        <ul className="project-links">
          {links.map(({ label, href }) => (
            <li key={`${label}:${href}`}>
              <a className="project-inline-link" href={href}>
                {label}
                <span className="sr-only"> for {project.name}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function ProjectCover({ project }: { project: Project }) {
  const { artwork } = project;
  if (artwork?.kind !== "image") return null;

  return (
    <Image
      alt={artwork.alt}
      className="project-cover"
      height={artwork.height}
      src={artwork.src}
      unoptimized
      width={artwork.width}
    />
  );
}
