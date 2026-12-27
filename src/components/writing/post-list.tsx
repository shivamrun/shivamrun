import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
} from "@/components/ui/item";
import { formatPostDate, type Post, postHref } from "@/lib/posts";
import { site } from "@/lib/site";

export function PostDetails({
  post,
  showAuthor = false,
  className = "mt-1",
}: {
  post: Post;
  showAuthor?: boolean;
  className?: string;
}) {
  return (
    <div className={`${className} text-sm`}>
      <p>
        {showAuthor && <>{post.author} · </>}
        <time dateTime={post.date}>{formatPostDate(post.date)}</time> ·{" "}
        {post.readingMinutes} min read
      </p>
      {post.tags.length > 0 && (
        <ul aria-label="Tags" className="mt-1 flex flex-wrap gap-1">
          {post.tags.map((tag) => (
            <li key={tag}>
              <Badge className="h-auto whitespace-normal" variant="secondary">
                {tag}
              </Badge>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function PostList({
  posts,
  variant = "archive",
}: {
  posts: readonly Post[];
  variant?: "archive" | "home";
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

  if (variant === "home") {
    return (
      <ItemGroup className="gap-0">
        {posts.map((post) => (
          <li
            className="flex flex-col gap-2 py-3 sm:flex-row sm:items-start sm:gap-5"
            key={post.slug}
          >
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <h3 className="text-base font-medium wrap-anywhere">
                <Link className="hover:underline" href={postHref(post.slug)}>
                  {post.title}
                </Link>
              </h3>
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
            <p className="text-xs text-muted-foreground sm:w-44 sm:shrink-0 sm:pt-1 sm:text-end">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span aria-hidden="true"> · </span>
              {post.readingMinutes} min read
            </p>
          </li>
        ))}
      </ItemGroup>
    );
  }

  return (
    <ItemGroup>
      {posts.map((post) => (
        <Item className="items-start" key={post.slug} render={<li />}>
          <ItemContent className="min-w-0 gap-0">
            <h2 className="font-medium">
              <Link className="underline" href={postHref(post.slug)}>
                {post.title}
              </Link>
            </h2>
            <ItemDescription className="line-clamp-none">
              {post.summary}
            </ItemDescription>
            <PostDetails post={post} />
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
}
