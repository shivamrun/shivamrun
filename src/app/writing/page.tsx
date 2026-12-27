import { PostList } from "@/components/writing/post-list";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublishedPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/writing",
  title: "Writing",
  description: `Articles and notes by ${site.ownerName}.`,
});

export default function WritingPage() {
  return (
    <>
      <div>
        <h1 className="text-2xl font-semibold wrap-anywhere">
          Notes on what I’m learning
        </h1>
      </div>
      <div className="mt-4">
        <PostList posts={getPublishedPosts()} />
      </div>
    </>
  );
}
