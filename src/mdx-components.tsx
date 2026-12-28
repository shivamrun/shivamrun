import type { MDXComponents } from "mdx/types";
import { ArticleImage, Figure } from "@/components/mdx/article-image";
import { CodeBlock } from "@/components/mdx/mdx-code-block";
import {
  ArticleLink,
  articleHeading,
  Blockquote,
  Callout,
  Demo,
  Table,
} from "@/components/mdx/mdx-content";
import { Separator } from "@/components/ui/separator";
import {
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const components: MDXComponents = {
  Callout,
  Demo,
  Figure,
  a: ArticleLink,
  blockquote: Blockquote,
  h1: articleHeading("h1"),
  h2: articleHeading("h2"),
  h3: articleHeading("h3"),
  h4: articleHeading("h4"),
  h5: articleHeading("h5"),
  h6: articleHeading("h6"),
  hr: Separator,
  img: ArticleImage,
  pre: CodeBlock,
  table: Table,
  caption: TableCaption,
  tbody: TableBody,
  td: TableCell,
  tfoot: TableFooter,
  th: TableHead,
  thead: TableHeader,
  tr: TableRow,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
