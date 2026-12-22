import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProjectCover, ProjectDetails } from "@/components/project-details";
import { buttonVariants } from "@/components/ui/button";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
} from "@/components/ui/item";
import { projectsWithCaseStudies } from "@/lib/project-case-studies";
import { type Project, projectHref } from "@/lib/projects";

function ProjectRow({ project }: { project: Project }) {
  const { artwork } = project;
  const cover = project.featured && artwork?.kind === "image" ? artwork : null;

  return (
    <Item className="project-row" render={<li />}>
      {artwork && !cover && (
        <ItemMedia variant="image">
          <Image
            alt={artwork.kind === "image" ? artwork.alt : ""}
            height={48}
            src={artwork.src}
            unoptimized
            width={48}
          />
        </ItemMedia>
      )}
      <ItemContent className="min-w-0 gap-0">
        <h3>
          <Link className="project-title" href={projectHref(project.slug)}>
            {project.name}
          </Link>
        </h3>
        <ItemDescription className="line-clamp-none">
          {project.description}
        </ItemDescription>
        <ProjectDetails project={project} />
        {cover && <ProjectCover project={project} />}
      </ItemContent>
    </Item>
  );
}

function ProjectSection({
  title,
  entries,
}: {
  title: string;
  entries: readonly Project[];
}) {
  if (entries.length === 0) return null;

  return (
    <section className="project-section">
      <h2>{title}</h2>
      <ItemGroup className="project-list gap-0">
        {entries.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </ItemGroup>
    </section>
  );
}

export function ProjectShowcase({
  variant = "full",
}: {
  variant?: "full" | "home";
}) {
  const projects = projectsWithCaseStudies;
  if (projects.length === 0) return null;

  const onHome = variant === "home";
  const selected = projects.filter(
    (project) =>
      project.section === "selected" && (!onHome || project.featured),
  );
  const openSource = projects.filter(
    (project) => project.section === "open-source",
  );

  return (
    <div className="project-overview">
      <ProjectSection entries={selected} title="Selected Projects" />
      <ProjectSection entries={openSource} title="Open Source" />
      {onHome && (
        <Link
          className={buttonVariants({
            className: "mt-3.5 px-0",
            variant: "link",
          })}
          href="/projects"
        >
          All projects <ArrowRight aria-hidden="true" data-icon="inline-end" />
        </Link>
      )}
    </div>
  );
}
