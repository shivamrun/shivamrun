import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/mdx/mdx-content";
import { ProjectCover } from "@/components/projects/project-details";
import { MoreProjects } from "@/components/projects/project-showcase";
import { DetailHeader } from "@/components/shared/detail-header";
import { pageMetadata } from "@/lib/page-metadata";
import { projectsWithCaseStudies } from "@/lib/project-case-studies";
import { projectHref } from "@/lib/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  // Static export requires a parameter even when there are no case studies.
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
  const { Content, ...frontmatter } = project;

  return (
    <article>
      <DetailHeader frontmatter={frontmatter} />
      <ProjectCover project={project} />
      <ArticleBody>
        <Content />
      </ArticleBody>
      <MoreProjects excludeSlug={project.slug} />
    </article>
  );
}
