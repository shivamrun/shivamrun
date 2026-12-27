import "server-only";
import { contentSlug, parseFrontmatter } from "@/lib/frontmatter";
import { projectFiles } from "@/lib/mdx";
import { compareProjectOrder, projectFrontmatter } from "@/lib/projects";

export const projectsWithCaseStudies = projectFiles
  .keys()
  .map((path) => {
    const file = `src/content/projects/${path.slice(2)}`;
    const slug = contentSlug(file);
    const { default: Content, frontmatter } = projectFiles(path);
    return {
      ...parseFrontmatter(projectFrontmatter, frontmatter, file),
      slug,
      Content,
    };
  })
  .sort(compareProjectOrder);
