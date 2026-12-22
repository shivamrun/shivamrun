import { PostList } from "@/components/post-list";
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
      <div className="page-intro">
        <h1>Writing</h1>
      </div>
      <div className="writing-archive">
        <PostList posts={getPublishedPosts()} />
      </div>
    </>
  );
}
