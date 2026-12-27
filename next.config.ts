import { readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { parse } from "yaml";
import { contentSlug, parseFrontmatter } from "./src/lib/frontmatter";
import {
  compareProjectOrder,
  projectFrontmatter,
  projectHref,
} from "./src/lib/projects";
import { getSiteOrigin } from "./src/lib/site-origin";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // Next loads redirects before MDX modules are compiled.
    const directory = "src/content/projects";
    const entries = await readdir(directory, { withFileTypes: true });
    const filenames = entries
      .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
      .map((entry) => entry.name);
    const projects = await Promise.all(
      filenames.map(async (filename) => {
        const file = `${directory}/${filename}`;
        const slug = contentSlug(file);
        const source = await readFile(resolve(file), "utf8");
        const match =
          /^\uFEFF?---[ \t]*\r?\n((?:[^\n]*\n)*?)---[ \t]*(?:\r?\n|$)/.exec(
            source,
          );
        let frontmatter: unknown;
        try {
          frontmatter = match ? parse(match[1]) : undefined;
        } catch (cause) {
          throw new Error(`${file}: invalid YAML frontmatter`, { cause });
        }
        return {
          ...parseFrontmatter(projectFrontmatter, frontmatter, file),
          slug,
        };
      }),
    );

    const projectRedirects = projects
      .sort(compareProjectOrder)
      .flatMap((project) =>
        (project.redirects ?? []).map(({ source, destination }) => ({
          source,
          destination: destination ?? projectHref(project.slug),
          permanent: true,
        })),
      );

    return [
      { source: "/blog", destination: "/blogs", permanent: true },
      { source: "/writing", destination: "/blogs", permanent: true },
      { source: "/posts/:slug", destination: "/blog/:slug", permanent: true },
      { source: "/project", destination: "/projects", permanent: true },
      ...projectRedirects,
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [
      "remark-frontmatter",
      "remark-mdx-frontmatter",
      "remark-gfm",
      "remark-reading-time",
      "remark-reading-time/mdx",
      resolve("src/lib/remark-article-headings.mjs"),
    ],
    rehypePlugins: [
      [
        resolve("src/lib/rehype-shiki.mjs"),
        { addLanguageClass: true, stripEndNewline: false },
      ],
    ],
  },
});

export default function config(phase: string) {
  if (phase === PHASE_PRODUCTION_BUILD) getSiteOrigin(true);
  return withMDX(nextConfig);
}
