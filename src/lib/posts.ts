import "server-only";
import type { ComponentType } from "react";
import { type ArticleHeading, postFiles } from "@/lib/mdx";
import { site } from "@/lib/site";

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  author: string;
  readingMinutes: number;
  tags: string[];
  cover?: { src: string; alt: string };
  socialImage?: string;
  headings: ArticleHeading[];
  Content: ComponentType;
};

const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

function parsePost(path: string): Post | null {
  const filename = path.slice(2);
  const slug = filename.slice(0, -4);
  function invalid(field: string, expected: string): never {
    throw new Error(`src/content/posts/${filename}: ${field} ${expected}.`);
  }

  const {
    default: Content,
    frontmatter,
    readingTime,
    articleHeadings,
  } = postFiles(path);
  if (
    typeof frontmatter !== "object" ||
    frontmatter === null ||
    Array.isArray(frontmatter)
  ) {
    invalid(
      "frontmatter",
      "must be a YAML mapping with title, summary, and date",
    );
  }
  const fields = frontmatter as Record<string, unknown>;
  const { draft, tags = [] } = fields;
  if (draft === true) return null;
  if (draft !== undefined && draft !== false) {
    invalid("draft", "must be true or false");
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    invalid("filename", "must use lowercase letters, numbers, or hyphens");
  }

  function text(field: string, required: true): string;
  function text(field: string): string | undefined;
  function text(field: string, required = false) {
    const value = fields[field];
    if (value === undefined && !required) return undefined;
    if (typeof value !== "string" || !value.trim()) {
      invalid(field, "must be non-empty text");
    }
    return value.trim();
  }

  const title = text("title", true);
  const summary = text("summary", true);
  const date = text("date", true);
  const parsedDate = new Date(date);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== date
  ) {
    invalid("date", "must be a valid publication date in YYYY-MM-DD format");
  }

  if (
    !Array.isArray(tags) ||
    !tags.every(
      (tag): tag is string => typeof tag === "string" && Boolean(tag.trim()),
    )
  ) {
    invalid("tags", "must be a list of non-empty strings");
  }

  const author = text("author") ?? site.ownerName;
  const coverImage = text("coverImage");
  const coverAlt = text("coverAlt");
  if (coverImage && !coverAlt)
    invalid("coverAlt", "is required with coverImage");
  if (coverAlt && !coverImage)
    invalid("coverImage", "is required with coverAlt");
  const socialImage = text("socialImage");
  const localImage =
    socialImage?.startsWith("/") && !socialImage.startsWith("//");
  if (
    socialImage &&
    !localImage &&
    (!/^https?:\/\//i.test(socialImage) || !URL.canParse(socialImage))
  ) {
    invalid(
      "socialImage",
      "must be a local image path or an absolute HTTP or HTTPS URL",
    );
  }

  return {
    slug,
    title,
    summary,
    date,
    author,
    readingMinutes: Math.max(1, Math.ceil(readingTime.minutes)),
    tags: [...new Set(tags.map((tag) => tag.trim()))],
    cover:
      coverImage && coverAlt ? { src: coverImage, alt: coverAlt } : undefined,
    socialImage,
    headings: articleHeadings ?? [],
    Content,
  };
}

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
