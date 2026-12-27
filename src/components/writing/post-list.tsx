import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { ItemGroup } from "@/components/ui/item";
import { formatDate } from "@/lib/format-date";
import { type Post, postHref } from "@/lib/posts";
import { site } from "@/lib/site";

export function PostList({
  posts,
  titleAs: Title = "h2",
}: {
  posts: readonly Post[];
  titleAs?: "h2" | "h3";
}) {
  if (posts.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>No posts yet.</EmptyTitle>
        </EmptyHeader>
        {site.rss && (
          <EmptyContent>
            <a
              className={buttonVariants({ variant: "outline", size: "sm" })}
              href={site.rss}
            >
              Subscribe via RSS
            </a>
          </EmptyContent>
        )}
      </Empty>
    );
  }

  return (
    <ItemGroup className="gap-0">
      {posts.map((post) => (
        <li
          className="flex flex-col gap-2 py-3 md:flex-row md:items-start md:gap-5"
          key={post.slug}
        >
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <Title className="text-[1.0625rem] font-semibold wrap-anywhere">
              <Link className="link-underline" href={postHref(post.slug)}>
                {post.title}
              </Link>
            </Title>
            <p className="wrap-anywhere text-muted-foreground">
              {post.summary}
            </p>
            {post.tags.length > 0 && (
              <ul
                aria-label="Topics"
                className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground"
              >
                {post.tags.map((tag) => (
                  <li
                    className="flex min-w-0 items-center gap-2 wrap-anywhere before:content-['·'] first:before:content-none"
                    key={tag}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <p className="text-xs text-muted-foreground md:shrink-0 md:pt-1 md:text-end">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true"> · </span>
            {post.readingMinutes} min read
          </p>
        </li>
      ))}
    </ItemGroup>
  );
}
