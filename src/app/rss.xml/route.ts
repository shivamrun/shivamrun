import { getPublishedPosts, postHref } from "@/lib/posts";
import { rssPath, site, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

const xmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function xml(value: string) {
  return value.replace(/[&<>"']/g, (character) => xmlEntities[character]);
}

export function GET() {
  const items = getPublishedPosts().map((post) => {
    const url = xml(siteUrl(postHref(post.slug)));
    const categories = post.tags.map(
      (tag) => `<category>${xml(tag)}</category>`,
    );

    return [
      "<item>",
      `<title>${xml(post.title)}</title>`,
      `<description>${xml(post.summary)}</description>`,
      `<link>${url}</link>`,
      `<guid isPermaLink="true">${url}</guid>`,
      `<pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
      ...categories,
      "</item>",
    ].join("\n");
  });

  const feed = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    `<title>${xml(site.name)}</title>`,
    `<description>${xml(site.bio)}</description>`,
    `<link>${xml(siteUrl("/"))}</link>`,
    `<atom:link href="${xml(siteUrl(rssPath))}" rel="self" type="application/rss+xml" />`,
    ...items,
    "</channel>",
    "</rss>",
  ].join("\n");

  return new Response(feed, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
