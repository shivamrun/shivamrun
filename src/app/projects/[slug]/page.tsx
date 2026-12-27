import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleBody } from "@/components/mdx/mdx-content";
import {
  ProjectCover,
  ProjectDetails,
  ProjectLinks,
} from "@/components/projects/project-details";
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

export default function ProjectPage(props: ProjectPageProps) {
  return (
    <article className="max-w-[65ch]">
      <Link
        className={buttonVariants({ className: "mb-3", variant: "link" })}
        href="/projects"
      >
        <ArrowLeft aria-hidden="true" data-icon="inline-start" /> Back to
        Projects
      </Link>
      <Suspense fallback={<p role="status">Loading project…</p>}>
        <ProjectContent {...props} />
      </Suspense>
    </article>
  );
}

async function ProjectContent(props: ProjectPageProps) {
  const project = await requireProject(props);
  const Content = project.loadCaseStudy();

  return (
    <>
      <header className="mb-3">
        <h1 className="text-2xl font-semibold wrap-anywhere">{project.name}</h1>
        <p className="mt-2">{project.description}</p>
      </header>
      <ProjectDetails project={project} />
      <ProjectLinks className="mt-1" project={project} />
      <ProjectCover project={project} />
      <ArticleBody>
        <Content />
      </ArticleBody>
    </>
  );
}
