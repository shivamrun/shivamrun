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
              <Badge className="h-auto whitespace-normal" variant="secondary">
                {category}
              </Badge>
            </li>
          ))}
        </ul>
      )}
      {milestone && (
        <p className="mt-1 text-sm">
          <strong>{milestone.value}</strong> · {milestone.period} ·{" "}
          <a className="underline" href={milestone.source}>
            Source
            <span className="sr-only"> for {project.name} milestone</span>
          </a>
        </p>
      )}
      {links && links.length > 0 && (
        <ul className="mt-1 flex flex-wrap gap-2 text-sm">
          {links.map(({ label, href }) => (
            <li key={`${label}:${href}`}>
              <a className="underline" href={href}>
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
      className="mt-4 h-auto max-h-96 max-w-full object-contain"
      height={artwork.height}
      src={artwork.src}
      unoptimized
      width={artwork.width}
    />
  );
}
