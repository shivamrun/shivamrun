import { createHighlighterCore } from "@shikijs/core";
import { createJavaScriptRegexEngine } from "@shikijs/engine-javascript";
import shellscript from "@shikijs/langs/shellscript";
import typescript from "@shikijs/langs/typescript";
import rehypeShikiFromHighlighter from "@shikijs/rehype/core";
import githubDark from "@shikijs/themes/github-dark";
import githubLight from "@shikijs/themes/github-light";

const highlighter = await createHighlighterCore({
  engine: createJavaScriptRegexEngine(),
  langs: [typescript, shellscript],
  themes: [githubLight, githubDark],
});

export default function rehypeShiki(options) {
  return rehypeShikiFromHighlighter(highlighter, {
    ...options,
    themes: { light: githubLight.name, dark: githubDark.name },
    defaultColor: "light-dark()",
    transformers: [
      {
        name: "portfolio:use-panel-background",
        pre(node) {
          delete node.properties.style;
        },
      },
    ],
  });
}
