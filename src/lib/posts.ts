import "server-only";
import { z } from "zod";
import {
  contentSlug,
  httpUrl,
  nonEmptyText,
  parseFrontmatter,
  sitePath,
} from "@/lib/frontmatter";
import { postFiles } from "@/lib/mdx";
import { site } from "@/lib/site";

const draftFrontmatter = z.object({ draft: z.literal(true) });

const postFrontmatter = z
  .strictObject({
    draft: z.literal(false).optional(),
    title: nonEmptyText,
    summary: nonEmptyText,
    date: nonEmptyText.pipe(z.iso.date()),
    author: nonEmptyText.optional(),
    tags: z.array(nonEmptyText).default([]),
    coverImage: nonEmptyText.optional(),
    coverAlt: nonEmptyText.optional(),
    socialImage: z.union([sitePath, httpUrl]).optional(),
  })
  .refine(({ coverImage, coverAlt }) => !coverImage || coverAlt, {
    path: ["coverAlt"],
    message: "Required with coverImage",
  })
  .refine(({ coverImage, coverAlt }) => !coverAlt || coverImage, {
    path: ["coverImage"],
    message: "Required with coverAlt",
  });

const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

function parsePost(path: string) {
  const file = `src/content/posts/${path.slice(2)}`;
  const {
    default: Content,
    frontmatter,
    readingTime,
    articleHeadings,
  } = postFiles(path);

  if (draftFrontmatter.safeParse(frontmatter).success) return null;

  const slug = contentSlug(file);
  const {
    title,
    summary,
    date,
    author,
    tags,
    coverImage,
    coverAlt,
    socialImage,
  } = parseFrontmatter(postFrontmatter, frontmatter, file);

  return {
    slug,
    title,
    summary,
    date,
    author: author ?? site.ownerName,
    readingMinutes: Math.max(1, Math.ceil(readingTime.minutes)),
    tags: [...new Set(tags)],
    cover:
      coverImage && coverAlt ? { src: coverImage, alt: coverAlt } : undefined,
    socialImage,
    headings: articleHeadings ?? [],
    Content,
  };
}

export type Post = NonNullable<ReturnType<typeof parsePost>>;

const publishedPosts = postFiles
  .keys()
  .map(parsePost)
  .filter((post) => post !== null)
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

export function getPublishedPosts(): readonly Post[] {
  return publishedPosts;
}

export function postHref(slug: string) {
  return `/posts/${slug}`;
}

export function formatPostDate(date: string) {
  return dateFormatter.format(new Date(date));
}
