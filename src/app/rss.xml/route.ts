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

const invalidXmlCharacters =
  // biome-ignore lint/suspicious/noControlCharactersInRegex: Match characters forbidden by XML 1.0.
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu;

function xml(value: string) {
  return value
    .replace(invalidXmlCharacters, "\uFFFD")
    .replace(/[&<>"']/g, (character) => xmlEntities[character]);
}

export function GET() {
  const items = getPublishedPosts().map((post) => {
    const url = xml(siteUrl(postHref(post.slug)));
    // Readers interpret item descriptions as HTML after parsing the XML.
    const summaryHtml = xml(post.summary);
    const categories = post.tags.map(
      (tag) => `<category>${xml(tag)}</category>`,
    );

    return [
      "<item>",
      `<title>${xml(post.title)}</title>`,
      `<description>${xml(summaryHtml)}</description>`,
      ...(post.feedHtml
        ? [`<content:encoded>${xml(post.feedHtml)}</content:encoded>`]
        : []),
      `<link>${url}</link>`,
      `<guid isPermaLink="true">${url}</guid>`,
      `<pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
      `<dc:creator>${xml(post.author)}</dc:creator>`,
      ...categories,
      "</item>",
    ].join("\n");
  });

  const feed = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
    "<channel>",
    `<title>${xml(site.name)}</title>`,
    `<description>${xml(site.bio)}</description>`,
    `<link>${xml(siteUrl("/blogs"))}</link>`,
    `<atom:link href="${xml(siteUrl(rssPath))}" rel="self" type="application/rss+xml" />`,
    ...items,
    "</channel>",
    "</rss>",
  ].join("\n");

  return new Response(feed, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
