import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HomeSectionHeading } from "@/components/home/home-section-heading";
import {
  ProjectCover,
  ProjectDetails,
} from "@/components/projects/project-details";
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
    <Item className="items-start" render={<li />}>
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
          <Link
            className="font-medium underline"
            href={projectHref(project.slug)}
          >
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
  showArchiveLink = false,
}: {
  title: string;
  entries: readonly Project[];
  showArchiveLink?: boolean;
}) {
  if (entries.length === 0) return null;

  return (
    <section className="[&+section]:mt-4">
      {showArchiveLink ? (
        <HomeSectionHeading href="/projects" title={title}>
          All projects
        </HomeSectionHeading>
      ) : (
        <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      )}
      <ItemGroup>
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
    <div className={onHome ? undefined : "mt-4"}>
      <ProjectSection
        entries={selected}
        showArchiveLink={onHome}
        title={onHome ? "Selected works" : "Selected Projects"}
      />
      <ProjectSection entries={openSource} title="Open Source" />
      {onHome && selected.length === 0 && (
        <Link
          className={buttonVariants({
            className: "mt-2",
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
