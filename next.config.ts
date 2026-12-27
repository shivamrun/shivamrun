import { resolve } from "node:path";
import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { getSiteOrigin } from "./src/lib/site-origin";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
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
