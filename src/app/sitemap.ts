import type { MetadataRoute } from "next";
import { getMoments } from "@/lib/moments";
import { getPublishedPosts, postHref } from "@/lib/posts";
import { projectsWithCaseStudies } from "@/lib/project-case-studies";
import { projectHref } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    ...["/", "/projects", "/blogs", "/moments"].map((path) => ({
      url: siteUrl(path),
    })),
    ...(await getMoments()).map(({ slug }) => ({
      url: siteUrl(`/moment/${slug}`),
    })),
    ...projectsWithCaseStudies.map(({ slug }) => ({
      url: siteUrl(projectHref(slug)),
    })),
    ...getPublishedPosts().map(({ slug, date }) => ({
      url: siteUrl(postHref(slug)),
      lastModified: date,
    })),
  ];
}
