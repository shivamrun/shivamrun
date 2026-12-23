import Image from "next/image";
import { HomeSectionHeading } from "@/components/home/home-section-heading";
import { HomeToolbar } from "@/components/home/home-toolbar";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { JsonLd } from "@/components/shared/json-ld";
import { PostList } from "@/components/writing/post-list";
import { pageMetadata } from "@/lib/page-metadata";
import { getPublishedPosts } from "@/lib/posts";
import { site, siteUrl } from "@/lib/site";

export const metadata = pageMetadata({ path: "/" });

export default function Home() {
  return (
    <div className="space-y-8" id="home-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.ownerName,
          description: site.bio,
          url: siteUrl("/"),
          sameAs: site.profiles.length
            ? site.profiles.map(({ href }) => siteUrl(href))
            : undefined,
        }}
      />
      <HomeToolbar />
      <section aria-labelledby="home-greeting" className="space-y-4">
        <Image alt="" height={36} src={site.icon} width={36} />
        <h1 className="text-2xl font-semibold" id="home-greeting">
          Hi, I’m {site.ownerName},
        </h1>
        <div className="space-y-3">
          <p>
            {site.bio} I wanted a place to keep notes from building for the web
            alongside the things I make.
          </p>
          {site.currently && <p>{site.currently}</p>}
          <p>
            This portfolio is where I share{" "}
            <a className="underline" href="#selected-work">
              what I’ve built
            </a>{" "}
            and{" "}
            <a className="underline" href="#recent-writing">
              what I’m learning
            </a>
            . The case studies cover what I wanted to make, how I put it
            together, and the decisions I made along the way.
          </p>
          <p>
            I built the site with Next.js and TypeScript. The articles use MDX,
            which lets me put demos next to the explanations.
          </p>
          <div>
            <h2 className="font-semibold">What I’m working on here</h2>
            <ul className="list-disc ps-5">
              <li>Refining the portfolio as it grows</li>
              <li>Keeping project and article pages easy to read</li>
              <li>Writing short notes and building examples</li>
            </ul>
          </div>
        </div>
      </section>
      <div id="selected-work">
        <ProjectShowcase variant="home" />
      </div>
      <section id="recent-writing">
        <HomeSectionHeading href="/writing" title="Recent writing">
          All writing
        </HomeSectionHeading>
        <PostList heading="h3" posts={getPublishedPosts().slice(0, 4)} />
      </section>
    </div>
  );
}
