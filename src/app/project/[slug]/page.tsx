import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleBody } from "@/components/mdx/mdx-content";
import { ProjectCover } from "@/components/projects/project-details";
import { MoreProjects } from "@/components/projects/project-showcase";
import { DetailHeader } from "@/components/shared/detail-header";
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
    <article>
      <Suspense fallback={<p role="status">Loading project…</p>}>
        <ProjectContent {...props} />
      </Suspense>
    </article>
  );
}

async function ProjectContent(props: ProjectPageProps) {
  const project = await requireProject(props);
  const { Content, ...frontmatter } = project;

  return (
    <>
      <DetailHeader frontmatter={frontmatter} />
      <ProjectCover project={project} />
      <ArticleBody>
        <Content />
      </ArticleBody>
      <MoreProjects excludeSlug={project.slug} />
    </>
  );
}
