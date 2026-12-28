import { Rss } from "lucide-react";
import { PostList } from "@/components/writing/post-list";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublishedPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/blogs",
  title: "Writing",
  description: `Articles and notes by ${site.ownerName}.`,
});

export default function WritingPage() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h1 className="text-3xl md:text-4xl font-semibold wrap-anywhere leading-normal">
          Notes on what I’m learning
        </h1>
        {site.rss && (
          <a
            className="link-underline inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap text-sm text-muted-foreground hover:text-foreground"
            href={site.rss}
          >
            Subscribe via RSS
            <Rss aria-hidden="true" className="size-4" />
          </a>
        )}
      </div>
      <div className="mt-4">
        <PostList posts={getPublishedPosts()} />
      </div>
    </>
  );
}
