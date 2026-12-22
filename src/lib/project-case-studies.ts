import "server-only";
import { projectFiles } from "@/lib/mdx";
import { projects } from "@/lib/projects";

const paths = new Set(projectFiles.keys());

export const projectsWithCaseStudies = projects.map((project) => {
  const filename = `${project.slug}.mdx`;
  const path = `./${filename}`;

  if (!paths.has(path)) {
    throw new Error(
      `Missing case study for ${project.name}: src/content/projects/${filename}`,
    );
  }

  return { ...project, loadCaseStudy: () => projectFiles(path).default };
});
