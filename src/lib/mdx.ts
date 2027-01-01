import "server-only";
import type { ComponentType } from "react";

export type ArticleHeading = { id: string; text: string; depth: number };

type MdxContext = {
  keys(): string[];
  (
    path: string,
  ): {
    default: ComponentType;
    frontmatter?: unknown;
    readingTime: { minutes: number };
    articleHeadings?: ArticleHeading[];
    feedHtml?: string;
  };
};

declare const require: {
  context(directory: string, recursive: boolean, filter: RegExp): MdxContext;
};

export const postFiles = require.context("../content/posts", false, /\.mdx?$/);
export const momentFiles = require.context(
  "../content/moments",
  false,
  /\.mdx$/,
);
export const projectFiles = require.context(
  "../content/projects",
  false,
  /\.mdx$/,
);
