import { ChevronDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { Post } from "@/lib/posts";

const headingIndents = [
  "ps-0",
  "ps-[0.5em]",
  "ps-[1em]",
  "ps-[1.5em]",
  "ps-[2em]",
];

export function ArticleContents({ post }: { post: Post }) {
  const { headings, readingMinutes } = post;
  if (headings.length < 6 && (headings.length < 3 || readingMinutes < 3)) {
    return null;
  }

  const firstDepth = Math.min(...headings.map(({ depth }) => depth));

  return (
    <Collapsible className="mt-4">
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
      <CollapsibleContent className="p-2">
        <nav aria-label="On this page">
          <ul>
            {headings.map(({ id, text, depth }) => (
              <li key={id} className={headingIndents[depth - firstDepth]}>
                <a className="underline" href={`#${encodeURIComponent(id)}`}>
                  {text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </CollapsibleContent>
    </Collapsible>
  );
}
