import Link from "next/link";
import { HomeSectionLink } from "@/components/home/home-section-link";
import {
  ProjectCover,
  ProjectDetails,
  ProjectLinks,
} from "@/components/projects/project-details";
import { PortfolioIcon } from "@/components/shared/portfolio-icon";
import { ItemGroup } from "@/components/ui/item";
import { projectsWithCaseStudies } from "@/lib/project-case-studies";
import { type Project, projectHref } from "@/lib/projects";
import { cn } from "@/lib/utils";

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
    <li className="flex flex-col gap-3 py-3 sm:flex-row sm:items-start sm:gap-4">
      {artwork && !cover && (
        <PortfolioIcon
          alt={artwork.kind === "image" ? artwork.alt : undefined}
          src={artwork.src}
          unoptimized
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-2 wrap-anywhere md:flex-row md:items-start md:gap-5">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <Title className="text-[1.0625rem] font-semibold">
            <Link href={projectHref(project.slug)} className="link-underline">
              {project.name}
            </Link>
          </Title>
          <p className="text-muted-foreground">{project.description}</p>

          <div>
            <ProjectDetails project={project} />
          </div>

          {cover && <ProjectCover project={project} />}
        </div>
        <ProjectLinks
          className="md:max-w-[40%] md:justify-end md:text-end"
          project={project}
        />
      </div>
    </li>
  );
}

function ProjectSection({
  className,
  title,
  entries,
  showAllLink = false,
}: {
  className?: string;
  title?: string;
  entries: readonly Project[];
  showAllLink?: boolean;
}) {
  if (entries.length === 0 && !showAllLink) return null;

  return (
    <section className={cn("[&+section]:mt-4", className)}>
      {title && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          {showAllLink && (
            <HomeSectionLink href="/projects">All projects</HomeSectionLink>
          )}
        </div>
      )}
      {entries.length > 0 && (
        <ItemGroup className={showAllLink ? "mt-3 gap-0" : undefined}>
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

export function MoreProjects({ excludeSlug }: { excludeSlug: string }) {
  const entries = projectsWithCaseStudies
    .filter(({ slug }) => slug !== excludeSlug)
    .slice(0, 2);

  if (entries.length === 0) return null;

  return (
    <ProjectSection
      className="mt-8"
      entries={entries}
      showAllLink
      title="More projects"
    />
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
        showAllLink={onHome}
        title={onHome ? "Selected works" : undefined}
      />
      {!onHome && <ProjectSection entries={openSource} title="Open Source" />}
    </div>
  );
}
