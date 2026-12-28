import GithubSlugger from "github-slugger";
import { toString as headingText } from "mdast-util-to-string";
import { mdxExport } from "./mdx-export.mjs";

export default function remarkArticleHeadings() {
  return (tree, file) => {
    if (!file.path?.replaceAll("\\", "/").includes("/content/posts/")) return;

    const slugger = new GithubSlugger();
    const headings = [];

    for (const node of tree.children) {
      if (node.type !== "heading") continue;

      const text = headingText(node).trim();
      if (!text) continue;

      // Reserve the layout's main-content ID for the keyboard skip link.
      const id = slugger.slug(`heading-${text}`);
      node.data = {
        ...node.data,
        hProperties: { ...node.data?.hProperties, id },
      };

      if (node.depth > 1) headings.push({ id, text, depth: node.depth });
    }

    tree.children.push(mdxExport("articleHeadings", headings));
  };
}
