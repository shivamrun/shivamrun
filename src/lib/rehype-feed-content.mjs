import { toHtml } from "hast-util-to-html";
import { addSiteReferral } from "./external-links.mjs";
import { mdxExport } from "./mdx-export.mjs";

function feedUrl(value, articleUrl, isLink) {
  if (typeof value !== "string") return;
  const url = URL.parse(value, articleUrl);
  if (!url) return;
  if (url.protocol === "http:" || url.protocol === "https:") {
    return isLink && url.origin !== articleUrl.origin
      ? addSiteReferral(url)
      : url.href;
  }
  if (isLink && (url.protocol === "mailto:" || url.protocol === "tel:")) {
    return url.href;
  }
}

function feedChildren(nodes, articleUrl) {
  return nodes.flatMap((node) => {
    if (node.type === "text") return [node];

    // Keep Markdown nested in JSX wrappers without including the wrapper or its props.
    if (
      node.type === "mdxJsxFlowElement" ||
      node.type === "mdxJsxTextElement"
    ) {
      return feedChildren(node.children, articleUrl);
    }

    if (node.type !== "element") return [];
    const properties = { ...node.properties };
    if (node.tagName === "a") {
      properties.href = feedUrl(properties.href, articleUrl, true);
    }
    if (node.tagName === "img") {
      properties.src = feedUrl(properties.src, articleUrl, false);
    }
    return [
      {
        ...node,
        properties,
        children: feedChildren(node.children, articleUrl),
      },
    ];
  });
}

export default function rehypeFeedContent({ origin }) {
  return (tree, file) => {
    const postPath = file.path?.replaceAll("\\", "/");
    const slug = postPath?.match(/\/content\/posts\/([^/]+)\.mdx?$/)?.[1];
    if (!slug) return;

    const articleUrl = new URL(`/blog/${slug}`, origin);
    const html = toHtml({
      type: "root",
      children: feedChildren(tree.children, articleUrl),
    }).trim();
    tree.children.push(mdxExport("feedHtml", html));
  };
}
