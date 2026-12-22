import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { type Post, postHref } from "@/lib/posts";

export function ArticleContents({ post }: { post: Post }) {
  const { headings, readingMinutes } = post;
  if (headings.length < 6 && (headings.length < 3 || readingMinutes < 3)) {
    return null;
  }

  const firstDepth = Math.min(...headings.map(({ depth }) => depth));

  return (
    <Collapsible className="article-disclosure article-toc">
      <CollapsibleTrigger
        className={buttonVariants({
          className: "group w-full justify-between",
          variant: "ghost",
        })}
      >
        On this page
        <ChevronDown
          aria-hidden="true"
          className="group-aria-expanded:rotate-180"
          data-icon="inline-end"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="article-disclosure-content">
        <nav aria-label="On this page">
          <ul>
            {headings.map(({ id, text, depth }) => (
              <li
                key={id}
                style={{
                  paddingInlineStart: `${(depth - firstDepth) * 0.5}em`,
                }}
              >
                <a href={`#${encodeURIComponent(id)}`}>{text}</a>
              </li>
            ))}
          </ul>
        </nav>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function AdjacentArticles({
  older,
  newer,
}: {
  older?: Post;
  newer?: Post;
}) {
  if (!older && !newer) return null;

  return (
    <nav aria-label="Adjacent articles" className="article-neighbors">
      {older && (
        <Link href={postHref(older.slug)} rel="prev">
          <span>Previous</span>
          {older.title}
        </Link>
      )}
      {newer && (
        <Link href={postHref(newer.slug)} rel="next">
          <span>Next</span>
          {newer.title}
        </Link>
      )}
    </nav>
  );
}
