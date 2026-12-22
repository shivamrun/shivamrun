import type { Metadata } from "next";
import { site, siteUrl } from "@/lib/site";

export function previewImageUrl(override?: string) {
  return siteUrl(override ?? site.previewImage.src);
}

export function pageMetadata({
  path,
  title,
  description = site.bio,
  socialImage,
  article,
}: {
  path: string;
  title?: string;
  description?: string;
  socialImage?: string;
  article?: { date: string; tags: string[] };
}): Metadata {
  const url = siteUrl(path);
  const shareTitle = title ? `${title} · ${site.name}` : site.name;
  const images = [
    {
      url: previewImageUrl(socialImage),
      alt: socialImage ? undefined : site.previewImage.alt,
    },
  ];
  const sharing = { title: shareTitle, description, images };
  const openGraph = { ...sharing, url, siteName: site.name };

  return {
    title: title ?? { absolute: site.name },
    description,
    alternates: {
      canonical: url,
      types: site.rss
        ? {
            "application/rss+xml": [
              { title: `${site.name} RSS`, url: siteUrl(site.rss) },
            ],
          }
        : undefined,
    },
    openGraph: article
      ? {
          ...openGraph,
          type: "article",
          publishedTime: article.date,
          tags: article.tags,
        }
      : { ...openGraph, type: "website" },
    twitter: { ...sharing, card: "summary_large_image" },
  };
}
