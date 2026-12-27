import { HomeSectionLink } from "@/components/home/home-section-link";
import { PostList } from "@/components/writing/post-list";
import { getPublishedPosts } from "@/lib/posts";

export function RecentWriting({
  className,
  excludeSlug,
  limit = 4,
}: {
  className?: string;
  excludeSlug?: string;
  limit?: number;
}) {
  const posts = getPublishedPosts()
    .filter(({ slug }) => slug !== excludeSlug)
    .slice(0, limit);

  if (excludeSlug && posts.length === 0) return null;

  return (
    <section className={className} id="recent-writing">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 className="text-lg font-semibold">Recent writing</h2>
        <HomeSectionLink href="/blogs">All writing</HomeSectionLink>
      </div>
      <div className="mt-3">
        <PostList posts={posts} titleAs="h3" />
      </div>
    </section>
  );
}
