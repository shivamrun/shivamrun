import type { MetadataRoute } from "next";
import { getPublishedPosts, postHref } from "@/lib/posts";
import { projectsWithCaseStudies } from "@/lib/project-case-studies";
import { projectHref } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/projects", "/blogs"].map((path) => ({ url: siteUrl(path) })),
    ...projectsWithCaseStudies.map(({ slug }) => ({
      url: siteUrl(projectHref(slug)),
    })),
    ...getPublishedPosts().map(({ slug, date }) => ({
      url: siteUrl(postHref(slug)),
      lastModified: date,
    })),
  ];
}
