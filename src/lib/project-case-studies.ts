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
    const { section, categories, ...project } = parseFrontmatter(
      projectFrontmatter,
      frontmatter,
      file,
    );
    return {
      ...project,
      categories:
        section === "open-source" && !categories?.includes("Open Source")
          ? [...(categories ?? []), "Open Source"]
          : categories,
      slug,
      Content,
    };
  })
  .sort(compareProjectOrder);
