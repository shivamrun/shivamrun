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
  heading: Heading = "h2",
}: {
  posts: readonly Post[];
  heading?: "h2" | "h3";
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
    <ItemGroup>
      {posts.map((post) => (
        <Item className="items-start" key={post.slug} render={<li />}>
          <ItemContent className="min-w-0 gap-0">
            <Heading className="font-medium">
              <Link className="underline" href={postHref(post.slug)}>
                {post.title}
              </Link>
            </Heading>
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
