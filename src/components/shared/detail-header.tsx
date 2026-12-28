import {
  ProjectHighlights,
  ProjectLinks,
} from "@/components/projects/project-details";
import { AskAi } from "@/components/shared/ask-ai";
import { formatDate } from "@/lib/format-date";
import { type Post, postHref } from "@/lib/posts";
import { type Project, projectHref } from "@/lib/projects";
import { site, siteUrl } from "@/lib/site";

export function DetailHeader({
  frontmatter,
}: {
  frontmatter: Omit<Post, "Content"> | Project;
}) {
  const isPost = "title" in frontmatter;
  const title = isPost ? frontmatter.title : frontmatter.name;
  const description = isPost ? frontmatter.summary : frontmatter.description;

  const href = isPost
    ? postHref(frontmatter.slug)
    : projectHref(frontmatter.slug);

  return (
    <header className="mb-6 flex flex-col wrap-anywhere sm:mb-8">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl leading-normal">
        {title}
      </h1>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:order-first sm:mb-4 sm:gap-3 sm:text-sm">
        {frontmatter.date && (
          <time dateTime={frontmatter.date}>
            {formatDate(frontmatter.date, { includeTime: isPost })}
          </time>
        )}

        <div className="flex min-w-0 flex-wrap items-center gap-x-2 sm:ms-auto sm:justify-end sm:gap-x-4 sm:gap-y-2">
          {isPost ? (
            <span>{frontmatter.readingMinutes} min read</span>
          ) : (
            <ProjectLinks
              className="gap-x-2 text-xs sm:justify-end sm:gap-x-3 sm:text-sm"
              project={frontmatter}
              variant="metadata"
            />
          )}
          <AskAi
            author={isPost ? frontmatter.author : site.ownerName}
            kind={isPost ? "article" : "case study"}
            title={title}
            url={siteUrl(href)}
          />
        </div>
      </div>

      <p className="mt-1 leading-normal text-muted-foreground sm:mt-3 sm:leading-relaxed">
        {description}
      </p>

      {!isPost && (
        <ProjectHighlights
          className="mt-3"
          highlights={frontmatter.highlights}
        />
      )}
    </header>
  );
}
