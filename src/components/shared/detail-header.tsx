import {
  ProjectHighlights,
  ProjectLinks,
} from "@/components/projects/project-details";
import { AskAi } from "@/components/shared/ask-ai";
import { PostDetails } from "@/components/writing/post-list";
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
    <header className="mb-8">
      {/* Metadata */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        {isPost ? (
          <PostDetails post={frontmatter} showAuthor />
        ) : (
          <div className="text-sm text-muted-foreground">
            {frontmatter.date && (
              <time dateTime={frontmatter.date}>
                {formatDate(frontmatter.date)}
              </time>
            )}
          </div>
        )}

        <div className="ms-auto flex min-w-0 flex-wrap items-center justify-end gap-x-4 gap-y-2">
          {!isPost && (
            <ProjectLinks
              className="justify-end"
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

      {/* Heading */}
      <h1 className="text-3xl font-semibold tracking-tight wrap-anywhere">
        {title}
      </h1>

      {/* Description */}
      <p className="mt-3 leading-relaxed text-muted-foreground">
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
