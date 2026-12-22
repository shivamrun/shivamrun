import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCover, ProjectDetails } from "@/components/project-details";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/page-metadata";
import { projectsWithCaseStudies } from "@/lib/project-case-studies";
import { projectHref } from "@/lib/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  // Cache Components needs a sample even when no projects are configured.
  return projectsWithCaseStudies.length
    ? projectsWithCaseStudies.map(({ slug }) => ({ slug }))
    : [{ slug: "_empty" }];
}

async function requireProject({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectsWithCaseStudies.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata(
  props: ProjectPageProps,
): Promise<Metadata> {
  const project = await requireProject(props);
  return pageMetadata({
    path: projectHref(project.slug),
    title: project.name,
    description: project.description,
  });
}

export default async function ProjectPage(props: ProjectPageProps) {
  const project = await requireProject(props);
  const Content = project.loadCaseStudy();

  return (
    <article className="article-page project-case-study">
      <Link
        className={buttonVariants({ className: "mb-5 px-0", variant: "link" })}
        href="/projects"
      >
        <ArrowLeft aria-hidden="true" data-icon="inline-start" /> Back to
        Projects
      </Link>
      <header className="page-intro article-intro">
        <h1>{project.name}</h1>
        <p>{project.description}</p>
      </header>
      <ProjectDetails project={project} />
      <ProjectCover project={project} />
      <div className="article-body">
        <Content />
      </div>
    </article>
  );
}
