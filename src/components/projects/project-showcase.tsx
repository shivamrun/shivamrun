import Image from "next/image";
import Link from "next/link";
import { HomeSectionLink } from "@/components/home/home-section-link";
import {
  ProjectCover,
  ProjectDetails,
  ProjectLinks,
} from "@/components/projects/project-details";
import { ItemGroup } from "@/components/ui/item";
import { projectsWithCaseStudies } from "@/lib/project-case-studies";
import { type Project, projectHref } from "@/lib/projects";

function ProjectItem({
  project,
  titleAs: Title,
}: {
  project: Project;
  titleAs: "h2" | "h3";
}) {
  const { artwork } = project;
  const cover = project.featured && artwork?.kind === "image" ? artwork : null;

  return (
    <li className="flex items-start gap-4 py-3">
      {artwork && !cover && (
        <Image
          alt={artwork.kind === "image" ? artwork.alt : ""}
          height={80}
          src={artwork.src}
          unoptimized
          width={80}
          className="shrink-0 rounded-lg"
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-start sm:gap-5">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <Title className="font-medium text-base">
            <Link href={projectHref(project.slug)} className="hover:underline">
              {project.name}
            </Link>
          </Title>
          <p className="text-muted-foreground">{project.description}</p>

          <div className="">
            <ProjectDetails project={project} />
          </div>

          {cover && <ProjectCover project={project} />}
        </div>
        <ProjectLinks
          className="sm:max-w-[40%] sm:justify-end sm:text-end"
          project={project}
        />
      </div>
    </li>
  );
}

function ProjectSection({
  title,
  entries,
  onHome = false,
}: {
  title?: string;
  entries: readonly Project[];
  onHome?: boolean;
}) {
  if (entries.length === 0 && !onHome) return null;

  return (
    <section className="[&+section]:mt-4">
      {title && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 className="text-[15px] font-medium">{title}</h2>
          {onHome && (
            <HomeSectionLink href="/projects">All projects</HomeSectionLink>
          )}
        </div>
      )}
      {entries.length > 0 && (
        <ItemGroup className={onHome ? "mt-3 gap-0" : undefined}>
          {entries.map((project) => (
            <ProjectItem
              key={project.slug}
              project={project}
              titleAs={title ? "h3" : "h2"}
            />
          ))}
        </ItemGroup>
      )}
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
    <div className={onHome ? undefined : "mt-4"}>
      <ProjectSection
        entries={onHome ? selected.slice(0, 2) : selected}
        onHome={onHome}
        title={onHome ? "Selected works" : undefined}
      />
      {!onHome && <ProjectSection entries={openSource} title="Open Source" />}
    </div>
  );
}
