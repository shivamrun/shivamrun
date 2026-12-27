import { HomeIntro } from "@/components/home/home-intro";
import { HomeNav } from "@/components/home/home-nav";
import { HomeSectionLink } from "@/components/home/home-section-link";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { JsonLd } from "@/components/shared/json-ld";
import { PostList } from "@/components/writing/post-list";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublishedPosts } from "@/lib/posts";
import { site, siteUrl } from "@/lib/site";

export const metadata = pageMetadata({ path: "/" });

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.ownerName,
  description: site.bio,
  url: siteUrl("/"),
  sameAs: site.profiles.length
    ? site.profiles.map(({ href }) => siteUrl(href))
    : undefined,
};

export default function Home() {
  const recentPosts = getPublishedPosts().slice(0, 4);

  return (
    <div className="space-y-8" id="home-page">
      <JsonLd data={personJsonLd} />
      <HomeNav />
      <HomeIntro />
      <div id="selected-work">
        <ProjectShowcase variant="home" />
      </div>
      <section id="recent-writing">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 className="text-[15px] font-medium">Recent writing</h2>
          <HomeSectionLink href="/writing">All writing</HomeSectionLink>
        </div>
        <div className="mt-3">
          <PostList posts={recentPosts} variant="home" />
        </div>
      </section>
    </div>
  );
}
